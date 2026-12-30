# Architecture

Electron Vite builds main, preload and renderer separately under out/. Main owns the application lifecycle and window. It denies permission requests, new windows and page navigation. The sandboxed, isolated preload exposes only window.desktop.health(). Main checks the sender window and frame before returning a status. Shared types and channel names define this contract.

React renders the shell. Zustand holds transient page selection. Keep device and provider logic out of components.

## Future boundaries

Main services will own conversation operations behind TypeScript interfaces. Adapters in providers/ will translate Deepgram and Gemini events into domain data. Keep the engine independent of Electron and React so a future authenticated local companion can call the same operations through a separate transport. No network listener is configured.

Keep provider credentials in main using safeStorage and never include them in Vite client variables, responses or logs. Put SQLite and local vector access behind database adapters. Introduce LangChain only when retrieval needs it. Validate new IPC payloads at runtime.
