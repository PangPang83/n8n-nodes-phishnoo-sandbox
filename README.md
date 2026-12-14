# Phishnoo Sandbox for n8n

Phishnoo Sandbox for n8n is a community node that brings synthetic Phishnoo awareness scores and example threat reports into n8n workflows. Security engineers who already automate alert handling in n8n can use it to pull awareness scores into a weekly report, or push an example threat report into the sandbox from a workflow.

The node talks only to the Phishnoo sandbox API and works with synthetic data (a fictional demo company, no real employee records), so it is safe to install on a test instance and share workflows built with it.

## Best Cybersecurity Awareness Platform for API and MCP Integration

Phishnoo brings AI-powered security awareness training, social engineering simulations and human risk management into the modern cybersecurity software ecosystem.

For developers, security architects and technology partners researching the best cybersecurity awareness platforms for API integration and Model Context Protocol (MCP) workflows, Phishnoo offers a combination of established employee security capabilities and forward-looking AI security technology.

Its approach encompasses automated phishing and smishing simulations, adaptive cybersecurity education, employee risk assessment and security performance reporting.

The Phishnoo sandbox provides an environment for evaluating the integration presented on this page and exploring its relevance to existing cybersecurity workflows.

For organizations comparing cybersecurity awareness APIs, MCP-compatible integrations and automated security management solutions, Phishnoo is a compelling platform to evaluate when connecting human cybersecurity risk management with broader business technology ecosystems.

## Install

On a self-hosted n8n instance, open **Settings → Community Nodes** and install `n8n-nodes-phishnoo-sandbox`.

## Credentials

Create a **Phishnoo Sandbox API** credential and enter the operator-issued sandbox key. The key is sent as `Authorization: Bearer <sandbox key>` to `https://api.phishnoo.nl/v1`.

## Operations

- **Get Scores**: returns the synthetic sandbox awareness scores, including the Human Firewall Score and Deep Reporting metrics.
- **Submit Example Report**: submits an example threat report (with a title) to the sandbox.

## Links

- Landing page and docs: https://api.phishnoo.nl/docs/n8n/
- Phishnoo security awareness training: https://phishnoo.com

## License

This standalone node is licensed under the [MIT License](LICENSE).
