# Foresight by Glean — interactive prototype

A working prototype of **Foresight by Glean**, a proactive project intelligence layer for construction megaprojects, delivered as a new module inside the Glean Assistant experience. Built as a take-home for Glean's Forward-Deployed PM role.

The core demonstrable behavior: **Foresight proactively initiates conversations with the project manager when its agents detect contractual risks** — the PM doesn't have to ask. Open the deployed URL and you'll see four conversations Contract Sentinel surfaced overnight.

Agent responses are real Claude API calls at runtime, not pre-scripted.

## Stack

- Next.js 15 (App Router) + React 19 + TypeScript
- Tailwind CSS v4
- Anthropic SDK (`claude-sonnet-4-5`) with SSE streaming
- Lucide icons

## Local development

```bash
# 1. Install
npm install

# 2. Add your Anthropic API key
cp .env.local.example .env.local
# then edit .env.local and paste your key

# 3. Run
npm run dev
```

Open <http://localhost:3000>.

## Getting an Anthropic API key

1. Go to <https://console.anthropic.com>
2. Sign in (or create an account)
3. **API Keys** → **Create Key** → copy it
4. Paste into `.env.local` as `ANTHROPIC_API_KEY=sk-ant-...`

The key never leaves your local machine in dev. `.env.local` is gitignored.

## Deploy to Vercel

### Option A — GitHub + Vercel dashboard (recommended)

1. Push this repo to GitHub.
2. Go to <https://vercel.com/new> and import the GitHub repo.
3. Framework preset will auto-detect as **Next.js**. Click **Deploy**.
4. The first deploy will succeed but `/api/chat` will fail until you add the env var:
   - In Vercel: **Project → Settings → Environment Variables**
   - Add `ANTHROPIC_API_KEY` = your key, scoped to **Production**, **Preview**, and **Development**
5. Trigger a redeploy: **Deployments → ⋯ → Redeploy** (or push a new commit).

### Option B — Vercel CLI

```bash
npm i -g vercel
vercel             # link + first deploy
vercel env add ANTHROPIC_API_KEY production
vercel --prod      # production deploy with env var
```

## Project structure

```
src/
  app/
    api/chat/route.ts        Anthropic streaming endpoint (SSE)
    layout.tsx               Root layout, Inter font
    page.tsx                 Main Glean Assistant surface (state + wiring)
    globals.css              Design tokens + message-prose styles
  components/
    OrientationHeader.tsx    "by Glean — Foresight" banner + About modal trigger
    AboutModal.tsx           "About this demo" content
    LeftRail.tsx             Foresight section + Your conversations + user chip
    ConversationListItem.tsx Single rail item
    WelcomeState.tsx         Default "How can I help, Marcus?" surface
    ChatView.tsx             Chat shell: title bar + message list + input bar
    Message.tsx              Single message + typing indicator
    GleanLogo.tsx            Brand mark + Foresight avatar
  lib/
    fixtures/conversations.ts      The 4 Foresight conversations + opening messages
    fixtures/userConversations.ts  4 fake "Your conversations"
    prompts/index.ts               Per-conversation Claude system prompts
    renderMessage.tsx              Lightweight markdown renderer
    cn.ts                          clsx + tailwind-merge helper
  types/foresight.ts               Shared types
```

## What's real vs. simulated

- **Real**: All agent reasoning and replies are live Claude API calls.
- **Fixture**: Contract clauses, triggering events, deadlines, and dollar exposures are encoded in the per-conversation system prompts (representing what production agents would extract).
- **Simulated**: "Send notice through Aconex," "log the event," etc. — Claude returns a plausible confirmation; the UI marks it inline as simulated.

## Persona

Marcus Chen, deputy PM on a $3.9B highway megaproject (I-495 Express Lanes — Section C), Northern Virginia. Composite persona grounded in 20+ field interviews. Not a real person. The pain points are.

## Notes for the reviewer

- Desktop-first; clean at 1440px and 1920px.
- No persistence — refresh resets chat history.
- No auth, no DB.
- Open the **About this demo** link in the orientation header for context.
