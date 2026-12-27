---
title: "AI Chat Bridge"
short_title: "AI Chat Bridge"
summary: "A messaging bridge for people who face language, interface or technical barriers to using AI directly."
excerpt: "Reaching AI through the messaging apps people already use."
order: 1
featured: true
preview: bridge
topics: ["Human-centered AI", "Accessibility", "Node.js"]
evidence: "Configured for a humanities scholar's document workflow in WeChat; automated memory-isolation test."
code: "https://github.com/crystalw0810/ai-chat-bridge"
collection: portfolio
---

<p class="case-meta">Product design &amp; AI-assisted software development · Open-source messaging bridge</p>

How can we make useful AI assistance accessible without asking people to learn another app? AI Chat Bridge connects an AI assistant backend to familiar messaging platforms, so people can ask questions, translate text or request document edits within an existing conversation.

[GitHub repository]({{ page.code }}) · [Design documentation]({{ page.code }}/blob/main/docs/accessibility-design.md) · [Privacy design and limitations]({{ page.code }}/blob/main/docs/privacy-design.md)

## User context

During my [research assistantship with Professor Dachun Liu](/portfolio/ai-assisted-research-workflow/), I helped introduce AI into manuscript revision, research and presentation preparation. After the assistantship, I configured the bridge for Professor Liu so he could send documents and request edits in WeChat.

This experience informed a broader design question: how might AI adoption change if people could use their existing digital habits? I designed the bridge for people who may be older, prefer a language other than English, or lack confidence with unfamiliar interfaces. The faculty workflow is a real use case; broader accessibility outcomes remain to be evaluated.

## Product decisions

<div class="case-table" role="region" aria-label="User barriers and design responses" tabindex="0">
<table>
  <thead><tr><th>User barrier</th><th>Design response</th></tr></thead>
  <tbody>
    <tr><td>Installing another app or creating another account</td><td>Helper-assisted QR setup in a familiar chat app</td></tr>
    <tr><td>Typing long prompts or navigating English menus</td><td>Configurable language and tone; WeChat voice transcripts</td></tr>
    <tr><td>Uncertainty when the assistant stops responding</td><td>Progress notices, reply queues and connection recovery</td></tr>
    <tr><td>Sharing a machine with other users</td><td>Explicit allowlists, separate conversation state and example per-person memory</td></tr>
  </tbody>
</table>
</div>

## System architecture

<figure class="case-figure">
  <div class="project-preview project-preview--diagram" role="img" aria-label="A familiar chat app sends messages to a Node.js bridge; the bridge calls an assistant backend, then delivers replies via platform helpers.">
    <span class="preview-node">WeChat / WeCom / Discord</span><span aria-hidden="true" class="preview-arrow">⇄</span>
    <span class="preview-node preview-node--accent">Node.js bridge</span><span aria-hidden="true" class="preview-arrow">⇄</span>
    <span class="preview-node">Assistant backend</span>
  </div>
  <figcaption>System schematic, not a screenshot. The bridge is model-agnostic; it does not contain an AI model.</figcaption>
</figure>

A platform-specific process turns allowed messages into JSON events and delivers them to a configurable backend over an authenticated webhook. Reply helpers return text, images or files to the chat platform. A supervisor restarts disconnected processes, and delayed WeChat replies are queued when the platform's reply window is unavailable.

I defined the product requirements, directed the implementation with AI coding assistance, and documented the user-facing design and technical trade-offs.

## Testing and limitations

The public repository includes an automated test of message plumbing and memory separation between two users. The platform connections have been exercised manually; the cleaned-up public copy has not been re-run against live chat accounts. WeChat support depends on a changing, non-public protocol and is not an official Tencent product.

The allowlist, per-user state and owner-only file permissions help limit exposure, but they do not guarantee privacy: local attachments and logs are not encrypted at rest, and setup choices affect access. See the repository's [technical limitations]({{ page.code }}#limitations).

## How I would evaluate the design

<div class="case-table" role="region" aria-label="Proposed usability evaluation" tabindex="0">
<table>
  <thead><tr><th>Question</th><th>Proposed measure</th></tr></thead>
  <tbody>
    <tr><td>Can people use AI independently?</td><td>Task completion and requests for help</td></tr>
    <tr><td>Does the familiar interface reduce friction?</td><td>Time on a comparable task and onboarding completion</td></tr>
    <tr><td>Are the responses useful and reliable?</td><td>Document-edit quality, source accuracy and error recognition</td></tr>
    <tr><td>Do different users benefit equally?</td><td>Usability and failure patterns by language and prior technical experience</td></tr>
  </tbody>
</table>
</div>

These are proposed measures, not study results. A future study would compare AI access through different interfaces and investigate the trade-off between ease of use, independent judgment and verification effort.

[Related case: AI-Assisted Research Workflow](/portfolio/ai-assisted-research-workflow/).
