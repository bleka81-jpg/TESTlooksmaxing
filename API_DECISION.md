# API Decision

Best current approach:

## Free Layer
Use MediaPipe Face Mesh in browser.
Cost: zero.
Purpose:
- landmarks
- geometry proxy
- glasses positioning
- annotation credibility

## Paid Image Layer
Do not generate before payment.

Recommended evaluation order:
1. Replicate
   - fastest for MVP
   - broad model library
   - good for testing
   - weaker consistency depending on model

2. fal.ai
   - fast inference
   - strong for modern diffusion pipelines
   - good up-and-coming option

3. Stability AI
   - stronger control
   - good for production if using structured pipelines

4. OpenAI Image API
   - high quality
   - evaluate for premium packs and edits
   - may be less ideal for exact identity preservation depending on model behavior

Critical requirement:
Identity preservation matters more than beauty.

If the output does not look like the same person, the product fails.
