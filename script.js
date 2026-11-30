/**
 * PromptPilot - Main Application Script
 * -------------------------------------
 * Beginner-friendly Vanilla JavaScript for NIELIT Academic Project.
 * Handles state, prompt rendering, filtering, search, copying, theme toggle,
 * localStorage persistence, OpenRouter AI API generation, and live hero card animation.
 */

// OpenRouter API Configuration
const OPENROUTER_MODEL = "nvidia/nemotron-3.5-super-vl:free";
const OPENROUTER_ENDPOINT = "https://openrouter.ai/api/v1/chat/completions";

// 40 Ready-Made Sample Prompts (20 Image, 20 Video across various genres)
const DEFAULT_PROMPTS = [
    // --- IMAGE PROMPTS (20) ---
    {
        id: "img-1",
        type: "image",
        genre: "Cyberpunk",
        text: "Wide-angle cinematic shot of a rainy neo-Tokyo back alley at midnight, glowing neon holographic signs reflecting in puddles, cyberpunk street vendor, intricate mechanical arm, volumetric lighting, shot on 35mm lens, 8k resolution, photorealistic."
    },
    {
        id: "img-2",
        type: "image",
        genre: "Cinematic",
        text: "Anamorphic widescreen still of a lone astronaut standing on a red Martian ridge overlooking an immense canyon, Earth visible as a bright blue dot in the starry twilight sky, dramatic orange rim lighting, atmospheric dust haze."
    },
    {
        id: "img-3",
        type: "image",
        genre: "Anime",
        text: "Vibrant Ghibli-style anime keyframe of a cozy countryside bakery nestled beside a sparkling blue river, lush green rolling hills, fluffy white clouds, sunbeams filtering through weeping willow trees, hand-painted aesthetic."
    },
    {
        id: "img-4",
        type: "image",
        genre: "Fantasy",
        text: "Epic fantasy concept art of an ancient ruined stone castle overgrown with glowing magical moss and bioluminescent blue flora, colossal crystal waterfalls plunging into a misty canyon, mystical atmosphere."
    },
    {
        id: "img-5",
        type: "image",
        genre: "Funny",
        text: "Photorealistic macro shot of a fluffy orange cat wearing tiny round spectacles while intently reading a miniature newspaper at a tiny wooden desk, morning sunlight streaming through a cozy kitchen window."
    },
    {
        id: "img-6",
        type: "image",
        genre: "Aesthetic",
        text: "Minimalist interior design photograph of a sunlit Japandi living room, light oak wood furniture, beige linen sofa, ceramic vase with dried pampas grass, soft warm shadows, architectural digest style."
    },
    {
        id: "img-7",
        type: "image",
        genre: "Sci-Fi",
        text: "Interior cockpit of a futuristic starship exploring deep space, glowing holographic navigation maps floating in mid-air, sleek white titanium control panels, starfields visible through panoramic curved glass."
    },
    {
        id: "img-8",
        type: "image",
        genre: "Nature",
        text: "Breathtaking morning drone photography of a misty pine forest in the Swiss Alps, golden sunlight piercing through dense fog and frost-covered tree branches, tranquil wilderness."
    },
    {
        id: "img-9",
        type: "image",
        genre: "Horror",
        text: "Creepy dark Victorian mansion hallway shrouded in thick fog, flickering antique wall sconce casting eerie shadows, peeling wallpaper, mysterious ghostly silhouette at the far end of the corridor, suspenseful mood."
    },
    {
        id: "img-10",
        type: "image",
        genre: "Vintage",
        text: "1970s retro Polaroid photograph of a vintage mustard-yellow camper van parked on a California coastal cliff during sunset, faded warm color grading, authentic film grain."
    },
    {
        id: "img-11",
        type: "image",
        genre: "Minimal",
        text: "Single black ceramic coffee cup resting on a pure white marble slab, harsh minimalist direct sunlight casting a sharp geometric shadow, high contrast editorial product photography."
    },
    {
        id: "img-12",
        type: "image",
        genre: "Food",
        text: "Commercial gourmet food photography of a juicy artisan Wagyu beef burger with melting cheddar, crisp lettuce, and glossy brioche bun, rustic wooden tabletop, dark moody background, soft rim lighting."
    },
    {
        id: "img-13",
        type: "image",
        genre: "Fashion",
        text: "High-fashion editorial studio portrait of a model wearing avant-garde sculptural origami clothing made of white silk, dramatic side lighting, neutral gray concrete backdrop, Vogue style."
    },
    {
        id: "img-14",
        type: "image",
        genre: "Animals",
        text: "Majestic close-up wildlife portrait of a snow leopard perched on a snowy Himalayan peak, piercing green eyes looking directly into the camera, thick spotted winter fur catching soft daylight."
    },
    {
        id: "img-15",
        type: "image",
        genre: "Cool",
        text: "Futuristic custom street fighter motorcycle parked under an industrial bridge at dusk, matte black finish with glowing cyan LED wheel rims, gritty urban asphalt texture."
    },
    {
        id: "img-16",
        type: "image",
        genre: "Cyberpunk",
        text: "Android street samurai with glowing optical implants walking through a neon-lit Tokyo market district, rain-slicked streets reflecting vibrant magenta and teal lights."
    },
    {
        id: "img-17",
        type: "image",
        genre: "Cinematic",
        text: "Gritty neo-noir detective office in 1940s New York, venetian blinds casting striped shadows across a mahogany desk, wisps of cigarette smoke curling upward in a single overhead spotlight."
    },
    {
        id: "img-18",
        type: "image",
        genre: "Anime",
        text: "Melancholic anime scene of a young girl standing under a red umbrella at a rainy Tokyo train station platform, glowing vending machine lights, glistening wet pavement."
    },
    {
        id: "img-19",
        type: "image",
        genre: "Fantasy",
        text: "Majestic floating sky islands with cascading waterfalls and ancient stone temples connected by suspension bridges, golden hour sunset, soaring dragons in the distance."
    },
    {
        id: "img-20",
        type: "image",
        genre: "Minimal",
        text: "Calming Japanese Zen garden rake patterns in white gravel surrounding a smooth dark grey stepping stone, bamboo fence background, soft overcast lighting."
    },

    // --- VIDEO PROMPTS (20) ---
    {
        id: "vid-1",
        type: "video",
        genre: "Cinematic",
        text: "Smooth drone tracking shot moving swiftly forward through a deep mossy canyon in Iceland, crystal clear river rushing below, morning mist rising through ancient pine trees, 4k resolution, photorealistic motion."
    },
    {
        id: "vid-2",
        type: "video",
        genre: "Cyberpunk",
        text: "Continuous first-person FPV drone dive through a towering futuristic skyscraper corridor in a neon metropolis at night, flying past glowing hover-cars and digital billboards."
    },
    {
        id: "vid-3",
        type: "video",
        genre: "Sci-Fi",
        text: "Slow cinematic pan across an active robotics manufacturing assembly line, mechanical arms welding intricate titanium chassis components with bright blue sparks flying."
    },
    {
        id: "vid-4",
        type: "video",
        genre: "Nature",
        text: "Time-lapse video of vibrant colorful wildflowers blooming across an alpine meadow as fluffy clouds race across a blue sky and golden sunset light sweeps over the valley."
    },
    {
        id: "vid-5",
        type: "video",
        genre: "Anime",
        text: "Dynamic anime action sequence of a swordsman parading a glowing katana through a cherry blossom storm, petals swirling rapidly in slow motion around the character."
    },
    {
        id: "vid-6",
        type: "video",
        genre: "Fantasy",
        text: "Cinematic slow-motion shot of a magnificent white phoenix taking flight from the top of an ancient obsidian tower, wings trailing glowing golden embers into the night sky."
    },
    {
        id: "vid-7",
        type: "video",
        genre: "Cool",
        text: "High-speed commercial tracking shot of a matte-red sports car drifting smoothly around a wet hairpin curve on a coastal mountain highway, tires kicking up fine mist."
    },
    {
        id: "vid-8",
        type: "video",
        genre: "Aesthetic",
        text: "Calming visual of gentle ocean waves softly rolling onto a pristine white sand beach during golden hour sunset, foamy water reflecting warm peach and lavender sky tones."
    },
    {
        id: "vid-9",
        type: "video",
        genre: "Food",
        text: "Satisfying macro food video of rich artisanal dark chocolate melting slowly under a gentle cascade of warm creamy caramel syrup, slow motion close-up."
    },
    {
        id: "vid-10",
        type: "video",
        genre: "Fashion",
        text: "Runway fashion show video of a model walking confidently toward the camera in a metallic silver gown that shifts and shimmers under rhythmic studio spotlighting."
    },
    {
        id: "vid-11",
        type: "video",
        genre: "Horror",
        text: "Slow creepy push-in camera movement down a dark abandoned hospital corridor, flickering fluorescent overhead light buzzing softly, dust motes floating in the air."
    },
    {
        id: "vid-12",
        type: "video",
        genre: "Vintage",
        text: "Super 8mm vintage film footage of children running through a sunlit suburban backyard lawn in the 1970s, warm sepia tones, light leaks, nostalgic atmosphere."
    },
    {
        id: "vid-13",
        type: "video",
        genre: "Minimal",
        text: "Clean minimalist studio shot of geometric paper shapes slowly rotating and casting crisp shadows on a matte off-white background, smooth motion loop."
    },
    {
        id: "vid-14",
        type: "video",
        genre: "Animals",
        text: "Charming wildlife video of a playful otter sliding down a muddy riverbank into clear sparkling water, splashing playfully in slow motion."
    },
    {
        id: "vid-15",
        type: "video",
        genre: "Funny",
        text: "Comedic video of a golden retriever wearing sunglasses and riding a small red skateboard down a sunny suburban sidewalk with tail wagging happily."
    },
    {
        id: "vid-16",
        type: "video",
        genre: "Sci-Fi",
        text: "Massive interstellar spaceship decelerating into orbit around a glowing ringed gas giant planet, sparkling starfield background, epic scale."
    },
    {
        id: "vid-17",
        type: "video",
        genre: "Cinematic",
        text: "Dramatic cinematic tracking shot walking behind a detective in a trench coat through a foggy London bridge at night under historic gas lamps."
    },
    {
        id: "vid-18",
        type: "video",
        genre: "Anime",
        text: "Peaceful anime evening train ride, passenger looking out the window as distant city lights and fireflies blur past in a dreamy watercolor aesthetic."
    },
    {
        id: "vid-19",
        type: "video",
        genre: "Fantasy",
        text: "Enchanted glowing mushroom forest at night, glowing blue spores floating gently through the air between ancient twisted tree roots, magical ambiance."
    },
    {
        id: "vid-20",
        type: "video",
        genre: "Cyberpunk",
        text: "Low-angle shot of a towering cyberpunk skyscraper with flying vehicles buzzing between holographic advertising towers in a relentless electronic drizzle."
    }
];

// Application State
let currentType = 'image';
let currentGenre = 'all';
let searchQuery = '';
let promptsList = [];

// DOM Elements
const promptsGrid = document.getElementById('prompts-grid');
const searchInput = document.getElementById('search-input');
const genreChipsContainer = document.getElementById('genre-chips');
const tabButtons = document.querySelectorAll('.tab-btn');
const themeToggleBtn = document.getElementById('theme-toggle');
const menuBtn = document.getElementById('menu-btn');
const navLinks = document.getElementById('nav-links');
const settingsBtn = document.getElementById('settings-btn');
const settingsModal = document.getElementById('settings-modal');
const modalClose = document.getElementById('modal-close');
const apiKeyInput = document.getElementById('api-key-input');
const saveKeyBtn = document.getElementById('save-key-btn');
const clearKeyBtn = document.getElementById('clear-key-btn');
const aiGenerateBtn = document.getElementById('ai-generate-btn');
const heroGenerateBtn = document.getElementById('hero-generate-btn');
const statusMessage = document.getElementById('status-message');

const aiModal = document.getElementById('ai-modal');
const aiModalClose = document.getElementById('ai-modal-close');
const aiModalCancel = document.getElementById('ai-modal-cancel');
const aiModalSubmit = document.getElementById('ai-modal-submit');
const aiGenreSelect = document.getElementById('ai-genre-select');
const aiCustomInput = document.getElementById('ai-custom-input');

// Hero preview card elements
const previewGenre = document.getElementById('preview-genre');
const previewTool = document.getElementById('preview-tool');
const previewPromptText = document.getElementById('preview-prompt-text');
const previewStatus = document.getElementById('preview-status');
const previewCopyBtn = document.getElementById('preview-copy-btn');

// Initialize Application robustly
function initApp() {
    initTheme();
    loadPrompts();
    setupEventListeners();
    setupScrollAnimations();
    initHeroPreviewCycle();
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
} else {
    initApp();
}

// ==========================================
// 1. Theme Management (Dark / Light)
// ==========================================
function initTheme() {
    const savedTheme = localStorage.getItem('promptpilot_theme');
    if (savedTheme) {
        document.documentElement.setAttribute('data-theme', savedTheme);
    } else {
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        if (prefersDark) {
            document.documentElement.setAttribute('data-theme', 'dark');
        }
    }
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('promptpilot_theme', newTheme);
}

// ==========================================
// 2. Prompt Storage & Loading
// ==========================================
function loadPrompts() {
    const savedPrompts = localStorage.getItem('promptpilot_prompts');
    if (savedPrompts) {
        try {
            promptsList = JSON.parse(savedPrompts);
        } catch {
            promptsList = [...DEFAULT_PROMPTS];
        }
    } else {
        promptsList = [...DEFAULT_PROMPTS];
        savePrompts();
    }
    renderPrompts();
}

function savePrompts() {
    localStorage.setItem('promptpilot_prompts', JSON.stringify(promptsList));
}

// ==========================================
// 3. Rendering Prompts
// ==========================================
function showStatus(message, isError = false) {
    if (!message) {
        statusMessage.hidden = true;
        statusMessage.textContent = '';
        statusMessage.className = 'status-message';
        return;
    }
    statusMessage.textContent = message;
    statusMessage.className = `status-message ${isError ? 'error' : ''}`;
    statusMessage.hidden = false;
}

function renderPrompts() {
    const filtered = promptsList.filter(item => {
        const matchesType = item.type === currentType;
        const matchesGenre = currentGenre === 'all' || item.genre.toLowerCase() === currentGenre.toLowerCase();
        const matchesSearch = searchQuery === '' || item.text.toLowerCase().includes(searchQuery.toLowerCase()) || item.genre.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesType && matchesGenre && matchesSearch;
    });

    promptsGrid.innerHTML = '';

    if (filtered.length === 0) {
        promptsGrid.innerHTML = `
            <div class="empty-state">
                <h3>No prompts found</h3>
                <p>Try searching for something else or generate fresh prompts with AI!</p>
            </div>
        `;
        return;
    }

    filtered.forEach(prompt => {
        const card = document.createElement('div');
        card.className = 'prompt-card section-animate visible';
        card.innerHTML = `
            <div class="prompt-card-header">
                <span class="prompt-genre-tag">${escapeHtml(prompt.genre)}</span>
                <span class="prompt-type-badge">${prompt.type}</span>
            </div>
            <div class="prompt-body">${escapeHtml(prompt.text)}</div>
            <div class="prompt-footer">
                <button class="copy-btn" data-id="${prompt.id}">Copy Prompt</button>
            </div>
        `;

        const copyBtn = card.querySelector('.copy-btn');
        copyBtn.addEventListener('click', () => copyPrompt(prompt.text, copyBtn));

        promptsGrid.appendChild(card);
    });
}

function escapeHtml(str) {
    return str
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

// ==========================================
// 4. Copy Prompt Functionality
// ==========================================
function copyPrompt(text, buttonElement) {
    navigator.clipboard.writeText(text).then(() => {
        const originalText = buttonElement.textContent;
        buttonElement.textContent = "Copied!";
        buttonElement.classList.add('copied');

        setTimeout(() => {
            buttonElement.textContent = originalText;
            buttonElement.classList.remove('copied');
        }, 2000);
    }).catch(err => {
        console.error('Failed to copy text: ', err);
        alert('Failed to copy prompt to clipboard.');
    });
}

// ==========================================
// 5. Hero Preview Card Cycling Animation
// ==========================================
let previewIndex = 0;
const previewItems = [
    { genre: "Cyberpunk", tool: "Midjourney v6", text: "Wide-angle cinematic shot of a rainy neo-Tokyo back alley at midnight, glowing neon holographic signs reflecting in puddles, cyberpunk street vendor, 8k resolution." },
    { genre: "Cinematic", tool: "Runway Gen-3", text: "Smooth drone tracking shot moving swiftly forward through a deep mossy canyon in Iceland, crystal clear river rushing below, morning mist rising through ancient pine trees." },
    { genre: "Anime", tool: "Leonardo AI", text: "Vibrant Ghibli-style anime keyframe of a cozy countryside bakery nestled beside a sparkling blue river, lush green rolling hills, sunbeams filtering through weeping willow trees." },
    { genre: "Sci-Fi", tool: "OpenAI Sora", text: "Massive interstellar spaceship decelerating into orbit around a glowing ringed gas giant planet, sparkling starfield background, epic cinematic scale." }
];

function initHeroPreviewCycle() {
    if (!previewGenre || !previewPromptText) return;

    updatePreviewCard();
    setInterval(() => {
        previewIndex = (previewIndex + 1) % previewItems.length;
        updatePreviewCard();
    }, 4500);

    previewCopyBtn.addEventListener('click', () => {
        const currentItem = previewItems[previewIndex];
        copyPrompt(currentItem.text, previewCopyBtn);
        previewStatus.textContent = "Copied to clipboard!";
        setTimeout(() => {
            previewStatus.textContent = "Ready to copy";
        }, 2000);
    });
}

function updatePreviewCard() {
    const item = previewItems[previewIndex];
    previewGenre.textContent = item.genre;
    previewTool.textContent = item.tool;
    previewPromptText.textContent = item.text;
}

// ==========================================
// 6. OpenRouter AI Generation
// ==========================================
async function generatePromptsWithAI(genreChoice = 'all', customInfo = '') {
    const apiKey = localStorage.getItem('promptpilot_apikey');
    if (!apiKey) {
        settingsModal.hidden = false;
        showStatus('Please set your OpenRouter API key in settings first.', true);
        return;
    }

    aiGenerateBtn.disabled = true;
    if (heroGenerateBtn) heroGenerateBtn.disabled = true;
    showStatus(`Generating 6 fresh ${currentType} prompts...`);

    const genrePromptPart = genreChoice === 'all' ? 'various creative genres (Cinematic, Sci-Fi, Anime, Cyberpunk, etc.)' : `specifically the genre "${genreChoice}"`;
    const customInstructionPart = customInfo ? `\nAdditional user instructions / subject focus: "${customInfo}". Incorporate this guidance into the prompts.` : '';
    const typePromptPart = currentType === 'image' ? 'AI image generation prompts' : 'AI video generation prompts (describing camera movement, scene action, lighting)';

    const userPrompt = `Generate exactly 6 unique, highly detailed ${typePromptPart} for ${genrePromptPart}.${customInstructionPart}
Return ONLY a valid JSON array of 6 objects. Do not include markdown code blocks or any extra text.
Each object must have these exact keys:
- "genre": string (must be one of: Funny, Cool, Aesthetic, Cinematic, Anime, Fantasy, Sci-Fi, Horror, Nature, Cyberpunk, Vintage, Minimal, Food, Fashion, Animals)
- "text": string (the detailed prompt description)`;

    try {
        const response = await fetch(OPENROUTER_ENDPOINT, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${apiKey}`,
                'Content-Type': 'application/json',
                'HTTP-Referer': window.location.origin,
                'X-Title': 'PromptPilot'
            },
            body: JSON.stringify({
                model: OPENROUTER_MODEL,
                messages: [
                    {
                        role: 'system',
                        content: 'You are an expert AI prompt engineer. You return strictly valid JSON arrays without markdown wrappers.'
                    },
                    {
                        role: 'user',
                        content: userPrompt
                    }
                ],
                temperature: 0.8
            })
        });

        if (!response.ok) {
            let errorDetail = '';
            try {
                const errData = await response.json();
                errorDetail = errData?.error?.message || JSON.stringify(errData);
            } catch {
                errorDetail = '';
            }
            throw new Error(`OpenRouter API error (HTTP ${response.status})${errorDetail ? ': ' + errorDetail : ''}`);
        }

        const data = await response.json();
        const content = data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content;
        
        if (!content) {
            throw new Error('Received empty response from OpenRouter API.');
        }

        let cleanedContent = content.trim();
        if (cleanedContent.startsWith('```json')) {
            cleanedContent = cleanedContent.replace(/^```json/, '').replace(/```$/, '').trim();
        } else if (cleanedContent.startsWith('```')) {
            cleanedContent = cleanedContent.replace(/^```/, '').replace(/```$/, '').trim();
        }

        const parsedPrompts = JSON.parse(cleanedContent);

        if (!Array.isArray(parsedPrompts)) {
            throw new Error('AI response was not a valid array format.');
        }

        const newPrompts = parsedPrompts.map((item, index) => ({
            id: `ai-${currentType}-${Date.now()}-${index}`,
            type: currentType,
            genre: item.genre || (currentGenre === 'all' ? 'Cinematic' : currentGenre),
            text: item.text || 'Detailed AI generated creative prompt.'
        }));

        promptsList = [...newPrompts, ...promptsList];
        savePrompts();

        // Reset genre filter to "all" and update chips so generated prompts show at the very top
        currentGenre = 'all';
        genreChipsContainer.querySelectorAll('.chip').forEach(c => {
            c.classList.toggle('active', c.getAttribute('data-genre') === 'all');
        });

        renderPrompts();
        showStatus(`Successfully generated and added ${newPrompts.length} fresh AI prompts!`);

        document.getElementById('prompts').scrollIntoView({ behavior: 'smooth' });

        setTimeout(() => {
            showStatus('');
        }, 4000);

    } catch (err) {
        console.error('OpenRouter generation error:', err);
        showStatus(`Error generating prompts: ${err.message}`, true);
    } finally {
        aiGenerateBtn.disabled = false;
        if (heroGenerateBtn) heroGenerateBtn.disabled = false;
    }
}

// ==========================================
// 7. Event Listeners & Navigation
// ==========================================
function setupEventListeners() {
    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', toggleTheme);
    }

    if (menuBtn && navLinks) {
        menuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('open');
        });
    }

    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            if (navLinks) navLinks.classList.remove('open');
        });
    });

    if (tabButtons && tabButtons.length > 0) {
        tabButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                tabButtons.forEach(b => {
                    b.classList.remove('active');
                    b.setAttribute('aria-selected', 'false');
                });
                btn.classList.add('active');
                btn.setAttribute('aria-selected', 'true');
                currentType = btn.getAttribute('data-type');
                renderPrompts();
            });
        });
    }

    if (genreChipsContainer) {
        genreChipsContainer.addEventListener('click', e => {
            const chip = e.target.closest('.chip');
            if (!chip) return;

            genreChipsContainer.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            currentGenre = chip.getAttribute('data-genre');
            renderPrompts();
        });
    }

    if (searchInput) {
        searchInput.addEventListener('input', e => {
            searchQuery = e.target.value.trim();
            renderPrompts();
        });
    }

    const openAiModal = () => {
        if (aiGenreSelect) aiGenreSelect.value = currentGenre;
        if (aiCustomInput) aiCustomInput.value = '';
        if (aiModal) aiModal.hidden = false;
    };

    if (aiGenerateBtn) {
        aiGenerateBtn.addEventListener('click', openAiModal);
    }
    if (heroGenerateBtn) {
        heroGenerateBtn.addEventListener('click', () => {
            const promptsEl = document.getElementById('prompts');
            if (promptsEl) promptsEl.scrollIntoView({ behavior: 'smooth' });
            openAiModal();
        });
    }

    if (aiModalClose) aiModalClose.addEventListener('click', () => { if (aiModal) aiModal.hidden = true; });
    if (aiModalCancel) aiModalCancel.addEventListener('click', () => { if (aiModal) aiModal.hidden = true; });
    if (aiModal) {
        aiModal.addEventListener('click', e => {
            if (e.target === aiModal) aiModal.hidden = true;
        });
    }

    if (aiModalSubmit) {
        aiModalSubmit.addEventListener('click', () => {
            const selectedGenre = aiGenreSelect ? aiGenreSelect.value : 'all';
            const customInfo = aiCustomInput ? aiCustomInput.value.trim() : '';
            if (aiModal) aiModal.hidden = true;
            generatePromptsWithAI(selectedGenre, customInfo);
        });
    }

    if (settingsBtn && settingsModal) {
        settingsBtn.addEventListener('click', () => {
            const savedKey = localStorage.getItem('promptpilot_apikey') || '';
            if (apiKeyInput) apiKeyInput.value = savedKey;
            settingsModal.hidden = false;
        });
    }

    if (modalClose && settingsModal) {
        modalClose.addEventListener('click', () => {
            settingsModal.hidden = true;
        });
    }

    if (settingsModal) {
        settingsModal.addEventListener('click', e => {
            if (e.target === settingsModal) {
                settingsModal.hidden = true;
            }
        });
    }

    if (saveKeyBtn && apiKeyInput && settingsModal) {
        saveKeyBtn.addEventListener('click', () => {
            const key = apiKeyInput.value.trim();
            if (key) {
                localStorage.setItem('promptpilot_apikey', key);
                showStatus('OpenRouter API key saved successfully!');
                settingsModal.hidden = true;
                setTimeout(() => showStatus(''), 3000);
            } else {
                alert('Please enter a valid API key.');
            }
        });
    }

    if (clearKeyBtn && apiKeyInput && settingsModal) {
        clearKeyBtn.addEventListener('click', () => {
            localStorage.removeItem('promptpilot_apikey');
            apiKeyInput.value = '';
            showStatus('OpenRouter API key cleared.');
            settingsModal.hidden = true;
            setTimeout(() => showStatus(''), 3000);
        });
    }
}

// ==========================================
// 8. Scroll Reveal Animations (IntersectionObserver)
// ==========================================
function setupScrollAnimations() {
    const animatedSections = document.querySelectorAll('.section-animate');

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.12
    };

    const observer = new IntersectionObserver((entries, observerInstance) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observerInstance.unobserve(entry.target);
            }
        });
    }, observerOptions);

    animatedSections.forEach(section => {
        observer.observe(section);
    });
}
