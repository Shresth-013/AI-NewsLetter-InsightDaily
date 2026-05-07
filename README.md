<div align="center">
██╗███╗   ██╗███████╗██╗ ██████╗ ██╗  ██╗████████╗    ██████╗  █████╗ ██╗██╗  ██╗   ██╗
██║████╗  ██║██╔════╝██║██╔════╝ ██║  ██║╚══██╔══╝    ██╔══██╗██╔══██╗██║██║  ╚██╗ ██╔╝
██║██╔██╗ ██║███████╗██║██║  ███╗███████║   ██║       ██║  ██║███████║██║██║   ╚████╔╝
██║██║╚██╗██║╚════██║██║██║   ██║██╔══██║   ██║       ██║  ██║██╔══██║██║██║    ╚██╔╝
██║██║ ╚████║███████║██║╚██████╔╝██║  ██║   ██║       ██████╔╝██║  ██║██║███████╗██║
╚═╝╚═╝  ╚═══╝╚══════╝╚═╝ ╚═════╝ ╚═╝  ╚═╝   ╚═╝       ╚═════╝ ╚═╝  ╚═╝╚═╝╚══════╝╚═╝

### 🧠 AI-Powered Personalized Newsletter SaaS
**Stay ahead. Every morning. Zero effort.**

[![Next.js](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js)](https://nextjs.org)
[![OpenAI](https://img.shields.io/badge/OpenAI-GPT--4-412991?style=for-the-badge&logo=openai)](https://openai.com)
[![Supabase](https://img.shields.io/badge/Supabase-Database-3ECF8E?style=for-the-badge&logo=supabase)](https://supabase.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?style=for-the-badge&logo=typescript)](https://typescriptlang.org)

</div>

---

## ✦ What is Insight Daily?

> **Insight Daily** is an AI-powered newsletter SaaS that delivers a hyper-personalized briefing to your inbox — every morning, automatically. No more doom-scrolling. No more missing what matters.

Users pick their **topics** and **regions**. GPT-4 does the rest — fetching, filtering, summarizing, and delivering a crisp newsletter built just for them.

---

## ⚡ Features

| Feature | Description |
|--------|-------------|
| 🔐 **Auth & Onboarding** | Secure user authentication with personalized preference setup |
| 🌍 **Topic + Region Targeting** | Users select their interests and geographic focus |
| 🤖 **GPT-4 Summarization** | AI condenses 100+ articles into clean, readable summaries |
| 📰 **NewsAPI Integration** | Real-time news fetching across thousands of global sources |
| 📬 **Automated Daily Delivery** | Scheduled pipeline sends newsletters without any manual work |
| 🎯 **Relevance Scoring** | Smart filtering ensures only high-signal content gets through |

---

## 🏗 Tech Stack
┌─────────────────────────────────────────────────────────┐
│                      INSIGHT DAILY                      │
├──────────────┬──────────────┬──────────────┬────────────┤
│   Frontend   │   Backend    │     AI       │  Database  │
│  Next.js 15  │   Node.js    │  GPT-4 API   │  Supabase  │
│  TypeScript  │  API Routes  │  NewsAPI     │  Auth      │
│  Tailwind    │  Scheduler   │  Summarizer  │  Storage   │
└──────────────┴──────────────┴──────────────┴────────────┘

---

## 🚀 Getting Started

### Prerequisites

- Node.js `18+`
- An [OpenAI API key](https://platform.openai.com)
- A [NewsAPI key](https://newsapi.org)
- A [Supabase](https://supabase.com) project

### Installation

```bash
# Clone the repo
git clone https://github.com/yourusername/insight-daily.git
cd insight-daily

# Install dependencies
npm install
```

### Environment Variables

Create a `.env.local` file in the root:

```env
# OpenAI
OPENAI_API_KEY=your_openai_key

# NewsAPI
NEWS_API_KEY=your_newsapi_key

# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
```

### Run the Dev Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) and you're live. 🎉

---

## 📁 Project Structure
insight-daily/
├── app/
│   ├── page.tsx              # Landing page
│   ├── layout.tsx            # Root layout
│   ├── dashboard/            # User dashboard
│   ├── onboarding/           # Preference setup flow
│   └── api/
│       ├── newsletter/       # Newsletter generation endpoint
│       └── cron/             # Scheduled delivery trigger
├── components/               # Reusable UI components
├── lib/
│   ├── openai.ts             # GPT-4 summarization logic
│   ├── newsapi.ts            # Article fetching + filtering
│   ├── supabase.ts           # DB client
│   └── mailer.ts             # Email delivery
└── types/                    # TypeScript interfaces

---

## 🔄 How It Works
User selects topics & regions
│
▼
NewsAPI fetches 100+ articles
│
▼
Relevance scoring filters noise
│
▼
GPT-4 summarizes top articles
│
▼
Personalized newsletter assembled
│
▼
Delivered to inbox automatically ✉️

---

## 📬 Deployment

### Build for Production

```bash
npm run build
npm start
```

### Deploy on Vercel (Recommended)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

> Don't forget to add your environment variables in the Vercel dashboard before deploying.

---

## 📊 By the Numbers

- **100+** articles processed per pipeline run
- **0** minutes of manual curation required
- **1** personalized newsletter per user, per day

---

## 📚 Resources

- [Next.js Docs](https://nextjs.org/docs)
- [OpenAI API Reference](https://platform.openai.com/docs)
- [NewsAPI Docs](https://newsapi.org/docs)
- [Supabase Docs](https://supabase.com/docs)

---

<div align="center">

Built with ❤️ and a lot of GPT tokens.

*If this helped you, drop a ⭐ — it means a lot!*
