import type { SyllabusSection } from '../types/mcq';

export const OFFICIAL_SYLLABUS: SyllabusSection[] = [
  {
    id: '1',
    title: 'Generative AI Methods and Methodologies',
    subtopics: [
      {
        code: '1.1',
        title: 'Define Generative AI',
        bullets: [
          'Compare Generative AI with predictive, discriminative, analytical AI',
          'Compare Generative AI with search engines',
        ],
      },
      {
        code: '1.2',
        title: 'Basic processes Generative AI uses to produce an output',
        bullets: [
          'Diffusion model, transformer model, GAN, VAE',
          'Text models: OpenAI GPTs, Google Gemini, Anthropic Claude, Meta LLaMA',
          'Image models: DALL-E, Adobe Firefly',
          'LLMs need large training data + powerful GPUs',
          'Image models trained on text–image pairs (manually tagged)',
        ],
      },
      {
        code: '1.3',
        title: 'Input and output types',
        bullets: [
          'Inputs: text, audio, video, images',
          'Outputs: generic text, video, image, audio',
        ],
      },
      {
        code: '1.4',
        title: 'Customized Generative AI models',
        bullets: ['Custom GPT, Google Gems, Microsoft Copilots'],
      },
      {
        code: '1.5',
        title: 'Select appropriate tool',
        bullets: [
          'Copilot, Gemini, MetaGPT, Adobe Express, Canva, ChatGPT, Claude, Microsoft Azure AI Studio, Stable Diffusion',
          'Considerations: purpose, functionality, ease of use, cost, updates/support, data privacy, security, quality, customizability',
        ],
      },
      {
        code: '1.6',
        title: 'Limitations of Generative AI',
        bullets: [
          'Output not reliable; bias, misinformation, hallucinations',
          'Needs power + access to data (usually internet)',
          'Privacy settings; no universal standard',
          'Consistency issues (two clocks, two different times)',
          'Rapid changes make work obsolete',
        ],
      },
    ],
  },
  {
    id: '2',
    title: 'Basic Prompt Engineering',
    subtopics: [
      {
        code: '2.1',
        title: 'Textual prompt types',
        bullets: [
          'Content gathering, summarization, content creation, ideation',
        ],
      },
      {
        code: '2.2',
        title: 'Transform content prompts',
        bullets: [
          'Reformatting to meet requirements',
          'Editing and proofreading documents',
          'Visualizing content',
          'Changing media type',
          'Translating content',
          'Personalizing / adapting content for learning',
        ],
      },
      {
        code: '2.3',
        title: 'Image creation & transformation prompts',
        bullets: [
          'Producing image for a purpose, exploring ideas, transforming an image, describing image content',
        ],
      },
      {
        code: '2.4',
        title: 'Video creation & transformation prompts',
        bullets: [
          'Adding motion, interpolating between images, colorizing black-and-white, generating video from prompt, generating avatar that reads script, adding/removing objects, automated subtitling',
        ],
      },
    ],
  },
  {
    id: '3',
    title: 'Prompt Refinement',
    subtopics: [
      {
        code: '3.1',
        title: 'Improve prompt',
        bullets: [
          'Content (specificity, clarity, no ambiguity)',
          'Style (style + tone, style guide)',
          'Persona (giving AI role/persona)',
          'Context (background the AI needs)',
        ],
      },
      {
        code: '3.2',
        title: 'Additional inputs for better output',
        bullets: [
          'Examples (few-shot prompting)',
          'Glossary for translation',
          'Templates',
          'Documents for research',
          'Earlier conversation in same thread',
        ],
      },
      {
        code: '3.3',
        title: 'Common prompting techniques',
        bullets: [
          'Zero-shot, few-shot, chain-of-thought, self-consistency, generate knowledge, prompt chaining',
        ],
      },
      {
        code: '3.4',
        title: 'Reverse prompting',
        bullets: [
          'Providing an output/example so AI infers the prompt that reproduces it',
        ],
      },
      {
        code: '3.5',
        title: 'Verify accuracy of AI output',
        bullets: ['Historical facts, current facts, numerical data'],
      },
    ],
  },
  {
    id: '4',
    title: 'Ethics, Law, and Societal Impact',
    subtopics: [
      {
        code: '4.1',
        title: 'Bias in Generative AI',
        bullets: [
          'Training data bias; different models = different biases',
          'Guardrails (created by adding guardrails; can be on/off)',
          'Prompt-induced bias',
          'Types: gender, race, disability, age, religion, cultural, language, nationality, economic status',
          'Can be used to propagate propaganda',
        ],
      },
      {
        code: '4.2',
        title: 'Legal implications',
        bullets: [
          'IP rights (grey area; best practice = non-AI-generated work)',
          'Copyrighted data used in training',
          'Misuse of generated content',
          'Transparency — documenting process in professional environment',
        ],
      },
    ],
  },
];
