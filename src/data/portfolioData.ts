export const personalInfo = {
  name: "Mahammad Hussain Sharif",
  title: "Junior Undergraduate, DSA Enthusiast, Unstop Campus Champion, Aditya University",
  department: "Department of Computer Science and Engineering",
  email: "mohamaddshariffff@gmail.com",
  phone: "+91-6281590904",
  github: "https://github.com/Sharif-Mahammad",
  linkedin: "https://www.linkedin.com/in/hussainsharifmahammad/",

  summary: "Passionate Computer Science undergraduate with a strong foundation in Data Engineering, Machine Learning, Data Structures & Algorithms, and Full-Stack Development. Driven to build scalable data-driven applications, intelligent AI solutions, and efficient software that solves real-world problems through innovation and continuous learning."
};

export const skills = {
  languages: ["Python","C++","JavaScript (ES6+)","SQL"],
  development: ["React.js","Node.js","Express.js","HTML5","CSS3"],
  dataAndAi: ["Pandas", "NumPy", "Machine Learning"],
  // dataAndAI: ["Pandas", "NumPy", "Scikit-learn", "Machine Learning"],
  databases: ["MongoDB", "MySQL", "PostgreSQL"],
  tools: ["Git", "GitHub", "VS Code"],
  fundamentals: ["Data Structures & Algorithms", "Object-Oriented Programming", "DBMS", "Computer Network"]
};

export const projects = [
  {
    id: 1,
    title: "Wealth Is Health",
    subtitle: "Financial Markets, Credit & Investment Intelligence Platform",
    description:
      "A four-tier, explainable decision-support platform powered by 6 ML models that synthesizes macro markets, fair credit underwriting (SHAP + EEOC Four-Fifths audit), equity/film investments, and cash-flow behavior into a 0–1000 Financial Health Score.",
    highlights: [
      "Tier 1: 4-state GMM market regime detection & quantile Gradient Boosting 5-day forecasts",
      "Tier 2: Random Forest & Gradient Boosting credit models with SHAP explainability & EEOC fairness audits",
      "Tier 3: Multi-factor equity ranking & film project ROI/risk forecaster",
      "Tier 4: Composite 0–1000 Financial Health Score with linear waterfall attributions",
      "Verified with 63/63 passing Pytest unit, integration, and fairness tests"
    ],
    techStack: [
      "React.js",
      "FastAPI",
      "Streamlit",
      "PostgreSQL (Supabase)",
      "SQLAlchemy",
      "Scikit-learn",
      "SHAP",
      "Docker Compose",
      "Pytest"
    ],
    github: "https://github.com/Sharif-Mahammad/Wealth-Is-Health",
    liveUrl: "https://wealth-is-health.onrender.com/signin",
    demoCredentials: {
      email: "hermoine@gmail.com",
      password: "#Hermoine123"
    }
  }
]
  

export const achievements = [
  {
    id: 1,
    title: "Leadership & Real-World Exposure",
    description: "Secured a Leadership & Real-World Exposure from Unstop Campus Champion 2025-present, a prestigious national-level competition",
    icon: "Qualification"
  },
  {
    id: 2,
    title: "Project Space 8.0(Aditya University)",
    description: "selected as one of the top 10 projects in the college",
    icon: "award"
  },
  {
    id: 3,
    title: "Problem Solving",
    description: "Solved 300+ coding problems across various platforms",
    icon: "code"
  },
  {
    id: 4,
    title: "AP EAMCET 2024",
    description: "Secured top 12% among 3Lakhs+ candidates",
    icon: "trophy"
  }
];

export const education = [
  {
    year: "2024 - Present",
    degree: "B.Tech",
    institute: "Aditya University, Andhra Pradesh",
    score: "7.74/10 CGPA"
  },
  {
    year: "2024",
    degree: "APBIE(XII)",
    institute: "Pragati Junior College, Andhra Pradesh",
    score: "93.7%"
  },
  {
    year: "2022",
    degree: "SSC( Class X)",
    institute: "Srividya Talent School,Andhra Pradesh",
    score: "92%"
  }
];
