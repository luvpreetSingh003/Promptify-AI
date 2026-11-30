# Promptify AI — AI Image & Video Prompt Generator

## 1. Project Introduction

**Promptify AI** is a responsive web application designed to help creators, students, designers, and filmmakers craft detailed, structured text prompts for generative AI image and video models. Developed as a **NIELIT Academic Project**, the application pairs a solid-color Dark/Light UI with live **OpenRouter API** integration and a curated local sample prompt library.

> **Note:** Promptify AI generates **text prompts** only. It does not directly render or export images or videos; generated prompts are designed to be copied and pasted into AI tools such as Midjourney, Flux, DALL-E, Stable Diffusion, Kling, Runway, Veo, and Sora.

---

## 2. Project Objectives

- Provide a structured, beginner-friendly workflow for writing high-quality AI image and video prompts.
- Demonstrate clean frontend engineering using pure **HTML5**, **CSS3**, and **Vanilla JavaScript** without frontend frameworks.
- Integrate a real LLM API (**OpenRouter Chat Completions**) with transparent status handling, error recovery, and sample fallbacks.
- Implement persistent client-side storage (`localStorage`) for theme preference, API settings, recent prompts, and saved favorites.

---

## 3. Key Features

- **Home & Discovery Hub**: Hero overview, real-time prompt statistics, Trending Prompts (filterable by section & category), Recently Added Prompts, and clickable Popular Prompt Styles.
- **AI Image Prompt Generator**: Configure 16 categories, art style, mood, lighting, camera angle, image quality, aspect ratio, and subject description.
- **AI Video Prompt Generator**: Configure 15 categories, video style, camera movement, lighting, duration, mood, aspect ratio, and scene concept. Generates an 8-part structured prompt (Scene Description, Subject Movement, Camera Movement, Environment, Lighting, Visual Effects, Atmosphere, Ending Scene) compatible with Kling, Runway, Veo, and Sora.
- **Explore Prompt Library**: Live keyword search, media type filter (Image/Video), genre filter, category quick navigation, and sorting (Newest / Most Popular).
- **My Favorites**: Save, inspect, copy, filter, and manage favorite prompts stored in `localStorage`.
- **Dark & Light Theme**: Solid-color Charcoal Dark (default) and Warm Editorial Light themes with CSS variables and persistence across page reloads.
- **OpenRouter Settings & Connection Test**: Save API key, switch AI models or enter custom OpenRouter model IDs, test live API connectivity, and manage local browser data.

---

## 4. Technologies Used

- **HTML5**: Semantic landmarks (`<header>`, `<main>`, `<section>`, `<article>`, `<footer>`), accessible ARIA dialog/tabs, and form validation.
- **CSS3**: CSS Custom Properties (`--bg-main`, `--accent-primary`, etc.), CSS Grid & Flexbox, keyframe transitions, and strict solid-color styling.
- **Vanilla JavaScript (ES Modules)**: Modular state management, Fetch API for OpenRouter requests, Clipboard API, and `localStorage` persistence.
- **OpenRouter API**: Multi-model LLM endpoint (`https://openrouter.ai/api/v1/chat/completions`).

---

## 5. Folder Structure

```text
promptify-ai/
├── index.html          # Main semantic HTML5 structure and 7 page views
├── style.css           # Solid-color Dark/Light theme styles and responsive layouts
├── config.js           # OpenRouter endpoints, dropdown options, and sample prompt library
├── script.js           # Application logic, API calls, filtering, modals, and persistence
├── README.md           # Project documentation
├── package.json        # Local development server configuration (Vite)
└── src/
    └── assets/
        └── images/     # Studio illustration used in the homepage hero section
```

---

## 6. Installation & Running Locally

### Option A: Using Vite Dev Server (Recommended)
1. Install Node.js (v18 or higher).
2. Open a terminal in the project root folder and run:
   ```bash
   npm install
   npm run dev
   ```
3. Open `http://localhost:3000` in your web browser.

### Option B: Using Any Static HTTP Server (e.g. VS Code Live Server or Python)
Because `index.html` loads `script.js` as an ES module (`type="module"`), serve the folder over HTTP rather than opening `file://` directly:
```bash
python3 -m http.server 3000
```
Then visit `http://localhost:3000`.

---

## 7. How to Obtain an OpenRouter API Key

1. Visit [https://openrouter.ai/](https://openrouter.ai/) and sign in or create a free account.
2. Open **Keys** from your account menu ([https://openrouter.ai/keys](https://openrouter.ai/keys)).
3. Click **Create Key**, give it a name (e.g., `Promptify AI Demo`), and copy the generated key starting with `sk-or-v1-...`.
4. Note: OpenRouter provides access to both paid models and free/low-cost tiers depending on your account credits.

---

## 8. How to Configure the API in Promptify AI

1. Open **Settings** from the top navigation bar.
2. Paste your key into the **OpenRouter API Key** input field.
3. Choose an AI model from the dropdown (such as `google/gemini-2.0-flash-001` or `openai/gpt-4o-mini`) or enter a custom model ID.
4. Click **Save Configuration** and then **Test API Connection** to verify the key and selected model.

### Important Security Notice
- Never hardcode a real API key into public source files (`config.js` or `script.js`).
- Browser-side `localStorage` keys are convenient for **personal usage and offline/academic viva demonstrations**, but **are not secure for public multi-user production websites**, because anyone opening DevTools on their own session can inspect requests sent from the browser. For public deployment, route OpenRouter requests through a backend proxy server (Node.js/Express) where the API key stays hidden in server environment variables.

---

## 9. How AI Prompt Generation Works

1. The user selects parameters (category, style, lighting, mood, camera angle/movement, aspect ratio) and writes a short subject or scene description.
2. `script.js` combines these inputs with `APP_CONFIG.SYSTEM_INSTRUCTION` from `config.js`.
3. A `POST` request is sent via `fetch()` to `https://openrouter.ai/api/v1/chat/completions` with the user's Bearer token and chosen model.
4. OpenRouter returns a clean, ready-to-copy prompt string, which is displayed in the output panel, added to Recently Added Prompts, and made available for copying or saving to Favorites.
5. If no API key is configured or a network/rate-limit error occurs, Promptify AI clearly informs the user and offers a **Local Sample Fallback** without falsely claiming local templates are AI-generated.

---

## 10. Limitations

- **Text Prompts Only**: Promptify AI does not render pixel images or video files directly.
- **Browser-Side Storage**: Favorites, recent prompts, and settings are stored in browser `localStorage` and do not sync across different devices.
- **API Dependency for Live Generation**: Original AI prompt generation requires a valid OpenRouter API key and internet connection.

---

## 11. Future Improvements

- Add a lightweight Node.js/Express backend proxy so API keys can be managed securely on the server for public deployments.
- Export and import favorite prompt collections as JSON or Markdown files.
- Add negative-prompt builder controls for Stable Diffusion / ComfyUI workflows.
- Add multi-language prompt translation support.
