![RESILIA — Community and University Climate Resilience Platform](./src/images/Resilia-featured.jpg)

# RESILIA: An AI and Cloud-Based Community–University Platform for Climate Resilience

## Overview

RESILIA is a proposed platform connecting Philippine communities experiencing climate-related challenges with university students, researchers, and academic institutions.

The concept is intended to transform real community concerns into opportunities for thesis, capstone, research, and innovation projects. It emphasizes collaboration across multiple universities and communities while recognizing that successful research and implementation require human participation, institutional support, and further validation.

## Problem Statement

Communities affected by El Niño and La Niña may face drought, water shortages, flooding, agricultural difficulties, and other extreme-weather impacts. Many communities also have limited access to technical expertise, research resources, and academic networks that could help investigate these challenges.

At the same time, students and researchers may struggle to identify community-based problems that are relevant to their studies. RESILIA proposes a shared space for connecting these needs without claiming that every concern will receive a solution or project.

## Purpose and Objectives

RESILIA aims to make community climate concerns more visible to universities and research communities. Its proposed objectives are to:

- Give community representatives a structured way to describe local challenges.
- Help students and researchers discover concerns relevant to their expertise.
- Encourage collaboration among communities, universities, NGOs, and other partners.
- Support the early coordination and monitoring of potential research initiatives.
- Explore how digital tools could contribute to more inclusive climate-resilience research.

## Proposed Technologies

### Artificial Intelligence and Machine Learning

The proposed platform could include an AI-assisted matching system that recommends relevant students, researchers, and universities based on their expertise and the details of a submitted community concern. Any recommendation would require transparent criteria, human review, and community-sensitive safeguards.

AI matching is a planned capability, not a functioning feature of the current frontend prototype. No AI model or inference service is included in this repository.

### Cloud Computing

The proposed system could use cloud infrastructure for hosting, collaboration, project information, and progress monitoring across participating communities and universities. A cloud deployment could also support access from different institutions as the platform grows.

Cloud infrastructure is not currently implemented. This repository contains no cloud provider configuration, production hosting, or backend service.

## How RESILIA Works

The proposed workflow is:

1. **Share a Concern** — Community representatives submit climate-related problems.
2. **Review Together** — Authorized reviewers assess submissions and community consent.
3. **Find Relevant People** — The proposed AI matching system identifies suitable academic expertise.
4. **Build the Work** — Universities and researchers collaborate on potential research projects and monitor progress.

The conceptual flow is:

**Community Problem → RESILIA → AI Matching → University Students/Researchers → Thesis or Capstone Project → Potential Community Implementation**

This flow is aspirational. A project would not automatically produce a successful research outcome or community implementation; those results would depend on participation, evidence, resources, approvals, and local conditions.

## Intended Beneficiaries

- Underserved communities
- Farmers and other residents affected by local climate risks
- University students and researchers
- Universities and academic institutions
- NGOs and partner organizations

## Current Prototype Features

The repository contains a frontend demonstration of four role-based experiences:

### Barangay Representative

Submits and manages community concerns and explores potential research connections.

### Student / Researcher

Explores community challenges, research opportunities, proposals, and related project information.

### University Coordinator

Reviews research-related activities and explores proposals, researchers, and collaboration opportunities.

### Platform Administrator

Reviews prototype records for users, submissions, projects, and platform activity.

Across these roles, the current frontend represents:

- A responsive public landing page and role-selection login experience
- Role-specific dashboard overviews and secondary pages
- Community concern submission and management interfaces
- Research proposal, project, researcher, and collaboration views
- Administrative user and submission management interfaces
- Search and filtering controls
- Interactive cards, tables, status badges, dropdowns, and modals
- Responsive desktop and mobile layouts, including mobile record-card views

Authentication, persistence, AI matching, and collaboration workflows may be simulated for demonstration purposes. The records shown are demonstration data, not live community or institutional data.

## Technology Stack

### Implemented frontend technologies

Verified from the current repository:

- React
- TypeScript
- Vite
- React Router DOM
- CSS with modular stylesheet organization
- Lucide React for interface icons
- Motion for React animation support
- `GradientWaves`, an in-repository visual component used by the landing page

The project does not currently include a backend framework, database client, AI model, cloud SDK, or cloud-provider configuration.

### Proposed future technologies

AI/ML services and cloud infrastructure are part of the proposed system concept only. The repository does not prescribe a specific model, provider, database, or deployment architecture.

## Getting Started

### Prerequisites

- Node.js
- npm
- Git

### Installation

```bash
git clone https://github.com/h0tm4kizn/resilia.git
cd resilia
npm install
```

### Run Locally

```bash
npm run dev
```

Open the local URL displayed by Vite in your browser.

### Production Build

```bash
npm run build
```

### Code Quality

```bash
npm run lint
```

### Workflow and data validation

```bash
npm run test
```

This runs the lightweight workflow-rule assertions and validates seeded proposal, concern, and collaboration relationships.

## Digital Inclusion

The proposed platform should address the digital divide through measures such as:

- Low-data, mobile-friendly interfaces
- SMS notifications
- Barangay-assisted submissions
- NGO and university intermediaries
- Community representatives who can assist residents with submissions

These are proposed inclusion measures, not currently implemented services in this frontend repository.

## Risks and Ethical Safeguards

Potential risks include misleading submissions, incorrect AI matching, abandoned projects, privacy and security concerns, unequal access, and misuse of project resources.

The project proposes the following safeguards as design principles:

- **Privacy and data minimization** — Collect only information necessary for the proposed workflow and limit unnecessary exposure.
- **Informed consent** — Make participation, submission use, and relevant sharing understandable to community members.
- **Fairness** — Consider unequal access, underrepresented communities, and possible bias in recommendations.
- **Transparency** — Explain how submissions and proposed matches are reviewed and used.
- **Accountability** — Assign responsibility for reviewing records, decisions, and reported problems.
- **Human oversight** — Treat AI recommendations as support for review, never as automatic decisions.
- **Community protection** — Avoid exposing sensitive locations, personal information, or vulnerable groups to unnecessary risk.

These are proposed safeguards, not completed security certifications, legal guarantees, or operational controls.

## Prototype Limitations

- The current implementation is frontend-only.
- Dashboards use demonstration data, and browser storage may simulate session or preference persistence.
- Role selection is a demo experience, not production authentication or authorization.
- AI matching and cloud infrastructure are proposed, not implemented.
- Collaboration and project-monitoring workflows are demonstrated interface concepts rather than live services.
- No production backend, real database, cloud deployment, or operational notification service is provided.
- The platform is not currently an operational community service.
- Actual deployment, partnerships, community participation, and implementation require further development, ethical review, and validation.

## Academic Project Context

RESILIA is an academic research prototype exploring how a digital platform could support collaboration between Philippine communities and universities around climate resilience.

It presents a possible interface and research concept for connecting local concerns with academic expertise. The repository does not claim confirmed institutional partnerships, formal endorsements, nationwide deployment, successful interventions, or evaluation results beyond the prototype itself.
