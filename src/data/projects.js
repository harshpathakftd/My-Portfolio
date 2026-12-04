/**
 * Portfolio projects data
 * category   -> badge shown on the project card & modal
 * description-> short overview shown in the modal
 * highlights -> DevOps checklist shown in the modal
 * images     -> gallery (first image is also the cover)
 */

export const projects = [
  {
    imgSrc: "/images/vpl1.png",
    title: "VPL User Management",
    category: "DevOps + AWS",
    summary: "User, role and access management with scalable & secure architecture.",
    tags: ["React", "Spring Boot", "AWS", "Kubernetes", "Jenkins"],
    projectLink: "https://vpower-logistics.com",
    description:
      "User, role and access management platform for VPower Logistics, delivered through a fully automated DevOps pipeline on AWS and Kubernetes.",
    highlights: [
      "CI/CD with Jenkins: build, unit & integration tests on every commit",
      "Docker images promoted across dev, staging and production",
      "Kubernetes rolling updates with health checks & readiness probes",
      "AWS infrastructure: EC2/Kubernetes compute, RDS database, S3 for assets & backups",
      "Security scans and staged rollouts built into the pipeline",
      "Secrets & environment config injected at deploy time",
      "Namespaces and resource limits for every environment",
      "Centralized logging & monitoring, rollback by redeploying a previous image",
    ],
    caseStudy: {
      problem:
        "Releasing user and access management changes for VPower Logistics was manual and risky. Each deploy could drift between environments and cause downtime.",
      approach: [
        "Dockerized the React and Spring Boot services so every environment runs the same image",
        "Jenkins pipeline: tests on every commit, image build, then promotion through dev, staging and production",
        "Kubernetes rolling updates with health checks and readiness probes",
        "Secrets and environment config kept out of the image and injected at deploy time",
      ],
      results: [
        "Every change follows the same automated path with no manual deploy steps",
        "Gradual rollouts, so a bad release can be reverted by redeploying the previous image",
        "Each environment isolated with its own namespace and resource limits",
      ],
      lessons: [
        "Shipping the same image to every environment removed most 'works on my machine' issues",
        "Health checks and readiness probes matter as much as the pipeline for safe rollouts",
      ],
    },
    images: ["/images/vpl1.png", "/images/vpl2.png", "/images/vpl3.png", "/images/vpl4.png"],
  },
  {
    imgSrc: "/images/project-21.png",
    title: "FMS Tracking",
    category: "DevOps",
    summary: "Fleet management & real-time tracking with integrated workflows.",
    tags: ["JavaScript", "PHP", "Oracle", "Docker", "Jenkins"],
    description:
      "Fleet management system with real-time vehicle and shipment tracking, containerized with Docker and shipped through an automated Jenkins pipeline.",
    highlights: [
      "Jenkins pipeline: run tests, build Docker image and deploy on every change",
      "Dockerized runtime that is identical from development to production",
      "Oracle database with backups and connection pooling",
      "Multiple stages (dev, staging, prod) with approval gates for production",
      "Health checks and logging for quick incident response",
      "Documented deployment and rollback runbooks",
    ],
    images: ["/images/project-21.png"],
  },
  {
    imgSrc: "/images/vplroad1.png",
    title: "VPL Tracking",
    category: "DevOps",
    summary: "End-to-end tracking and shipment management for logistics operations.",
    tags: ["React", "Spring Boot", "AWS", "Jenkins", "Docker"],
    projectLink: "https://vplroad.com",
    description:
      "Logistics platform for shipment tracking, bid and lead management. React and Spring Boot are built, tested and deployed to AWS through a single automated pipeline.",
    highlights: [
      "Jenkins stages: checkout, lint, test, Docker build, registry push and deploy",
      "Container-first deployment on AWS with predictable scaling",
      "AWS compute, S3 for documents and Route53 for DNS",
      "Small, frequent releases with smoke tests after every deployment",
      "IAM and security groups configured with cost control in mind",
      "Rollback by redeploying a previous image, tracked via version control",
      "Monitoring and alerting to detect and resolve issues quickly",
    ],
    caseStudy: {
      problem:
        "Logistics teams needed a tracking and shipment platform that could ship small, frequent updates without disrupting day-to-day operations.",
      approach: [
        "Single Jenkins pipeline: checkout, lint, test, Docker build, registry push and deploy",
        "Container-first deployment on AWS, with S3 for documents and Route53 for DNS",
        "Smoke tests after every deployment to catch problems early",
      ],
      results: [
        "Small, frequent releases instead of large, risky ones",
        "Problems are spotted right after deploy and rolled back by redeploying a known-good image",
        "Cost kept under control through IAM, security group and scaling choices",
      ],
      lessons: [
        "Smoke tests after every deploy catch most issues before users notice",
        "Tracking the deployed image version in version control makes rollbacks fast",
      ],
    },
    images: ["/images/vplroad1.png", "/images/vplroad2.png", "/images/vplroad3.png", "/images/vplroad4.png"],
  },
  {
    imgSrc: "/images/project-4.jpg",
    title: "Real state",
    category: "DevOps + AWS",
    summary: "Real estate listings & property management on AWS with automated delivery.",
    tags: ["AWS (EC2, S3, Route53)", "Jenkins", "Kubernetes"],
    description:
      "Real estate listing and property management web application with a DevOps-oriented infrastructure on AWS, built for reliable and repeatable deployments.",
    highlights: [
      "AWS EC2 (or containerized workloads) hosting the application",
      "S3 for property images with lifecycle and access policies",
      "Route53 DNS for consistent, configurable routing",
      "Jenkins pipeline: test, build artifact or Docker image, deploy",
      "Kubernetes rolling updates, health checks and scaling",
      "Same build promoted across dev, staging and production",
      "Monitoring and logging to observe production behaviour",
    ],
    images: ["/images/project-4.jpg"],
  },
  {
    imgSrc: "/images/project-1.png",
    title: "Fixaroo",
    category: "DevOps + AWS",
    summary: "E-service and repair booking platform with a fully automated CI/CD pipeline.",
    tags: ["React", "Spring Boot", "AWS", "Jenkins", "Docker"],
    description:
      "E-service and repair booking platform built with a DevOps-first mindset: the application ships through an automated pipeline on AWS for consistent, low-risk releases.",
    highlights: [
      "Jenkins CI/CD: unit & integration tests, Docker image build and deploy to AWS",
      "Docker for identical runtimes in every environment",
      "Small, frequent releases with clear rollback paths",
      "Externalized configuration and secrets",
      "AWS setup with attention to security, scaling and cost",
      "Monitoring, logging and runbooks for incident response",
    ],
    images: ["/images/project-1.png"],
  },
  {
    imgSrc: "/images/project-6.jpg",
    title: "vCard Personal portfolio",
    category: "DevOps",
    summary: "Personal portfolio showcasing end-to-end DevOps automation.",
    tags: ["AWS", "GitLab", "Jenkins", "Docker", "Linux"],
    description:
      "Dark-themed portfolio template that doubles as a practical showcase of DevOps practices, from version control to automated deployment.",
    highlights: [
      "GitLab CI on every push: lint, test and build",
      "Jenkins for extra build, test and deployment orchestration",
      "Docker image built once and promoted through environments",
      "Deployment to AWS or a Linux server",
      "Configuration injected at deploy time",
      "Health checks to observe the live site",
    ],
    images: ["/images/project-6.jpg"],
  },
];
