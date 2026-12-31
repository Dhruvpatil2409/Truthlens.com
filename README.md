# Truthlens
Open Preview.html directly for a standalone DOM preview. The actual React entry point is main.js. Open this folder in VS Code with Node 22.12+ or Node 24 installed. Run npm install, then npm run dev. Use npm run build for production and npm test for view tests. Regenerate Preview.html with node preview-builder.js after edits.

design.js contains the five Paper exports converted to element factories. view.js adds behavior and alternate screens. Changes to Paper layer order may require adjusting the paths in view.js.

Text input, counts, local media previews, navigation, session example history, print and theme controls work locally. Results are fixed samples, not analysis. The image example uses a remote Paper asset which can expire or require access. Account actions are demonstrations. Video, history, drawer, settings and dark mode are approximations. No backend, authentication, persistence or AI model is included.
