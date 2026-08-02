# ICT Exam Guide — Honours 1st Year

তথ্য ও যোগাযোগ প্রযুক্তি (বিষয় কোড ২১৯৯০১) — অনার্স ১ম বর্ষের ৪৭টি টপিকের সহজ ভাষার গাইড ও পরীক্ষার উত্তর।

প্রতিটা টপিকে দুইটা অংশ:
- **বন্ধুর মতো ব্যাখ্যা** — বাস্তব উদাহরণ দিয়ে সহজ ভাষায়
- **📝 পরীক্ষায় যেভাবে লিখবে** — খাতায় হুবহু তোলার মতো formal উত্তর

## চালানো

```bash
npm install
npm run dev
```

## Build

```bash
npm run build      # dist/ তৈরি হবে
npm run preview    # build টা locally দেখো
```

## Vercel-এ deploy

Framework auto-detect হবে (Vite)। কোনো বাড়তি config লাগে না — routing hash-based (`/#topic-slug`), তাই rewrite rule-ও লাগে না।

```bash
npx vercel --prod
```

## নতুন টপিক যোগ করা

1. `src/content/<slug>.md` ফাইল বানাও
2. `src/topics.js`-এর `TOPICS` array-তে `{ slug, title, tier }` যোগ করো

লেখার নিয়ম: [CONTENT-STYLE.md](CONTENT-STYLE.md)

## সোর্স

- [suggestion.md](suggestion.md) — Emran Suggestion (ফাইনাল)
- [test-suggestion.md](test-suggestion.md) — টেস্ট পরীক্ষা সাজেশন
- [priority-list.md](priority-list.md) — টপিক অগ্রাধিকার তালিকা

## Tech

React 19 · Vite · Tailwind CSS v4 · marked

---

Made by **SpriteX AI** × **RexiO**
