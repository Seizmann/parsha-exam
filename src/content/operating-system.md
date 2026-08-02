# অপারেটিং সিস্টেম (Operating System)

## এক লাইনে

Operating System হলো কম্পিউটারের **প্রধান সফটওয়্যার**, যেটা Hardware আর User-এর মাঝখানে দাঁড়িয়ে সবকিছু সামলায়।

## সহজ ভাষায় বুঝি

ধরো তুমি একটা বড় রেস্টুরেন্টে গেছো। তুমি সরাসরি রান্নাঘরে ঢুকে বাবুর্চিকে বলো না "আমাকে বিরিয়ানি দাও"। তুমি বলো **Waiter**-কে। Waiter তোমার order নেয়, রান্নাঘরে পাঠায়, খাবার এনে দেয়, আবার হিসাবও রাখে কে কোন টেবিলে বসেছে।

কম্পিউটারে সেই Waiter-ই হলো **Operating System**।

তুমি যখন mobile-এ Facebook icon-এ চাপ দাও — তুমি তো processor-কে বলো না "এই instruction চালাও"। তুমি শুধু icon-এ চাপ দাও। বাকি সব কাজ — কোন app-কে কতটুকু RAM দিতে হবে, কোনটা আগে চলবে, screen-এ কী দেখাবে — এই সব **Android** (যেটা একটা Operating System) সামলায়।

> **মনে রাখার ট্রিক:** OS নেই মানে কম্পিউটার একটা দামি লোহার বাক্স। বিদ্যুৎ যাবে, ফ্যান ঘুরবে, কিন্তু তুমি কিছুই করতে পারবে না।

## অপারেটিং সিস্টেমের প্রধান কাজ (৪টি)

**১. Process Management (প্রসেস ব্যবস্থাপনা)**
কোন প্রোগ্রাম কখন চলবে, কতক্ষণ চলবে — OS ঠিক করে। তুমি একসাথে গান শুনছো, WhatsApp চালাচ্ছো, ব্রাউজারে পড়ছো — Processor একটাই, কিন্তু OS এত দ্রুত এদের মধ্যে switch করে যে মনে হয় সব একসাথে চলছে।

**২. Memory Management (মেমোরি ব্যবস্থাপনা)**
RAM-এর জায়গা ভাগ করে দেওয়া। কোন app কতটুকু RAM পাবে, কাজ শেষে সেই RAM ফেরত নেওয়া — সবই OS করে। তাই বেশি app খুললে phone slow হয় — OS-এর হাতে RAM কমে যায়।

**৩. File Management (ফাইল ব্যবস্থাপনা)**
File তৈরি, save, delete, rename, folder-এ সাজানো। তুমি যখন একটা ছবি "Downloads" folder-এ খুঁজে পাও — সেটা OS-এর File Management-এর জন্যই।

**৪. Device Management (ডিভাইস ব্যবস্থাপনা)**
Keyboard, Mouse, Printer, Pen Drive — এই সব hardware-এর সাথে কথা বলা। তুমি Pen Drive লাগানোর সাথে সাথে যে screen-এ notification আসে, সেটা OS-এর কাজ।

**অতিরিক্ত কাজ (লিখলে বাড়তি নম্বর):**
- **Security Management** — Password, User account, permission
- **User Interface** — ব্যবহারকারীকে screen দেখানো

## বর্ণভিত্তিক ও চিত্রভিত্তিক অপারেটিং সিস্টেম

**বর্ণভিত্তিক (Character-based / CLI):**
এখানে শুধু লেখা দিয়ে কমান্ড দিতে হয়। কোনো ছবি, icon বা mouse নেই। যেমন — **MS-DOS**, **UNIX**।

উদাহরণ: তুমি একটা folder খুলতে চাইলে টাইপ করতে হবে `cd Documents`। ভুল বানান লিখলে কাজ হবে না।

**চিত্রভিত্তিক (Graphical / GUI):**
এখানে icon, button, window, menu থাকে। Mouse দিয়ে ক্লিক করলেই কাজ হয়। যেমন — **Windows**, **macOS**, **Android**, **iOS**।

উদাহরণ: Documents folder-এর icon-এ double click করলেই খুলে যায়। টাইপ করা লাগে না।

> এক কথায় — CLI হলো "লিখে বলা", GUI হলো "দেখিয়ে দেওয়া"।

## অপারেটিং সিস্টেমের প্রকারভেদ

| ধরন | কী করে | উদাহরণ |
|---|---|---|
| **Single User** | একসাথে একজন ব্যবহার করে | MS-DOS, Windows (personal) |
| **Multi User** | একসাথে অনেকজন ব্যবহার করে | UNIX, Linux Server |
| **Multi Tasking** | একসাথে অনেক কাজ চালায় | Windows, Linux |
| **Real Time** | সাথে সাথে কাজ করতে হয়, দেরি করা যায় না | Air Traffic Control, Robot |
| **Distributed** | অনেক কম্পিউটার মিলে একসাথে কাজ করে | Google-এর server |
| **Mobile OS** | মোবাইলের জন্য | Android, iOS |

**Real Time কেন গুরুত্বপূর্ণ:** বিমানের autopilot system-এ যদি OS ১ সেকেন্ড দেরি করে সিদ্ধান্ত নেয়, তাহলে দুর্ঘটনা ঘটে যাবে। তাই সেখানে Real Time OS লাগে।

## ব্যবহার

- **কম্পিউটার/ল্যাপটপে:** Windows, Linux, macOS
- **মোবাইলে:** Android, iOS
- **ব্যাংকের ATM-এ:** বিশেষ Embedded OS
- **স্মার্ট টিভি ও স্মার্ট ওয়াচে:** Android TV, watchOS
- **সার্ভারে:** Linux (পৃথিবীর বেশিরভাগ website এতে চলে)

---

## 📝 পরীক্ষায় যেভাবে লিখবে

> **প্রশ্ন:** অপারেটিং সিস্টেম কী? বর্ণভিত্তিক ও চিত্রভিত্তিক অপারেটিং সিস্টেম কি? অপারেটিং সিস্টেমের চারটি প্রধান কাজ বর্ণনা কর।

**ভূমিকা:**
কম্পিউটার মূলত Hardware আর Software-এর সমন্বয়ে গঠিত। এই দুইয়ের মাঝে সেতুবন্ধন হিসেবে কাজ করে Operating System। Operating System ছাড়া কম্পিউটার ব্যবহার করা সম্ভব নয়।

**সংজ্ঞা:**
Operating System হলো এমন একটি System Software, যা কম্পিউটারের সকল Hardware ও Software সম্পদ (Resource) নিয়ন্ত্রণ ও পরিচালনা করে এবং ব্যবহারকারীর সাথে কম্পিউটারের যোগাযোগ স্থাপন করে।

উদাহরণ: Windows, Linux, macOS, Android, iOS।

**বর্ণভিত্তিক অপারেটিং সিস্টেম (Character-based OS):**
যে Operating System-এ ব্যবহারকারী শুধুমাত্র লিখিত Command-এর মাধ্যমে কম্পিউটারকে নির্দেশ দেয়, তাকে বর্ণভিত্তিক Operating System বলে। এতে কোনো Graphics বা Icon থাকে না। যেমন — MS-DOS, UNIX।

**চিত্রভিত্তিক অপারেটিং সিস্টেম (Graphical User Interface / GUI):**
যে Operating System-এ Icon, Menu, Window ও Button ব্যবহার করে Mouse-এর সাহায্যে কাজ করা যায়, তাকে চিত্রভিত্তিক Operating System বলে। এটি ব্যবহার করা সহজ। যেমন — Windows, macOS, Android।

**অপারেটিং সিস্টেমের চারটি প্রধান কাজ:**

**১. Process Management:** কোন প্রোগ্রাম কখন এবং কতক্ষণ Processor ব্যবহার করবে তা নির্ধারণ করে। একাধিক প্রোগ্রাম একসাথে চালানোর ব্যবস্থা করে।

**২. Memory Management:** প্রতিটি প্রোগ্রামকে প্রয়োজন অনুযায়ী Main Memory (RAM) বরাদ্দ করে এবং কাজ শেষ হলে তা মুক্ত করে দেয়।

**৩. File Management:** ফাইল তৈরি, সংরক্ষণ, সম্পাদনা, মুছে ফেলা এবং Folder-এ সুশৃঙ্খলভাবে সাজিয়ে রাখার কাজ করে।

**৪. Device Management:** Keyboard, Mouse, Printer, Scanner ইত্যাদি Input ও Output ডিভাইসগুলো নিয়ন্ত্রণ করে এবং Driver-এর মাধ্যমে যোগাযোগ রক্ষা করে।

**উপসংহার:**
সুতরাং বলা যায়, Operating System হলো কম্পিউটারের প্রাণ। এটি ছাড়া কম্পিউটারের কোনো Hardware বা Application Software কার্যকরভাবে চালানো সম্ভব নয়।

## ⚡ শেষ মুহূর্তের রিভিশন

- OS = Hardware আর User-এর মধ্যে সেতু
- ৪টি কাজ: **Process, Memory, File, Device** Management
- CLI = লিখে কমান্ড (MS-DOS) | GUI = ক্লিক করে (Windows)
- উদাহরণ মনে রাখো: Windows, Linux, macOS, Android, iOS
