/* Change this file to get your personal Portfolio */

// To change portfolio colors globally go to the  _globalColor.scss file

import emoji from "react-easy-emoji";
import splashAnimation from "./assets/lottie/splashAnimation"; // Rename to your file name for custom animation

// Splash Screen

const splashScreen = {
  enabled: true, // set false to disable splash screen
  animation: splashAnimation,
  duration: 2000 // Set animation duration as per your animation
};

// Summary And Greeting Section

const illustration = {
  animated: true // Set to false to use static SVG
};

const greeting = {
  username: "Aalok Singh Mehra",
  title: "Hi all, I'm Aalok",
  subTitle: emoji(
    "A passionate Backend Software Developer 🚀 having an experience of building scalable systems with Node.js, Fastify, Express.js, and Cloud Platforms like GCP and AWS."
  ),
  resumeLink: "", // Set to empty to hide the button
  displayGreeting: true // Set false to hide this section, defaults to true
};

// Social Media Links

const socialMediaLinks = {
  github: "https://github.com/aalokmehra",
  linkedin: "https://www.linkedin.com/in/aalok-mehra",
  gmail: "career.aalokmehra@gmail.com",
  gitlab: "",
  facebook: "",
  medium: "",
  stackoverflow: "",
  // Instagram, Twitter and Kaggle are also supported in the links!
  // To customize icons and social links, tweak src/components/SocialMedia
  display: true // Set true to display this section, defaults to false
};

// Skills Section

const skillsSection = {
  title: "What I do",
  subTitle: "BACKEND DEVELOPER PASSIONATE ABOUT SCALABLE SYSTEMS AND CLOUD ARCHITECTURE",
  skills: [
    emoji(
      "⚡ Developing scalable APIs and microservices using Node.js, Fastify, and Express.js"
    ),
    emoji("⚡ Designing and managing databases with PostgreSQL, MongoDB, and Redis"),
    emoji(
      "⚡ Architecting cloud solutions on GCP and AWS using Docker and Kubernetes"
    ),
    emoji(
      "⚡ Implementing real-time communication systems using MQTT and socket.io"
    )
  ],

  /* Make Sure to include correct Font Awesome Classname to view your icon
https://fontawesome.com/icons?d=gallery */

  softwareSkills: [
    {
      skillName: "Node.js",
      fontAwesomeClassname: "fab fa-node"
    },
    {
      skillName: "JavaScript",
      fontAwesomeClassname: "fab fa-js"
    },
    {
      skillName: "TypeScript",
      fontAwesomeClassname: "fab fa-js"
    },
    {
      skillName: "SQL",
      fontAwesomeClassname: "fas fa-database"
    },
    {
      skillName: "MongoDB",
      fontAwesomeClassname: "fas fa-leaf"
    },
    {
      skillName: "Docker",
      fontAwesomeClassname: "fab fa-docker"
    },
    {
      skillName: "Kubernetes",
      fontAwesomeClassname: "fas fa-dharmachakra"
    },
    {
      skillName: "AWS",
      fontAwesomeClassname: "fab fa-aws"
    },
    {
      skillName: "GCP",
      fontAwesomeClassname: "fab fa-google"
    },
    {
      skillName: "Firebase",
      fontAwesomeClassname: "fas fa-fire"
    },
    {
      skillName: "Redis",
      fontAwesomeClassname: "fas fa-server"
    },
    {
      skillName: "Git",
      fontAwesomeClassname: "fab fa-git"
    },
    {
      skillName: "Python",
      fontAwesomeClassname: "fab fa-python"
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Education Section

const educationInfo = {
  display: true, // Set false to hide this section, defaults to true
  schools: [
    {
      schoolName: "Maulana Azad National Institute of Technology, Bhopal",
      logo: require("./assets/images/developerActivity.svg"),
      subHeader: "Bachelor of Technology in Electronics and Communication",
      duration: "Aug 2020 – May 2024",
      desc: "CGPA - 7.81/10",
      descBullets: []
    }
  ]
};

// Your top 3 proficient stacks/tech experience

const techStack = {
  viewSkillBars: true, //Set it to true to show Proficiency Section
  experience: [
    {
      Stack: "Backend", //Insert stack or technology you have experience in
      progressPercentage: "95%" //Insert relative proficiency in percentage
    },
    {
      Stack: "Cloud/DevOps",
      progressPercentage: "85%"
    },
    {
      Stack: "Programming (C++/JS)",
      progressPercentage: "90%"
    }
  ],
  displayCodersrank: false // Set true to display codersrank badges section need to changes your username in src/containers/skillProgress/skillProgress.js:17:62, defaults to false
};

// Work experience section

const workExperiences = {
  display: true, //Set it to true to show workExperiences Section
  experience: [
    {
      role: "Associate Software Developer - Backend",
      company: "Tudip Technologies",
      companylogo: require("./assets/images/jsFramework.svg"),
      date: "Sep 2024 – Present",
      desc: "Working on scalable backend systems and smart lock ecosystems.",
      descBullets: [
        "Engineered a scalable API Gateway to consolidate endpoints for 8+ microservices, implementing authentication, rate limiting, and observability.",
        "Optimized system performance by ~40% by integrating Redis for distributed caching and implementing pagination.",
        "Architected a secure, real-time backend for a smart lock ecosystem using Mosquitto MQTT broker with TLS encryption.",
        "Developed an admin portal with analytics dashboards and subscription management.",
        "Implemented RBAC, subscription billing with Razorpay, and FCM for 10,000+ users."
      ]
    },
    {
      role: "Backend Developer",
      company: "Elipsis Health",
      companylogo: require("./assets/images/jsFramework.svg"),
      date: "Previous",
      desc: "Built event-driven systems for patient outreach.",
      descBullets: [
        "Architected and developed a high-throughput, event-driven system on GCP to automate patient outreach, orchestrating Pub/Sub and Cloud Tasks.",
        "Implemented a dual-campaign system supporting Calling-Hours and Appointment types.",
        "Designed a resilient call lifecycle management system using a Validator service and Webhooks.",
        "Developed an ORM-based Data Access Layer using Sequelize as a private NPM module.",
        "Implemented a state management service to track campaign progress."
      ]
    }
  ]
};

/* Your Open Source Section to View Your Github Pinned Projects
To know how to get github key look at readme.md */

const openSource = {
  showGithubProfile: "true", // Set true or false to show Contact profile using Github, defaults to true
  display: true // Set false to hide this section, defaults to true
};

// Some big projects you have worked on

const bigProjects = {
  title: "Big Projects",
  subtitle: "SOME COOL STUFF I'VE BUILT",
  projects: [
    {
      image: require("./assets/images/jsFramework.svg"),
      projectName: "Multi-Agent Chatbot Platform",
      projectDesc: "Architected a backend using FastAPI, MySQL, & SQLAlchemy for real-time conversational flows between users and multiple specialized AI agents.",
      footerLink: [
        {
          name: "GitHub",
          url: "https://github.com/aalokmehra"
        }
      ]
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Achievement Section
// Include certificates, talks etc

const achievementSection = {
  title: emoji("Achievements And Certifications 🏆 "),
  subtitle:
    "Achievements, Certifications, and Some Cool Stuff that I have done !",

  achievementsCards: [
    {
      title: "Google Certified Professional Cloud Architect",
      subtitle: "GCP (2024)",
      image: require("./assets/images/codeInLogo.webp"),
      imageAlt: "GCP Logo",
      footerLink: []
    },
    {
      title: "Databricks Certified Generative AI Engineer Associate",
      subtitle: "Generative AI",
      image: require("./assets/images/codeInLogo.webp"),
      imageAlt: "Databricks Logo",
      footerLink: []
    },
    {
      title: "Competitive Programming",
      subtitle: "Solved 300+ problems on LeetCode and GeeksforGeeks",
      image: require("./assets/images/codeInLogo.webp"),
      imageAlt: "LeetCode Logo",
      footerLink: []
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Blogs Section

const blogSection = {
  title: "Blogs",
  subtitle:
    "With Love for Developing cool stuff, I love to write and teach others what I have learnt.",
  displayMediumBlogs: "false", // Set true to display fetched medium blogs instead of hardcoded ones
  blogs: [],
  display: false // Set false to hide this section, defaults to true
};

// Talks Sections

const talkSection = {
  title: "TALKS",
  subtitle: emoji(
    "I LOVE TO SHARE MY KNOWLEDGE 😅"
  ),

  talks: [],
  display: false // Set false to hide this section, defaults to true
};

// Podcast Section

const podcastSection = {
  title: emoji("Podcast 🎙️"),
  subtitle: "I LOVE TO TALK ABOUT TECHNOLOGY",

  // Please Provide with Your Podcast embeded Link
  podcast: [],
  display: false // Set false to hide this section, defaults to true
};

// Resume Section
const resumeSection = {
  title: "Resume",
  subtitle: "Feel free to download my resume",

  // Please Provide with Your Podcast embeded Link
  display: true // Set false to hide this section, defaults to true
};

const contactInfo = {
  title: emoji("Contact Me ☎️"),
  subtitle:
    "Discuss a project or just want to say hi? My Inbox is open for all.",
  number: "6266544765",
  email_address: "career.aalokmehra@gmail.com"
};

// Twitter Section

const twitterDetails = {
  userName: "aalokmehra", //Replace "twitter" with your twitter username without @
  display: false // Set true to display this section, defaults to false
};

const isHireable = true; // Set false if you are not looking for a job. Also isHireable will be display as Open for opportunities: Yes/No in the GitHub footer

export {
  illustration,
  greeting,
  socialMediaLinks,
  splashScreen,
  skillsSection,
  educationInfo,
  techStack,
  workExperiences,
  openSource,
  bigProjects,
  achievementSection,
  blogSection,
  talkSection,
  podcastSection,
  contactInfo,
  twitterDetails,
  isHireable,
  resumeSection
};
