# That's MCQ Medical Rendering Engine

Independent stateless GitHub Actions rendering engine for **That's MCQ Bot (`@Thatsmcqbot`)**:

- **Academic Medical Infographic & Case Report Posters (`poster`)**: Multi-section clinical posters with Deep Navy header (`#0B1F3A`), Clinical Timeline, real quantitative charts via **Chart.js**, anatomical vector icons (**Bioicons / SMART Medical Art** style SVGs), optional **Cloudflare Workers AI FLUX.1** medical illustrations, and flawless RTL/LTR Arabic + English medical typography rendered at `2x` Retina DPI via **Playwright Chromium**.
- **Differential Diagnosis & Mindmaps (`mindmap`)**: High-resolution **Mermaid.js** clinical algorithms and structured mindmaps.
- **Anki Medical Flashcards (`anki`)**: Ready-to-import `.apkg` decks built with **`genanki`**.
- **Medical Lecture Audio Podcasts (`podcast`)**: Two-host Arabic + Medical English neural audio explanations generated via **`edge-tts`**.

## Security & Privacy
Workflow dispatches carry only a job UUID and a short-lived one-time HMAC claim token (`::add-mask::`). No user files, API keys, or lecture text are stored in this repository.
