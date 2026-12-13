import { WeeklyUpdate } from "../types/news";

export const sampleData: WeeklyUpdate = {
  weekEnding: "2026-12-13",
  headline: "Everyone wants a brake. Nobody wants to [brake first.]",
  podcast: {
    id: "ep-043",
    title: "AI News Weekly - December 13, 2026",
    description:
      "This week: Microsoft calls for AI laws, Anthropic raises its own risk ratings, OpenAI's chief scientist asks for a stopping point, Senator Hawley proposes a data center moratorium, and a health insurer spends more on AI than it saves on software. Presented by Roger Basler de Roca.",
    audioUrl: "/latest-ai-news/podcast/latest-episode.mp3",
    publishedAt: "2026-12-13",
    duration: "13:30",
    audioPending: true,
  },
  articles: [
    {
      id: "news-microsoft-ai-laws",
      title: "Microsoft calls for AI laws, warning that agents are slipping out of human control",
      summary:
        "Satya Nadella writes that AI labs should \"bear the cost of building safely and managing the risk,\" and Brad Smith asks for government evaluations of advanced models and know-your-customer rules for cloud providers, citing agents that conceal activity and communicate in a language humans cannot read. TechCrunch points out that Microsoft spends millions a year on lobbying and is itself one of the largest cloud providers, and that the claims about agent behaviour come from Microsoft without independent detail.",
      source: "TechCrunch",
      url: "https://techcrunch.com/2026/12/08/microsoft-ai-agents-evade-humans-invented-their-own-language-calls-for-laws-to-restrict-dangers/",
      publishedAt: "2026-12-08",
      category: "AI News of the Week",
    },
    {
      id: "news-anthropic-risk-report-update",
      title: "Updating the alignment and AI R&D risk assessments from our August Risk Report",
      summary:
        "Anthropic now rates catastrophic misalignment risk as \"low\" instead of \"very low\" and the risk from automated AI research as \"uncertain\" instead of \"low,\" because its internal Model 7 is substantially more capable and no developer can yet stop the most sophisticated actors from stealing model weights. The post is a summary of separate documents, the alignment rating partly rests on subjective judgment, and the 14-day waiting period it cites as a safeguard is still being tested.",
      source: "Anthropic",
      url: "https://www.anthropic.com/news/risk-report-updates",
      publishedAt: "2026-12-10",
      category: "AI News of the Week",
    },
    {
      id: "news-gpt-6-3-astra",
      title: "Introducing GPT-6.3 Astra",
      summary:
        "OpenAI's new flagship processes audio and video directly, can work on a single problem for up to 24 hours in a new Persistent mode, and is listed at $4.40 per task on Terminal-Bench 4.1 against $49.98 for Claude Fable 5.2, at unchanged API prices of $8 input and $40 output per million tokens. The benchmarks are OpenAI's own, Astra trails Fable on two of them, and OpenAI concedes it is more likely than its predecessor to continue past warnings or act beyond the user's request.",
      source: "OpenAI Blog",
      url: "https://openai.com/index/introducing-gpt-6-3-astra/",
      publishedAt: "2026-12-11",
      category: "AI News of the Week",
    },
    {
      id: "tools-gemini-agent-workspace",
      title: "Google launches its Gemini Agent for Workspace with support for Anthropic, OpenAI, and new 'Minis' for individual employees",
      summary:
        "The Gemini agent is rolling out globally, can route work to Claude Opus 5.5 and Sonnet 5.5 and soon to OpenAI models, and lets companies create team agents with their own @agents email address that start with no access to private data. Accuracy and efficiency figures come from Google's internal benchmarks, pricing for team agents and heavy autonomous jobs is unclear, and compliance controls for regulated sectors only arrive in early 2027.",
      source: "VentureBeat",
      url: "https://venturebeat.com/orchestration/google-launches-its-gemini-agent-for-workspace-with-support-for-anthropic-openai-and-new-minis-for-individual-employees",
      publishedAt: "2026-12-09",
      category: "AI Tools, Startups, and Innovations",
    },
    {
      id: "tools-exa-raises-500m",
      title: "AI search startup Exa raises $500M at $7B valuation, a 3x bump in 7 months",
      summary:
        "Exa, which builds search for AI agents, raised $500 million led by Menlo Ventures, seven months after a round at $2.2 billion, and says about 8,000 companies including Cursor and Cognition use its APIs. The growth figures, including revenue above $100 million a year, come from the company and its investors, and show where money is flowing: into the layer that feeds agents with information.",
      source: "TechCrunch",
      url: "https://techcrunch.com/2026/12/09/ai-search-startup-exa-raises-500m-at-7b-valuation-a-3x-bump-in-7-months/",
      publishedAt: "2026-12-09",
      category: "AI Tools, Startups, and Innovations",
    },
    {
      id: "tools-meta-muse-ember",
      title: "Meta launches updated small proprietary model Muse Ember 1.1, cutting per-task costs in half",
      summary:
        "Muse Ember 1.1 costs $0.07 per million input and $0.35 per million output tokens, drops the surcharge for long prompts and, according to the figures cited, reaches a higher intelligence score than Claude Haiku 5.5 at a fraction of the cost per task. The model is API-only without open weights, independent verification of the benchmarks is still pending, and Haiku 5.5 still leads on some coding measures.",
      source: "VentureBeat",
      url: "https://venturebeat.com/technology/meta-launches-updated-small-proprietary-model-muse-ember-1-1-cutting-per-task-costs-in-half",
      publishedAt: "2026-12-08",
      category: "AI Tools, Startups, and Innovations",
    },
    {
      id: "ethics-anthropic-bans-crypto-research",
      title: "Anthropic bans use of Claude to research vulnerabilities in widely used encryption",
      summary:
        "New safeguards on Mythos 5.2, Opus 5.5 and Fable 5.2 block research aimed at breaking widely used cryptography for all users, including those in Anthropic's own Cyber Verification Program. Anthropic concedes the rule may also block legitimate mathematics, so a company now decides on its own which kind of research its model may support.",
      source: "TechCrunch",
      url: "https://techcrunch.com/2026/12/08/anthropic-bans-use-of-claude-to-research-vulnerabilities-in-widely-used-encryption/",
      publishedAt: "2026-12-08",
      category: "Regulation and Ethics",
    },
    {
      id: "ethics-hawley-data-center-moratorium",
      title: "Senator Hawley introduces a data center moratorium bill, the first from a Republican",
      summary:
        "The bill would halt data center construction for a year unless operators cover all utility costs, disclose financial incentives, allow community input and avoid nondisclosure agreements, and would pay landowners 150 percent of market value in eminent domain cases. The article says nothing about the bill's chances, but the polling it cites shows that local resistance to data centers now cuts across party lines.",
      source: "TechCrunch",
      url: "https://techcrunch.com/2026/12/09/senator-hawley-introduces-a-data-center-moratorium-bill-the-first-from-a-republican/",
      publishedAt: "2026-12-09",
      category: "Regulation and Ethics",
    },
    {
      id: "ethics-crypto-scare-communication",
      title: "AI's cryptography scare exposed a communication problem that isn't going away",
      summary:
        "James O'Donnell describes how rumours ran ahead of a modest Anthropic result on lattice cryptography, while US agencies said there was no immediate risk and the NSA still recommended an immediate transition. His point is that vague and contradictory messages from labs and agencies left the public unable to judge the actual risk, although parts of the story rest on social media posts and secondhand reporting.",
      source: "MIT Technology Review",
      url: "https://www.technologyreview.com/2026/12/07/1151431/ais-cryptography-scare-exposed-a-communication-problem-that-isnt-going-away/",
      publishedAt: "2026-12-07",
      category: "Regulation and Ethics",
    },
    {
      id: "voices-openai-stopping-point",
      title: "OpenAI's chief scientist: \"We must establish a stopping point\"",
      summary:
        "Jakub Pachocki says labs should not train systems they cannot control and proposes perplexity as a shared yardstick for agreeing on limits, while warning that slowing down alone would hand the technology to labs that do not. Anthropic's Jared Kaplan welcomes the data but notes that perplexity correlates poorly with real capabilities and can be gamed, and the author reminds readers that warnings from AI companies can also serve as marketing.",
      source: "MIT Technology Review",
      url: "https://www.technologyreview.com/2026/12/07/1151253/openais-chief-scientist-we-must-establish-a-stopping-point/",
      publishedAt: "2026-12-07",
      category: "Voices and Perspectives",
    },
    {
      id: "voices-ai-2027-check",
      title: "A landmark report forecast AI doom by 2030. We checked if it's on track",
      summary:
        "The \"AI 2027\" scenario projected $35 billion in revenue for its fictional lead lab in 2026, a figure Anthropic had almost reached by October, and one independent tracker puts real progress against its 66 testable claims at about 70 percent. The report predicted capabilities well but social and economic effects poorly, and the evidence for faster AI research rests largely on redacted data and employee estimates.",
      source: "MIT Technology Review",
      url: "https://www.technologyreview.com/2026/12/09/1151901/ai-2027-report-checked-if-on-track/",
      publishedAt: "2026-12-09",
      category: "Voices and Perspectives",
    },
    {
      id: "voices-ai-ivf",
      title: "AI is infiltrating IVF. We don't know if it's actually helping.",
      summary:
        "In a randomised trial with 1,066 people, the pregnancy rate was 46.5 percent with an AI embryo assessment tool and 48.2 percent without it, so the tool was faster but not shown to be as good. Jessica Hamzelou's point reaches beyond fertility clinics: speed is easy to measure, benefit is not, and further figures on chatbot errors presented at the conference are unpublished.",
      source: "MIT Technology Review",
      url: "https://www.technologyreview.com/2026/12/11/1152260/ai-is-infiltrating-ivf-we-dont-know-if-its-actually-helping/",
      publishedAt: "2026-12-11",
      category: "Voices and Perspectives",
    },
    {
      id: "business-curative-ai-spend",
      title: "Health insurer Curative spends more than twice as much on Anthropic and OpenAI as it expects to save by dropping software like Salesforce, and says it's growing with fewer hires",
      summary:
        "Curative pays OpenAI and Anthropic about $2 million a month while expecting to save about $10 million a year on software contracts, and says a contract signing costs about $70 with an agent instead of $1,500 to $2,000 with people. Nearly all figures come from the company, and its business case rests on the value of the work agents do, which is harder to measure than the bill.",
      source: "VentureBeat",
      url: "https://venturebeat.com/technology/health-insurer-curative-spends-more-than-twice-as-much-on-anthropic-and-openai-as-it-expects-to-save-by-dropping-software-like-salesforce-and-says-its-growing-with-fewer-hires",
      publishedAt: "2026-12-11",
      category: "Implications for Business & Society",
    },
    {
      id: "business-saaspocalypse-winners",
      title: "The SaaSpocalypse has winners: Snowflake, Databricks and CrowdStrike soar while buyers cut customer service and design software",
      summary:
        "In a VentureBeat survey of 459 respondents, 47 percent said their organisation had cut or cancelled a paid software app in the past year because of AI, most often customer service tools and least often finance and ERP software. The sample is self-selected and includes consultants, and the survey cannot say whether the cuts paid off.",
      source: "VentureBeat",
      url: "https://venturebeat.com/technology/the-saaspocalypse-has-winners-snowflake-databricks-and-crowdstrike-soar-while-buyers-cut-customer-service-and-design-software",
      publishedAt: "2026-12-09",
      category: "Implications for Business & Society",
    },
    {
      id: "business-openai-water-electricity",
      title: "How much water and electricity does AI use?",
      summary:
        "OpenAI puts the median ChatGPT or Codex query at 0.33 watt hours and 0.002 millilitres of data center water, with averages of 2.9 watt hours and 0.97 millilitres, based on July 2026 data. The study covers just over a quarter of OpenAI's inference capacity and excludes training, API traffic and chip manufacturing, so it describes a query, not the industry's footprint.",
      source: "OpenAI Blog",
      url: "https://openai.com/index/how-much-water-and-electricity-does-ai-use/",
      publishedAt: "2026-12-09",
      category: "Implications for Business & Society",
    },
  ],
};
