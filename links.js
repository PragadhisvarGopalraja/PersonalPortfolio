const EMAIL = "pgopalra@purdue.edu";

// ---------- Resume popup ----------
const style = document.createElement("style");
style.textContent = `
  #resumeBox { position: fixed; inset: 0; margin: auto;
               width: min(800px, 90vw); height: 85vh; padding: 0; border: none;
               border-radius: 12px; overflow: hidden; background: #fff; }
  #resumeBox::backdrop { background: rgba(0, 0, 0, 0.6); }
  #resumeBox iframe { width: 100%; height: calc(100% - 44px); border: none; }
  #resumeBar { height: 44px; display: flex; justify-content: space-between;
               align-items: center; padding: 0 12px; }
  #resumeBar a { color: #0563c1; }
  #closeResume { background: #e53935; color: #fff; border: none; border-radius: 6px;
                 width: 30px; height: 30px; font-size: 18px; cursor: pointer; }
`;
document.head.appendChild(style);

const box = document.createElement("dialog");
box.id = "resumeBox";
box.innerHTML = `
  <div id="resumeBar">
    <a id="resumeTab" target="_blank">Open in new tab</a>
    <button id="closeResume" aria-label="Close">✕</button>
  </div>
  <iframe title="Resume"></iframe>
`;
document.body.appendChild(box);

box.querySelector("#closeResume").addEventListener("click", () => box.close());

// Clicking the dark area outside the popup closes it
box.addEventListener("click", (e) => {
  if (e.target === box) box.close();
});

// ---------- Link behavior ----------
document.addEventListener("click", (e) => {
  const link = e.target.closest("a");
  if (!link || box.contains(link)) return;

  if (link.pathname.toLowerCase().endsWith("resume.pdf")) {
    e.preventDefault();
    box.querySelector("iframe").src = link.href;
    box.querySelector("#resumeTab").href = link.href;
    box.showModal();
  } else if (link.protocol === "mailto:") {
    e.preventDefault();
    window.open(
      "https://outlook.office.com/mail/deeplink/compose?to=" + encodeURIComponent(EMAIL),
      "_blank"
    );
  } else if (link.protocol.startsWith("http") && link.host !== location.host) {
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  }
});