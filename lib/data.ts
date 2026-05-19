export const personalInfo = {
  name: "Arif Rahman",
  title: "Software QA Automation Engineer",
  taglines: [
    "Building Reliable Software Through Automation",
    "Ensuring Quality at Every Layer",
    "Playwright · TypeScript · API Testing",
    "Breaking Things So Users Don't Have To",
  ],
  bio: "Passionate QA Automation Engineer with 4+ years of experience building robust test frameworks and automation pipelines. I specialize in end-to-end test automation, API validation, and performance testing — ensuring software ships with confidence.",
  aspiration:
    "My goal is to bridge the gap between development speed and software reliability by implementing intelligent automation strategies that scale with engineering teams.",
  location: "Dhaka, Bangladesh",
  email: "arif.rahman.qa@email.com",
  linkedin: "https://linkedin.com/in/arif-rahman-qa",
  github: "https://github.com/arif-rahman-qa",
  whatsapp: "+8801700000000",
  avatar: "/avatar.png",
};

export const experiences = [
  {
    id: 1,
    company: "TechCorp Solutions",
    role: "Senior QA Automation Engineer",
    duration: "Jan 2023 – Present",
    location: "Dhaka, Bangladesh",
    type: "Full-time",
    responsibilities: [
      "Led migration of legacy Selenium suite to Playwright + TypeScript, reducing test execution time by 60%",
      "Architected a Page Object Model framework used by 3 cross-functional teams",
      "Integrated automated tests into CI/CD pipelines via GitHub Actions",
      "Mentored 4 junior QA engineers in automation best practices",
      "Established API contract testing with Postman/Newman for 30+ microservices",
    ],
    projects: [
      {
        name: "E-Commerce Platform Automation",
        desc: "End-to-end automated regression suite covering 500+ test cases for a high-traffic e-commerce platform.",
      },
      {
        name: "CI/CD Quality Gate",
        desc: "Designed automated quality gates blocking deployments when coverage drops below 85%.",
      },
    ],
    technologies: ["Playwright", "TypeScript", "GitHub Actions", "Postman", "Newman", "Docker", "Jenkins"],
    color: "cyan",
  },
  {
    id: 2,
    company: "Innovate Digital",
    role: "QA Automation Engineer",
    duration: "Mar 2021 – Dec 2022",
    location: "Dhaka, Bangladesh",
    type: "Full-time",
    responsibilities: [
      "Developed automated test suites using Selenium WebDriver and Java",
      "Performed API testing using Postman and REST Assured",
      "Conducted performance load testing with JMeter for high-traffic scenarios",
      "Collaborated with developers in Agile/Scrum sprints for story-level acceptance testing",
      "Reduced regression testing cycle from 5 days to 6 hours via automation",
    ],
    projects: [
      {
        name: "Banking Portal Testing",
        desc: "Comprehensive test automation for online banking portal covering security, functionality, and performance.",
      },
    ],
    technologies: ["Selenium", "Java", "JMeter", "REST Assured", "TestNG", "Maven", "JIRA"],
    color: "blue",
  },
  {
    id: 3,
    company: "SoftEdge Labs",
    role: "Junior QA Engineer",
    duration: "Jul 2020 – Feb 2021",
    location: "Dhaka, Bangladesh",
    type: "Full-time",
    responsibilities: [
      "Executed manual test cases and reported defects in JIRA",
      "Participated in test planning, estimation, and review sessions",
      "Created test plans and test cases from product specifications",
      "Performed exploratory and regression testing on web applications",
    ],
    projects: [],
    technologies: ["Manual Testing", "JIRA", "Selenium (basic)", "Postman", "TestRail"],
    color: "purple",
  },
];

export const education = [
  {
    id: 1,
    institution: "Bangladesh University of Engineering and Technology",
    degree: "B.Sc. in Computer Science & Engineering",
    duration: "2016 – 2020",
    grade: "CGPA: 3.65 / 4.0",
    type: "academic",
    icon: "graduation",
  },
];

export const certifications = [
  {
    id: 1,
    name: "ISTQB Certified Tester – Foundation Level",
    issuer: "ISTQB",
    year: "2021",
    badge: "🏅",
    color: "cyan",
  },
  {
    id: 2,
    name: "Playwright Test Automation – Advanced",
    issuer: "Udemy",
    year: "2022",
    badge: "🎭",
    color: "blue",
  },
  {
    id: 3,
    name: "API Testing with Postman",
    issuer: "Postman Academy",
    year: "2022",
    badge: "📮",
    color: "purple",
  },
  {
    id: 4,
    name: "JMeter Performance Testing",
    issuer: "BlazeMeter University",
    year: "2023",
    badge: "⚡",
    color: "green",
  },
  {
    id: 5,
    name: "Docker for DevOps",
    issuer: "Docker Inc.",
    year: "2023",
    badge: "🐳",
    color: "blue",
  },
];

export const skillCategories = [
  {
    id: 1,
    title: "Automation Testing",
    icon: "Cpu",
    color: "cyan",
    skills: [
      { name: "Playwright", level: 92 },
      { name: "TypeScript", level: 88 },
      { name: "Selenium WebDriver", level: 85 },
      { name: "Cypress", level: 72 },
      { name: "TestNG / JUnit", level: 80 },
    ],
  },
  {
    id: 2,
    title: "API Testing",
    icon: "Globe",
    color: "blue",
    skills: [
      { name: "Postman", level: 95 },
      { name: "Newman (CLI)", level: 88 },
      { name: "REST Assured", level: 78 },
      { name: "GraphQL Testing", level: 65 },
      { name: "Contract Testing", level: 70 },
    ],
  },
  {
    id: 3,
    title: "Performance Testing",
    icon: "Gauge",
    color: "purple",
    skills: [
      { name: "JMeter", level: 85 },
      { name: "K6", level: 68 },
      { name: "BlazeMeter", level: 72 },
      { name: "Load & Stress Testing", level: 80 },
    ],
  },
  {
    id: 4,
    title: "Tools & DevOps",
    icon: "Wrench",
    color: "green",
    skills: [
      { name: "GitHub Actions", level: 85 },
      { name: "Jenkins", level: 78 },
      { name: "Docker", level: 72 },
      { name: "JIRA", level: 90 },
      { name: "Git", level: 88 },
    ],
  },
];

export const projects = [
  {
    id: 1,
    title: "Playwright E2E Framework",
    description:
      "Production-grade end-to-end test automation framework using Playwright + TypeScript with Page Object Model, custom reporters, and parallel execution support across Chromium, Firefox, and WebKit.",
    tech: ["Playwright", "TypeScript", "GitHub Actions", "Allure Reports"],
    github: "https://github.com/arif-rahman-qa/playwright-e2e-framework",
    featured: true,
    color: "cyan",
    icon: "🎭",
    stats: { tests: "500+", coverage: "92%", browsers: "3" },
  },
  {
    id: 2,
    title: "API Test Suite – Newman CLI",
    description:
      "Comprehensive API regression test suite using Postman collections automated via Newman with HTML reporting, environment management, and CI/CD integration for 30+ REST endpoints.",
    tech: ["Postman", "Newman", "Node.js", "Jenkins"],
    github: "https://github.com/arif-rahman-qa/api-test-suite",
    featured: true,
    color: "blue",
    icon: "📮",
    stats: { endpoints: "30+", assertions: "200+", ci: "Jenkins" },
  },
  {
    id: 3,
    title: "JMeter Performance Benchmark",
    description:
      "Scalable JMeter test plans for performance, load, stress, and spike testing with BlazeMeter cloud integration, threshold-based alerts, and automated performance regression reports.",
    tech: ["JMeter", "BlazeMeter", "Grafana", "InfluxDB"],
    github: "https://github.com/arif-rahman-qa/jmeter-perf-suite",
    featured: false,
    color: "purple",
    icon: "⚡",
    stats: { vUsers: "10K", duration: "1hr", reports: "Auto" },
  },
  {
    id: 4,
    title: "QA CI/CD Quality Gate",
    description:
      "Automated quality gate system integrated into GitHub Actions pipeline. Blocks deployments when test coverage falls below threshold, generates visual test reports, and notifies Slack on failures.",
    tech: ["GitHub Actions", "Docker", "Playwright", "Slack API"],
    github: "https://github.com/arif-rahman-qa/qa-quality-gate",
    featured: false,
    color: "green",
    icon: "🚦",
    stats: { pipelines: "12", coverage: "85%", alerts: "Real-time" },
  },
];

export const mapVisits = [
  { city: "Dhaka", country: "Bangladesh", lat: 23.8103, lng: 90.4125, visits: 1420, x: 68, y: 42 },
  { city: "London", country: "UK", lat: 51.5074, lng: -0.1278, visits: 340, x: 46, y: 22 },
  { city: "New York", country: "USA", lat: 40.7128, lng: -74.006, visits: 280, x: 25, y: 28 },
  { city: "Berlin", country: "Germany", lat: 52.52, lng: 13.405, visits: 210, x: 50, y: 21 },
  { city: "Tokyo", country: "Japan", lat: 35.6762, lng: 139.6503, visits: 195, x: 80, y: 30 },
  { city: "Sydney", country: "Australia", lat: -33.8688, lng: 151.2093, visits: 150, x: 82, y: 68 },
  { city: "Toronto", country: "Canada", lat: 43.6532, lng: -79.3832, visits: 178, x: 23, y: 25 },
  { city: "Dubai", country: "UAE", lat: 25.2048, lng: 55.2708, visits: 230, x: 60, y: 36 },
  { city: "Singapore", country: "Singapore", lat: 1.3521, lng: 103.8198, visits: 165, x: 76, y: 48 },
  { city: "Paris", country: "France", lat: 48.8566, lng: 2.3522, visits: 145, x: 48, y: 23 },
];
