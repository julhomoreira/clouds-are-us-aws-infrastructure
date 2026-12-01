# Architecture diagrams

Simplified diagrams derived from the CA1 report. Each diagram represents a separate lab.

## Website hosting

```mermaid
flowchart LR
 U[Browser] --> S[Amazon S3 static website]
 U --> E[Ubuntu EC2 / Apache]
```

## High availability

```mermaid
flowchart TD
 U[Browser] --> A[Application Load Balancer]
 A --> T[Target group]
 T --> E[Five EC2 web servers across two Availability Zones]
```

## Auto Scaling

```mermaid
flowchart TD
 U[Browser] --> A[Application Load Balancer]
 A --> T[Target group]
 T --> G[Auto Scaling Group: min 2, desired 2, max 3]
 L[Launch template] --> G
 P[CPU target 50 percent] --> G
```

## VPC peering

```mermaid
flowchart LR
 M[Manufacturing VPC / Ubuntu EC2] <--> P[VPC peering]
 P <--> E[Engineering VPC / Ubuntu EC2]
```

Reciprocal routes and security groups permitted private ICMP and HTTP communication.
