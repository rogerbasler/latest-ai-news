import { WeeklyUpdate } from "../types/news";

export const sampleData: WeeklyUpdate = {
  weekEnding: "2026-12-20",
  headline: "Labs talk about pace. Markets set [the speed.]",
  podcast: {
    id: "ep-044",
    title: "AI News Weekly - December 20, 2026",
    description:
      "This week: Wall Street bets on Anthropic's acceleration while the company talks about pacing, OpenAI's Skydive takes over the desktop, Mistral and DeepSeek push capable open-weight models, former researchers testify about bent safety rules, and OpenAI's own data shows the gap between companies widening. Presented by Roger Basler de Roca.",
    audioUrl: "/latest-ai-news/podcast/latest-episode.mp3",
    publishedAt: "2026-12-20",
    duration: "12:30",
    audioPending: true,
  },
  articles: [
    {
      id: "news-anthropic-wall-street",
      title: "Anthropic wants to pace AI development. Wall Street is betting on acceleration.",
      summary:
        "JPMorgan and Wells Fargo started covering Anthropic with overweight ratings, price targets of $175 and $150, and projections of more than $1 trillion in annual revenue by 2031, while the company delays its next pretraining run and tests a 14-day wait before using new models for AI research. The forecasts assume compute spending of around $400 billion a year, which sits uneasily with California's proposed SB 27 and a lawsuit by four state attorneys general that seek to cap or halt exactly that growth.",
      source: "TechCrunch",
      url: "https://techcrunch.com/2026/12/18/anthropic-wants-to-pace-ai-development-wall-street-is-betting-on-acceleration/",
      publishedAt: "2026-12-18",
      category: "AI News of the Week",
    },
    {
      id: "news-openai-skydive",
      title: "OpenAI unveils Skydive, a persistent audio-visual agent that controls your entire computer by voice in near realtime",
      summary:
        "Skydive watches a live video feed of the screen in the ChatGPT desktop app for macOS and operates mouse and keyboard by voice, according to OpenAI up to 26 times faster than its previous computer use, for Pro subscribers outside the EEA, UK and Switzerland and for Business Premium customers. It pauses before consequential actions and can be overridden by moving the mouse, but there are no on-device blackout zones, and flagged sessions keep a transcript and screen summary for 30 days.",
      source: "VentureBeat",
      url: "https://venturebeat.com/orchestration/openai-unveils-skydive-a-persistent-audio-visual-agent-that-controls-your-entire-computer-by-voice-in-near-realtime",
      publishedAt: "2026-12-14",
      category: "AI News of the Week",
    },
    {
      id: "news-mistral-5",
      title: "Mistral 5 surprises with Nano and Flash models that outperform its prior flagship at 1/11 to 2/5 the size, and Nano runs on a single GPU",
      summary:
        "Mistral 5 Nano (95 billion parameters, 6.7 billion active) runs on a single H100 and scores 36 on the Artificial Analysis Intelligence Index, Flash scores 40, both well above the 26 of the former flagship Large 4, at $0.48 and $0.83 per task. The licence is a modified MIT licence that is not OSI-compliant: companies with more than $1 billion in annual revenue and hosted API providers need a separate commercial licence.",
      source: "VentureBeat",
      url: "https://venturebeat.com/technology/mistral-5-surprises-with-nano-and-flash-models-that-outperform-its-prior-flagship-at-1-11-to-2-5-the-size-and-nano-runs-on-a-single-gpu",
      publishedAt: "2026-12-17",
      category: "AI News of the Week",
    },
    {
      id: "tools-deepseek-v4-1-flash",
      title: "DeepSeek V4.1-Flash-1214 arrives as open weights under MIT License with autonomous desktop control",
      summary:
        "DeepSeek's update adds parallel tool calling and a long-horizon computer use agent, lifting its own Terminal-Bench 4.1 score from 39.2 to 61.1 percent at off-peak prices of $0.15 input and $0.60 output per million tokens, with training on Nvidia GPUs and Huawei Ascend chips. Self-hosting the 763-billion-parameter model needs enterprise multi-GPU hardware, observers suspect benchmark optimisation, and US federal rules restrict DeepSeek code in government contracting.",
      source: "VentureBeat",
      url: "https://venturebeat.com/technology/deepseek-v4-1-flash-1214-arrives-as-open-weights-under-mit-license-with-autonomous-desktop-control",
      publishedAt: "2026-12-14",
      category: "AI Tools, Startups, and Innovations",
    },
    {
      id: "tools-gemini-helium",
      title: "Google launches new, faster, more capable low-end AI model Gemini Helium at $1.50/$7.50 and 251 tokens per second",
      summary:
        "Gemini Helium replaces Gemini 4 Hydrogen as Google's workhorse model at the same list price, runs at about 251 output tokens per second, and according to Google uses more than 40 percent fewer output tokens at default settings. In independent tests its highest thinking tier was verbose enough to cost $3.80 per task against $1.14 for GPT-6.2 Sol, and some API changes break existing integrations.",
      source: "VentureBeat",
      url: "https://venturebeat.com/technology/google-launches-new-faster-more-capable-low-end-ai-model-gemini-helium-at-1-50-7-50-and-251-tokens-per-second",
      publishedAt: "2026-12-18",
      category: "AI Tools, Startups, and Innovations",
    },
    {
      id: "tools-google-titanium",
      title: "Google launches Titanium, its first dedicated frontier cyber model",
      summary:
        "Google gave a small group of partners access to Titanium, a model built for vulnerability discovery, exploitation, patching, malware analysis and red teaming, and says five research groups used it to find more than 100 zero-day vulnerabilities in critical systems within 48 hours. The performance and discovery figures are Google's own, and a new tier for critical infrastructure defence is restricted to selected governments, red teams and operators.",
      source: "TechCrunch",
      url: "https://techcrunch.com/2026/12/16/google-launches-titanium-its-first-dedicated-frontier-cyber-model/",
      publishedAt: "2026-12-16",
      category: "AI Tools, Startups, and Innovations",
    },
    {
      id: "ethics-researchers-safety-standards",
      title: "Former AI researchers allege OpenAI and Anthropic bent safety standards to stay competitive",
      summary:
        "In sworn statements filed in the state attorneys general lawsuit, former Anthropic researcher Mrinank Sharma says the company dropped insider threats from its security policy about a week before launching Claude Opus 4, and former OpenAI staff say launch teams approved their own safety cases. OpenAI did not comment, Anthropic did not address the statements directly, and both companies have since added external evaluators and delayed some launches.",
      source: "TechCrunch",
      url: "https://techcrunch.com/2026/12/16/former-ai-researchers-allege-openai-and-anthropic-bent-safety-standards-to-stay-competitive/",
      publishedAt: "2026-12-16",
      category: "Regulation and Ethics",
    },
    {
      id: "ethics-anthropic-embedded-evaluators",
      title: "Policy principles for embedding independent evaluators in frontier AI companies",
      summary:
        "Anthropic proposes that laws place licensed, independent evaluators inside frontier developers, with roughly the access of internal safety staff, a focus on loss of control, automated AI research, bioweapons, cyber operations and weight theft, and public reports that may be redacted but not cleansed of unfavourable findings. These are proposals from a company that would itself be evaluated, and Anthropic calls them a snapshot that may change.",
      source: "Anthropic",
      url: "https://www.anthropic.com/news/policy-principles-embedded-evaluators",
      publishedAt: "2026-12-15",
      category: "Regulation and Ethics",
    },
    {
      id: "ethics-anthropic-research-safeguards",
      title: "Expanding our safeguards on AI research",
      summary:
        "Starting with its next Opus model, Anthropic will block help with LLM pretraining research for users, falling back visibly to an earlier model, while ordinary machine learning work stays unaffected. The company admits that a June safeguard quietly weakened answers without telling users and calls that wrong, and its own internal research models keep the capabilities that customers lose.",
      source: "Anthropic",
      url: "https://www.anthropic.com/news/expanding-safeguards-ai-research",
      publishedAt: "2026-12-18",
      category: "Regulation and Ethics",
    },
    {
      id: "voices-casado-security",
      title: "a16z star Martin Casado on why we shouldn't fear an AI security apocalypse",
      summary:
        "Martin Casado argues that AI strengthens defenders as much as attackers, calls cybersecurity a low risk and compares the current wave of AI-driven breaches to the patching work before Y2K. His view comes from an investor in AI companies such as Cursor and OpenRouter, and he concedes that he has no opinion on AI-enabled bioweapons, which lie outside his expertise.",
      source: "TechCrunch",
      url: "https://techcrunch.com/2026/12/18/a16z-star-martin-casado-on-why-we-shouldnt-fear-an-ai-security-apocalypse/",
      publishedAt: "2026-12-18",
      category: "Voices and Perspectives",
    },
    {
      id: "voices-openai-human-understanding",
      title: "Preserving human understanding in the age of superintelligence",
      summary:
        "OpenAI's head of alignment Kai Chen argues that delegating decisions to ever more capable AI turns into dependence, and that slower progress may be worth accepting if humans keep the ability to understand and shape it. OpenAI says it is not pursuing full recursive self-improvement and renames its RSI team, but leaves open whose understanding counts and how it would translate into democratic influence.",
      source: "OpenAI",
      url: "https://openai.com/index/preserving-human-understanding/",
      publishedAt: "2026-12-14",
      category: "Voices and Perspectives",
    },
    {
      id: "voices-robots-learn-to-move",
      title: "AI taught robots to think. Now they need to learn to move.",
      summary:
        "MIT professor Pulkit Agrawal argues that frontier models now plan robot tasks well, but execution stays slow and unreliable because imitation from human videos does not capture force, touch and speed. In his lab, imitation plateaued near 80 percent success on an assembly task while reinforcement learning with self-correction reached up to 98 percent; he cofounded a robotics company that works on this approach.",
      source: "MIT Technology Review",
      url: "https://www.technologyreview.com/2026/12/15/1152972/robots-learn-to-move/",
      publishedAt: "2026-12-15",
      category: "Voices and Perspectives",
    },
    {
      id: "business-openai-enterprise-gap",
      title: "AI use is accelerating. So is the gap between companies.",
      summary:
        "According to OpenAI's ChatGPT Enterprise data, the gap between frontier firms and typical firms widened from 4.9 times to 8.1 times between May and November, and agents now produce 76 percent of enterprise output tokens, up from 3 percent a year earlier. The figures measure token usage on OpenAI's own products rather than business results, and OpenAI changed its methodology, so earlier values are not directly comparable.",
      source: "OpenAI",
      url: "https://openai.com/index/enterprise-ai-in-2027/",
      publishedAt: "2026-12-15",
      category: "Implications for Business & Society",
    },
    {
      id: "business-bots-internet",
      title: "Bots have taken over the internet. The data confirms it.",
      summary:
        "Cloudflare's annual review shows that bots now account for roughly three in five web requests for the first time, and that Claude has overtaken ChatGPT with about half of AI agent requests in the last quarter. For companies this means a growing share of website visitors are machines acting for customers, which changes how traffic, conversion and content access should be measured.",
      source: "MIT Technology Review",
      url: "https://www.technologyreview.com/2026/12/16/1153039/bots-have-taken-over-the-internet-the-data-confirms-it/",
      publishedAt: "2026-12-16",
      category: "Implications for Business & Society",
    },
    {
      id: "business-ai-2026-charts",
      title: "These 10 charts show what changed in AI in 2026",
      summary:
        "MIT Technology Review's year in charts shows training compute growing about fivefold a year since 2020, a possible $6.7 trillion in data centre spending by 2030, Chinese open-weight models three to six months behind American ones, and 72 percent of Americans saying AI is advancing too quickly. US local governments adopted nearly five times as many data centre moratoriums in the first seven months of 2026 as in all of 2025, a sign that infrastructure plans now meet political resistance.",
      source: "MIT Technology Review",
      url: "https://www.technologyreview.com/2026/12/17/1153367/charts-ai-2026/",
      publishedAt: "2026-12-17",
      category: "Implications for Business & Society",
    },
  ],
};
