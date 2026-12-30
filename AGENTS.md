# Development instructions

- Implement only the approved phase and avoid unrelated edits.
- Follow docs/ARCHITECTURE.md. Keep strict TypeScript and modular, presentation-independent services.
- Never hardcode credentials or send secrets to the renderer.
- Require explicit consent and visible controls for capture. Keep audio recording off by default.
- Run relevant tests after every implementation. Run typecheck, lint, tests and build before handoff. Smoke-test Electron when possible.
- Report what was actually verified. Never claim untested functionality works.
- Update documentation when architecture changes.
- Do not automatically commit or push.
