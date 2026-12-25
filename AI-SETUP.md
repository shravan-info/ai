# Smart Education AI Chat
Requires Node.js 20+ and an AI provider. The interface uses HTML, CSS and JavaScript.

## Free local option
1. Install Node.js 20+ and Ollama.
2. Run `ollama pull qwen2.5:3b`.
3. Start Ollama (the desktop app or `ollama serve`).
4. In the repository folder run `node server.mjs`.
5. Open http://localhost:3000/ask.html.

Local model performance depends on available RAM and CPU. A smaller model can be selected using OLLAMA_MODEL. Answers may contain mistakes.

## Optional OpenAI API
Set AI_PROVIDER=openai and OPENAI_API_KEY in the server environment before starting Node. OPENAI_MODEL is optional. API usage may cost money. Never put keys in frontend files or commit them.

## Hosting
GitHub Pages serves static files only. The chat needs a running Node backend and an accessible AI provider. This server binds to localhost for local use. Public deployment needs a suitable hosting setup, access controls and usage limits. The browser sends questions to the configured provider through the server. Chat history is kept in the current page session.
