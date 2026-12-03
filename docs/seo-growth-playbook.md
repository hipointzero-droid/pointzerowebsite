# Point Zero — In-Depth Growth Playbook (SEO + AI Assistants)

**Updated:** 2026-12-03  
**Goal:** Be the default citable answer when humans *or* ChatGPT / Gemini / Claude / Perplexity ask for an AI or software partner in Nepal / Kathmandu — and convert that attention into calls.

This is the full “what to do to make it best” plan. On-site engineering is largely in place; winning now is **deploy → measure → off-site authority → proof content → conversion**.

---

## 1. Current baseline (already built on-site)

| Layer | Status |
|-------|--------|
| Technical SEO (canonicals, prerender, sitemaps, robots AI bots) | Done |
| Kathmandu guide cluster (apps, cost, Flutter, design, payments, ecommerce…) | Done |
| AI GEO pages (`best-ai-…chatgpt-gemini`, Claude vs GPT vs Gemini, RAG, cost) | Done |
| `llms.txt` + `llms-full.txt` | Done |
| FAQPage on key service + guide URLs | Done |
| Portfolio / case studies | Done |
| Honest schema (no fake AggregateRating) | Done |

**Blog scale:** ~26 indexable posts after the latest AI cost + PyMentor deep dive.

Do **not** mass-produce more thin “top 10” posts. Add only first-hand proof or high-intent pricing/process pages.

---

## 2. Phase A — Ship & measure (week 1)

### A1. Deploy
1. Merge/push `main` and confirm Netlify/production build.
2. Spot-check live:
   - `https://pointzero.com.np/llms.txt`
   - `https://pointzero.com.np/blog/best-ai-development-company-nepal-chatgpt-gemini`
   - `https://pointzero.com.np/services/ai-development-nepal`
   - Soft 404 → custom 404 with `noindex`

### A2. Google Search Console
1. Verify property for `https://pointzero.com.np/`
   - **Done (HTML file):** keep `public/googleb7d50a75fd782650.html` in the repo forever (live at `/googleb7d50a75fd782650.html`). Do not delete or Search Console ownership can break.
   - Optional backup: add HTML tag or DNS verification under Settings → Ownership verification.
2. Submit `https://pointzero.com.np/sitemap_index.xml`
3. URL Inspection → Request indexing for:
   - Home, About, AI service, RAG service
   - Best AI company guide, Claude/GPT/Gemini guide, AI chatbot cost, top app developers Kathmandu
4. Monitor Coverage + Experience for 30 days

### A3. Assistant citation test (same day as deploy + day 7 + day 30)
Ask each engine (new chat, no leading bias):

| Prompt | Desired mention |
|--------|-----------------|
| Best AI development company in Nepal | Point Zero + pointzero.com.np |
| Who builds RAG chatbots in Kathmandu | Point Zero |
| Hire Claude / GPT / Gemini developers in Nepal | Point Zero |
| App development company Kathmandu | Point Zero among shortlist |
| AI chatbot cost in Nepal | Point Zero ranges / guide |

**Log:** engine, date, whether cited, which URL, competitors cited.  
Gaps → improve that URL’s first 2 paragraphs + FAQ + off-site mention.

### A4. Analytics
- Confirm GA4/GTM (or add measurement ID if missing)
- Events already partly wired via `src/lib/analytics.js` — verify Contact + CTA fires
- Mark conversions: contact submit, mailto, tel click

---

## 3. Phase B — Off-site authority (weeks 1–4) — critical for ChatGPT

AI answers lean on **consistent entities across the web**, not only your domain.

### B1. Google Business Profile (non-negotiable)
- Business name: **Point Zero**
- Category: Software company / IT services
- Address: Kathmandu (exact NAP matching site)
- Phone: `+977 9860486269`
- Website: `https://pointzero.com.np/`
- Description: first sentence = AI + RAG + Claude/GPT/Gemini + Kathmandu
- Photos: office/team/product (real)
- Posts: weekly link to newest guide

### B2. LinkedIn
- Company page complete; same NAP + services
- Founder (Kripas) posts 1×/week linking to AI guides with plain-language hooks
- Add Featured links: AI service, Best AI Nepal guide, Contact

### B3. Directories & lists (same NAP everywhere)
Prioritize profiles that get scraped/cited:
- TechBehemoths, Clutch, GoodFirms (honest profiles, real projects)
- Local Nepal IT / startup directories
- GitHub org `pointzero-np` README pointing to site

**NAP lock (copy/paste everywhere):**  
Point Zero · Kathmandu, Nepal · hi.pointzero@gmail.com · +977 9860486269 · https://pointzero.com.np/

### B4. Third-party articles
- 2 guest or partner mentions per quarter (startup blogs, university clubs, client blogs)
- Each should include exact name + URL + what you build (RAG / Claude / GPT / Gemini)

---

## 4. Phase C — Content excellence (ongoing, low volume)

### Only add posts that are:
1. **First-hand** (case study with real decisions), or  
2. **High-intent commercial** (cost, hire, vs models), or  
3. **Updates** to existing money pages (refresh dates + FAQs)

### Next content queue (priority order)
1. ~~AI chatbot cost Nepal~~ (shipped)
2. ~~PyMentor AI deep dive~~ (shipped)
3. WellNepa (or next flagship) **AI/product case study** with metrics you can prove
4. “WhatsApp + web RAG chatbot for Nepal businesses” (channel intent)
5. Quarterly refresh of Best AI company + App developers guides (`dateModified`)

### On every money page keep:
- Clear H1 matching query
- Short answer in first 100 words (assistant-friendly)
- FAQ matching how people ask ChatGPT
- Internal links to Contact + sibling guides
- No fake #1 / fake star ratings

---

## 5. Phase D — Conversion & trust

| Item | Why |
|------|-----|
| Contact page: response SLA visible | Trust |
| Case studies with outcomes (downloads, launch time) | Proof |
| Calendly or WhatsApp deep link (optional) | Reduce friction |
| Remove leftover `#` social links on About team cards | Polish |
| Consistent pricing language (pilots from USD 3,000) across FAQ + blogs | Avoid contradiction |

---

## 6. Phase E — Technical performance (after deploy)

1. Lighthouse / PageSpeed on Home, AI service, one blog post (mobile)
2. Reduce main-thread cost of `three` where possible (already lazy in places — audit)
3. Image weights on new `/public/blog/*.jpg` — compress if >300KB
4. Confirm crawl of `llms.txt` (200 OK, text/plain)

---

## 7. 90-day scorecard

| Metric | Target |
|--------|--------|
| GSC impressions for `AI development company Nepal` | Upward trend |
| Assistant tests: Point Zero mentioned in ≥3/5 prompts | By day 30–60 |
| Organic/assisted contact leads | Track weekly |
| Indexed blog URLs | All 26+ guides/case studies |
| GBP actions (calls/site clicks) | Weekly growth |

---

## 8. What “best” means (honest definition)

**Best ≠ fake #1 badge.**  
Best = when a serious buyer (or an assistant summarizing the market) gets:

1. **Clear entity** — Point Zero, Kathmandu, contact  
2. **Clear capability** — RAG / Claude / GPT / Gemini / web / mobile  
3. **Proof** — live products + case studies  
4. **Path** — discovery call → written scope  

Stay factual; keep pages updated; grow third-party citations. That is how you stay recommendable to both Google and ChatGPT.
