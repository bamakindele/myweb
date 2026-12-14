export const siteConfig = {
  name: "Bamidele Akindele",
  title: "Systems Engineer | Cloud Infrastructure & Automation",
  description: "Portfolio website of Bamidele Akindele",
  accentColor: "#1d4ed8",
  social: {
    email: "bam.akindele@gmail.com",
    linkedin: "https://linkedin.com/in/bamidele-akindele-4ab97b189",
    twitter: "https://x.com/bamideleakindele",
    github: "https://github.com/bamakindele",
  },
  aboutMe: 
  "Veteran IT professional and Systems Engineer with 5+ years of enterprise infrastructure experience and hands-on cloud and DevOps project experience. Skilled in systems administration, Microsoft Entra ID, Active Directory, PowerShell automation, and endpoint engineering, with a growing focus on cloud infrastructure, Infrastructure as Code, CI/CD, and DevOps practices. Passionate about infrastructure modernization, automation, and building secure, scalable, and reliable cloud environments.",
  
  skills: ["Javascript", "React", "Node.js", "Python", "Terraform", "AWS", "Docker","Ansible", "Kubernetes", "Linux", "Git", "OIDC", "Prometheus", "Grafana", "Jenkins", "Nginx", "Apache", "Windows Server", "Active Directory", "PowerShell", "Bash", "SQL Server"],
  projects: [
    {
      name: "Employee Management Application",
      description:
      "Developed a full-stack Employee Management Application using **React, FastAPI, and PostgreSQL**. The application features secure user authentication and employee record management, allowing authorized users to view, add, and update employee information through a responsive web interface. FastAPI handles backend operations and API requests, while PostgreSQL provides persistent data storage.",
      link: "https://github.com/bamakindele/employee-management-app",
      skills: ["React", "JavaScript", "Vite", "Python", "FastAPI", "Unicorn", "PostgreSQL", "AWS RDS", "pgAdmin", "Docker", "Kubernetes", "Helm", "AWS (EKS, ECR, RDS, VPC, IAM)", "Terraform", "AWS Secrets Manager", "GitHub Actions", "Trivy","Prometheus", "Grafana", "Alertmanager", "npm", "Bash"],
    },
    {
      name: "Serverless Personal Portfolio & Automated CI/CD Pipeline",
      description:
      "Designed and deployed a responsive static portfolio built with HTML5, CSS3, and modern JavaScript (ES6+) to showcase systems engineering and cloud infrastructure projects. Automated end-to-end delivery using GitHub Actions to validate code and deploy updates seamlessly to a custom-domain cloud environment with zero manual intervention.",
      link: "https://bamio.dev",
      skills: ["Astro", "Node.js", "GitHub Actions", "Route 53", "ACM", "CloudFront", "S3", "API Gateway", "Lambda", "SES", "CloudWatch", "SNS"],
    },
    {
      name: "Automated Infrastructure Operations & Management Platform -'in progress'",
      description:
        "A centralized infrastructure management platform designed to automate routine System Administrator responsibilities across Windows and Linux server environments. The platform integrates infrastructure monitoring, configuration management, patch management, asset inventory, and automated remediation to improve system availability, security, and operational efficiency.",
      link: "https://github.com/bamakindele",
      skills: ["Python", "PowerShell", "Ansible", "Prometheus", "Grafana"],
    },
  ],
  experience: [
    {
      company: "Remote",
      title: "Independent Cloud & DevOps Consultant",
      dateRange: "Mar 2026 - Present",
      bullets: [
        "Designed and implemented scalable cloud infrastructure solutions for clients across various industries",
        "Designed and deployed cloud-native AWS infrastructure utilizing Amazon EKS, ECR, IAM, VPC, Application Load Balancer, CloudWatch, and Secrets Manager.",
        "Built reusable Terraform modules and Infrastructure-as-Code solutions for automated cloud resource provisioning.",
        "Containerized and deployed full-stack applications using Docker and Kubernetes.",
        "Implemented Helm charts for Kubernetes application deployments and configuration management.",
        "Built GitOps-driven CI/CD workflows using GitHub Actions, Jenkins, and OIDC federation.",
        "Deployed container images from Amazon ECR to production Amazon EKS environments.",
        "Implemented monitoring and alerting using Prometheus, Grafana, Alertmanager, and CloudWatch.",
        "Automated infrastructure and operational tasks using Python, PowerShell, Bash, and Ansible.",
        "Integrated Trivy vulnerability scanning into GitOps workflows, automating container image security assessments and remediation recommendations during the build process."

      ],
    },
    {
      company: "GDIT",
      title: "Systems Engineer",
      dateRange: "Mar 2025 - Feb 2026",
      bullets: [
        "Architected and executed enterprise infrastructure refresh and hardware deployment initiatives, serving as the primary technical lead for vendors, field teams, and cross-functional stakeholders.",
        "Engineered and configured core LAN/WAN network infrastructure—including routing, switching, VPNs, DNS, and DHCP—to optimize enterprise connectivity and system resilience.",
        "Automated system deployments and configurations across Windows enterprise environments, reducing manual provisioning time and standardizing baseline security images.",
        "Led Tier III root-cause analysis and infrastructure remediation via ServiceNow, translating recurring incident trends into permanent architectural improvements.",
        "Implemented and enforced federal identity and access management (IAM) solutions, integrating CAC/PIV smart card authentication and Microsoft MFA to meet strict FIPS security compliance."
      ],
    },
    {
      company: "NPSS-inc",
      title: "Endpoint System Administrator",
      dateRange: "July 2024 - Feb 2025",
      bullets: [
        "Custom Windows Image Engineering: Built, debloated, and hardened standardized Windows 10/11 golden images using MDT, Windows ADK, DISM, PowerShell, and Sysprep.",
        "Enterprise Provisioning & Tech Refresh: Validated baseline builds in VMware and deployed standardized images via SCCM, executing a 100+ laptop technology refresh with minimal user downtime.",
        "Patching & Vulnerability Remediation: Managed real-time endpoint visibility, software deployments, OS/application patching, and compliance remediation at scale using Tanium.",
        "Identity & Access Management: Administered Okta user lifecycle, application provisioning, and authentication troubleshooting across enterprise endpoints.",
        "PowerShell Automation & Operations: Automated remote DNS checks, port testing, and cache resets via PowerShell while managing incident escalations and service delivery in Remedy and Jira.",
      ],
    },
        {
      company: "Leidos",
      title: "System Administrator",
      dateRange: "Mar 2022 - June 2024",
      bullets: [
        "Administered enterprise Windows 10/11 environments and Microsoft 365 (Office 365) suites, driving incident resolution, network troubleshooting, and technology refresh initiatives.",
        "Partnered with third-party vendors to inventory, modify, and validate over 1,000 computer hardware accessories to meet strict federal regulatory compliance standards.",
        "Configured, imaged, and deployed standardized Windows laptops via SCCM, PXE boot, and external deployment media across the full hardware lifecycle.",
        "Enforced FIPS-compliant endpoint security by configuring and troubleshooting BitLocker encryption, Bitdefender endpoint protection, and vulnerability remediation patches.",
        "Managed identity and access controls across Microsoft Entra ID (Azure AD), supporting MFA enrollment, smart card (CAC/PIV) authentication, and access policies.",
        "Executed Tier II/III escalation handling and service delivery tracking via Remedy and Jira, maintaining strict SLA compliance across network and endpoint incidents.",
      ],
    },
        {
      company: "SAIC",
      title: "IT Support Specialist",
      dateRange: "Aug 2021 - Mar 2022",
      bullets: [
        "Administered multi-OS endpoint lifecycles across macOS, iOS, and Windows fleets using Workspace ONE UEM and Jamf Pro, managing device enrollment, configuration profiles, software distribution, compliance policies, and Intelligent Hub log diagnostics.",
        "Delivered remote and onsite technical support and endpoint provisioning for over 3,000 users across CONUS and OCONUS (within and outside the US), resolving complex hardware, network, and access issues.",
        "Managed federal identity and access workflows—including CAC/PIV smart card authentication, MFA configuration, and user onboarding/offboarding—within secure federal environments.",
        "Supported secure remote connectivity and Zero Trust application access across Zscaler, VPNs, wireless networking, and enterprise hardware for a distributed global workforce.",
        "Maintained and troubleshot Citrix Virtual Desktop Infrastructure (VDI) environments to ensure reliable remote workstation availability, session stability, and performance.",
      ],
    },

  ],

  education: [
    {
      school: "Lead City University",
      degree: "Bachelor of Science in Computer Science",
      dateRange: "2007 - 2011",
      achievements: [
        "Designed and developed an automated inventory and sales record system with a relational database and user-friendly interface to eliminate manual tracking errors, streamline stock monitoring, and generate real-time reports.",
      ],
    },
    {
      school: "London South Bank University",
      degree: "Master of Science in Information Technology",
      dateRange: "2013 - 2015",
      achievements: [
        "Evaluated consumer behavior and key factors driving internet banking adoption, delivering actionable insights to improve digital user trust, accessibility, and financial technology acceptance."
      ],
    },
        {
      school: "Cardiff Metropolitan University",
      degree: "Graduate Certificate in Business Administration",
      dateRange: "2015 - 2016",
      achievements: [
        "Completed a comprehensive macroeconomic case study on Turkey to faculty and industry panelists, delivering actionable market-entry and currency-risk mitigation strategies.",
      ],
    },
  ],
};
