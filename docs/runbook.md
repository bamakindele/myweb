# AWS Serverless Portfolio Platform
A static portfolio website built with Astro and hosted on AWS. Its contact form uses API Gateway, Lambda, and SES when those resources have been provisioned.

The local Terraform configuration is excluded from Git and is not applied by CI. Provision infrastructure manually before describing the contact backend or alarms as active.

## Architecture diagram
[Architecture diagram](myweb_netdiag.pdf)


## Architecture Summary
### Solution Architecture
Users access the website through Route 53 and CloudFront over HTTPS.

CloudFront serves static content from a private S3 bucket using Origin Access Control (OAC).

CloudFront routes `/api/*` requests to API Gateway, which invokes a Python 3.13 Lambda function.

The Lambda function sends email notifications using Amazon SES.

CloudWatch Logs, CloudWatch Alarms, and Amazon SNS are defined in the local Terraform configuration and become active only after it is applied. The SNS email subscription also requires confirmation.

Infrastructure is described in locally retained Terraform configuration and must be provisioned manually; it is not stored in Git.

GitHub Actions uses OpenID Connect (OIDC) to deploy the static site only. It does not deploy Terraform or update the contact backend.

## Architecture Flow
### Request Flow
- Website: User → Route 53 → CloudFront → private S3 bucket
- Contact form: Browser → CloudFront (`/api/*`) → API Gateway → Lambda → SES → recipient

## Technology Stack
- **Frontend:** Astro
- **Infrastructure as Code:** Terraform (local configuration; manually applied)
- **CI/CD:** GitHub Actions and OpenID Connect (OIDC)
- **AWS services:** Route 53, ACM, CloudFront, S3, API Gateway, Lambda, SES, CloudWatch, and SNS

## Features
- Static Astro website with custom domain (`bamio.dev`) and HTTPS via ACM
- CloudFront CDN with a private S3 origin using OAC
- Contact form backend using API Gateway, Lambda, and SES (after provisioning)
- Automated static-site CI/CD deployments
- CloudWatch monitoring and SNS alarm email notifications (after provisioning and subscription confirmation)


## Infrastructure Components
The following resources are part of the architecture when provisioned:

| Service | Purpose |
|---|---|
| Route 53 | DNS hosting |
| ACM | TLS certificate management |
| CloudFront | CDN and HTTPS termination |
| S3 | Static site origin |
| API Gateway | Contact form endpoint |
| Lambda | Contact form processing |
| SES | Email delivery |
| CloudWatch | Logging and monitoring |
| SNS | Alarm notifications |
| IAM OIDC | Secure GitHub authentication |

## Security
- Private S3 bucket with Origin Access Control (OAC)
- GitHub OIDC federation
- HTTPS enforced through CloudFront with ACM-managed certificates
- No long-lived AWS access keys

The GitHub deployment role is scoped to the site bucket and CloudFront distribution. Lambda's SES send permission is constrained by the configured sender address; its policy uses a wildcard resource, so this runbook does not characterize it as fully least-privilege.

## Monitoring & Alerting
After the Terraform configuration is manually applied, CloudWatch Logs retain API Gateway and Lambda logs for 14 days. Configured alarms monitor:
- Lambda errors, duration, and throttles
- API Gateway 4XX and 5XX errors

Amazon SNS sends alarm email notifications after its subscription is confirmed. These notifications are not an incident-response or remediation system.


## CI/CD Pipeline
Developer → GitHub → GitHub Actions → Assume AWS Role (OIDC) → Build Astro Site → Upload dist/ to S3 → CloudFront Cache Invalidation

This workflow deploys static site content only; it does not provision infrastructure or deploy Lambda code.

## Lessons Learned
- Implemented CI/CD using GitHub OIDC and IAM roles.
- Designed a serverless architecture to reduce operational overhead.
- Used CloudFront Origin Access Control to secure content delivery.
- Defined CloudWatch monitoring and alerting in local Terraform configuration.
- Used Terraform; its configuration and state are kept outside Git.
- Troubleshot CloudFront, Route 53, ACM, and S3 integration issues during deployment.
