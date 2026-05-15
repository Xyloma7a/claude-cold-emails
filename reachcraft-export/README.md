# ReachCraft — AI Cold Outreach Personalizer

Generate hyper-personalized cold messages in seconds. No templates. No "I hope this finds you well."

## Stack
- **Next.js 14** (App Router)
- **Claude API** (claude-sonnet-4) — the core engine
- **Tailwind CSS** — styling
- **Vercel** — deployment (free tier)

## Setup (5 minutes)

### 1. Install dependencies
```bash
npm install
```

### 2. Add your API key
```bash
cp .env.example .env.local
```
Edit `.env.local` and add your Anthropic API key from [console.anthropic.com](https://console.anthropic.com).

### 3. Run locally
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000)

### 4. Deploy to Vercel
```bash
npx vercel
```
Add `ANTHROPIC_API_KEY` to your Vercel environment variables.

---

## How the engine works

The core is `/app/api/generate/route.ts`. It:

1. Takes prospect info (free text), sender info, niche, tone, and output type
2. Builds a system prompt with niche-specific context (real estate, recruiting, SaaS, etc.)
3. Applies tone instructions (casual / professional / bold)
4. Formats the output (cold email with subject, LinkedIn DM, Twitter DM)
5. Calls Claude claude-sonnet-4 and returns the message

**The prompt engineering is the moat.** Tweak `NICHE_CONTEXTS` and `TONE_INSTRUCTIONS` in the route file to dial in output quality for your target customers.

---

## Roadmap

### Phase 2 — LinkedIn URL scraping
- Add Proxycurl API integration (`/app/api/enrich/route.ts`)
- URL input field that auto-populates prospect info
- ~$0.01/lookup, scales linearly

### Phase 3 — Auth + payments
- Clerk for Google login (5 min setup)
- Stripe for subscriptions ($29/mo Starter, $49/mo Pro)
- Usage tracking in Supabase
- Free tier: 5 generates, then paywall

### Phase 4 — Pro features
- CSV bulk upload (10+ prospects at once)
- Save message history
- Custom brand voice training
- A/B variant generator (3 versions per prospect)
- Team seats

---

## Cost estimate at scale

| Users | Revenue | API Cost | Net |
|-------|---------|----------|-----|
| 25 | $900/mo | ~$15/mo | ~$885/mo |
| 100 | $3,900/mo | ~$60/mo | ~$3,840/mo |
| 500 | $19,500/mo | ~$300/mo | ~$19,200/mo |

Claude API: ~$0.003 per message generated (500 output tokens × $0.003/1k for Sonnet)

---

## Customization

### Add a new niche
In `/app/api/generate/route.ts`, add to `NICHE_CONTEXTS`:
```ts
'mortgage': `You are writing on behalf of a mortgage broker...`
```
Then add to the `NICHES` array in `/app/page.tsx`.

### Sharpen the prompts
The system prompt in `generate/route.ts` is where quality lives. Test variations with the example data (click "Load example" in the UI) and iterate.
