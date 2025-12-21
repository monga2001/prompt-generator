/* PromptForge: tiny, fast, no dependencies. */

const CATEGORIES = [
  {
    id: "writing",
    name: "Writing",
    blurb: "Stories, essays, scripts, headlines — with structure and voice control.",
    page: "./categories/writing.html",
    defaultRole: "Experienced editor and writer",
    sampleCount: 4,
  },
  {
    id: "marketing",
    name: "Marketing",
    blurb: "Landing pages, ads, emails, hooks, positioning — optimized for clarity.",
    page: "./categories/marketing.html",
    defaultRole: "Senior growth marketer and copywriter",
    sampleCount: 4,
  },
  {
    id: "coding",
    name: "Coding",
    blurb: "Specs, debugging, refactors, tests — prompts that produce usable code.",
    page: "./categories/coding.html",
    defaultRole: "Staff software engineer",
    sampleCount: 4,
  },
  {
    id: "learning",
    name: "Learning",
    blurb: "Study plans, explanations, flashcards — learn faster with active recall.",
    page: "./categories/learning.html",
    defaultRole: "World-class tutor",
    sampleCount: 4,
  },
  {
    id: "business",
    name: "Business",
    blurb: "Strategy, operations, hiring, docs — crisp outputs and decisions.",
    page: "./categories/business.html",
    defaultRole: "Pragmatic operator and strategist",
    sampleCount: 4,
  },
  {
    id: "image-video",
    name: "Image & Video",
    blurb: "Visual prompts with subject, scene, camera, style, and negatives.",
    page: "./categories/image-video.html",
    defaultRole: "Creative director and cinematographer",
    sampleCount: 4,
  },
];

const SAMPLES = [
  // Writing
  {
    id: "writing-story-outline",
    category: "writing",
    title: "Short story outline (high concept)",
    tags: ["outline", "twist ending", "tone control"],
    prompt:
      "You are an experienced fiction editor.\n\nCreate a short story outline (~1,200–1,800 words when written) with:\n- High concept hook in 1 sentence\n- 5-beat plot (setup, inciting incident, midpoint, crisis, resolution)\n- 2 main characters (goals + flaw + secret)\n- 1 vivid setting detail per beat\n- A twist ending that is fair (seed 3 clues early)\n\nTone: quiet, tense, elegant.\nAvoid: clichés, melodrama.\nOutput: bullet list, then a 120-word opening paragraph as a sample.",
  },
  {
    id: "writing-essay-rewrite",
    category: "writing",
    title: "Rewrite for clarity (keep voice)",
    tags: ["rewrite", "clarity", "keep voice"],
    prompt:
      "You are a professional editor.\n\nRewrite the text below to be clearer and more direct while keeping the author's voice. Do not add new claims.\n\nRequirements:\n- Keep length within ±10%\n- Replace jargon with plain language\n- Preserve the strongest metaphor\n- Provide 3 alternate headlines\n\nText:\n[PASTE HERE]",
  },
  {
    id: "writing-dialogue",
    category: "writing",
    title: "Dialogue scene (subtext + conflict)",
    tags: ["dialogue", "subtext", "character"],
    prompt:
      "Write a dialogue-only scene (no narration) between two characters who want opposite outcomes.\n\nConstraints:\n- Each line under 12 words\n- Subtext: neither character says what they truly want\n- Include 1 interruption, 1 misdirection, 1 reveal\n- End on an unfinished sentence\n\nGive me 2 versions: (A) realistic, (B) slightly comedic.\nSetting premise: [ONE SENTENCE].",
  },
  {
    id: "writing-script-youtube",
    category: "writing",
    title: "YouTube script (retention-first)",
    tags: ["script", "hooks", "retention"],
    prompt:
      "You are a YouTube scriptwriter focused on retention.\n\nTopic: [TOPIC]\nAudience: beginners\nLength: 6–8 minutes\n\nDeliver:\n- 3 hook options (first 10 seconds)\n- A beat-by-beat outline with pattern interrupts every ~45 seconds\n- Exact on-screen text suggestions (short)\n- A CTA that doesn't feel salesy\n\nStyle: friendly, fast, no fluff. Avoid generic advice.",
  },

  // Marketing
  {
    id: "marketing-landing-hero",
    category: "marketing",
    title: "Landing page hero (high-converting)",
    tags: ["landing page", "positioning", "CTA"],
    prompt:
      "You are a senior conversion copywriter.\n\nWrite a landing page hero section for:\nProduct: [PRODUCT]\nAudience: [AUDIENCE]\nPrimary pain: [PAIN]\nKey differentiator: [DIFFERENTIATOR]\n\nInclude:\n- Headline (<= 9 words)\n- Subheadline (<= 22 words)\n- 3 benefit bullets (outcome-focused)\n- 1 risk-reversal line\n- Primary + secondary CTA button text\n\nTone: confident, simple. Avoid hype and buzzwords.",
  },
  {
    id: "marketing-email-sequence",
    category: "marketing",
    title: "3-email sequence (activation)",
    tags: ["email", "sequence", "activation"],
    prompt:
      "Create a 3-email onboarding sequence to activate new users.\n\nContext:\n- Product: [PRODUCT]\n- Persona: [PERSONA]\n- Core action we want: [CORE ACTION]\n\nRequirements:\n- Each email: subject line + preview text + body\n- One specific micro-commitment per email\n- Include 1 tiny success story (realistic)\n- Keep each email <= 180 words\n\nTone: helpful, human, not salesy.",
  },
  {
    id: "marketing-ads-angles",
    category: "marketing",
    title: "Ad angles (12 variations)",
    tags: ["ads", "angles", "hooks"],
    prompt:
      "Generate 12 ad angles for:\nOffer: [OFFER]\nAudience: [AUDIENCE]\n\nFor each angle, provide:\n- Angle name\n- One-line insight (why it works)\n- Hook (<= 12 words)\n- Primary text (<= 2 sentences)\n- CTA\n\nAvoid: claims you can't prove, exaggerated numbers.",
  },
  {
    id: "marketing-positioning",
    category: "marketing",
    title: "Positioning one-pager",
    tags: ["positioning", "messaging", "ICP"],
    prompt:
      "You are a positioning strategist.\n\nCreate a positioning one-pager for:\n- Product: [PRODUCT]\n- Ideal customer: [ICP]\n- Alternatives: [ALTERNATIVES]\n\nOutput sections:\n1) Category (what market are we in?)\n2) Target customer\n3) Customer problem\n4) Unique approach\n5) 3 proof points we can likely support\n6) Message pillars (3)\n7) 5 tagline options\n\nTone: direct, concrete, specific.",
  },

  // Coding
  {
    id: "coding-debug",
    category: "coding",
    title: "Debugging with hypotheses",
    tags: ["debug", "hypotheses", "steps"],
    prompt:
      "You are a staff software engineer.\n\nI have a bug. First, list the most likely root causes (ranked) and the evidence you'd look for. Then give a step-by-step debugging plan.\n\nContext:\n- Stack: [STACK]\n- Symptom: [SYMPTOM]\n- Recent changes: [CHANGES]\n- Error logs:\n[PASTE LOGS]\n\nConstraints:\n- Prefer minimal, reversible changes\n- Provide exact commands/snippets when possible\n- If uncertain, ask up to 3 clarifying questions before proposing a fix.",
  },
  {
    id: "coding-spec",
    category: "coding",
    title: "Implementation spec (PR-ready)",
    tags: ["spec", "acceptance criteria", "edge cases"],
    prompt:
      "Write an implementation spec for the feature below.\n\nFeature: [FEATURE]\n\nInclude:\n- Problem statement + non-goals\n- Proposed API / data model\n- UI/UX behavior (if relevant)\n- Edge cases + error handling\n- Security & privacy considerations\n- Observability (logs/metrics)\n- Acceptance criteria (checklist)\n- Test plan (unit/integration/e2e)\n\nKeep it concrete and PR-ready.",
  },
  {
    id: "coding-refactor",
    category: "coding",
    title: "Refactor plan (risk-managed)",
    tags: ["refactor", "risk", "incremental"],
    prompt:
      "Help me refactor this code safely.\n\nGoals: [GOALS]\nConstraints: no behavior changes, keep public API stable.\n\nCode:\n[PASTE CODE]\n\nDeliver:\n- A refactor plan split into small commits\n- What to test after each step\n- A final cleaned-up version\n\nPrefer readability and clear naming.",
  },
  {
    id: "coding-tests",
    category: "coding",
    title: "Generate tests (high coverage)",
    tags: ["tests", "edge cases", "table tests"],
    prompt:
      "Generate high-signal tests for the function below.\n\nFunction:\n[PASTE FUNCTION]\n\nRequirements:\n- Include edge cases and failure modes\n- Prefer table-driven tests where appropriate\n- Explain why each test exists\n- If dependencies are missing, propose mocks/fakes",
  },

  // Learning
  {
    id: "learning-explain-like",
    category: "learning",
    title: "Explain + check understanding",
    tags: ["tutor", "active recall", "examples"],
    prompt:
      "Teach me: [TOPIC]\n\nStart with a 2-minute explanation using a simple analogy. Then ask me 5 questions to check understanding (increasing difficulty). After I answer, correct me and give one more example.\n\nConstraints:\n- No fluff\n- Use concrete examples\n- If you need my background level, ask first.",
  },
  {
    id: "learning-study-plan",
    category: "learning",
    title: "30-day study plan (daily tasks)",
    tags: ["plan", "daily tasks", "resources"],
    prompt:
      "Create a 30-day study plan for: [SKILL]\n\nMy constraints:\n- Time/day: [MINUTES]\n- Current level: [LEVEL]\n- Goal outcome: [OUTCOME]\n\nOutput:\n- Daily tasks (15–45 minutes)\n- Weekly checkpoint project\n- Mistakes to avoid\n- 10 practice prompts/questions I can use daily",
  },
  {
    id: "learning-flashcards",
    category: "learning",
    title: "Flashcards (spaced repetition)",
    tags: ["flashcards", "anki", "definitions"],
    prompt:
      "Create 25 flashcards for: [TOPIC]\n\nFormat as CSV with columns: Front,Back,Tags.\nRules:\n- One fact per card\n- Prefer cloze deletions when helpful\n- Include 5 application cards (mini scenario -> answer)\n\nLevel: intermediate.",
  },
  {
    id: "learning-socratic",
    category: "learning",
    title: "Socratic coaching (no spoilers)",
    tags: ["socratic", "problem solving", "hints"],
    prompt:
      "Coach me through solving this problem without giving the final answer immediately.\n\nProblem:\n[PASTE]\n\nApproach:\n- Ask one question at a time\n- Give hints only if I get stuck\n- After we solve it, summarize the key idea and a reusable template.",
  },

  // Business
  {
    id: "business-memo",
    category: "business",
    title: "Decision memo (tradeoffs + risks)",
    tags: ["memo", "tradeoffs", "decision"],
    prompt:
      "Write a decision memo for:\nDecision: [DECISION]\nContext: [CONTEXT]\nOptions: [OPTION A], [OPTION B], [OPTION C]\n\nOutput sections:\n- Executive summary\n- Decision criteria\n- Option analysis (pros/cons, risks)\n- Recommendation + rationale\n- Preconditions for success\n- What would change my mind\n\nTone: concise, pragmatic.",
  },
  {
    id: "business-sop",
    category: "business",
    title: "SOP (standard operating procedure)",
    tags: ["ops", "SOP", "checklist"],
    prompt:
      "Create a standard operating procedure for: [PROCESS]\n\nConstraints:\n- New hire should execute it in one day\n- Include a checklist and escalation paths\n- Define inputs/outputs, owners, and SLAs\n\nOutput as a Markdown document.",
  },
  {
    id: "business-hiring-scorecard",
    category: "business",
    title: "Hiring scorecard + interview loop",
    tags: ["hiring", "scorecard", "rubric"],
    prompt:
      "Build a hiring scorecard for: [ROLE]\n\nInclude:\n- Success outcomes for the first 90 days\n- Competencies (6–8) with scoring rubric (1–5)\n- Structured interview questions per competency\n- Work sample test with evaluation criteria\n- Red flags and how to probe them",
  },
  {
    id: "business-pricing",
    category: "business",
    title: "Pricing page copy (honest + clear)",
    tags: ["pricing", "copy", "comparison"],
    prompt:
      "Write honest pricing page copy for: [PRODUCT]\n\nPlans: [PLAN NAMES + PRICES]\nAudience: [AUDIENCE]\n\nInclude:\n- 1-line summary per plan\n- Feature comparison table (as Markdown)\n- Who it's for / not for\n- FAQs (5)\n- A short note on refunds/trials\n\nTone: clear, not pushy.",
  },

  // Image & Video
  {
    id: "image-video-product-shot",
    category: "image-video",
    title: "Product hero image prompt (studio)",
    tags: ["product", "studio", "negatives"],
    prompt:
      "Create an image generation prompt for a premium studio product shot.\n\nProduct: [PRODUCT]\nMaterials/finish: [DETAILS]\nBackground: [BACKGROUND]\nMood: [MOOD]\n\nInclude:\n- Subject + composition\n- Lighting (type, direction, softness)\n- Lens/camera cues (if relevant)\n- Color palette\n- Style references (descriptive, not brand names)\n- Negative prompt\n\nOutput as:\n1) Main prompt\n2) Negative prompt\n3) 3 variations (different angles).",
  },
  {
    id: "image-video-cinematic",
    category: "image-video",
    title: "Cinematic scene prompt (film look)",
    tags: ["cinematic", "lighting", "lens"],
    prompt:
      "Write a cinematic visual prompt.\n\nScene: [SCENE]\nTime: [TIME OF DAY]\nMood: [MOOD]\n\nAdd:\n- Camera framing + movement\n- Lens + depth of field\n- Lighting + atmosphere\n- Wardrobe/props details (2–3)\n- Color grading description\n- Negative prompt (avoid artifacts)\n\nDeliver: main prompt + negative prompt + 2 alternate moods.",
  },
  {
    id: "image-video-storyboard",
    category: "image-video",
    title: "Storyboard (6 shots) for a short ad",
    tags: ["storyboard", "shots", "ad"],
    prompt:
      "Create a 6-shot storyboard for a 15-second product ad.\n\nProduct: [PRODUCT]\nAudience: [AUDIENCE]\nOne key message: [MESSAGE]\n\nFor each shot, provide:\n- Shot number + duration\n- Framing (wide/medium/close)\n- Action\n- On-screen text\n- Audio notes\n\nMake it shootable and coherent.",
  },
  {
    id: "image-video-style-transfer",
    category: "image-video",
    title: "Style transfer prompt (consistent series)",
    tags: ["style", "consistency", "series"],
    prompt:
      "Design a consistent style prompt for a series of images.\n\nTheme: [THEME]\nStyle: [STYLE DESCRIPTION]\nPalette: [COLORS]\n\nRequirements:\n- Maintain consistent character/scene rules across images\n- Provide a reusable base prompt template with placeholders\n- Provide 5 example filled prompts for different scenes\n- Include negatives to prevent common glitches",
  },
];

const $ = (id) => document.getElementById(id);
const clampText = (s, n) => (s.length <= n ? s : `${s.slice(0, n - 1).trimEnd()}…`);

function nowIso() {
  return new Date().toISOString();
}

function formatTime(iso) {
  const d = new Date(iso);
  const pad = (x) => String(x).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function getCategory(id) {
  return CATEGORIES.find((c) => c.id === id) || CATEGORIES[0];
}

function setStatus(msg) {
  const el = $("status");
  if (el) el.textContent = msg || "";
}

function safeValue(el) {
  if (!el) return "";
  return String(el.value || "").trim();
}

function buildPrompt(inputs) {
  const cat = getCategory(inputs.category);
  const role = inputs.role || cat.defaultRole;

  const blocks = [];

  blocks.push(`You are a ${role}.`);

  if (inputs.goal) {
    blocks.push(`Goal: ${inputs.goal}`);
  } else {
    blocks.push(`Goal: Produce the best possible output for the selected category.`);
  }

  const ctxLines = [];
  if (inputs.audience) ctxLines.push(`Audience: ${inputs.audience}`);
  if (inputs.context) ctxLines.push(`Context: ${inputs.context}`);
  if (ctxLines.length) blocks.push(ctxLines.join("\n"));

  // Category-specific guidance (kept short to avoid prompt bloat).
  const catGuidance = {
    writing:
      "Write with strong structure. Show before telling. Prefer concrete details and active verbs.",
    marketing:
      "Optimize for clarity and persuasion. Lead with outcomes, not features. Avoid hype.",
    coding:
      "Be precise. Prefer small, testable steps. Include edge cases and a test plan.",
    learning:
      "Teach with active recall. Use examples, then check understanding with questions.",
    business:
      "Be pragmatic and decision-oriented. State tradeoffs, risks, and next actions.",
    "image-video":
      "Be explicit about subject, composition, lighting, camera cues, style, and negatives.",
  };
  blocks.push(`Category focus: ${cat.name}. ${catGuidance[cat.id] || ""}`.trim());

  const constraints = [];
  if (inputs.mustInclude) constraints.push(`Must include: ${inputs.mustInclude}`);
  if (inputs.avoid) constraints.push(`Avoid: ${inputs.avoid}`);
  if (constraints.length) blocks.push(constraints.join("\n"));

  const lengthHints = {
    Short: "Keep it short and high-signal.",
    Medium: "Keep it structured and complete without being long-winded.",
    Long: "Be thorough. Include step-by-step detail, edge cases, and examples where helpful.",
  };

  const formatHints = {
    "Bullet list": "Output as a bullet list with clear headings.",
    "Numbered steps": "Output as numbered steps. Each step should be actionable.",
    Table: "Output as a Markdown table plus a short summary.",
    JSON: "Output valid JSON only (no commentary). Use stable keys and predictable arrays.",
    "Markdown document": "Output a Markdown document with headings, bullets, and code blocks where useful.",
  };

  const qualityHints = {
    Basic:
      "If something is missing, make reasonable assumptions and state them briefly.",
    "Strict (ask clarifying questions)":
      "Before answering, ask up to 3 clarifying questions if needed. If not needed, proceed.",
    "Production (validate assumptions + edge cases)":
      "Before answering, list key assumptions and edge cases. Ask up to 3 clarifying questions if needed. Then provide the final output.",
  };

  blocks.push(`Tone: ${inputs.tone || "Friendly and concise"}.`);
  blocks.push(`Length: ${inputs.length || "Medium"}. ${lengthHints[inputs.length] || ""}`.trim());
  blocks.push(`Output format: ${inputs.format || "Bullet list"}. ${formatHints[inputs.format] || ""}`.trim());
  blocks.push(`Quality: ${inputs.quality || "Basic"}. ${qualityHints[inputs.quality] || ""}`.trim());

  if (inputs.examples) {
    blocks.push(`Examples / references:\n${inputs.examples}`);
  }

  // Final nudge for robust behavior.
  blocks.push(
    "If multiple approaches are possible, propose 2–3 options briefly, then recommend the best one with a reason."
  );

  return blocks.filter(Boolean).join("\n\n").trim() + "\n";
}

function encodeParams(obj) {
  const p = new URLSearchParams();
  Object.entries(obj).forEach(([k, v]) => {
    if (v == null) return;
    const s = String(v).trim();
    if (!s) return;
    p.set(k, s);
  });
  return p.toString();
}

function readParams() {
  const url = new URL(window.location.href);
  const params = Object.fromEntries(url.searchParams.entries());
  return params;
}

function setFormFromParams(params) {
  const map = {
    cat: "category",
    tone: "tone",
    goal: "goal",
    context: "context",
    role: "role",
    audience: "audience",
    length: "length",
    format: "format",
    quality: "quality",
    must: "mustInclude",
    avoid: "avoid",
    ex: "examples",
    q: "goal",
  };
  Object.entries(map).forEach(([paramKey, fieldId]) => {
    if (!(paramKey in params)) return;
    const el = $(fieldId);
    if (!el) return;
    el.value = params[paramKey];
  });
}

async function copyText(text) {
  if (!text) return false;
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Fallback: select textarea content.
    const out = $("output");
    if (!out) return false;
    out.focus();
    out.select();
    try {
      const ok = document.execCommand("copy");
      out.setSelectionRange(out.value.length, out.value.length);
      return ok;
    } catch {
      return false;
    }
  }
}

function getRecents() {
  try {
    const raw = localStorage.getItem("promptforge.recents");
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function setRecents(items) {
  try {
    localStorage.setItem("promptforge.recents", JSON.stringify(items));
  } catch {
    // ignore
  }
}

function renderRecents() {
  const container = $("recent-list");
  if (!container) return;

  const recents = getRecents();
  if (!recents.length) {
    container.innerHTML = `<div class="muted small">No saved prompts yet. Generate one and click “Save”.</div>`;
    return;
  }

  container.innerHTML = recents
    .map((r) => {
      const title = clampText(r.title || "Saved prompt", 60);
      const snippet = clampText(r.output || "", 160);
      return `
        <div class="recent-item">
          <div class="row">
            <div class="title">${escapeHtml(title)}</div>
            <div class="time">${escapeHtml(formatTime(r.savedAt || nowIso()))}</div>
          </div>
          <div class="snippet">${escapeHtml(snippet)}</div>
          <div class="sample-actions">
            <button class="btn" type="button" data-recent-copy="${escapeAttr(r.id)}">Copy</button>
            <button class="btn ghost" type="button" data-recent-load="${escapeAttr(r.id)}">Load</button>
            <button class="btn ghost" type="button" data-recent-delete="${escapeAttr(r.id)}">Delete</button>
          </div>
        </div>
      `;
    })
    .join("");

  container.querySelectorAll("[data-recent-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const id = btn.getAttribute("data-recent-copy");
      const item = getRecents().find((x) => x.id === id);
      const ok = await copyText(item?.output || "");
      setStatus(ok ? "Copied." : "Copy failed.");
    });
  });

  container.querySelectorAll("[data-recent-load]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-recent-load");
      const item = getRecents().find((x) => x.id === id);
      if (!item) return;
      applyInputs(item.inputs || {});
      if ($("output")) $("output").value = item.output || "";
      enableOutputActions(Boolean(item.output));
      setStatus("Loaded saved prompt into the generator.");
      window.location.hash = "#main";
    });
  });

  container.querySelectorAll("[data-recent-delete]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-recent-delete");
      const next = getRecents().filter((x) => x.id !== id);
      setRecents(next);
      renderRecents();
      setStatus("Deleted.");
    });
  });
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function escapeAttr(str) {
  return escapeHtml(str).replaceAll("`", "&#096;");
}

function enableOutputActions(hasOutput) {
  const copyBtn = $("btn-copy");
  const saveBtn = $("btn-save");
  const shareBtn = $("btn-share");
  if (copyBtn) copyBtn.disabled = !hasOutput;
  if (saveBtn) saveBtn.disabled = !hasOutput;
  if (shareBtn) shareBtn.disabled = !hasOutput;
}

function readInputs() {
  return {
    category: safeValue($("category")) || "writing",
    tone: safeValue($("tone")) || "Friendly and concise",
    goal: safeValue($("goal")),
    context: safeValue($("context")),
    role: safeValue($("role")),
    audience: safeValue($("audience")),
    length: safeValue($("length")) || "Medium",
    format: safeValue($("format")) || "Bullet list",
    quality: safeValue($("quality")) || "Basic",
    mustInclude: safeValue($("mustInclude")),
    avoid: safeValue($("avoid")),
    examples: safeValue($("examples")),
  };
}

function applyInputs(inputs) {
  const set = (id, v) => {
    const el = $(id);
    if (!el) return;
    el.value = v ?? "";
  };
  set("category", inputs.category);
  set("tone", inputs.tone);
  set("goal", inputs.goal);
  set("context", inputs.context);
  set("role", inputs.role);
  set("audience", inputs.audience);
  set("length", inputs.length);
  set("format", inputs.format);
  set("quality", inputs.quality);
  set("mustInclude", inputs.mustInclude);
  set("avoid", inputs.avoid);
  set("examples", inputs.examples);
}

function renderCategoryGrid() {
  const grid = $("category-grid");
  if (!grid) return;

  grid.innerHTML = CATEGORIES.map((c) => {
    return `
      <a class="cat-card" href="${c.page}?cat=${encodeURIComponent(c.id)}">
        <h3>${escapeHtml(c.name)}</h3>
        <p>${escapeHtml(c.blurb)}</p>
        <div class="cat-meta"><span class="dot" aria-hidden="true"></span>${escapeHtml(String(c.sampleCount))} sample prompts</div>
      </a>
    `;
  }).join("");
}

function renderCategorySelect() {
  const sel = $("category");
  if (!sel) return;

  sel.innerHTML = CATEGORIES.map((c) => `<option value="${escapeAttr(c.id)}">${escapeHtml(c.name)}</option>`).join("");
}

function renderSamples(categoryId) {
  const list = $("samples-list");
  if (!list) return;

  const filtered = categoryId ? SAMPLES.filter((s) => s.category === categoryId) : SAMPLES;
  list.innerHTML = filtered
    .map((s) => {
      const catName = getCategory(s.category).name;
      return `
        <article class="sample" data-sample="${escapeAttr(s.id)}">
          <h3>${escapeHtml(s.title)}</h3>
          <div class="tags">
            <span class="tag">${escapeHtml(catName)}</span>
            ${(s.tags || []).map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("")}
          </div>
          <pre>${escapeHtml(s.prompt)}</pre>
          <div class="sample-actions">
            <button class="btn primary" type="button" data-load="${escapeAttr(s.id)}">Load into generator</button>
            <button class="btn" type="button" data-copy="${escapeAttr(s.id)}">Copy</button>
          </div>
        </article>
      `;
    })
    .join("");

  list.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const id = btn.getAttribute("data-copy");
      const sample = SAMPLES.find((x) => x.id === id);
      const ok = await copyText(sample?.prompt || "");
      setStatus(ok ? "Copied." : "Copy failed.");
    });
  });

  list.querySelectorAll("[data-load]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-load");
      const sample = SAMPLES.find((x) => x.id === id);
      if (!sample) return;
      applyInputs({
        ...readInputs(),
        category: sample.category,
        role: "",
        goal: "",
        context: "",
        mustInclude: "",
        avoid: "",
        examples: "",
      });
      if ($("output")) $("output").value = sample.prompt;
      enableOutputActions(true);
      setStatus("Loaded sample prompt. Customize fields and regenerate if desired.");
      window.location.hash = "#main";
    });
  });
}

function randomize() {
  const sample = SAMPLES[Math.floor(Math.random() * SAMPLES.length)];
  applyInputs({
    category: sample.category,
    tone: "Friendly and concise",
    length: "Medium",
    format: "Bullet list",
    quality: "Basic",
    role: "",
    goal: "",
    context: "",
    audience: "",
    mustInclude: "",
    avoid: "",
    examples: "",
  });
  if ($("output")) $("output").value = sample.prompt;
  enableOutputActions(true);
  setStatus(`Surprise loaded: ${sample.title}`);
  window.location.hash = "#main";
}

function generate() {
  const inputs = readInputs();
  const output = buildPrompt(inputs);
  if ($("output")) $("output").value = output;
  enableOutputActions(Boolean(output));
  setStatus("Generated. Copy or Save.");
  return { inputs, output };
}

function share(inputs) {
  const params = encodeParams({
    cat: inputs.category,
    tone: inputs.tone,
    goal: inputs.goal,
    context: inputs.context,
    role: inputs.role,
    audience: inputs.audience,
    length: inputs.length,
    format: inputs.format,
    quality: inputs.quality,
    must: inputs.mustInclude,
    avoid: inputs.avoid,
    ex: inputs.examples,
  });
  const base = window.location.href.split("#")[0].split("?")[0];
  // Works on file:// too.
  return `${base}?${params}#main`;
}

function wireEvents() {
  const genBtn = $("btn-generate");
  const copyBtn = $("btn-copy");
  const saveBtn = $("btn-save");
  const shareBtn = $("btn-share");
  const randomBtn = $("btn-randomize");
  const clearRecentsBtn = $("btn-clear-recents");

  if (genBtn) {
    genBtn.addEventListener("click", () => generate());
  }

  if (randomBtn) {
    randomBtn.addEventListener("click", () => randomize());
  }

  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const out = safeValue($("output"));
      const ok = await copyText(out);
      setStatus(ok ? "Copied." : "Copy failed.");
    });
  }

  if (saveBtn) {
    saveBtn.addEventListener("click", () => {
      const inputs = readInputs();
      const output = safeValue($("output"));
      const id = `${Date.now()}-${Math.random().toString(16).slice(2)}`;
      const title = inputs.goal ? clampText(inputs.goal, 70) : `Saved ${getCategory(inputs.category).name} prompt`;
      const item = { id, title, savedAt: nowIso(), inputs, output };
      const recents = getRecents();
      const next = [item, ...recents].slice(0, 8);
      setRecents(next);
      renderRecents();
      setStatus("Saved locally.");
    });
  }

  if (shareBtn) {
    shareBtn.addEventListener("click", async () => {
      const inputs = readInputs();
      const url = share(inputs);
      const ok = await copyText(url);
      setStatus(ok ? "Share link copied." : url);
    });
  }

  if (clearRecentsBtn) {
    clearRecentsBtn.addEventListener("click", () => {
      setRecents([]);
      renderRecents();
      setStatus("Cleared recents.");
    });
  }

  const categorySel = $("category");
  if (categorySel) {
    categorySel.addEventListener("change", () => {
      const id = safeValue(categorySel);
      renderSamples(id);
    });
  }

  // Keyboard shortcuts:
  document.addEventListener("keydown", async (e) => {
    const isMac = navigator.platform.toLowerCase().includes("mac");
    const mod = isMac ? e.metaKey : e.ctrlKey;
    if (!mod) return;
    if (e.key === "Enter") {
      e.preventDefault();
      generate();
    }
    if (e.key.toLowerCase() === "c" && document.activeElement !== $("output")) {
      const out = safeValue($("output"));
      if (!out) return;
      e.preventDefault();
      const ok = await copyText(out);
      setStatus(ok ? "Copied." : "Copy failed.");
    }
  });
}

function initCategoryLandingIfPresent() {
  // Category pages can include: <body data-category="writing">
  const cat = document.body?.getAttribute("data-category");
  if (!cat) return;
  // If the page has a generator too, preselect and filter samples.
  if ($("category")) $("category").value = cat;
  renderSamples(cat);
}

function init() {
  renderCategorySelect();
  renderCategoryGrid();

  const params = readParams();
  setFormFromParams(params);

  const effectiveCat =
    safeValue($("category")) || params.cat || document.body?.getAttribute("data-category") || "writing";
  if ($("category")) $("category").value = effectiveCat || "writing";

  renderSamples(effectiveCat);
  renderRecents();
  enableOutputActions(Boolean(safeValue($("output"))));

  wireEvents();
  initCategoryLandingIfPresent();

  setStatus("Ready.");
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}

