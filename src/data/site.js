/**
 * Shared site-wide constants (links, nav, stats, expertise)
 */

export const CONTACT_EMAIL = "harshpathakftd@gmail.com";
export const GITHUB_URL = "https://github.com/harshpathakftd";
export const LINKEDIN_URL = "https://www.linkedin.com/in/harshpathakftp";
export const COPYRIGHT_YEAR = 2024;
export const CV_URL = "/images/Harsh_Pathak_devops_ATS__New.pdf";

export const navItems = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Skills", id: "skills" },
  { label: "Projects", id: "work" },
  { label: "Reviews", id: "reviews" },
];

export const heroTech = [
  { label: "AWS", imgSrc: "/images/AWS.png", logoOnly: true },
  { label: "Kubernetes", imgSrc: "/images/kube.png" },
  { label: "Docker", imgSrc: "/images/docker-whale.svg" },
  { label: "Terraform", imgSrc: "/images/ter.png" },
];

export const stats = [
  { icon: "code", value: "10+", label: "Projects Completed" },
  { icon: "cloud", value: "4+ Years", label: "Total Experience" },
  { icon: "rocket_launch", value: "DevOps & Cloud", label: "Primary Focus" },
  { icon: "laptop_mac", value: "Remote Ready", label: "Open to Opportunities" },
];

export const coreExpertise = [
  "Cloud & Infrastructure (AWS)",
  "CI/CD & Automation (Jenkins, GitHub Actions)",
  "Container Orchestration (Docker, Kubernetes)",
  "Infrastructure as Code (Terraform)",
  "Monitoring & Reliability (Prometheus, Grafana, Linux)",
];

/**
 * Longer bio shown in the "Know More" modal (edit text freely)
 */
export const aboutDetails = [
  "I'm a DevOps Engineer focused on building reliable, automated and scalable systems.",
  "My day-to-day work covers cloud infrastructure on AWS, CI/CD pipelines with Jenkins, containerising services with Docker and running them on Kubernetes, and managing infrastructure as code with Terraform.",
  "I care about predictable releases: automated testing, health checks, monitoring and clear rollback plans, so every deployment is low-risk.",
];

export const socialLinks = [
  { label: "GitHub", href: GITHUB_URL },
  { label: "LinkedIn", href: LINKEDIN_URL },
  { label: "Gmail", href: `mailto:${CONTACT_EMAIL}` },
];
