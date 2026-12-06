import { WeeklyUpdate } from "../types/news";

export const sampleData: WeeklyUpdate = {
  weekEnding: "2026-12-06",
  headline: "Everyone promises control. Few let others [check.]",
  podcast: {
    id: "ep-042",
    title: "AI News Weekly - December 6, 2026",
    description:
      "This week: Nvidia reports material weaknesses in its controls, Anthropic delays its next model, OpenAI and Anthropic warn of cryptography weaknesses, an independent evaluator says OpenAI limits its access, and Canva cuts AI costs by renting GPUs. Presented by Roger Basler de Roca.",
    audioUrl: "/latest-ai-news/podcast/latest-episode.mp3",
    publishedAt: "2026-12-06",
    duration: "13:30",
    audioPending: true,
  },
  articles: [
    {
      id: "news-nvidia-sec-filing",
      title: "In new SEC filing, Nvidia faults its own bosses as Huang probe continues",
      summary:
        "Nvidia missed its 10-Q deadline and disclosed material weaknesses in its internal control over financial reporting, saying senior management failed to set an appropriate tone at the top and that hotline reports were not escalated. The company says no past financial statements contain errors, but investors should no longer rely on its earlier assessment of those controls while the investigation into Jensen Huang continues.",
      source: "TechCrunch",
      url: "https://techcrunch.com/2026/12/04/in-new-sec-filing-nvidia-faults-its-own-bosses-as-huang-probe-continues/",
      publishedAt: "2026-12-04",
      category: "AI News of the Week",
    },
    {
      id: "news-anthropic-delays-model",
      title: "Anthropic delays its next AI model as Amodei calls for laws to slow the frontier",
      summary:
        "Dario Amodei says Anthropic has pushed pretraining of its next model back by at least six weeks to January and moved more than 100 technical staff to alignment, security and safeguards work. Critics note that the company's own two-week wait before using a new model for research is far shorter than the 60 to 90 days he proposes for legislation, and question whether its lobbying matches the essay.",
      source: "TechCrunch",
      url: "https://techcrunch.com/2026/11/30/anthropic-delays-its-next-ai-model-as-amodei-calls-for-laws-to-slow-the-frontier/",
      publishedAt: "2026-11-30",
      category: "AI News of the Week",
    },
    {
      id: "news-joint-statement-cryptography",
      title: "Joint statement from OpenAI and Anthropic on recent advances in cryptography",
      summary:
        "While testing unreleased models, both labs separately found weaknesses in the mathematics behind some widely used internet cryptography, reported them to the US government and are moving their own systems to post-quantum cryptography by the first half of 2027. The labs say the findings do not affect NIST's post-quantum standards and are no immediate threat, but they name neither the affected systems nor the weaknesses.",
      source: "OpenAI Blog",
      url: "https://openai.com/index/joint-statement-recent-advances-cryptography/",
      publishedAt: "2026-12-05",
      category: "AI News of the Week",
    },
    {
      id: "tools-amazon-ergo",
      title: "Amazon debuts open weights AI model Ergo running at up to 2,200 tokens per second on its Trainium chips",
      summary:
        "Ergo is a 1.1 trillion parameter mixture-of-experts reasoning model with about 55 billion active parameters, priced on Bedrock at $1 per million input and $3 per million output tokens, with weights on Hugging Face. Its license is not open source by the OSI definition, it is text-only, and most benchmarks are run by Amazon itself.",
      source: "VentureBeat",
      url: "https://venturebeat.com/technology/amazon-debuts-open-weights-ai-model-ergo-running-at-up-to-2-200-tokens-per-second-on-its-trainium-chips",
      publishedAt: "2026-12-01",
      category: "AI Tools, Startups, and Innovations",
    },
    {
      id: "tools-gemini-4-live",
      title: "Google unveils Gemini 4 Live and Live Translate, undercutting ElevenLabs and flagship OpenAI voice models by 3x",
      summary:
        "Gemini 4 Live processes speech, video frames and text natively, starts answering in 0.39 seconds and costs roughly $0.023 per minute of active audio, while Live Translate covers more than 70 languages. Both models are closed and API-only, the benchmarks are largely vendor-reported, and the price advantage disappears against OpenAI's budget voice model.",
      source: "VentureBeat",
      url: "https://venturebeat.com/technology/google-unveils-gemini-4-live-and-live-translate-undercutting-elevenlabs-and-flagship-openai-voice-models-by-3x",
      publishedAt: "2026-12-02",
      category: "AI Tools, Startups, and Innovations",
    },
    {
      id: "tools-debugging-test-nine-models",
      title: "We tested 9 frontier AI models on real-world debugging: Gemini 4 Neon leads, Amazon Ergo undercuts Qwen by 6.5x, and every model missed the same trap",
      summary:
        "On a private 8,443-line codebase, Gemini 4 Neon solved 10 of 15 bug fixes, Ergo matched Qwen's six passes at about a sixth of the cost per success, and none of the 27 attempts on a task with two bugs that cancel each other out succeeded. VentureBeat calls the results directional, because each model ran only 15 trials and a 70-tool-call cap likely drove many failures.",
      source: "VentureBeat",
      url: "https://venturebeat.com/technology/we-tested-9-frontier-ai-models-on-real-world-debugging-gemini-4-neon-leads-amazon-ergo-undercuts-qwen-by-6-5x-and-every-model-missed-the-same-trap",
      publishedAt: "2026-12-03",
      category: "AI Tools, Startups, and Innovations",
    },
    {
      id: "ethics-openai-apollo-evaluators",
      title: "OpenAI is restricting its independent evaluators, Apollo Research exec says",
      summary:
        "Apollo Research's head of research says OpenAI has limited the safety evaluation in its embedded pilot to one part of one model's training, while OpenAI's research chief calls that a mischaracterization and lists the access Apollo received. The dispute matters because OpenAI argues that third-party evaluators, not government, can ensure frontier model safety, and talks between the two are still ongoing.",
      source: "TechCrunch",
      url: "https://techcrunch.com/2026/12/04/openai-is-restricting-its-independent-evaluators-apollo-research-exec-says/",
      publishedAt: "2026-12-04",
      category: "Regulation and Ethics",
    },
    {
      id: "ethics-uk-pm-ai-safeguards",
      title: "UK prime minister urges global safeguards against losing control of AI",
      summary:
        "Andy Burnham proposes a \"Manchester Compact\" with four guardrails, including human control and independent verification, after the AI Security Institute warned that there are no known methods to ensure a model consistently acts as intended. The proposal is a statement of intent for the UK's G20 presidency, and the company figures cited by the institute are self-reported and unaudited.",
      source: "The Register",
      url: "https://www.theregister.com/ai-and-ml/2026/12/01/uk-prime-minister-urges-global-safeguards-against-losing-control-of-ai/5313631",
      publishedAt: "2026-12-01",
      category: "Regulation and Ethics",
    },
    {
      id: "ethics-instagram-ai-labels",
      title: "Instagram cracks down on undisclosed realistic AI-generated content",
      summary:
        "Realistic AI content that could pass for a photo must now be disclosed, and undisclosed posts lose eligibility for recommendations, while repeat offenders lose it for their whole profile. Instagram has not said how it detects undisclosed content or how much reach is lost, so the effect depends on enforcement that is not yet visible.",
      source: "TechCrunch",
      url: "https://techcrunch.com/2026/12/02/instagram-cracks-down-on-undisclosed-realistic-ai-generated-content/",
      publishedAt: "2026-12-02",
      category: "Regulation and Ethics",
    },
    {
      id: "voices-openai-people-in-control",
      title: "People must remain in control of the future",
      summary:
        "OpenAI proposes capability limits for superintelligence that loosen only as safeguards improve, with its perplexity metric as the basis for thresholds, and says it would rather never build superintelligence than lose human control. The post concedes that applying such standards requires judgment and that it does not know whether other labs follow comparable rules.",
      source: "OpenAI Blog",
      url: "https://openai.com/index/people-must-remain-in-control-of-the-future/",
      publishedAt: "2026-11-30",
      category: "Voices and Perspectives",
    },
    {
      id: "voices-open-source-maintainers",
      title: "AI won't kill open source. It'll just work the maintainers into the ground",
      summary:
        "Steven J. Vaughan-Nichols argues that AI has made writing code nearly free but not reviewing it, citing curl pausing vulnerability reports and a GitHub pilot in which 9,791 AI findings yielded 99 reports and 55 fixes. His point is that the bottleneck has moved to the few people who review and fix, and that $12.5 million in industry support is small against AI infrastructure spending.",
      source: "The Register",
      url: "https://www.theregister.com/columnists/2026/12/01/ai-wont-kill-open-source-itll-just-work-the-maintainers-into-the-ground/5313261",
      publishedAt: "2026-12-01",
      category: "Voices and Perspectives",
    },
    {
      id: "voices-ai-drug-industry",
      title: "Here's how AI is hijacking the drug industry from the inside",
      summary:
        "Antonio Regalado calls Dario Amodei's promise that AI will make diseases such as Alzheimer's relics within a decade impossible, because human trials alone take about seven years, while Pfizer uses AI for everything from safety reports to molecule design. Pfizer's research chief describes the gains as gradual, and the article offers no measured results for them.",
      source: "MIT Technology Review",
      url: "https://www.technologyreview.com/2026/12/04/1150713/heres-how-ai-is-hijacking-the-drug-industry-from-the-inside/",
      publishedAt: "2026-12-04",
      category: "Voices and Perspectives",
    },
    {
      id: "business-canva-gpu-costs",
      title: "Canva shrinks some AI costs by 85 percent by renting GPUs by the hour instead of paying for tokens",
      summary:
        "Canva reviews hundreds of thousands of images a day with a custom model based on Qwen3.5-4B on rented GPUs, which its engineer says cut those LLM costs by about 85 percent and median latency from 3.5 seconds to 240 milliseconds. The figures come from Canva itself, and the savings are not broken down between hourly rental, the smaller model and older hardware.",
      source: "The Register",
      url: "https://www.theregister.com/ai-and-ml/2026/12/03/canva-shrinks-some-ai-costs-by-85-percent-by-renting-gpus-by-the-hour-instead-of-paying-for-tokens/5314144",
      publishedAt: "2026-12-03",
      category: "Implications for Business & Society",
    },
    {
      id: "business-zoho-stops-developer-training",
      title: "Zoho stops training developers because it doesn't think they'll get jobs",
      summary:
        "Zoho Schools, which trained more than 2,000 people over 20 years and supplied about 15 percent of Zoho's staff, is taking no new software development students because, its founder says, job prospects are poor. Large Indian IT firms are still hiring and NASSCOM sees strong demand, so the move says more about Zoho's own outlook than about the whole market.",
      source: "The Register",
      url: "https://www.theregister.com/software/2026/12/03/zoho-stops-training-developers-because-it-doesnt-think-theyll-get-jobs/5314169",
      publishedAt: "2026-12-03",
      category: "Implications for Business & Society",
    },
    {
      id: "business-confidently-wrong-answers",
      title: "One confidently wrong answer can drive employees away from AI. Here's how a VC firm built its Claude integration around that risk",
      summary:
        "Draper Associates connected Claude to its CRM, documents and meeting notes and has the server check every cited record before an answer reaches the user, with write actions requiring explicit confirmation. The case is written by an investor at the firm itself, gives no usage metrics, and the citation check does not cover the model's own prose.",
      source: "VentureBeat",
      url: "https://venturebeat.com/orchestration/one-confidently-wrong-answer-can-drive-employees-away-from-ai-heres-how-a-vc-firm-built-its-claude-integration-around-that-risk",
      publishedAt: "2026-12-05",
      category: "Implications for Business & Society",
    },
  ],
};
