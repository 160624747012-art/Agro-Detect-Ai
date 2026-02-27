# AgroDetect AI - Plant Disease Classification Engine

AI-powered plant disease detection system using deep learning concepts. Upload a leaf image, select your plant type, and get instant disease diagnosis with confidence scores, symptoms, treatment steps, and prevention tips.

Built with **Next.js 16**, **TypeScript**, **Tailwind CSS v4**, **shadcn/ui**, and **Groq AI** for the chatbot assistant.

---

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Architecture Overview](#architecture-overview)
- [How Each File Works](#how-each-file-works)
- [Internationalization (i18n)](#internationalization-i18n)
- [AI Chatbot](#ai-chatbot)
- [Disease Database](#disease-database)
- [Farmer Contact Form](#farmer-contact-form)
- [Deployment](#deployment)
- [Screenshots](#screenshots)

---

## Features

- **CNN-Powered Detection (Simulated)**: Upload a leaf photo, select the plant, and receive a detailed disease diagnosis
- **9 Plant Species**: Tomato, Potato, Grape, Corn, Apple, Pepper, Rice, Brinjal, Cotton
- **38+ Disease Categories**: Comprehensive disease database with causes, symptoms, treatment steps, and prevention
- **Confidence Scoring**: Every prediction includes a confidence percentage with a visual progress bar
- **Severity Levels**: None, Mild, Moderate, Severe -- color-coded badges for quick assessment
- **AI Chatbot**: Groq-powered (LLaMA 3.3 70B) plant health assistant that streams responses in real-time
- **Multi-Language Support**: English, Telugu, Hindi -- with ~200+ translation keys
- **Farmer Contact Form**: Farmers can request expert callback with their phone number and problem description
- **Dark Nature Theme**: Professional dark green color scheme using oklch color space
- **Fully Responsive**: Works on mobile, tablet, and desktop
- **Accessible**: ARIA labels, keyboard navigation, semantic HTML

---

## Tech Stack

| Category | Technology |
|----------|-----------|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 + shadcn/ui |
| AI/Chat | AI SDK 6 + Groq (llama-3.3-70b-versatile) |
| Icons | Lucide React |
| Fonts | Inter (body) + Space Grotesk (headings) |
| Analytics | Vercel Analytics |
| Deployment | Vercel |

---

## Project Structure

```
agrodetect-ai/
├── app/
│   ├── api/
│   │   └── chat/
│   │       └── route.ts          # Groq AI streaming chat endpoint
│   ├── globals.css               # Dark green theme tokens (oklch)
│   ├── layout.tsx                # Root layout with fonts + LanguageProvider
│   └── page.tsx                  # Main page assembling all sections
├── components/
│   ├── ui/                       # shadcn/ui components (Button, Card, Badge, etc.)
│   ├── chatbot.tsx               # Floating AI chat bubble
│   ├── detection-section.tsx     # Image upload + disease detection engine
│   ├── farmer-contact-form.tsx   # Farmer callback request form
│   ├── features-section.tsx      # 6 feature cards
│   ├── footer.tsx                # Footer with links
│   ├── hero-section.tsx          # Hero with stats + leaf images
│   ├── how-it-works-section.tsx  # 3-step pipeline + architecture diagram
│   ├── language-provider.tsx     # React Context for i18n state
│   ├── language-switcher.tsx     # Dropdown to switch language
│   ├── navbar.tsx                # Fixed nav with links + language switcher
│   └── technology-section.tsx    # Tech stack badges + model config
├── lib/
│   └── i18n.ts                   # Translation dictionary (~200 keys x 3 languages)
├── public/
│   └── images/
│       ├── hero-leaf.jpg         # AI-generated leaf under analysis
│       ├── healthy-leaf.jpg      # AI-generated healthy leaf
│       └── diseased-leaf.jpg     # AI-generated diseased leaf
├── package.json
├── next.config.mjs
└── tsconfig.json
```

---

## Getting Started

### Prerequisites

- Node.js 18+
- pnpm (recommended) or npm

### Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/agrodetect-ai.git
cd agrodetect-ai

# Install dependencies
pnpm install

# Set up environment variables
cp .env.example .env.local
# Add your GROQ_API_KEY (see Environment Variables section)

# Run development server
pnpm dev

# Open http://localhost:3000
```

### Build for Production

```bash
pnpm build
pnpm start
```

---

## Environment Variables

Create a `.env.local` file in the root directory:

```env
# Required for AI Chatbot functionality
GROQ_API_KEY=your_groq_api_key_here
```

Get your free Groq API key at [console.groq.com](https://console.groq.com).

> Note: The disease detection feature works without the API key. Only the chatbot requires Groq.

---

## Architecture Overview

```
User Flow:
┌──────────┐    ┌──────────────┐    ┌──────────────┐    ┌──────────────┐
│  Upload  │───>│ Select Plant │───>│ Simulated    │───>│   Disease    │
│  Image   │    │    Type      │    │ CNN Pipeline │    │   Report     │
└──────────┘    └──────────────┘    └──────────────┘    └──────────────┘

Component Architecture:
┌─────────────────────────────────────────────────────┐
│                    layout.tsx                         │
│  ┌───────────────────────────────────────────────┐  │
│  │              LanguageProvider                   │  │
│  │  ┌─────────────────────────────────────────┐  │  │
│  │  │              page.tsx                     │  │  │
│  │  │  ┌─────────┐ ┌──────────────────────┐  │  │  │
│  │  │  │ Navbar  │ │    HeroSection       │  │  │  │
│  │  │  └─────────┘ └──────────────────────┘  │  │  │
│  │  │  ┌──────────────────────────────────┐  │  │  │
│  │  │  │       FeaturesSection            │  │  │  │
│  │  │  └──────────────────────────────────┘  │  │  │
│  │  │  ┌──────────────────────────────────┐  │  │  │
│  │  │  │      HowItWorksSection           │  │  │  │
│  │  │  └──────────────────────────────────┘  │  │  │
│  │  │  ┌──────────────────────────────────┐  │  │  │
│  │  │  │      TechnologySection           │  │  │  │
│  │  │  └──────────────────────────────────┘  │  │  │
│  │  │  ┌──────────────────────────────────┐  │  │  │
│  │  │  │  DetectionSection                │  │  │  │
│  │  │  │    └── FarmerContactForm         │  │  │  │
│  │  │  └──────────────────────────────────┘  │  │  │
│  │  │  ┌─────────┐ ┌─────────┐            │  │  │
│  │  │  │ Footer  │ │ Chatbot │            │  │  │
│  │  │  └─────────┘ └─────────┘            │  │  │
│  │  └─────────────────────────────────────┘  │  │
│  └───────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────┘
```

---

## How Each File Works

### 1. `app/layout.tsx` - Root Layout

The outer shell of the entire app. Loads fonts (Inter + Space Grotesk) and wraps everything in `LanguageProvider` so every component has access to translations.

```tsx
import { LanguageProvider } from '@/components/language-provider'

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  )
}
```

### 2. `app/page.tsx` - Main Page

Simply stacks all sections in order, like LEGO blocks:

```tsx
export default function Home() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <HowItWorksSection />
      <TechnologySection />
      <DetectionSection />
      <Footer />
      <Chatbot />
    </main>
  )
}
```

### 3. `lib/i18n.ts` - Translation Dictionary

A flat dictionary where each key maps to translations in 3 languages:

```tsx
const translations = {
  "nav.features": {
    en: "Features",
    te: "లక్షణాలు",
    hi: "विशेषताएँ",
  },
  "hero.title.detect": {
    en: "Detect Plant Diseases",
    te: "మొక్కల వ్యాధులను గుర్తించండి",
    hi: "पौधों की बीमारियों का पता लगाएँ",
  },
  // ~200+ more keys...
}

export function getTranslation(key: string, locale: Locale): string {
  return translations[key]?.[locale] ?? translations[key]?.["en"] ?? key
}
```

### 4. `components/language-provider.tsx` - Language State Management

React Context that remembers the selected language and provides the `t()` helper to every component:

```tsx
export function LanguageProvider({ children }) {
  const [locale, setLocaleState] = useState("en")

  // Restore saved preference
  useEffect(() => {
    const stored = localStorage.getItem("agrodetect-locale")
    if (stored) setLocaleState(stored)
  }, [])

  // Save when changed
  const setLocale = (newLocale) => {
    setLocaleState(newLocale)
    localStorage.setItem("agrodetect-locale", newLocale)
  }

  // The magic translator function
  const t = (key) => getTranslation(key, locale)

  return (
    <LanguageContext value={{ locale, setLocale, t }}>
      {children}
    </LanguageContext>
  )
}

// Used in any component:
const { t } = useLanguage()
return <h1>{t("hero.title.detect")}</h1>
```

### 5. `components/detection-section.tsx` - Disease Detection Engine

The core feature. Contains:
- **Image upload** with drag-and-drop support
- **Plant type selector** (9 plants: Tomato, Potato, Grape, Corn, Apple, Pepper, Rice, Brinjal, Cotton)
- **Simulated CNN pipeline** with animated progress bar
- **Disease database** with detailed results
- **Result display** with 5 sections: Header, Cause, Symptoms, Steps, Prevention

```tsx
// Disease database structure (simplified)
const DISEASE_DATABASE = {
  tomato: [
    {
      disease: "Tomato Late Blight",
      confidence: 96.7,
      status: "diseased",
      plant: "Tomato",
      severity: "severe",
      cause: "Caused by Phytophthora infestans...",
      symptoms: ["Dark brown lesions on leaves", ...],
      steps: ["Remove infected leaves", "Apply copper fungicide", ...],
      prevention: ["Choose resistant varieties", ...],
    },
    // More diseases...
  ],
  brinjal: [ /* brinjal diseases */ ],
  // 9 plants total...
}

// When user clicks "Run Detection":
const handleAnalyze = async () => {
  setIsAnalyzing(true)
  // Simulate CNN processing stages
  for (const step of [15, 35, 55, 75, 90, 100]) {
    await new Promise(r => setTimeout(r, 400))
    setProgress(step)
  }
  // Pick a random disease for the selected plant
  const results = DISEASE_DATABASE[selectedPlant]
  setResult(results[Math.floor(Math.random() * results.length)])
  setIsAnalyzing(false)
}
```

### 6. `app/api/chat/route.ts` - AI Chatbot Backend

Server-side streaming endpoint powered by Groq (LLaMA 3.3 70B):

```tsx
import { streamText, convertToModelMessages } from "ai"
import { createGroq } from "@ai-sdk/groq"

const groq = createGroq({ apiKey: process.env.GROQ_API_KEY })

export async function POST(req: Request) {
  const { messages, locale = "en" } = await req.json()

  const result = streamText({
    model: groq("llama-3.3-70b-versatile"),
    system: `You are AgroDetect AI Assistant, an expert in plant diseases...
             Respond in ${locale === "te" ? "Telugu" : locale === "hi" ? "Hindi" : "English"}`,
    messages: await convertToModelMessages(messages),
  })

  return result.toUIMessageStreamResponse()
}
```

### 7. `components/chatbot.tsx` - Floating Chat Interface

A floating green bubble in the bottom-right corner that opens a chat panel:

```tsx
export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [input, setInput] = useState("")

  const { messages, sendMessage, status } = useChat({
    transport: new DefaultChatTransport({
      api: "/api/chat",
      prepareSendMessagesRequest: ({ id, messages }) => ({
        body: { messages, id, locale },
      }),
    }),
  })

  return (
    <>
      {/* Floating button */}
      <button onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? <X /> : <MessageCircle />}
      </button>

      {/* Chat panel with messages + input */}
      {isOpen && (
        <div>
          {messages.map(msg => (
            <div className={msg.role === "user" ? "right" : "left"}>
              {getUIMessageText(msg)}
            </div>
          ))}
          <input value={input} onChange={e => setInput(e.target.value)} />
          <button onClick={() => sendMessage({ text: input })}>Send</button>
        </div>
      )}
    </>
  )
}
```

### 8. `components/farmer-contact-form.tsx` - Expert Callback Request

Appears after disease detection. Farmers enter name, phone, village, and describe their problem:

```tsx
export function FarmerContactForm({ leafImageName, diagnosisResult, plantName }) {
  const [farmerName, setFarmerName] = useState("")
  const [phone, setPhone] = useState("")
  const [problem, setProblem] = useState("")
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async () => {
    await new Promise(r => setTimeout(r, 1500)) // Simulated submission
    setIsSubmitted(true)
  }

  // Shows form -> on submit -> shows confirmation with all details
}
```

### 9. `app/globals.css` - Theme Configuration

Dark green nature theme using oklch color space:

```css
:root {
  --background: oklch(0.12 0.006 155);   /* Very dark green */
  --foreground: oklch(0.95 0.008 150);   /* Near white */
  --primary: oklch(0.70 0.18 152);       /* Bright green */
  --card: oklch(0.155 0.01 155);         /* Slightly lighter green */
  --muted-foreground: oklch(0.60 0.025 155); /* Gray-green */
  --destructive: oklch(0.60 0.22 27);    /* Red for diseases */
  /* ... more tokens */
}
```

---

## Internationalization (i18n)

The app supports 3 languages with a lightweight custom i18n system (no external library):

| Language | Code | Label |
|----------|------|-------|
| English | `en` | English |
| Telugu | `te` | తెలుగు |
| Hindi | `hi` | हिन्दी |

### How it works:

1. `lib/i18n.ts` contains a flat dictionary of ~200+ translation keys
2. `components/language-provider.tsx` provides a React Context with `t()` function
3. `components/language-switcher.tsx` renders a dropdown to change language
4. Every component uses `const { t } = useLanguage()` and calls `t("key")`
5. The AI chatbot also responds in the selected language

---

## AI Chatbot

The chatbot uses:
- **Groq** cloud inference for ultra-fast responses
- **LLaMA 3.3 70B Versatile** model for agricultural expertise
- **AI SDK 6** (`useChat` hook + `streamText` server function)
- **Multi-language** responses based on selected locale

The system prompt instructs the AI to be a plant disease expert that provides:
- Disease identification from symptom descriptions
- Treatment recommendations
- Crop health best practices
- Information about the AgroDetect classification engine

---

## Disease Database

The simulated detection engine includes diseases for 9 plants:

| Plant | Diseases | Severity Range |
|-------|----------|---------------|
| Tomato | Late Blight, Early Blight, Healthy | Moderate - Severe |
| Potato | Late Blight, Healthy | Severe |
| Grape | Black Rot, Leaf Blight | Moderate - Severe |
| Corn | Common Rust, Northern Leaf Blight | Moderate |
| Apple | Scab, Cedar Rust | Mild - Moderate |
| Pepper | Bacterial Spot, Healthy | Moderate |
| Rice | Blast, Brown Spot | Moderate - Severe |
| Brinjal | Little Leaf, Cercospora, Phomopsis, Healthy | Moderate - Severe |
| Cotton | Leaf Curl Virus, Bacterial Blight | Moderate - Severe |

Each disease entry contains:
- Disease name + confidence score
- Severity level (none/mild/moderate/severe)
- Detailed cause explanation
- Observable symptoms (4-5 bullet points)
- Step-by-step treatment instructions (4-6 numbered steps)
- Future prevention tips (4 bullet points)

---

## Farmer Contact Form

After receiving a diagnosis, farmers can:
1. Enter their **name** (required)
2. Enter their **phone number** (required, 10+ digits)
3. Enter their **village/city** (optional)
4. **Describe their problem** in their own words (required)

The form automatically attaches:
- The uploaded leaf image filename
- The AI diagnosis result and plant name

After submission, a confirmation card shows all submitted details.

> Note: In this demo, the form submission is simulated. In production, you would connect this to a database or notification service.

---

## Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) and import the repository
3. Add the `GROQ_API_KEY` environment variable in the Vercel dashboard
4. Click Deploy

### Or use the Vercel CLI

```bash
npm i -g vercel
vercel --prod
```

---

## Key Dependencies

```json
{
  "next": "16.1.6",
  "react": "19.2.4",
  "typescript": "5.7.3",
  "tailwindcss": "^4.2.0",
  "ai": "^6.0.0",
  "@ai-sdk/react": "^3.0.0",
  "@ai-sdk/groq": "^1.0.0",
  "lucide-react": "^0.564.0"
}
```

---

## License

This project is open source and available under the [MIT License](LICENSE).

---

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## Acknowledgments

- [PlantVillage Dataset](https://plantvillage.psu.edu/) - Disease information reference
- [Groq](https://groq.com/) - Ultra-fast AI inference
- [shadcn/ui](https://ui.shadcn.com/) - UI component library
- [Vercel](https://vercel.com/) - Hosting and deployment
