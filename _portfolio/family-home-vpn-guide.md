---
title: "Home VPN for Families: a step-by-step guide for non-experts"
short_title: "Family Home VPN Guide"
summary: "A beginner-friendly guide and scripts for turning a Raspberry Pi into a private VPN gateway, written so that someone who has never used a command line can follow it."
excerpt: "A beginner-friendly guide and set of scripts for turning a Raspberry Pi into a private VPN gateway that family members can use, written so that someone who has never used a command line can follow it."
order: 7
supporting: true
evidence: "Step-by-step checks, troubleshooting guidance and per-person access."
topics: ["Documentation", "Raspberry Pi", "Privacy", "Linux"]
code: "https://github.com/crystalw0810/pi-home-vpn"
collection: portfolio
---

**Code:** [github.com/crystalw0810/pi-home-vpn](https://github.com/crystalw0810/pi-home-vpn)  
**Stack:** Raspberry Pi, Linux, sing-box (VLESS + REALITY), shell and Python, systemd  
**Built with AI assistance**

## The problem

Privacy and secure connectivity tools are usually documented for people who already know networking. Families who would benefit from them, including relatives who are not technical, are left depending on someone else's setup and have no way to understand or repair it.

## What I focused on

This project is about **documentation and onboarding as accessibility**: making a technical system understandable and maintainable by a beginner.

- **One step, one check.** Every step in the guide ends with a "Check:" line that tells the reader exactly what they should see, so they know whether to continue or stop.
- **Plain explanations of trade-offs.** The guide explains why each choice was made (for example, why a fixed address on the router and why only one port is opened) rather than only listing commands.
- **Security-conscious setup.** Secrets are kept out of the guide and out of the repository. Users are added one person at a time, and the scripts avoid ever printing a secret.
- **Optional extras stay optional.** Logging is a separate, optional module that cannot affect whether the VPN runs.
- **An AI-assistant handoff file.** The repository includes instructions that let an AI assistant walk a beginner through the setup at their pace, with strict rules about what it must never print or commit.
- **Per-person access.** Each family member gets their own credentials, so access can be added or removed without disturbing anyone else.

## What I learned

Writing for non-experts means testing every sentence against "what would I do if this step failed?", and designing for recovery as much as for the happy path. The troubleshooting guide came from that question.

## Evidence and next steps

The repository documents an existing Raspberry Pi setup and contains installation scripts, step-by-step checks and a troubleshooting guide. The design has not been formally evaluated with non-technical users. A useful next step would be to observe a beginner completing setup, record where assistance is needed, and revise the guide using the observed failure points.

[Read the onboarding guide]({{ page.code }}/blob/main/docs/01-what-you-need.md) · [Troubleshooting]({{ page.code }}/blob/main/docs/troubleshooting.md)

*Designed and directed by me; implemented with AI coding assistance.*
