FINAL LITE PROMPT 2 — README MICRO-POLISH ONLY

You are working inside the existing SceptreSpan project.

Context:
The app already has Azure/Gemini/Mock parser provider support and a frontend parser provider chip. Do not change app code in this step.

Goal:
Update only README.md so the project looks clear, credible, and public-review ready.

Only edit:

* README.md

Use package.json only to confirm correct install/dev/build commands if needed.

README should include concise sections:

1. Project title:
   SceptreSpan — Governed AI Command Bridge for Edge Systems

2. Problem:
   AI agents can generate powerful operational commands, but direct AI-to-hardware execution creates safety, security, governance, and accountability risks.

3. Solution:
   SceptreSpan turns operator intent into structured commands, validates them through a six-article governance gate, runs them first inside a virtual simulator, records the decision trail, and keeps hardware execution gated.

4. Core pipeline:
   Human Intent → AI Parser → Governance Gate → Simulator → Audit Record → Hardware Adapter Gate

5. Six governance articles:
   Identity, Authority, Time, Results, Errors, Boundaries

6. AI parser modes:

* Azure AI / Azure OpenAI when configured
* Gemini fallback when configured
* Mock parser fallback for demo-safe local use

7. Setup:

* install command
* dev command
* build command
* required/optional environment variables

8. Safety notes:

* no secrets committed
* mock fallback works without keys
* browser demo does not directly control real hardware
* hardware adapter remains gated

9. Quick demo path:

* open app
* continue as guest
* submit a safe LED command
* review parser mode
* review governance verdict
* verify simulator update
* inspect audit record
* try unsafe command if available

Important:

* Do not edit source code.
* Do not create new docs.
* Do not add screenshots.
* Do not over-write the README into a huge document.
* Do not claim incomplete features as finished.
* Keep wording premium, concise, and technical.

Deliverable:
Short report:

* README updated
* commands referenced
* any feature marked as roadmap, if applicable
