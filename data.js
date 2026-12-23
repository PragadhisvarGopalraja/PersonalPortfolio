const portfolioData = {
  experience: [
    {
      role: "Undergraduate Project Developer",
      meta: "Purdue University • 2024 - Present",
      description: "Collaborating in student developer teams to build, test, and deploy campus automation tooling, integrating data pipelines and browser-based event collection systems.",
      tags: ["Purdue CS", "Agile / Scrum", "Git & GitHub", "Technical Collaboration"]
    }
    // Add another experience by adding a comma above and pasting a new { ... } block here
  ],

  projects: [
    {
      title: "Campus Board Event Scrapers",
      description: "Collaborative project collecting community events for a unified campus board. Designed and implemented the scraper for Purdue Career Gateway events, handling dynamic client-side rendering and authentication flows.",
      tags: ["Playwright", "JavaScript / Node.js", "Web Scraping", "Automation", "JSON API"],
      codeUrl: "https://github.com/YOUR-USERNAME/YOUR-REPO"
    },
    {
      title: "Personal Portfolio Website",
      description: "Custom glassmorphic portfolio designed for fast performance and themeability. Features responsive glass card UI, smooth anchor scrolling, dynamic multi-background theme picker with local persistence, and custom interactive components.",
      tags: ["HTML5", "CSS3 / Variables", "JavaScript (ES6)", "Responsive Design", "Glassmorphism"],
      codeUrl: "https://github.com/YOUR-USERNAME/YOUR-REPO"
    }
    // Add another project here (leave codeUrl: "" if a project has no public repo)
  ],

  skills: [
    {
      category: "Languages",
      items: ["Python", "Java", "C", "JavaScript (ES6)", "HTML5 & CSS3", "SQL"]
    },
    {
      category: "Tools & Technologies",
      items: ["Playwright", "Git & GitHub", "Node.js", "Bash / Linux", "VS Code"]
    },
    {
      category: "Coursework & Concepts",
      items: ["Data Structures", "Object-Oriented Programming", "Browser Automation", "Business Management"]
    }
  ]
};