import type { McqQuestion } from '../types/mcq';

export const QUESTIONS: McqQuestion[] = [
  {
    id: 'q_1_1_001',
    section: '1',
    sectionTitle: 'Generative AI Methods and Methodologies',
    subtopicCode: '1.1',
    subtopicTitle: 'Define Generative AI',
    difficulty: 'Easy',
    question:
      'How does Generative AI primarily differ from predictive, discriminative, and analytical AI models?',
    options: {
      A: 'Generative AI creates original content such as text, images, or audio from learned patterns, whereas the others classify data, forecast outcomes, or uncover insights.',
      B: 'Generative AI only analyzes structured numerical spreadsheets, whereas the others process unstructured media files.',
      C: 'Generative AI relies strictly on manually coded if-then rules, whereas the others require neural networks.',
      D: 'Generative AI evaluates historical data to assign labels without producing any new media or text.',
    },
    correctAnswer: 'A',
    explanationEN:
      'Generative AI models learn underlying data distributions to produce new content (text, images, audio, video). In contrast, analytical AI examines data for insights, predictive AI forecasts future values or trends, and discriminative AI classifies or separates existing inputs into categories.',
    explanationMR:
      'जनरेटिव्ह एआय (Generative AI) शिकलेल्या पॅटर्नवरून नवीन मजकूर, चित्रे किंवा ऑडिओ तयार करते, तर विश्लेषणात्मक, भाकित करणारे आणि वर्गीकरण करणारे एआय मॉडेल्स डेटा तपासणे, अंदाज वर्तवणे किंवा वर्गीकरण करणे ही कामे करतात.',
    optionExplanations: {
      A: {
        en: 'Correct — Generative AI synthesizes new outputs, while analytical, predictive, and discriminative AI interpret, forecast, or classify data.',
        mr: 'बरोबर — जनरेटिव्ह एआय नवीन आशय तयार करते, तर इतर मॉडेल्स विश्लेषण, अंदाज किंवा वर्गीकरण करतात.',
      },
      B: {
        en: 'Wrong — Generative AI excels with unstructured data like text and images, not solely numerical spreadsheets.',
        mr: 'चुकीचे — जनरेटिव्ह एआय केवळ संख्यात्मक तक्त्यांपुरते मर्यादित नसून मजकूर व चित्रांवर काम करते.',
      },
      C: {
        en: 'Wrong — Generative AI uses deep neural networks such as transformers and diffusion models rather than static if-then rules.',
        mr: 'चुकीचे — जनरेटिव्ह एआय स्थिर नियमांऐवजी प्रगत न्यूरल नेटवर्कचा वापर करते.',
      },
      D: {
        en: 'Wrong — Assigning labels without creating new content describes discriminative AI, not Generative AI.',
        mr: 'चुकीचे — नवीन काही न तयार करता डेटाचे वर्गीकरण करणे हे डिस्क्रिमिनेटिव्ह एआयचे काम आहे.',
      },
    },
    memoryTip:
      'Generative = Creates new content; Predictive/Discriminative/Analytical = Forecasts, labels, or analyzes existing data.',
  },
  {
    id: 'q_1_1_002',
    section: '1',
    sectionTitle: 'Generative AI Methods and Methodologies',
    subtopicCode: '1.1',
    subtopicTitle: 'Define Generative AI',
    difficulty: 'Medium',
    question:
      'A project manager needs a customized three-paragraph announcement introducing a new remote-work policy in a friendly tone, rather than a list of existing HR articles on the web. Why is a Generative AI tool like ChatGPT or Claude better suited than a traditional search engine for this task?',
    options: {
      A: 'A search engine automatically deletes outdated company documents from the internet.',
      B: 'A search engine cannot return results unless the exact policy already exists word-for-word online.',
      C: 'Generative AI synthesizes original, tailored text matching the requested tone, while a search engine retrieves links to existing pages.',
      D: 'Generative AI indexes live websites faster than search engines and guarantees zero factual errors.',
    },
    correctAnswer: 'C',
    explanationEN:
      'Traditional search engines locate and rank existing web pages relevant to keywords. Generative AI tools like ChatGPT and Claude create new, customized drafts shaped to specific instructions such as length and tone.',
    explanationMR:
      'पारंपरिक सर्च इंजिन इंटरनेटवर आधीपासून उपलब्ध असलेली पाने शोधून दाखवतात, तर ChatGPT किंवा Claude सारखी जनरेटिव्ह एआय साधने दिलेल्या सूचनेनुसार आणि शैलीनुसार नवीन मजकूर तयार करतात.',
    optionExplanations: {
      A: {
        en: 'Wrong — Search engines index and rank web pages; they do not delete company files.',
        mr: 'चुकीचे — सर्च इंजिन कोणतीही कंपनीची कागदपत्रे हटवत नाहीत.',
      },
      B: {
        en: 'Wrong — Search engines match keywords and related concepts even without an exact word-for-word match.',
        mr: 'चुकीचे — सर्च इंजिन शब्दांशी मिळतेजुळते निकालही दाखवू शकतात, तंतोतंत जुळणे आवश्यक नसते.',
      },
      C: {
        en: 'Correct — Generative AI composes bespoke content on demand, whereas search engines retrieve existing sources.',
        mr: 'बरोबर — जनरेटिव्ह एआय मागणीनुसार नवीन मजकूर लिहिते, तर सर्च इंजिन फक्त जुने दुवे शोधून देते.',
      },
      D: {
        en: 'Wrong — Generative AI does not replace search indexing and is known to sometimes produce inaccurate details.',
        mr: 'चुकीचे — जनरेटिव्ह एआय अचूकतेची शंभर टक्के हमी देत नाही.',
      },
    },
    memoryTip:
      'Search engine = Finds what exists; Generative AI = Writes what you need.',
  },
  {
    id: 'q_1_2_001',
    section: '1',
    sectionTitle: 'Generative AI Methods and Methodologies',
    subtopicCode: '1.2',
    subtopicTitle: 'Basic processes Generative AI uses to produce an output',
    difficulty: 'Medium',
    question:
      'Which Generative AI architecture produces images by gradually removing random visual noise over multiple steps based on learned manually tagged text–image pairs?',
    options: {
      A: 'Analytical regression model',
      B: 'Diffusion model',
      C: 'Relational database index',
      D: 'Rule-based decision tree',
    },
    correctAnswer: 'B',
    explanationEN:
      'Diffusion models, used in tools like DALL-E and Adobe Firefly, learn from manually tagged text–image pairs by adding noise during training and iteratively denoising random noise into coherent images during generation.',
    explanationMR:
      'डिफ्यूजन मॉडेल (Diffusion model) प्रशिक्षणादरम्यान मजकूर-चित्र जोड्यांवरून शिकते आणि चित्र तयार करताना यादृच्छिक नॉइज (गोंधळ) टप्प्याटप्प्याने कमी करत स्पष्ट चित्र साकारते.',
    optionExplanations: {
      A: {
        en: 'Wrong — Regression models predict continuous numerical values rather than generating images.',
        mr: 'चुकीचे — रिग्रेशन मॉडेल चित्रे तयार न करता संख्यात्मक अंदाज वर्तवते.',
      },
      B: {
        en: 'Correct — Diffusion models iteratively refine random noise into structured images guided by text prompts.',
        mr: 'बरोबर — डिफ्यूजन मॉडेल नॉइज कमी करत मजकुराशी सुसंगत चित्र तयार करते.',
      },
      C: {
        en: 'Wrong — A database index speeds up data lookup and does not synthesize visual media.',
        mr: 'चुकीचे — डेटाबेस इंडेक्स केवळ डेटा जलद शोधण्यासाठी वापरला जातो.',
      },
      D: {
        en: 'Wrong — Decision trees classify structured inputs using fixed splits rather than generating images.',
        mr: 'चुकीचे — डिसीजन ट्री डेटाचे वर्गीकरण करण्यासाठी असते, चित्रनिर्मितीसाठी नाही.',
      },
    },
    memoryTip: 'Diffusion = Denoising step by step to reveal an image.',
  },
  {
    id: 'q_1_2_002',
    section: '1',
    sectionTitle: 'Generative AI Methods and Methodologies',
    subtopicCode: '1.2',
    subtopicTitle: 'Basic processes Generative AI uses to produce an output',
    difficulty: 'Easy',
    question:
      'Which statement accurately describes the foundational models and infrastructure used in modern Generative AI?',
    options: {
      A: 'OpenAI GPTs, Google Gemini, Anthropic Claude, and Meta LLaMA are exclusively image-generation models.',
      B: 'DALL-E and Adobe Firefly operate solely on small spreadsheets without needing tagged text–image pairs.',
      C: 'Large Language Models can be trained effectively from scratch on a basic smartphone CPU in minutes.',
      D: 'Large Language Models such as GPT, Gemini, Claude, and LLaMA rely on massive training datasets and powerful GPUs, while architectures include transformers, GANs, VAEs, and diffusion models.',
    },
    correctAnswer: 'D',
    explanationEN:
      'Text-focused Large Language Models (OpenAI GPTs, Google Gemini, Anthropic Claude, Meta LLaMA) require vast training datasets and powerful GPUs. Image models such as DALL-E and Adobe Firefly rely on manually tagged text–image pairs, alongside core generative architectures like transformers, diffusion models, GANs, and VAEs.',
    explanationMR:
      'GPT, Gemini, Claude आणि LLaMA यांसारख्या मोठ्या भाषा मॉडेल्सना प्रचंड डेटा आणि शक्तिशाली GPUs लागतात. तसेच ट्रान्सफॉर्मर्स, GANs, VAEs आणि डिफ्यूजन हे जनरेटिव्ह एआयचे मुख्य तंत्र आहेत.',
    optionExplanations: {
      A: {
        en: 'Wrong — GPT, Gemini, Claude, and LLaMA are primarily text/multimodal LLMs, whereas DALL-E and Adobe Firefly are dedicated image models.',
        mr: 'चुकीचे — ही सर्व प्रामुख्याने मजकूर व भाषा मॉडेल्स आहेत, फक्त चित्रनिर्मितीची मॉडेल्स नाहीत.',
      },
      B: {
        en: 'Wrong — Image generators like DALL-E and Adobe Firefly are trained on large collections of manually tagged text–image pairs.',
        mr: 'चुकीचे — DALL-E आणि Adobe Firefly सारखी मॉडेल्स मजकूर आणि चित्रांच्या जोड्यांवर प्रशिक्षित असतात.',
      },
      C: {
        en: 'Wrong — Training an LLM requires massive datasets and high-performance GPU clusters, not a smartphone CPU.',
        mr: 'चुकीचे — LLM प्रशिक्षित करण्यासाठी साध्या फोनचा CPU पुरेसा नसून शक्तिशाली GPUs लागतात.',
      },
      D: {
        en: 'Correct — It accurately pairs real-world LLMs with their compute/data requirements and lists key generative architectures.',
        mr: 'बरोबर — या पर्यायात प्रसिद्ध भाषा मॉडेल्स, त्यांची GPU गरज आणि मुख्य तंत्रांची अचूक माहिती आहे.',
      },
    },
    memoryTip:
      'Text = GPT, Gemini, Claude, LLaMA (big data + GPUs); Image = DALL-E, Firefly (text–image pairs).',
  },
  {
    id: 'q_1_3_001',
    section: '1',
    sectionTitle: 'Generative AI Methods and Methodologies',
    subtopicCode: '1.3',
    subtopicTitle: 'Input and output types',
    difficulty: 'Easy',
    question:
      'A podcast producer uploads an interview audio recording into a Generative AI tool to produce a written summary, and then uploads a product photo to create a short promotional video clip. Which set represents the input and output types supported by Generative AI?',
    options: {
      A: 'Inputs are restricted to plain text, while outputs can only be text or images.',
      B: 'Inputs can be audio or images, while outputs are limited exclusively to audio files.',
      C: 'Both inputs and outputs can span text, audio, video, and images.',
      D: 'Inputs must be video files, while outputs are always generic text transcripts.',
    },
    correctAnswer: 'C',
    explanationEN:
      'Generative AI systems accept multimodal inputs—text, audio, video, and images—and can generate generic text, video, image, and audio outputs depending on the task.',
    explanationMR:
      'जनरेटिव्ह एआयमध्ये मजकूर, ऑडिओ, व्हिडिओ आणि चित्रे या चारही प्रकारचे इनपुट देता येतात आणि त्यातून मजकूर, व्हिडिओ, चित्र किंवा ऑडिओ असे आउटपुट मिळवता येतात.',
    optionExplanations: {
      A: {
        en: 'Wrong — Modern Generative AI accepts audio, video, and image inputs in addition to text.',
        mr: 'चुकीचे — जनरेटिव्ह एआय केवळ मजकुरापुरते मर्यादित नसून ऑडिओ, व्हिडिओ आणि चित्रेही स्वीकारते.',
      },
      B: {
        en: 'Wrong — Outputs are not restricted to audio; systems also output text, images, and video.',
        mr: 'चुकीचे — आउटपुट फक्त ऑडिओपुरते मर्यादित नसते.',
      },
      C: {
        en: 'Correct — Generative AI supports text, audio, video, and images for both inputs and outputs.',
        mr: 'बरोबर — इनपुट आणि आउटपुट या दोन्ही बाजूंनी मजकूर, ऑडिओ, व्हिडिओ आणि चित्रे समर्थित असतात.',
      },
      D: {
        en: 'Wrong — Inputs do not have to be video, and outputs extend well beyond transcripts.',
        mr: 'चुकीचे — इनपुट व्हिडिओच असावा अशी अट नसते आणि आउटपुटही विविध प्रकारचे असू शकते.',
      },
    },
    memoryTip:
      '4x4 Modalities: Text, Audio, Video, Images go in — and can come out.',
  },
  {
    id: 'q_1_4_001',
    section: '1',
    sectionTitle: 'Generative AI Methods and Methodologies',
    subtopicCode: '1.4',
    subtopicTitle: 'Customized Generative AI models',
    difficulty: 'Medium',
    question:
      'A university writing center wants an AI assistant pre-configured with its citation handbook, tutoring tone, and rubric so students do not have to re-explain the rules in every new chat. Which solution best fits this need?',
    options: {
      A: 'Creating a Custom GPT, Google Gem, or Microsoft Copilot tailored with specific instructions and reference files',
      B: 'Training a brand-new foundational transformer model from scratch using public web crawls',
      C: 'Using an unconfigured search engine with private browsing enabled',
      D: 'Running a basic spellchecker plugin inside a spreadsheet application',
    },
    correctAnswer: 'A',
    explanationEN:
      'Customized Generative AI experiences—such as OpenAI Custom GPTs, Google Gems, and Microsoft Copilots—allow organizations to embed persistent instructions, tone, and knowledge files for repeated workflows without training a model from scratch.',
    explanationMR:
      'Custom GPT, Google Gems किंवा Microsoft Copilot यांसारख्या कस्टमाइज्ड मॉडेल्समध्ये नियम, शैली आणि संदर्भ फायली एकदाच जतन करता येतात, त्यामुळे प्रत्येक वेळी पुन्हा सूचना देण्याची गरज राहत नाही.',
    optionExplanations: {
      A: {
        en: 'Correct — Custom GPTs, Google Gems, and Microsoft Copilots are specifically built for tailored, reusable AI assistants.',
        mr: 'बरोबर — Custom GPT, Google Gems आणि Microsoft Copilot ही साधने विशिष्ट नियमांनुसार वैयक्तिकृत सहाय्यक तयार करण्यासाठीच आहेत.',
      },
      B: {
        en: 'Wrong — Training a foundational model from scratch is prohibitively expensive and unnecessary for custom instructions.',
        mr: 'चुकीचे — शून्यापासून नवीन मॉडेल प्रशिक्षित करणे अत्यंत खर्चिक आणि अनावश्यक आहे.',
      },
      C: {
        en: 'Wrong — A search engine cannot act as a persistent, rubric-guided writing tutor.',
        mr: 'चुकीचे — सर्च इंजिन मार्गदर्शकासारखे वैयक्तिकृत सहाय्य करू शकत नाही.',
      },
      D: {
        en: 'Wrong — A spreadsheet spellchecker lacks generative tutoring and rubric-checking capabilities.',
        mr: 'चुकीचे — साधा स्पेलचेकर नियमांनुसार लेखन मार्गदर्शन करू शकत नाही.',
      },
    },
    memoryTip:
      'Need reusable rules & files? Pick Custom GPT, Google Gems, or Microsoft Copilots.',
  },
  {
    id: 'q_1_5_001',
    section: '1',
    sectionTitle: 'Generative AI Methods and Methodologies',
    subtopicCode: '1.5',
    subtopicTitle: 'Select appropriate tool',
    difficulty: 'Hard',
    question:
      'A healthcare analytics firm needs to deploy a Generative AI workflow for internal patient-communication templates. Strict compliance requires enterprise data privacy, security controls, customizability, and reliable vendor support rather than quick social-media graphics. Which tool choice and evaluation criteria are most appropriate?',
    options: {
      A: 'Canva or Adobe Express, prioritized solely because they offer drag-and-drop poster templates at low cost',
      B: 'Microsoft Azure AI Studio or enterprise Copilot/Claude tiers, selected after evaluating data privacy, security, customizability, cost, and support',
      C: 'A random unverified browser extension running Stable Diffusion, chosen for maximum visual creativity',
      D: 'MetaGPT, selected exclusively for generating short marketing videos without security review',
    },
    correctAnswer: 'B',
    explanationEN:
      'Selecting the right Generative AI tool requires weighing purpose, functionality, ease of use, cost, updates/support, data privacy, security, quality, and customizability. For regulated enterprise text workflows, platforms like Microsoft Azure AI Studio (or enterprise Copilot/Claude environments) address privacy, security, support, and customization.',
    explanationMR:
      'आरोग्य क्षेत्रासारख्या संवेदनशील कामात डेटा गोपनीयता, सुरक्षा, कस्टमायझेशन, खर्च आणि तांत्रिक सहाय्य यांचा विचार करून Microsoft Azure AI Studio किंवा एंटरप्राइझ Copilot/Claude निवडणे सर्वात योग्य ठरते.',
    optionExplanations: {
      A: {
        en: 'Wrong — Canva and Adobe Express target visual design and marketing graphics rather than enterprise compliance workflows.',
        mr: 'चुकीचे — Canva आणि Adobe Express ही मुख्यत्वे डिझाइनची साधने आहेत, एंटरप्राइझ डेटा सुरक्षेसाठी नाहीत.',
      },
      B: {
        en: 'Correct — It matches an enterprise-grade platform to the task while applying key selection criteria like privacy, security, customizability, and support.',
        mr: 'बरोबर — यात कामाच्या स्वरूपानुसार सुरक्षित, गोपनीय आणि कस्टमायझेबल प्लॅटफॉर्मची अचूक निवड केली आहे.',
      },
      C: {
        en: 'Wrong — Stable Diffusion is an image model, and an unverified extension violates data privacy and security requirements.',
        mr: 'चुकीचे — Stable Diffusion चित्रांसाठी आहे आणि अप्रमाणित एक्स्टेंशनमुळे सुरक्षेचा धोका निर्माण होतो.',
      },
      D: {
        en: 'Wrong — MetaGPT is a multi-agent coding/workflow framework, not a video tool, and skipping security review is unsafe.',
        mr: 'चुकीचे — MetaGPT व्हिडिओ बनवण्याचे साधन नाही आणि सुरक्षा तपासणीशिवाय वापरणे अयोग्य आहे.',
      },
    },
    memoryTip:
      'Tool Selection Checklist: Purpose, Ease, Cost, Support, Privacy, Security, Quality, Customizability.',
  },
  {
    id: 'q_1_5_002',
    section: '1',
    sectionTitle: 'Generative AI Methods and Methodologies',
    subtopicCode: '1.5',
    subtopicTitle: 'Select appropriate tool',
    difficulty: 'Easy',
    question:
      'A small bakery owner with no graphic design background wants to quickly produce branded Instagram flyers and promotional posters at low cost with minimal learning curve. Which Generative AI tools best match these considerations?',
    options: {
      A: 'Canva or Adobe Express, due to ease of use, visual design functionality, and affordable pricing',
      B: 'Microsoft Azure AI Studio, because it requires configuring cloud model endpoints and custom APIs',
      C: 'MetaGPT, because it specializes in multi-agent software engineering workflows',
      D: 'Command-line Stable Diffusion compiled manually on a dedicated GPU cluster',
    },
    correctAnswer: 'A',
    explanationEN:
      'When selecting a tool, matching purpose, functionality, ease of use, and cost is essential. Canva and Adobe Express are purpose-built for accessible visual design and marketing assets for non-designers.',
    explanationMR:
      'तांत्रिक ज्ञान नसलेल्या छोट्या व्यावसायिकाला कमी खर्चात आणि सहजपणे आकर्षक पोस्टर्स बनवण्यासाठी Canva किंवा Adobe Express ही साधने वापरण्यास सोपी व योग्य ठरतात.',
    optionExplanations: {
      A: {
        en: 'Correct — Canva and Adobe Express balance purpose, ease of use, visual quality, and low cost.',
        mr: 'बरोबर — Canva आणि Adobe Express हे डिझाइनसाठी सोपे, परवडणारे आणि उपयुक्त पर्याय आहेत.',
      },
      B: {
        en: 'Wrong — Azure AI Studio is built for developers and enterprises deploying AI infrastructure, not quick bakery flyers.',
        mr: 'चुकीचे — Azure AI Studio हे डेव्हलपर्स आणि मोठ्या कंपन्यांसाठी आहे, साध्या पोस्टर्ससाठी नाही.',
      },
      C: {
        en: 'Wrong — MetaGPT focuses on multi-agent coding and technical workflows rather than social media posters.',
        mr: 'चुकीचे — MetaGPT सॉफ्टवेअर विकास प्रक्रियेसाठी वापरले जाते.',
      },
      D: {
        en: 'Wrong — Self-hosting Stable Diffusion via command line has a steep technical barrier and fails the ease-of-use criterion.',
        mr: 'चुकीचे — कमांड-लाइनवर Stable Diffusion चालवणे सर्वसामान्य वापरकर्त्यासाठी कठीण आहे.',
      },
    },
    memoryTip:
      'Non-designer visual flyers + ease of use -> Canva or Adobe Express.',
  },
  {
    id: 'q_1_6_001',
    section: '1',
    sectionTitle: 'Generative AI Methods and Methodologies',
    subtopicCode: '1.6',
    subtopicTitle: 'Limitations of Generative AI',
    difficulty: 'Medium',
    question:
      'An illustrator uses an AI image generator to create a cozy living room scene. Upon inspection, the artwork shows two wall clocks displaying completely different times, and a follow-up text prompt produces confident but fabricated historical dates. What limitations of Generative AI do these issues demonstrate?',
    options: {
      A: 'Permanent immunity to obsolescence and guaranteed factual consistency',
      B: 'Offline-only operation that prevents the tool from using internet data',
      C: 'Universal global privacy standards that restrict visual detail',
      D: 'Visual consistency errors and unreliable output such as hallucinations and misinformation',
    },
    correctAnswer: 'D',
    explanationEN:
      'Generative AI exhibits key limitations: inconsistent details within outputs (such as two clocks showing two different times), hallucinations or misinformation that make outputs unreliable, high power and data/internet needs, uneven privacy standards, and rapid updates that can make earlier work obsolete.',
    explanationMR:
      'एकाच चित्रात दोन घड्याळे वेगवेगळ्या वेळा दाखवणे हे सातत्याच्या अभावाचे (consistency issue) उदाहरण आहे, तर चुकीच्या तारखा देणे हे हॅल्युसिनेशन आणि अविश्वसनीय आउटपुट ही जनरेटिव्ह एआयची मर्यादा दर्शवते.',
    optionExplanations: {
      A: {
        en: 'Wrong — Rapid technological changes often make prior outputs obsolete, and consistency is not guaranteed.',
        mr: 'चुकीचे — वेगाने बदलणाऱ्या तंत्रज्ञानामुळे जुने काम कालबाह्य होऊ शकते आणि सातत्याची हमी नसते.',
      },
      B: {
        en: 'Wrong — Most Generative AI tools require significant power and data/internet access rather than running purely offline.',
        mr: 'चुकीचे — जनरेटिव्ह एआय साधनांना सहसा वीज आणि इंटरनेट/डेटाची आवश्यकता असते.',
      },
      C: {
        en: 'Wrong — There is no single universal privacy standard across Generative AI tools, and privacy rules do not cause mismatched clocks.',
        mr: 'चुकीचे — सर्वत्र लागू होणारा एकच गोपनीयता नियम नाही आणि घड्याळांमधील फरकाशी त्याचा संबंध नाही.',
      },
      D: {
        en: 'Correct — Mismatched clocks illustrate consistency issues, while fabricated dates illustrate hallucinations and unreliable outputs.',
        mr: 'बरोबर — वेगवेगळ्या वेळा दाखवणारी घड्याळे व चुकीची माहिती ही जनरेटिव्ह एआयच्या मर्यादांची स्पष्ट उदाहरणे आहेत.',
      },
    },
    memoryTip:
      'Two clocks, two times = Consistency issue; Made-up facts = Hallucinations.',
  },
  {
    id: 'q_2_1_001',
    section: '2',
    sectionTitle: 'Basic Prompt Engineering',
    subtopicCode: '2.1',
    subtopicTitle: 'Textual prompt types',
    difficulty: 'Easy',
    question:
      'A marketing coordinator is launching a new eco-friendly water bottle and asks an AI assistant: "Give me 15 creative campaign slogans and unusual launch event concepts we haven\'t tried before." Which textual prompt type is the coordinator using?',
    options: {
      A: 'Summarization',
      B: 'Ideation',
      C: 'Content gathering',
      D: 'Proofreading',
    },
    correctAnswer: 'B',
    explanationEN:
      'Textual prompt types include content gathering, summarization, content creation, and ideation. Asking the AI to brainstorm fresh slogans and event concepts is a classic ideation prompt.',
    explanationMR:
      'नवीन मोहिमेसाठी १५ कल्पक घोषणा आणि वेगळ्या कार्यक्रमांच्या कल्पना मागणे हे \'आयडिएशन\' (Ideation - कल्पना सुचवणे) या मजकूर प्रॉम्प्ट प्रकाराचे उदाहरण आहे.',
    optionExplanations: {
      A: {
        en: 'Wrong — Summarization condenses an existing longer source into key points rather than brainstorming new concepts.',
        mr: 'चुकीचे — सारांश (Summarization) म्हणजे मोठ्या मजकुराचे संक्षिप्त रूप देणे, नवीन कल्पना शोधणे नव्हे.',
      },
      B: {
        en: 'Correct — Brainstorming multiple creative slogans and event concepts is ideation.',
        mr: 'बरोबर — नवीन घोषणा आणि कल्पना सुचवायला सांगणे म्हणजे आयडिएशन प्रॉम्प्ट होय.',
      },
      C: {
        en: 'Wrong — Content gathering collects background facts or source material rather than inventing original ideas.',
        mr: 'चुकीचे — आशय संकलनात (Content gathering) विद्यमान माहिती गोळा केली जाते.',
      },
      D: {
        en: 'Wrong — Proofreading checks existing text for grammar and errors; it is a content transformation task.',
        mr: 'चुकीचे — प्रूफरीडिंगमध्ये आधी लिहिलेल्या मजकुरातील चुका दुरुस्त केल्या जातात.',
      },
    },
    memoryTip: '4 Text Prompt Types: Gather, Summarize, Create, Ideate (brainstorm).',
  },
  {
    id: 'q_2_2_001',
    section: '2',
    sectionTitle: 'Basic Prompt Engineering',
    subtopicCode: '2.2',
    subtopicTitle: 'Transform content prompts',
    difficulty: 'Medium',
    question:
      'A high school biology teacher pastes a dense, university-level research article on photosynthesis into an AI tool and asks it to rewrite the explanation at a 9th-grade reading level using everyday analogies and a study quiz. Which content transformation prompt goal does this best illustrate?',
    options: {
      A: 'Personalizing and adapting content for learning',
      B: 'Generating an avatar video from scratch',
      C: 'Reverse prompting an image style',
      D: 'Conducting self-consistency verification',
    },
    correctAnswer: 'A',
    explanationEN:
      'Transform content prompts include reformatting, editing/proofreading, visualizing content, changing media type, translating, and personalizing/adapting content for learning—such as adjusting reading difficulty and adding study aids for students.',
    explanationMR:
      'क्लिष्ट संशोधन लेख नववीच्या विद्यार्थ्यांना समजेल अशा सोप्या भाषेत आणि उदाहरणांसह रूपांतरित करणे म्हणजे \'शिक्षणासाठी आशय अनुकूल करणे\' (Personalizing / adapting content for learning) होय.',
    optionExplanations: {
      A: {
        en: 'Correct — Adjusting complexity and adding analogies for a specific student level adapts the material for learning.',
        mr: 'बरोबर — विद्यार्थ्यांच्या वयोगटानुसार आणि आकलन क्षमतेनुसार मजकूर सोपा करणे म्हणजे शिक्षणासाठी आशय अनुकूल करणे.',
      },
      B: {
        en: 'Wrong — No video avatar is being produced; the task transforms written text for learners.',
        mr: 'चुकीचे — येथे कोणताही व्हिडिओ अवतार तयार केला जात नसून मजकूर बदलला जात आहे.',
      },
      C: {
        en: 'Wrong — Reverse prompting asks the AI to deduce a prompt from an output, which is not happening here.',
        mr: 'चुकीचे — रिव्हर्स प्रॉम्प्टिंगमध्ये आउटपुटवरून प्रॉम्प्ट काढला जातो.',
      },
      D: {
        en: 'Wrong — Self-consistency is an advanced reasoning technique comparing multiple outputs, not simplifying text for students.',
        mr: 'चुकीचे — सेल्फ-कन्सिस्टन्सी हे तार्किक पडताळणीचे तंत्र आहे.',
      },
    },
    memoryTip:
      'Transform Prompts: Reformat, Proofread, Visualize, Change media, Translate, Adapt for learning.',
  },
  {
    id: 'q_2_2_002',
    section: '2',
    sectionTitle: 'Basic Prompt Engineering',
    subtopicCode: '2.2',
    subtopicTitle: 'Transform content prompts',
    difficulty: 'Easy',
    question:
      'An operations lead pastes a long, unstructured transcript from a 45-minute team meeting into Claude and prompts: "Convert these notes into a markdown table with columns for Action Item, Owner, and Deadline, and fix any spelling mistakes." Which two content transformation tasks are requested?',
    options: {
      A: 'Reformatting to meet requirements and editing/proofreading',
      B: 'Colorizing black-and-white video and automated subtitling',
      C: 'Generating knowledge and reverse prompting',
      D: 'Interpolating images and removing objects',
    },
    correctAnswer: 'A',
    explanationEN:
      'Structuring messy meeting notes into a specific markdown table fulfills "reformatting to meet requirements," while fixing spelling errors fulfills "editing and proofreading documents."',
    explanationMR:
      'अव्यवस्थित नोंदींचे विशिष्ट तक्त्यात (table) रूपांतर करणे म्हणजे \'आवश्यकतेनुसार फॉरमॅट बदलणे\' आणि शुद्धलेखनाच्या चुका सुधारणे म्हणजे \'संपादन व प्रूफरीडिंग\' होय.',
    optionExplanations: {
      A: {
        en: 'Correct — Converting prose into a required table format and correcting spelling directly match those two transformation tasks.',
        mr: 'बरोबर — तक्त्यात मांडणी करणे आणि चुका दुरुस्त करणे ही दोन्ही कंटेंट ट्रान्सफॉर्मेशनची कामे आहेत.',
      },
      B: {
        en: 'Wrong — Colorizing video and subtitling are video transformation prompts, not text editing.',
        mr: 'चुकीचे — व्हिडिओ रंगीत करणे आणि सबटायटल्स देणे हे व्हिडिओ प्रॉम्प्टचे प्रकार आहेत.',
      },
      C: {
        en: 'Wrong — Generate knowledge and reverse prompting are prompt refinement techniques, not table formatting and proofreading.',
        mr: 'चुकीचे — ही प्रॉम्प्ट सुधारण्याची तंत्रे आहेत, मजकूर फॉरमॅटिंगची नाहीत.',
      },
      D: {
        en: 'Wrong — Image interpolation and object removal apply to visual/video media rather than text transcripts.',
        mr: 'चुकीचे — हे पर्याय चित्र आणि व्हिडिओ संपादनाशी संबंधित आहेत.',
      },
    },
    memoryTip: 'Table layout = Reformatting; Fixing typos = Editing & proofreading.',
  },
  {
    id: 'q_2_3_001',
    section: '2',
    sectionTitle: 'Basic Prompt Engineering',
    subtopicCode: '2.3',
    subtopicTitle: 'Image creation & transformation prompts',
    difficulty: 'Easy',
    question:
      'An e-commerce accessibility specialist uploads product photos to an AI tool and prompts it to generate detailed alt-text captions explaining what appears in each picture. Which image prompt category is being used?',
    options: {
      A: 'Producing an image for a commercial purpose',
      B: 'Transforming an existing image\'s lighting',
      C: 'Describing image content',
      D: 'Interpolating between two video frames',
    },
    correctAnswer: 'C',
    explanationEN:
      'Image creation and transformation prompts cover four core uses: producing an image for a purpose, exploring visual ideas, transforming an existing image, and describing image content (such as writing alt-text).',
    explanationMR:
      'उत्पादनाचे छायाचित्र अपलोड करून त्या चित्रात काय आहे याचे वर्णन (alt-text) मागणे हा \'चित्रातील आशय वर्णन करणे\' (Describing image content) या प्रकाराचा वापर आहे.',
    optionExplanations: {
      A: {
        en: 'Wrong — The specialist is requesting a written description of an existing photo, not generating a new image.',
        mr: 'चुकीचे — येथे नवीन चित्र तयार केले जात नसून विद्यमान चित्राचे वर्णन मागितले आहे.',
      },
      B: {
        en: 'Wrong — The image itself is not being edited or restyled.',
        mr: 'चुकीचे — चित्रातील प्रकाश किंवा रूप बदलले जात नाही.',
      },
      C: {
        en: 'Correct — Generating alt-text captions directly falls under describing image content.',
        mr: 'बरोबर — चित्रातील घटकांचे वर्णन तयार करणे याला \'Describing image content\' म्हणतात.',
      },
      D: {
        en: 'Wrong — Frame interpolation is a video transformation technique, not a still-image description task.',
        mr: 'चुकीचे — फ्रेम इंटरपोलेशन हे व्हिडिओशी संबंधित तंत्र आहे.',
      },
    },
    memoryTip:
      '4 Image Prompt Uses: Produce for purpose, Explore ideas, Transform image, Describe content.',
  },
  {
    id: 'q_2_4_001',
    section: '2',
    sectionTitle: 'Basic Prompt Engineering',
    subtopicCode: '2.4',
    subtopicTitle: 'Video creation & transformation prompts',
    difficulty: 'Medium',
    question:
      'Which set consists entirely of valid Generative AI video creation and transformation capabilities?',
    options: {
      A: 'Compiling SQL schemas, normalizing database tables, and writing unit tests',
      B: 'Translating static spreadsheets, summarizing PDFs, and proofreading emails',
      C: 'Calculating regression slopes, sorting arrays, and indexing web crawlers',
      D: 'Interpolating between images, colorizing black-and-white footage, generating a script-reading avatar, and automated subtitling',
    },
    correctAnswer: 'D',
    explanationEN:
      'Generative AI video creation and transformation prompts support adding motion, interpolating between images, colorizing black-and-white video, generating video from a prompt, generating an avatar that reads a script, adding/removing objects, and automated subtitling.',
    explanationMR:
      'दोन चित्रांमधील हालचाल जोडणे (interpolation), कृष्णधवल व्हिडिओ रंगीत करणे, स्क्रिप्ट वाचणारा अवतार तयार करणे आणि स्वयंचलित सबटायटल्स देणे या सर्व जनरेटिव्ह एआय व्हिडिओ प्रॉम्प्टच्या क्षमता आहेत.',
    optionExplanations: {
      A: {
        en: 'Wrong — Database schemas and unit tests belong to software engineering, not video creation.',
        mr: 'चुकीचे — डेटाबेस आणि सॉफ्टवेअर चाचणी ही व्हिडिओ निर्मितीची कामे नाहीत.',
      },
      B: {
        en: 'Wrong — Spreadsheets, PDFs, and emails involve text transformation rather than video workflows.',
        mr: 'चुकीचे — ही सर्व मजकुराशी संबंधित कामे आहेत, व्हिडिओशी नाहीत.',
      },
      C: {
        en: 'Wrong — Statistical calculations and indexing are analytical/computing operations, not video generation.',
        mr: 'चुकीचे — सांख्यिकीय गणिते आणि इंडेक्सिंग यांचा व्हिडिओ प्रॉम्प्टशी संबंध नाही.',
      },
      D: {
        en: 'Correct — Every item listed is an authentic video creation or transformation capability.',
        mr: 'बरोबर — या पर्यायातील सर्व उदाहरणे व्हिडिओ निर्मिती व रूपांतरणाची आहेत.',
      },
    },
    memoryTip:
      'Video Prompts: Motion, Interpolate, Colorize, Text-to-video, Avatar, Add/Remove objects, Auto-subtitles.',
  },
  {
    id: 'q_3_1_001',
    section: '3',
    sectionTitle: 'Prompt Refinement',
    subtopicCode: '3.1',
    subtopicTitle: 'Improve prompt',
    difficulty: 'Medium',
    question:
      'An HR specialist types "Write a layoff message" into an AI tool and receives a cold, generic paragraph. To refine the prompt, she rewrites it as: "Act as an empathetic HR Director writing to a departing remote team member of three years. Explain severance benefits clearly in a supportive, concise tone following our company\'s plain-language style guide." Which refinement elements did she add?',
    options: {
      A: 'Zero-shot chaining and temperature tuning',
      B: 'Image interpolation and glossary formatting',
      C: 'Persona, Context, Content specificity, and Style',
      D: 'Reverse prompting and training-data filtering',
    },
    correctAnswer: 'C',
    explanationEN:
      'Improving a prompt involves evaluating the initial output and refining four pillars: Persona (empathetic HR Director), Context (departing remote employee of three years), Content clarity/specificity (explain severance benefits), and Style (supportive, concise tone + style guide).',
    explanationMR:
      'या सुधारित प्रॉम्प्टमध्ये एआयला भूमिका दिली आहे (Persona), पार्श्वभूमी सांगितली आहे (Context), नेमका विषय स्पष्ट केला आहे (Content) आणि भाषाशैली व स्वर निश्चित केला आहे (Style).',
    optionExplanations: {
      A: {
        en: 'Wrong — The prompt did not modify model temperature or apply prompt chaining.',
        mr: 'चुकीचे — येथे टेम्परेचर सेटिंग किंवा प्रॉम्प्ट चेनिंग वापरलेले नाही.',
      },
      B: {
        en: 'Wrong — Image interpolation applies to video, and no translation glossary was supplied.',
        mr: 'चुकीचे — यात व्हिडिओ किंवा भाषांतर शब्दकोशाचा वापर केलेला नाही.',
      },
      C: {
        en: 'Correct — All four prompt refinement dimensions (Persona, Context, Content, Style) were clearly applied.',
        mr: 'बरोबर — भूमिका, संदर्भ, स्पष्ट आशय आणि शैली या चारही घटकांचा अचूक वापर केला आहे.',
      },
      D: {
        en: 'Wrong — She did not provide an output to reverse-engineer a prompt, nor did she alter training data.',
        mr: 'चुकीचे — येथे रिव्हर्स प्रॉम्प्टिंग किंवा प्रशिक्षण डेटामध्ये बदल केलेला नाही.',
      },
    },
    memoryTip:
      'Refine with P-C-C-S: Persona, Context, Content (clear/specific), Style (tone + guide).',
  },
  {
    id: 'q_3_2_001',
    section: '3',
    sectionTitle: 'Prompt Refinement',
    subtopicCode: '3.2',
    subtopicTitle: 'Additional inputs for better output',
    difficulty: 'Medium',
    question:
      'A localization team is translating a medical software manual into Marathi and notices the AI repeatedly translates specialized UI terms inconsistently. Which additional input should the team attach to the prompt to enforce uniform terminology?',
    options: {
      A: 'A bilingual glossary mapping approved source terms to exact target translations',
      B: 'A blank calendar template for scheduling meetings',
      C: 'A random sample of unrelated social-media posts',
      D: 'An audio recording of an informal team lunch',
    },
    correctAnswer: 'A',
    explanationEN:
      'Providing additional inputs improves AI output quality. For translation tasks, supplying a glossary ensures specialized terms are translated consistently; other helpful inputs include examples, templates, research documents, and earlier conversation history in the same thread.',
    explanationMR:
      'तांत्रिक किंवा वैद्यकीय शब्दांचे भाषांतर एकसमान राहण्यासाठी प्रॉम्प्टसोबत \'द्विभाषिक शब्दकोश\' (Glossary) जोडणे हा सर्वात प्रभावी अतिरिक्त इनपुट असतो.',
    optionExplanations: {
      A: {
        en: 'Correct — A glossary gives the model exact approved terminology pairs for accurate translation.',
        mr: 'बरोबर — शब्दकोश (Glossary) दिल्यामुळे तांत्रिक शब्दांचे भाषांतर सर्वत्र एकसारखे होते.',
      },
      B: {
        en: 'Wrong — A meeting template helps structure schedules, not standardize translation terminology.',
        mr: 'चुकीचे — कॅलेंडर टेम्पलेट भाषांतरातील अचूकतेसाठी उपयुक्त नाही.',
      },
      C: {
        en: 'Wrong — Unrelated posts introduce noise rather than domain-specific medical software vocabulary.',
        mr: 'चुकीचे — असंबंधित मजकुरामुळे एआयचे लक्ष विचलित होईल, अचूकता वाढणार नाही.',
      },
      D: {
        en: 'Wrong — Casual audio provides no standardized terminology for technical translation.',
        mr: 'चुकीचे — अनौपचारिक संभाषणातून तांत्रिक परिभाषा मिळू शकत नाही.',
      },
    },
    memoryTip:
      'Better Inputs: Examples, Glossary (translation), Templates, Research docs, Thread history.',
  },
  {
    id: 'q_3_2_002',
    section: '3',
    sectionTitle: 'Prompt Refinement',
    subtopicCode: '3.2',
    subtopicTitle: 'Additional inputs for better output',
    difficulty: 'Easy',
    question:
      'A consultant wants every client status update generated by Copilot to follow her firm\'s exact section headings, bullet structure, and sign-off format. Which additional input is most helpful to provide alongside her notes?',
    options: {
      A: 'A reusable formatting template showing the required headings and structure',
      B: 'A black-and-white photograph of the office lobby',
      C: 'A glossary of French culinary terms',
      D: 'A brand-new empty chat thread with zero prior instructions',
    },
    correctAnswer: 'A',
    explanationEN:
      'Templates are a core additional input for improving Generative AI consistency, ensuring outputs conform to an organization\'s exact structure and layout every time.',
    explanationMR:
      'प्रत्येक अहवाल कंपनीच्या ठराविक फॉरमॅटमध्येच येण्यासाठी नमुना साचा (Template) इनपुट म्हणून देणे सर्वात उपयुक्त ठरते.',
    optionExplanations: {
      A: {
        en: 'Correct — Providing a template guides the AI to mirror exact headings, structure, and sign-off conventions.',
        mr: 'बरोबर — टेम्पलेट दिल्यामुळे एआय नेमक्या शीर्षकांनुसार आणि रचनेनुसार आउटपुट देते.',
      },
      B: {
        en: 'Wrong — A lobby photograph conveys no text structure or reporting layout.',
        mr: 'चुकीचे — कार्यालयाच्या फोटोचा अहवालाच्या रचनेशी काहीही संबंध नाही.',
      },
      C: {
        en: 'Wrong — A culinary glossary is irrelevant to client consulting status updates.',
        mr: 'चुकीचे — पाककलेचा शब्दकोश व्यावसायिक अहवालासाठी उपयोगी नाही.',
      },
      D: {
        en: 'Wrong — Starting blank without a template forces the AI to guess the preferred layout.',
        mr: 'चुकीचे — कोणताही साचा न दिल्यास एआयला स्वतःच्या मनाने रचना ठरवावी लागेल.',
      },
    },
    memoryTip: 'Want exact layout every time? Attach a Template.',
  },
  {
    id: 'q_3_3_001',
    section: '3',
    sectionTitle: 'Prompt Refinement',
    subtopicCode: '3.3',
    subtopicTitle: 'Common prompting techniques',
    difficulty: 'Hard',
    question:
      'How does the self-consistency prompting technique improve reliability on complex reasoning problems compared to standard single-pass chain-of-thought prompting?',
    options: {
      A: 'It removes all reasoning steps so the model outputs only a single word immediately.',
      B: 'It generates multiple independent reasoning paths for the same prompt and selects the final answer that appears most consistently across them.',
      C: 'It trains the model\'s neural weights overnight on the user\'s private laptop.',
      D: 'It translates the prompt into three languages before discarding the user\'s original question.',
    },
    correctAnswer: 'B',
    explanationEN:
      'Self-consistency builds on chain-of-thought prompting by sampling multiple diverse reasoning paths for a problem and choosing the majority/most consistent answer, reducing single-path reasoning errors.',
    explanationMR:
      'सेल्फ-कन्सिस्टन्सी (Self-consistency) तंत्रामध्ये एकाच प्रश्नासाठी एआय अनेक स्वतंत्र तर्कमार्ग (reasoning paths) तयार करते आणि त्यापैकी सर्वाधिक वेळा येणारे सुसंगत उत्तर अंतिम म्हणून निवडते.',
    optionExplanations: {
      A: {
        en: 'Wrong — Self-consistency relies on multiple reasoning chains rather than skipping reasoning.',
        mr: 'चुकीचे — यात तर्क प्रक्रिया वगळली जात नाही, तर ती अनेक वेळा केली जाते.',
      },
      B: {
        en: 'Correct — Comparing several independent reasoning paths and taking the consensus answer defines self-consistency.',
        mr: 'बरोबर — अनेक तर्कमार्गांतून सर्वाधिक सुसंगत उत्तर निवडणे हीच सेल्फ-कन्सिस्टन्सीची पद्धत आहे.',
      },
      C: {
        en: 'Wrong — Prompting techniques adjust inference behavior without retraining model weights.',
        mr: 'चुकीचे — प्रॉम्प्टिंग तंत्रामुळे मॉडेलचे वेट्स पुन्हा प्रशिक्षित केले जात नाहीत.',
      },
      D: {
        en: 'Wrong — Multi-language translation is not part of self-consistency reasoning.',
        mr: 'चुकीचे — यात विविध भाषांमध्ये भाषांतर करण्याची प्रक्रिया नसते.',
      },
    },
    memoryTip:
      'Self-consistency = Ask multiple reasoning paths -> Pick the majority answer.',
  },
  {
    id: 'q_3_3_002',
    section: '3',
    sectionTitle: 'Prompt Refinement',
    subtopicCode: '3.3',
    subtopicTitle: 'Common prompting techniques',
    difficulty: 'Hard',
    question:
      'A product analyst wants to turn a 40-page customer survey into an executive launch brief. First, she prompts Gemini to extract the top five pain points; second, she feeds those pain points into a prompt to propose product fixes; third, she feeds the fixes into a final prompt to draft the executive memo. Which technique is she applying?',
    options: {
      A: 'Zero-shot prompting',
      B: 'Generate knowledge prompting',
      C: 'Few-shot prompting',
      D: 'Prompt chaining',
    },
    correctAnswer: 'D',
    explanationEN:
      'Prompt chaining breaks a complex, multi-stage workflow into sequential prompts where the output of one prompt becomes the input for the next, improving control and quality.',
    explanationMR:
      'एक मोठे काम लहान टप्प्यांत विभागून, पहिल्या प्रॉम्प्टचे उत्तर पुढच्या प्रॉम्प्टसाठी इनपुट म्हणून वापरणे याला \'प्रॉम्प्ट चेनिंग\' (Prompt chaining) म्हणतात.',
    optionExplanations: {
      A: {
        en: 'Wrong — Zero-shot prompting gives a single task with no examples or multi-step linked outputs.',
        mr: 'चुकीचे — झिरो-शॉट प्रॉम्प्टिंगमध्ये एकाच टप्प्यात उदाहरणाशिवाय काम दिले जाते.',
      },
      B: {
        en: 'Wrong — Generate knowledge prompting asks the AI to produce background facts before answering a question, not link three separate deliverable stages.',
        mr: 'चुकीचे — जनरेट नॉलेजमध्ये उत्तर देण्यापूर्वी पार्श्वभूमीची माहिती तयार केली जाते.',
      },
      C: {
        en: 'Wrong — Few-shot prompting supplies sample input-output pairs inside a single prompt rather than chaining sequential tasks.',
        mr: 'चुकीचे — फ्यू-शॉटमध्ये प्रॉम्प्टमध्ये उदाहरणे दिली जातात, टप्पे जोडले जात नाहीत.',
      },
      D: {
        en: 'Correct — Passing each step\'s output into the next prompt is the exact definition of prompt chaining.',
        mr: 'बरोबर — एका प्रॉम्प्टचे आउटपुट पुढच्या प्रॉम्प्टला इनपुट म्हणून देणे म्हणजे प्रॉम्प्ट चेनिंग.',
      },
    },
    memoryTip:
      'Output of Prompt 1 -> Input of Prompt 2 -> Input of Prompt 3 = Prompt Chaining.',
  },
  {
    id: 'q_3_4_001',
    section: '3',
    sectionTitle: 'Prompt Refinement',
    subtopicCode: '3.4',
    subtopicTitle: 'Reverse prompting',
    difficulty: 'Medium',
    question:
      'What does reverse prompting accomplish when working with a Generative AI system?',
    options: {
      A: 'It erases the conversation history so the AI forgets earlier instructions.',
      B: 'It converts spoken audio files into silent animated video clips.',
      C: 'It supplies an existing example or desired output and asks the AI to generate the prompt that would produce similar results.',
      D: 'It forces the model to respond only with negative critiques of user ideas.',
    },
    correctAnswer: 'C',
    explanationEN:
      'Reverse prompting works backward from a desired output—such as a strong email, essay, or image—by asking the AI to analyze its structure, tone, and details and write a reusable prompt that recreates that style.',
    explanationMR:
      'रिव्हर्स प्रॉम्प्टिंगमध्ये एखादा आदर्श नमुना किंवा अपेक्षित आउटपुट एआयला दाखवून, तसाच परिणाम देणारा नेमका प्रॉम्प्ट लिहून देण्याची विनंती केली जाते.',
    optionExplanations: {
      A: {
        en: 'Wrong — Clearing context resets a thread; it does not reverse-engineer prompts.',
        mr: 'चुकीचे — संभाषण पुसणे म्हणजे रिव्हर्स प्रॉम्प्टिंग नव्हे.',
      },
      B: {
        en: 'Wrong — Audio-to-video conversion is a media transformation task, not reverse prompting.',
        mr: 'चुकीचे — ऑडिओचे व्हिडिओत रूपांतर करणे हे मीडिया ट्रान्सफॉर्मेशन आहे.',
      },
      C: {
        en: 'Correct — Reverse prompting infers the underlying prompt from a finished output.',
        mr: 'बरोबर — तयार आउटपुटवरून त्याचा मूळ प्रॉम्प्ट तयार करून घेणे म्हणजे रिव्हर्स प्रॉम्प्टिंग.',
      },
      D: {
        en: 'Wrong — Reverse prompting focuses on reconstructing effective prompts, not generating negative criticism.',
        mr: 'चुकीचे — याचा उद्देश नकारात्मक टीका करणे नसून प्रभावी प्रॉम्प्ट मिळवणे हा असतो.',
      },
    },
    memoryTip:
      'Reverse Prompting = Give the answer/style first, get the prompt back.',
  },
  {
    id: 'q_3_5_001',
    section: '3',
    sectionTitle: 'Prompt Refinement',
    subtopicCode: '3.5',
    subtopicTitle: 'Verify accuracy of AI output',
    difficulty: 'Easy',
    question:
      'A journalist uses an AI assistant to draft a feature article containing 19th-century treaty dates, this week\'s central bank interest rate, and national inflation percentages. Before publishing, which categories of AI output MUST the journalist independently verify?',
    options: {
      A: 'Historical facts, current facts, and numerical data',
      B: 'Only the font size and paragraph spacing',
      C: 'Only current facts, because LLMs never make errors on older history or numbers',
      D: 'None, because Generative AI automatically cross-checks every statistic against primary archives',
    },
    correctAnswer: 'A',
    explanationEN:
      'Because Generative AI can hallucinate or rely on outdated training data, users must verify historical facts, current facts, and numerical data against authoritative sources before relying on the output.',
    explanationMR:
      'जनरेटिव्ह एआय कधीकधी चुकीची माहिती देऊ शकते, त्यामुळे ऐतिहासिक तथ्ये, सध्याच्या घडामोडी आणि संख्यात्मक आकडेवारी यांची अधिकृत स्रोतांकडून खात्री करणे अत्यंत आवश्यक असते.',
    optionExplanations: {
      A: {
        en: 'Correct — Historical facts, current facts, and numerical data all require independent fact-checking.',
        mr: 'बरोबर — ऐतिहासिक माहिती, सद्यस्थिती आणि आकडेवारी या तिन्ही बाबी तपासून पाहणे गरजेचे आहे.',
      },
      B: {
        en: 'Wrong — Formatting does not address factual accuracy or hallucinations.',
        mr: 'चुकीचे — केवळ फॉरमॅटिंग तपासल्याने माहितीची सत्यता सिद्ध होत नाही.',
      },
      C: {
        en: 'Wrong — LLMs frequently misstate historical dates and fabricate or miscalculate numbers as well.',
        mr: 'चुकीचे — एआय ऐतिहासिक तारखा आणि आकडेवारीतही चुका करू शकते.',
      },
      D: {
        en: 'Wrong — Generative AI predicts plausible tokens and does not guarantee automatic verification.',
        mr: 'चुकीचे — एआय प्रत्येक आकडेवारीची स्वतःहून खात्री करून घेत नाही.',
      },
    },
    memoryTip:
      'Always fact-check the 3 pillars: Historical facts, Current facts, Numerical data.',
  },
  {
    id: 'q_4_1_001',
    section: '4',
    sectionTitle: 'Ethics, Law, and Societal Impact',
    subtopicCode: '4.1',
    subtopicTitle: 'Bias in Generative AI',
    difficulty: 'Hard',
    question:
      'Which statement accurately describes how bias and guardrails behave in Generative AI systems?',
    options: {
      A: 'Every Generative AI model shares identical biases, and guardrails cannot be adjusted or toggled.',
      B: 'Bias can stem from training data or user prompts across categories like gender, race, age, disability, religion, or economic status, and different models exhibit different biases while guardrails can be enabled or disabled.',
      C: 'Guardrails exist naturally inside raw internet data without engineers having to add them.',
      D: 'Generative AI models are mathematically incapable of being used to spread propaganda.',
    },
    correctAnswer: 'B',
    explanationEN:
      'Bias enters Generative AI through training data (and varies across models) as well as prompt-induced bias. It can affect gender, race, disability, age, religion, culture, language, nationality, and economic status, and models can be misused to spread propaganda. Developers add guardrails to curb harmful outputs, though guardrails can be turned on or off.',
    explanationMR:
      'प्रशिक्षण डेटा आणि प्रॉम्प्टमधून लिंग, वंश, वय, धर्म, अपंगत्व किंवा आर्थिक स्थिती यांसारखे पूर्वग्रह एआयमध्ये येऊ शकतात. वेगवेगळ्या मॉडेल्समध्ये वेगवेगळे पूर्वग्रह असतात आणि सुरक्षिततेसाठी लावलेले गार्डरेल्स चालू किंवा बंद करता येतात.',
    optionExplanations: {
      A: {
        en: 'Wrong — Different models reflect different training data biases, and guardrails are configurable (can be turned on or off).',
        mr: 'चुकीचे — वेगवेगळ्या मॉडेल्सचे पूर्वग्रह वेगळे असतात आणि गार्डरेल्स नियंत्रित करता येतात.',
      },
      B: {
        en: 'Correct — It captures training and prompt-induced bias, model differences, bias categories, and configurable guardrails.',
        mr: 'बरोबर — यात डेटा व प्रॉम्प्टमधील पूर्वग्रह, विविध प्रकार आणि गार्डरेल्सची कार्यपद्धती अचूक मांडली आहे.',
      },
      C: {
        en: 'Wrong — Guardrails are intentionally added by developers through rules and safety layers, not inherent to raw data.',
        mr: 'चुकीचे — गार्डरेल्स आपोआप तयार होत नाहीत, ते सुरक्षा नियमांद्वारे जोडावे लागतात.',
      },
      D: {
        en: 'Wrong — Generative AI can unfortunately be misused to generate persuasive propaganda at scale.',
        mr: 'चुकीचे — जनरेटिव्ह एआयचा वापर प्रचार (propaganda) पसरवण्यासाठी होऊ शकतो.',
      },
    },
    memoryTip:
      'Bias comes from Data + Prompts; Models differ; Guardrails are added and toggleable (on/off).',
  },
  {
    id: 'q_4_1_002',
    section: '4',
    sectionTitle: 'Ethics, Law, and Societal Impact',
    subtopicCode: '4.1',
    subtopicTitle: 'Bias in Generative AI',
    difficulty: 'Medium',
    question:
      'A user asks an image generator: "Show a successful tech founder," and notices the output depicts only young men in hoodies. When the user instead prompts: "Write a story proving why older workers cannot learn new software," the model produces a stereotyped narrative. What two bias mechanisms are shown respectively?',
    options: {
      A: 'Training data bias first, followed by prompt-induced bias',
      B: 'Hardware GPU bias first, followed by translation glossary bias',
      C: 'Guardrail encryption first, followed by reverse prompting',
      D: 'IP copyright bias first, followed by zero-shot chaining',
    },
    correctAnswer: 'A',
    explanationEN:
      'A neutral prompt yielding narrow demographics reflects training data bias (gender/age representation skewed in training corpora), while a leading prompt asking for stereotyped arguments demonstrates prompt-induced bias.',
    explanationMR:
      'साध्या प्रॉम्प्टमध्ये ठराविक गटाचेच चित्र येणे हा \'प्रशिक्षण डेटातील पूर्वग्रह\' (Training data bias) आहे, तर चुकीच्या दिशेने नेणारा प्रॉम्प्ट देऊन पूर्वग्रहदूषित कथा तयार करून घेणे हा \'प्रॉम्प्ट-प्रेरित पूर्वग्रह\' (Prompt-induced bias) आहे.',
    optionExplanations: {
      A: {
        en: 'Correct — Skewed defaults stem from training data bias, while leading instructions trigger prompt-induced bias.',
        mr: 'बरोबर — मूळ डेटातील असंतुलनामुळे पहिला पूर्वग्रह आणि सूचनेच्या स्वरूपामुळे दुसरा पूर्वग्रह दिसतो.',
      },
      B: {
        en: 'Wrong — GPUs and translation glossaries do not cause demographic or age stereotyping.',
        mr: 'चुकीचे — GPU किंवा शब्दकोश यामुळे वय किंवा लिंगावर आधारित पूर्वग्रह निर्माण होत नाहीत.',
      },
      C: {
        en: 'Wrong — Guardrails mitigate bias rather than generating age stereotypes, and reverse prompting is unrelated.',
        mr: 'चुकीचे — गार्डरेल्स पूर्वग्रह रोखण्यासाठी असतात आणि रिव्हर्स प्रॉम्प्टिंगचा येथे संबंध नाही.',
      },
      D: {
        en: 'Wrong — Copyright law and zero-shot chaining do not explain skewed founder depictions or age stereotyping.',
        mr: 'चुकीचे — कॉपीराइट किंवा झिरो-शॉट चेनिंगचा या उदाहरणांशी संबंध नाही.',
      },
    },
    memoryTip:
      'Neutral prompt + skewed output = Training bias; Biased prompt + biased output = Prompt-induced bias.',
  },
  {
    id: 'q_4_2_001',
    section: '4',
    sectionTitle: 'Ethics, Law, and Societal Impact',
    subtopicCode: '4.2',
    subtopicTitle: 'Legal implications',
    difficulty: 'Hard',
    question:
      'A design agency is producing a flagship brand logo for a client who requires full, undisputed copyright ownership and wants clear ethical accountability throughout the creative workflow. What legal best practice should the agency follow?',
    options: {
      A: 'Submit an unaltered AI-generated logo and claim exclusive copyright without mentioning AI involvement.',
      B: 'Assume all AI training datasets contain exclusively public-domain material with zero copyright disputes.',
      C: 'Delete all prompt logs and process notes so clients cannot see how assets were drafted.',
      D: 'Use human-created (non-AI-generated) work for strict IP ownership, and document any AI usage transparently in professional workflows.',
    },
    correctAnswer: 'D',
    explanationEN:
      'Intellectual property rights around AI-generated outputs remain a legal grey area, partly due to copyrighted material used in model training and misuse risks. For undisputed IP ownership, the best practice is non-AI-generated work, and professional environments should maintain transparency by documenting how AI was used.',
    explanationMR:
      'एआय-निर्मित आशयाचे बौद्धिक संपदा हक्क (IP rights) अद्याप कायदेशीरदृष्ट्या अस्पष्ट आहेत; त्यामुळे पूर्ण मालकी हक्कासाठी मानवाने तयार केलेले (non-AI) काम वापरणे सर्वोत्तम ठरते आणि व्यावसायिक कामात पारदर्शकतेसाठी प्रक्रियेची नोंद ठेवणे आवश्यक असते.',
    optionExplanations: {
      A: {
        en: 'Wrong — Purely AI-generated works face uncertain copyright protection, and hiding AI use violates professional transparency.',
        mr: 'चुकीचे — केवळ एआयने बनवलेल्या लोगोवर पूर्ण कॉपीराइट मिळण्याची खात्री नसते आणि वापर लपवणे अनैतिक ठरते.',
      },
      B: {
        en: 'Wrong — Many models were trained on copyrighted data, creating ongoing legal debates.',
        mr: 'चुकीचे — अनेक मॉडेल्स कॉपीराइट केलेल्या डेटावर प्रशिक्षित केलेली असतात.',
      },
      C: {
        en: 'Wrong — Removing process documentation undermines transparency and accountability in professional work.',
        mr: 'चुकीचे — कामाची नोंद नष्ट केल्याने व्यावसायिक पारदर्शकता राहत नाही.',
      },
      D: {
        en: 'Correct — Relying on non-AI work protects IP certainty while documenting processes upholds professional transparency.',
        mr: 'बरोबर — निश्चित मालकी हक्कासाठी मानवी काम वापरणे आणि व्यावसायिक प्रक्रियेत पारदर्शकता राखणे हाच योग्य मार्ग आहे.',
      },
    },
    memoryTip:
      'IP = Grey area -> Best practice is non-AI work + Transparent documentation.',
  },
];
