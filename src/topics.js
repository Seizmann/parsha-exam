// Topic registry. `slug` must match the filename in src/content/<slug>.md
export const TIERS = [
  {
    id: 'p1',
    label: 'Priority 1',
    note: 'দুই সাজেশনেই আছে — সবার আগে পড়ো',
    color: 'rose',
  },
  {
    id: 'p2',
    label: 'Priority 2',
    note: 'Emran সাজেশনে ১০০% — নিশ্চিত আসবে',
    color: 'orange',
  },
  {
    id: 'p3',
    label: 'Priority 3',
    note: 'পার্থক্য — ২/৩ টা আসবেই, ছোট উত্তর',
    color: 'amber',
  },
  {
    id: 'p4',
    label: 'Priority 4',
    note: 'টেস্ট সাজেশন ও প্র্যাকটিক্যাল',
    color: 'emerald',
  },
  { id: 'p5', label: 'Priority 5', note: 'ছোট প্রশ্ন — এক প্যারা করে', color: 'sky' },
  { id: 'p6', label: 'Extra', note: 'সাজেশনে নেই, তবু কমন আসে', color: 'violet' },
]

export const TOPICS = [
  // Priority 1
  { slug: 'operating-system', title: 'অপারেটিং সিস্টেম (Operating System)', tier: 'p1' },
  { slug: 'software', title: 'সফটওয়্যার (Software) ও এর প্রকারভেদ', tier: 'p1' },
  { slug: 'freelancing', title: 'ফ্রিল্যান্সিং (Freelancing) ও পোর্টফলিও', tier: 'p1' },
  { slug: 'internet-intranet', title: 'ইন্টারনেট ও ইন্ট্রানেট (Internet & Intranet)', tier: 'p1' },
  { slug: 'artificial-intelligence', title: 'কৃত্রিম বুদ্ধিমত্তা (Artificial Intelligence)', tier: 'p1' },
  { slug: 'information-security', title: 'তথ্য নিরাপত্তা (Information Security)', tier: 'p1' },
  { slug: 'hacking-malware', title: 'হ্যাকিং, Phishing ও Malware', tier: 'p1' },

  // Priority 2
  { slug: 'ict-basics', title: 'ICT — সংজ্ঞা, উপাদান ও ব্যবহার', tier: 'p2' },
  { slug: 'computer-network', title: 'কম্পিউটার নেটওয়ার্ক (Computer Network)', tier: 'p2' },
  { slug: 'cyber-crime', title: 'সাইবার অপরাধ (Cyber Crime)', tier: 'p2' },
  { slug: 'gpt', title: 'GPT — কার্যপ্রণালী ও সীমাবদ্ধতা', tier: 'p2' },
  { slug: 'copyright', title: 'কপিরাইট (Copyright)', tier: 'p2' },
  { slug: 'computer-generations', title: 'কম্পিউটারের প্রজন্ম ও শ্রেণিবিভাগ', tier: 'p2' },
  { slug: 'cpu', title: 'CPU ও কম্পিউটার প্রক্রিয়াকরণ', tier: 'p2' },

  // Priority 3 — পার্থক্য
  { slug: 'diff-data-information', title: 'পার্থক্য: Data vs Information', tier: 'p3' },
  { slug: 'diff-ram-rom', title: 'পার্থক্য: RAM vs ROM', tier: 'p3' },
  { slug: 'diff-system-application', title: 'পার্থক্য: System vs Application Software', tier: 'p3' },
  { slug: 'diff-internet-intranet', title: 'পার্থক্য: Internet vs Intranet', tier: 'p3' },
  { slug: 'diff-wifi-internet', title: 'পার্থক্য: Wi-Fi vs Internet', tier: 'p3' },
  { slug: 'diff-chatbot-human', title: 'পার্থক্য: Chatbot vs মানুষ', tier: 'p3' },
  { slug: 'diff-chart-graph', title: 'পার্থক্য: Chart vs Graph', tier: 'p3' },
  { slug: 'diff-information-technology', title: 'পার্থক্য: তথ্য vs প্রযুক্তি', tier: 'p3' },
  { slug: 'diff-primary-secondary-memory', title: 'পার্থক্য: Primary vs Secondary Memory', tier: 'p3' },
  { slug: 'diff-hardware-software-firmware', title: 'পার্থক্য: Hardware vs Software vs Firmware', tier: 'p3' },
  { slug: 'diff-slide-presentation', title: 'পার্থক্য: Slide vs Presentation', tier: 'p3' },
  { slug: 'diff-toolbar-menubar', title: 'পার্থক্য: Toolbar vs Menu Bar', tier: 'p3' },
  { slug: 'diff-ocr-omr', title: 'পার্থক্য: OCR vs OMR', tier: 'p3' },
  { slug: 'diff-information-business-risk', title: 'পার্থক্য: তথ্য ঝুঁকি vs ব্যবসায়িক ঝুঁকি', tier: 'p3' },

  // Priority 4
  { slug: 'information-processing-cycle', title: 'তথ্য প্রক্রিয়াকরণ চক্র (IPC)', tier: 'p4' },
  { slug: 'word-processing', title: 'ওয়ার্ড প্রসেসিং প্যাকেজ (Word Processing)', tier: 'p4' },
  { slug: 'spreadsheet', title: 'স্প্রেডশীট ও ডেটা ম্যানেজমেন্ট', tier: 'p4' },
  { slug: 'page-setup-print', title: 'পেইজ সেটআপ ও প্রিন্ট প্রিভিউ', tier: 'p4' },

  // Priority 5
  { slug: 'ip-address', title: 'IP Address', tier: 'p5' },
  { slug: 'url', title: 'URL', tier: 'p5' },
  { slug: 'search-engine', title: 'সার্চ ইঞ্জিন (Search Engine)', tier: 'p5' },
  { slug: 'broadband', title: 'ব্রডব্যান্ড ইন্টারনেট ও প্রকারভেদ', tier: 'p5' },
  { slug: 'data-analytics', title: 'ডেটা অ্যানালিটিক্স (Data Analytics)', tier: 'p5' },
  { slug: 'machine-learning', title: 'মেশিন লার্নিং (Machine Learning)', tier: 'p5' },

  // Extra
  { slug: 'input-output-devices', title: 'ইনপুট ও আউটপুট ডিভাইস', tier: 'p6' },
  { slug: 'number-system', title: 'সংখ্যা পদ্ধতি ও রূপান্তর (Number System)', tier: 'p6' },
  { slug: 'database-dbms', title: 'ডেটাবেজ ও DBMS', tier: 'p6' },
  { slug: 'e-commerce', title: 'ই-কমার্স ও অনলাইন পেমেন্ট', tier: 'p6' },
  { slug: 'cloud-computing', title: 'ক্লাউড কম্পিউটিং (Cloud Computing)', tier: 'p6' },
  { slug: 'iot', title: 'IoT (Internet of Things)', tier: 'p6' },
  { slug: 'e-governance', title: 'ই-গভর্নেন্স ও ডিজিটাল বাংলাদেশ', tier: 'p6' },
  { slug: 'social-media', title: 'সোশ্যাল মিডিয়া — সুবিধা ও অপব্যবহার', tier: 'p6' },
  { slug: 'computer-ethics', title: 'কম্পিউটার এথিকস ও ডিজিটাল নিরাপত্তা আইন', tier: 'p6' },
]

const files = import.meta.glob('./content/*.md', { query: '?raw', import: 'default', eager: true })

export const CONTENT = Object.fromEntries(
  Object.entries(files).map(([path, body]) => [path.replace('./content/', '').replace('.md', ''), body]),
)
