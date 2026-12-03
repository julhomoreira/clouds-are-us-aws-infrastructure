
# Clouds Are Us — AWS Cloud Infrastructure

Academic cloud infrastructure portfolio developed for Cloud Services (CA1), BSc (Honours) in Computing & IT, CCT College Dublin.

## Overview

Six practical AWS labs and a hybrid cloud research exercise covering website hosting, high availability, scalability, storage redundancy and private networking.

The included static website uses HTML, CSS and JavaScript. The labs represent separate configurations, not a single production deployment.

## Implementations and Results

| Lab | Technologies | Documented Result |
|---|---|---|
| 1. Website Hosting | S3, EC2, Ubuntu, Apache | Static website served using S3 and Apache |
| 2. High Availability | EC2, ALB, Target Groups | Five servers across two Availability Zones; different backend hostnames observed |
| 3. Auto Scaling | VPC, ALB, Launch Template, ASG, Security Groups | Minimum/desired 2, maximum 3; 50% CPU target and 300-second warmup; replacement activity observed |
| 4. Storage Redundancy | Windows Server, EBS, RAID 1 and RAID 5 | Healthy mirrored and parity volumes; test files created |
| 5. Windows Hosting | IIS, EC2, FileZilla, SFTP | Website served through IIS; separate SFTP transfer verified |
| 6. Private Networking | VPC Peering, Route Tables, Security Groups | Private ICMP and HTTP communication between Manufacturing and Engineering VPCs |
| 7. Hybrid Cloud Research | Direct Connect, Site-to-Site VPN, Outposts, Storage Gateway, Systems Manager | Theoretical comparison of hybrid technologies and cloud bursting |

## Technical Skills

- Amazon Web Services (AWS)
- Cloud Computing and Infrastructure
- Amazon EC2 and Amazon S3
- Application Load Balancing
- EC2 Auto Scaling
- Virtual Private Cloud (VPC)
- VPC Peering and Route Tables
- Network Security and Security Groups
- Linux and Windows Server Administration
- Apache and Microsoft IIS
- Amazon EBS and RAID Storage
- Secure File Transfer (SFTP)
- HTML5, CSS3 and JavaScript
- Technical Documentation

## Architecture

See [Architecture Diagrams](docs/architecture.md) for simplified representations of the documented labs.


## Repository Structure

```text
clouds-are-us-aws-infrastructure/
├── README.md
├── .gitignore
├── .gitattributes
├── docs/
│   ├── architecture.md
│   └── AWS_Cloud_Infrastructure_Portfolio_Report.pdf
└── website/
    ├── assets/
    ├── index.html
    ├── company-information.html
    ├── error.html
    ├── script.js
    └── styles.css
```

## Run the Website Locally

Open `website/index.html` in a browser, or run the following command from the repository root:

```bash
python -m http.server 8000 --directory website
```

Visit `http://localhost:8000`.

This previews the static website only; it does not provision AWS resources.


## Technical Report

[View or Download the Full Technical Report (PDF)](docs/AWS_Cloud_Infrastructure_Portfolio_Report.pdf)

The portfolio report includes 23 pages and 36 screenshots documenting AWS implementations, configuration details, testing evidence, results, technical discussions and academic references.

This public portfolio edition has been reviewed and redacted to protect personal information and sensitive cloud infrastructure identifiers while preserving the original technical content and practical evidence.


## Security and Limitations

- Separate ALB and web server security groups and reciprocal peering routes were configured in the relevant labs.
- Public S3 website access was used for the static hosting exercise; production deployments require a separate security review.
- CPU-driven scale-out and live RAID disk-failure recovery were not demonstrated.
- Hybrid cloud technologies were researched, not deployed.
- AWS credentials and private keys must not be committed to this repository.
- Selected personal information and sensitive infrastructure identifiers have been redacted from the public portfolio report.
- The original academic report is maintained separately and is not included in the current repository files.
- AWS resources may no longer be active.
- This repository is an academic learning portfolio, not an automated infrastructure deployment.

## Author

**Julho César Moreira de Oliveira**

BSc (Honours) in Computing & IT

CCT College Dublin — Ireland

Cloud Services | Academic Project | 2026
