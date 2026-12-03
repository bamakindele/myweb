# Changelog

## Unreleased

- Added a contact-form modal, opened from the email icons, and connected the form to the API Gateway, Lambda, and SES email flow.
- Added local Terraform configuration for SNS email notifications and CloudWatch alarms for Lambda errors, duration, throttles, and API Gateway 4XX/5XX responses. These changes are not applied automatically.
- Documented the project architecture, technologies, deployment flow, monitoring, and operational considerations; refreshed the README project tree.
- Documented AWS deployment through GitHub Actions using OIDC, including the ID-qualified repository subject format and subject inspection step.
- Updated `.gitignore` to exclude the Terraform directory and its local files from Git.

### 2.0.0

- Complete rewrite of the template using Astro and Tailwind

### 1.2.2

- Updated dependencies and gulpfile

### 1.2.1

- Updated dependencies and gulpfile
- Added `no-image` optional class for projects without images (see above for
  usage)

### 1.2.0

- Added support for optional "Show More Projects" that hides some projects by
  default if included
- Added optional sections to display certifications, languages, etc.

### 1.1.3

- Added default favicon to be used or changed
- Added `sticky` class to make header fixed
- Updated docs to add image section

### 1.1.2

- Added `no-scroll` class option to header navigation anchor if you want to link
  to external site
- Changed contact form input / textarea colours to be based off `$base-color`
- Changed main background to 100vh so it doesn't overflow if viewport height <
  700px

### 1.1.1

- Made input placeholder text more readable
- Removed timeline line when no JS
- Added some basic styling to timeline when no JS

### 1.1.0

- Fixed menu toggle on mobile devices
- Fixed z-index / scrolling issue with mobile menu
- Mobile menu now closes once a nav element is hit
