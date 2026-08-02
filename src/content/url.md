# ইউআরএল (URL — Uniform Resource Locator)

## এক লাইনে

URL হলো Internet-এ কোনো নির্দিষ্ট Web Page, ছবি বা File-এর **সম্পূর্ণ ঠিকানা**, যা Browser-এর Address Bar-এ লিখে ওই জিনিসটিতে পৌঁছানো যায়।

## সহজ ভাষায় বুঝি

তোমার বইয়ের দোকান থেকে একটা নির্দিষ্ট বই আনতে হলে শুধু "বইয়ের দোকান" বললে হবে না। বলতে হবে — নীলক্ষেত, ৩ নম্বর গলি, বাকুশাহ মার্কেট, ২য় তলা, ১৪ নম্বর দোকান। তবেই সঠিক জায়গায় পৌঁছাবে।

Internet-এ কোটি কোটি Web Page আছে। এর মধ্যে থেকে একটা নির্দিষ্ট পাতায় পৌঁছাতে যে পূর্ণ ঠিকানা লাগে, সেটাই **URL**।

তুমি রোজই URL ব্যবহার করো, খেয়াল করো না। যখন Browser-এ `www.facebook.com` লেখো — সেটা URL। যখন কেউ WhatsApp-এ একটা Link পাঠায় আর তুমি চাপ দাও — সেটাও URL। Bangladesh সরকারের ওয়েবসাইট `www.bangladesh.gov.bd`, বা তোমার Board-এর Result দেখার ঠিকানা — সবই URL।

> **মনে রাখার ট্রিক:** IP Address হলো ডাকপিয়নের ভাষায় ঠিকানা (সংখ্যায়), আর URL হলো মানুষের ভাষায় ঠিকানা (নামে)। `103.230.106.14` মনে রাখা কঠিন, `www.google.com` সহজ।

## URL-এর অংশসমূহ

ধরো একটা URL: `https://www.example.com.bd/notice/result.html`

**১. Protocol (প্রোটোকল):** `https://`
এটা বলে দেয় Data কোন নিয়মে আদান-প্রদান হবে।
- **HTTP** (HyperText Transfer Protocol) — সাধারণ, নিরাপত্তা নেই।
- **HTTPS** — এখানে **S** মানে Secure, Data Encrypt হয়ে যায়। bKash বা ব্যাংকের Website-এ সবসময় HTTPS থাকে, তাই Browser-এ তালার চিহ্ন দেখা যায়। তালা না থাকলে ওই Site-এ কখনো Password বা Card নম্বর দেবে না।
- **FTP** (File Transfer Protocol) — File আদান-প্রদানের জন্য।

**২. Domain Name (ডোমেইন নেম):** `www.example.com.bd`
এটা Website-এর নাম বা পরিচয়। এর ভেতরেও ভাগ আছে —
- `www` — World Wide Web, Sub-domain।
- `example` — মূল নাম।
- `.com` — Top Level Domain, কী ধরনের প্রতিষ্ঠান তা বোঝায়।
- `.bd` — Country Domain, বাংলাদেশ।

**পরিচিত Domain Extension:**

| Extension | কাদের জন্য | উদাহরণ |
|---|---|---|
| `.com` | বাণিজ্যিক প্রতিষ্ঠান | daraz.com.bd |
| `.gov` | সরকারি দপ্তর | bangladesh.gov.bd |
| `.edu` | শিক্ষাপ্রতিষ্ঠান | nu.ac.bd |
| `.org` | সংগঠন ও NGO | brac.org |
| `.net` | Network প্রতিষ্ঠান | speed.net |
| `.bd` | বাংলাদেশ | সব বাংলাদেশি Site |

**৩. Path (পথ):** `/notice/result.html`
Website-এর ভেতরে ঠিক কোন Folder-এর কোন File টা চাই, তা বলে দেয়। বইয়ের দোকানের উদাহরণে এটা হলো "২য় তলা, ১৪ নম্বর তাক"।

**অতিরিক্ত অংশ (জানা থাকলে ভালো):** কিছু URL-এ `?roll=123456` এর মতো Query থাকে, যা নির্দিষ্ট তথ্য খুঁজতে ব্যবহার হয়। Result দেখার সময় Roll নম্বর এভাবেই যায়।

---

## 📝 পরীক্ষায় যেভাবে লিখবে

> **প্রশ্ন:** URL কি?

**ভূমিকা:**
World Wide Web-এ অসংখ্য Web Page ও File সংরক্ষিত রয়েছে। এদের মধ্য থেকে নির্দিষ্ট কোনো Page বা File-এ পৌঁছাতে হলে তার সুনির্দিষ্ট ঠিকানা জানা প্রয়োজন। এই ঠিকানাকেই বলা হয় URL।

**সংজ্ঞা:**
URL-এর পূর্ণরূপ Uniform Resource Locator। Internet-এ অবস্থিত কোনো নির্দিষ্ট Web Page, Document, ছবি বা File-এর সম্পূর্ণ ও অনন্য ঠিকানাকে URL বলে। Web Browser-এর Address Bar-এ এই ঠিকানা লিখে সংশ্লিষ্ট Resource-এ প্রবেশ করা যায়।

উদাহরণ: `https://www.bangladesh.gov.bd/notice/index.html`

**URL-এর অংশসমূহ:**

**১. Protocol:** URL-এর প্রথম অংশ, যা নির্দেশ করে কোন নিয়ম বা Protocol অনুসারে Data আদান-প্রদান হবে। যেমন — HTTP, HTTPS, FTP। HTTPS-এর ক্ষেত্রে Data Encrypt হয় বলে এটি অধিক নিরাপদ।

**২. Domain Name:** এটি Website-এর নাম বা পরিচয় বহন করে। এতে Sub-domain (www), মূল নাম, Top Level Domain (.com, .gov, .edu, .org) এবং Country Domain (.bd) অন্তর্ভুক্ত থাকে।

**৩. Path:** Domain-এর পরবর্তী অংশ, যা Web Server-এর ভেতরে নির্দিষ্ট Folder ও File-এর অবস্থান নির্দেশ করে। যেমন — `/notice/index.html`।

**URL-এর প্রয়োজনীয়তা:**
- নির্দিষ্ট Web Page বা Resource-এ সরাসরি পৌঁছানো যায়।
- সংখ্যাভিত্তিক IP Address মনে রাখার পরিবর্তে সহজ নাম ব্যবহার করা যায়।
- Link আকারে অন্যকে সহজে তথ্যের ঠিকানা পাঠানো যায়।
- Protocol দেখে Website নিরাপদ কিনা তা বোঝা যায়।

**উপসংহার:**
সুতরাং বলা যায়, URL হলো Internet-এ তথ্য খুঁজে পাওয়ার মূল চাবিকাঠি। এটি ছাড়া বিশাল Web জগতে নির্দিষ্ট তথ্যে পৌঁছানো প্রায় অসম্ভব হতো।

## ⚡ শেষ মুহূর্তের রিভিশন

- URL পূর্ণরূপ: **Uniform Resource Locator**
- তিন অংশ: **Protocol + Domain Name + Path**
- `https://www.example.com.bd/notice/result.html` — ভেঙে দেখাতে পারলেই নম্বর নিশ্চিত
- **HTTPS**-এর S = **Secure**, ব্যাংক ও bKash-এ অবশ্যই HTTPS
- Extension: `.com` বাণিজ্যিক, `.gov` সরকারি, `.edu` শিক্ষা, `.org` সংগঠন, `.bd` বাংলাদেশ
- URL = নামে ঠিকানা, IP Address = সংখ্যায় ঠিকানা
