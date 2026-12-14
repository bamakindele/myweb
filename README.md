<img width="1887" height="883" alt="myweb_home" src="https://github.com/user-attachments/assets/4e1a9690-a163-4207-bdd2-0b4ac7d96d84" />

# Bamidele Akindele Portfolio

A responsive, statically generated portfolio presenting my background, skills, projects, work experience, and education. A contact modal sends messages through an AWS serverless email endpoint.

## What the Project Does

The site publishes portfolio content from `src/config.ts` and provides a contact form. The site itself is static; only contact form submissions invoke backend services.

## Technologies Used

- **Frontend and build:** Astro 7, TypeScript, Tailwind CSS 4, Vite 8, Node.js 22, and npm.
- **Contact backend:** API Gateway HTTP API, AWS Lambda (Python 3.13), Boto3/SESv2, and Amazon SES.
- **AWS hosting and networking:** Amazon S3, CloudFront with Origin Access Control, Route 53, and ACM.
- **Monitoring and notifications:** CloudWatch Logs and alarms, Amazon SNS.
- **Infrastructure and delivery:** Terraform 1.5+, AWS and Archive providers, GitHub Actions, GitHub OIDC, AWS CLI, Trivy, and `npm audit`.
- **Icons:** Inline SVGs.

## Architecture Decisions

- Astro generates static pages because portfolio content changes infrequently; S3 and CloudFront serve them without an always-running web server.
- The S3 bucket blocks public access. CloudFront uses Origin Access Control to retrieve site files, and ACM provides HTTPS for the custom domain.
- CloudFront sends `/api/*` requests to an API Gateway HTTP API, which invokes Lambda for contact submissions. Lambda calls SES, keeping email-sending permissions out of the browser and avoiding a continuously running backend.
- The Lambda is not attached to a VPC; it has no private database or internal service to reach.
- GitHub Actions uses OIDC to assume an IAM role rather than storing long-lived AWS access keys.

## How It Is Deployed

The workflow in `.github/workflows/ci.yml` runs `npm ci` and builds pull requests. It also runs `npm audit` and Trivy; both are currently configured not to block the workflow on findings. A push to `main` builds the site, assumes the AWS deployment role using OIDC, syncs `dist/` to S3, and invalidates CloudFront.

The workflow requires the `AWS_GITHUB_ROLE_ARN` and `CLOUDFRONT_DISTRIBUTION_ID` repository secrets. Its AWS region and S3 bucket are configured in the workflow file.

The workflow deploys **only the static site**. It does not apply Terraform or update Lambda, API Gateway, SES, or monitoring resources. Terraform files and state are intentionally excluded from Git, so infrastructure must be provisioned and updated separately from locally retained Terraform configuration. No Terraform apply is run by this repository’s workflow.

## How It Is Monitored

The local Terraform configuration defines CloudWatch log groups for Lambda and API Gateway with 14-day retention, plus alarms for Lambda errors (at least 1 per 5 minutes), p99 duration (at least 4,000 ms in 2 of 3 five-minute periods), throttles (at least 1 per 5 minutes), API Gateway 5XX errors (at least 1 per 5 minutes), and 4XX errors (at least 10 in 2 of 3 five-minute periods). Alarm and recovery notifications go to an SNS email subscription.

These resources take effect only after the Terraform configuration is applied. The SNS subscription must also be confirmed from the email AWS sends to the configured recipient. Missing alarm data is treated as non-breaching.

## Operational Considerations

- The contact API is public and unauthenticated by design. Lambda validates submitted fields and checks a honeypot; API Gateway throttling is configured at 5 requests per second with a burst of 5, but throttling is best-effort and is not complete bot protection.
- SES must verify the sender domain and DKIM records. In the SES sandbox, recipients must also be verified; production access is required to send to unverified recipients.
- Contact messages are sent directly through SES; the application does not store or queue submissions for retry. Check Lambda and API Gateway CloudWatch logs when a message fails.
- CloudWatch log retention is 14 days. SNS email subscriptions require manual confirmation.
- Terraform state is local and excluded from Git. Keep the Terraform configuration and state backed up securely; without them, managing or reproducing the AWS infrastructure is harder.
- AWS resource usage, CloudWatch alarms/logs, and email sending may incur charges.

## Customize the Portfolio

### Configuration

The portfolio is designed to be easily customized through the `src/config.ts` file. This single file controls:

- **Personal Information**: Name, title, description
- **Accent Color**: Primary color theme (changing this will change the accent color site wide)
- **Social Links**: Email, LinkedIn, Twitter, GitHub (all optional)
- **About Section**: Personal bio/description
- **Skills**: List of technical skills
- **Projects**: Project showcase with descriptions and links
- **Experience**: Work history with bullet points
- **Education**: Educational background and achievements

If skills, projects, experience, or education are removed from the config, those sections will be hidden entirely.

### Example structures

Here's what the config data structure looks like for each section:

#### Basic Information
```typescript
name: "Your Name",
title: "Your Job Title",
description: "Brief site description",
accentColor: "#1d4ed8", // Hex color for theme
```

#### Social Links (all optional)
```typescript
social: {
  email: "your-email@example.com",
  linkedin: "https://linkedin.com/in/yourprofile",
  twitter: "https://twitter.com/yourprofile", 
  github: "https://github.com/yourusername",
}
```

#### About Section
```typescript
aboutMe: "A paragraph describing yourself, your background, interests, and what you're passionate about. This appears in the About section of your portfolio."
```

#### Skills
```typescript
skills: ["JavaScript", "React", "Node.js", "Python", "AWS", "Docker"]
```

#### Projects
```typescript
projects: [
  {
    name: "Project Name",
    description: "Brief description of what the project does and its impact",
    link: "https://github.com/yourusername/project",
    skills: ["React", "Node.js", "AWS"], // Technologies used
  }
]
```

#### Experience
```typescript
experience: [
  {
    company: "Company Name",
    title: "Your Job Title",
    dateRange: "Jan 2022 - Present",
    bullets: [
      "Led development of microservices architecture serving 1M+ users",
      "Reduced API response times by 40% through optimization",
      "Mentored team of 5 junior developers",
    ],
  }
]
```

#### Education
```typescript
education: [
  {
    school: "University Name",
    degree: "Bachelor of Science in Computer Science",
    dateRange: "2014 - 2018",
    achievements: [
      "Graduated Magna Cum Laude with 3.8 GPA",
      "Dean's List all semesters",
      "President of Computer Science Club"
    ]
  }
]
```

### Icons

Icons are inline SVGs in the Astro components.

## Project Structure

```
portfolio/
├── .cursor/
│   └── rules                  # Cursor project instructions
├── .github/
│   └── workflows/
│       └── ci.yml             # Build, scan, and static-site deployment
├── docs/
│   ├── myweb_netdiag.pdf      # AWS architecture diagram
│   └── runbook.md            # Architecture and operations runbook
├── .vscode/
│   ├── extensions.json        # Recommended extensions
│   └── launch.json            # Editor launch configuration
├── public/
│   └── favicon.svg            # Site favicon, images
├── src/
│   ├── components/            # Astro components
│   │   ├── About.astro
│   │   ├── ContactModal.astro # Contact form modal
│   │   ├── Education.astro
│   │   ├── Experience.astro
│   │   ├── Footer.astro
│   │   ├── Header.astro
│   │   ├── Hero.astro
│   │   └── Projects.astro
│   ├── pages/
│   │   └── index.astro        # Main page layout
│   ├── styles/
│   │   └── global.css         # Global styles and themes
│   └── config.ts              # Site content and links
├── .gitignore
├── astro.config.mjs
├── CHANGELOG.md
├── CLAUDE.md
├── LICENSE
├── package-lock.json
├── package.json
├── README.md
└── tsconfig.json
```

Generated folders such as `node_modules/`, `.astro/`, and `dist/` are omitted. The local `terraform/` directory is intentionally excluded from Git.

## Local Development

```sh
npm ci
npm run dev
```

Astro serves the development site at [http://localhost:4321](http://localhost:4321). Use `npm run build` to generate `dist/` and `npm run preview` to preview the production build locally.

## GitHub OIDC Trust Details

Deployment uses GitHub OIDC to assume an AWS role rather than storing long-lived AWS credentials in GitHub. The role trust policy must match both the OIDC audience (`sts.amazonaws.com`) and the repository subject. The subject format includes the GitHub owner and repository IDs:

```text
repo:<owner>@<owner-id>/<repository>@<repository-id>:ref:refs/heads/main
```

For this repository, the expected subject is:

```text
repo:bamakindele@75641284/myweb@1475158776:ref:refs/heads/main
```

If you fork this project, update the owner, repository, and numeric IDs in the IAM role trust policy. The workflow's **Inspect GitHub OIDC subject** step prints the subject claim (not the OIDC token) before attempting to assume the role, which can help diagnose trust-policy mismatches.

## Changelog

To view the changelog, see CHANGELOG.md.

## License

This project is licensed under the MIT License. See [LICENSE](./LICENSE).

## Questions?

Feel free to reach out via email (bam.akindele@gmail.com) if you have any questions or need help.
