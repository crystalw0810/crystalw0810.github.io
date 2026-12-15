---
title: "AI Chat Bridge: reaching AI through the app people already use"
short_title: "AI Chat Bridge"
summary: "Lets people who can't or won't install new apps, such as older adults, non-English speakers, and low-tech-confidence users, talk to an AI assistant from the chat app they already use."
excerpt: "An open-source tool that lets people who can't or won't install new apps, such as older adults, people who read mostly in another language, and low-tech-confidence users, talk to an AI assistant from the chat app they already use every day."
order: 1
topics: ["Accessibility", "AI assistants", "Node.js", "Privacy by design"]
code: "https://github.com/crystalw0810/ai-chat-bridge"
collection: portfolio
---

**Code:** [github.com/crystalw0810/ai-chat-bridge](https://github.com/crystalw0810/ai-chat-bridge)  
**Stack:** Node.js, WeChat / WeCom / Discord bot APIs, webhooks  
**Built with AI assistance**

## The problem

AI assistants can help with exactly the things that are hardest for some people: reading an unfamiliar letter, filling in a form, translating a message, understanding a medical instruction. But the people who could benefit most are often the ones least likely to use them. Most AI tools ask users to install a new app, create an account, navigate English-language menus, and type long prompts. For an older adult or someone who is not confident with technology, each of those steps is a reason to give up.

## The idea

Instead of asking people to come to the AI, bring the AI to them. The assistant appears as a contact inside a chat app the person already uses daily. They send a text, a voice message, a photo, or a file, exactly as they would to a family member, and get an answer in the same conversation.

## What I designed

- **No new app and no sign-up for the person.** Setup is one QR-code scan, done together on a call with a helper such as a family member, caregiver, or teacher.
- **Their language.** The system is language-neutral. Any wording the tool adds by itself is configurable, and the assistant's language and tone are set per person.
- **Voice instead of typing.** Voice messages arrive as the transcript the chat app already produced.
- **Gentle failure.** If a reply can't be delivered right away, it is saved and delivered with a short note on the person's next message, rather than disappearing. Long answers get a "still working on it" message instead of silence.
- **Privacy by default.** Every person has their own account, private conversation, and private memory. The tool only listens to people on an explicit allowlist and refuses to start if the list is empty.

## How it works

A small bridge program for each chat platform stays connected and forwards each allowed message to an assistant backend. The backend answers through reply helpers that can send text, images, and files. A supervisor restarts any bridge that stops or silently loses its connection. The repository includes a minimal example backend that keeps a separate memory file per person, and an automated test that checks two people's memories stay separate.

## What I learned and what is next

- Accessibility here is mostly about removing steps, not adding features. The most important design decision was where the assistant lives, not what it can do.
- The riskiest assumptions are human ones: whether people notice a delayed reply, whether voice transcripts are accurate for different accents and dialects, and whether people understand what the assistant can and can't do. The next step is usability testing with the people this is meant for.
- I want to add plain-language, translated onboarding material for the people being helped, and a clear explanation of what is stored and who can see it.

*Designed and directed by me; implemented with AI coding assistance.*
