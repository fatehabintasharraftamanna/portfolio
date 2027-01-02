# Fateha Binta Sharraf Tamanna — Portfolio

একটি responsive, single-page personal portfolio website। এখানে পরিচিতি, দক্ষতা, কাজের নমুনা, গবেষণা, শিক্ষা, প্রশিক্ষণ, অর্জন, সার্টিফিকেট এবং যোগাযোগের তথ্য এক জায়গায় উপস্থাপন করা হয়েছে।

## সূচিপত্র

- [প্রজেক্টের সারাংশ](#প্রজেক্টের-সারাংশ)
- [ফিচারসমূহ](#ফিচারসমূহ)
- [সেকশন ও কনটেন্ট](#সেকশন-ও-কনটেন্ট)
- [আর্কিটেকচার](#আর্কিটেকচার)
- [প্রযুক্তি ও ডিজাইন সিস্টেম](#প্রযুক্তি-ও-ডিজাইন-সিস্টেম)
- [ফোল্ডার কাঠামো](#ফোল্ডার-কাঠামো)
- [চালানোর নিয়ম](#চালানোর-নিয়ম)
- [QA ও অ্যাক্সেসিবিলিটি](#qa-ও-অ্যাক্সেসিবিলিটি)
- [SEO ও ডেপ্লয়মেন্ট](#seo-ও-ডেপ্লয়মেন্ট)
- [প্রজেক্ট ডকুমেন্ট](#প্রজেক্ট-ডকুমেন্ট)
- [রক্ষণাবেক্ষণ](#রক্ষণাবেক্ষণ)
- [ওয়েবসাইট খুলুন](#ওয়েবসাইট-খুলুন)

## প্রজেক্টের সারাংশ

| বিষয় | তথ্য |
| --- | --- |
| প্রজেক্ট | Fateha Binta Sharraf Tamanna Portfolio |
| ধরন | Static, single-page portfolio |
| ভাষা | বাংলা ও ইংরেজি কনটেন্ট |
| Frontend | HTML, CSS, Vanilla JavaScript |
| Backend | নেই; contact form ইমেইল অ্যাপ খোলে |
| Build step | প্রয়োজন নেই |
| Hosting প্রস্তুতি | Vercel static hosting-এর জন্য `vercel.json` আছে |
| CV | `cv-fateha-binta-sharraf-tamanna.pdf` |

## ফিচারসমূহ

| ফিচার | কীভাবে কাজ করে |
| --- | --- |
| Responsive layout | Desktop, tablet ও mobile viewport অনুযায়ী layout বদলায় |
| Mobile navigation | ছোট স্ক্রিনে navigation menu ব্যবহারযোগ্য থাকে |
| Dark/Light theme | সূর্য/চাঁদ icon-এর compact toggle; পছন্দ browser-এর `localStorage`-এ থাকে |
| Skill icon badge | প্রতিটি skill-এর আগে ছোট icon/monogram badge দেখায় |
| Project reveal | Project card viewport-এ এলে নিচ থেকে উপরের দিকে unfold/reveal হয়; hover ও keyboard focus-এ card সামান্য lift করে |
| Reduced motion | Operating system-এ reduced motion চালু থাকলে নড়াচড়া কমে যায় |
| Contact form | Input যাচাই করে visitor-এর configured email app-এ `mailto:` draft খোলে; server-এ message জমা রাখে না |
| CV download | সংযুক্ত PDF ফাইলটি খোলা বা download করা যায় |
| Keyboard accessibility | Skip link, দৃশ্যমান focus state এবং semantic controls রয়েছে |
| Certificate preview | Certificate asset lazy-load করে দেখানো হয় |

## সেকশন ও কনটেন্ট

| সেকশন | অন্তর্ভুক্ত বিষয় |
| --- | --- |
| Home | Portfolio পরিচিতি ও প্রধান navigation |
| About | ব্যক্তিগত পরিচিতি ও প্রোফাইল তথ্য |
| Skills | বিভাগভিত্তিক skill নাম ও icon badge |
| Projects | Project summary ও reveal animation |
| Research | গবেষণা ও সংশ্লিষ্ট কাজ |
| Journey | শিক্ষা, training ও অর্জনের তথ্য |
| Certificates | Certificate preview |
| Contact | যোগাযোগের তথ্য ও email draft form |
| Footer | সামাজিক/পেশাগত লিংক এবং পরিচিতি |

## আর্কিটেকচার

সাইটটি static-first। একটি HTML page-এর মধ্যেই section ও content আছে; CSS layout, theme ও motion পরিচালনা করে এবং Vanilla JavaScript navigation, theme persistence, form validation ও reveal interaction চালায়। কোনো application backend বা database নেই।

```mermaid
flowchart TD
    Visitor[Visitor browser] --> Page[Portfolio HTML page]
    Page --> Styles[CSS design system and responsive layout]
    Page --> Script[Vanilla JavaScript interactions]
    Page --> Assets[Local images, certificates, icons and CV]
    Script --> Theme[Dark/Light preference in localStorage]
    Script --> Reveal[Project reveal and navigation]
    Script --> Contact[Validated mailto draft]
    Contact --> EmailApp[Visitor email application]
    Page --> StaticHost[Vercel or any static web host]
```

### Request / interaction flow

```mermaid
sequenceDiagram
    actor Visitor
    participant Browser
    participant Portfolio as Static portfolio page
    participant Storage as Browser localStorage
    participant Mail as Email application
    Visitor->>Browser: Portfolio link খোলে
    Browser->>Portfolio: HTML, CSS, JavaScript ও assets লোড করে
    Portfolio->>Storage: সংরক্ষিত theme পড়ে
    Storage-->>Portfolio: Dark বা Light preference
    Visitor->>Portfolio: Contact form submit করে
    Portfolio->>Portfolio: Input যাচাই করে
    Portfolio->>Mail: mailto draft খোলে
```

## প্রযুক্তি ও ডিজাইন সিস্টেম

| স্তর | ব্যবহার | অবস্থা |
| --- | --- | --- |
| Markup | Semantic HTML | ব্যবহৃত |
| Styling | CSS, responsive rules, design tokens | ব্যবহৃত |
| Interaction | Vanilla JavaScript | ব্যবহৃত |
| Animation | CSS transitions/keyframes ও IntersectionObserver-ভিত্তিক reveal | ব্যবহৃত |
| Icons | Inline/vector icons এবং skill monogram badges | ব্যবহৃত |
| Theme | Dark / Light, browser preference persistence | ব্যবহৃত |
| Form delivery | `mailto:` | Backend ছাড়া |
| Backend / database | এই static portfolio-তে নেই | ঐচ্ছিক; বর্তমানে দরকার নেই |
| Hosting | Vercel static hosting config | প্রস্তুত; production deploy নিশ্চিত নয় |
| Version control | Git | repository-তে ব্যবহৃত |

Design language-এ dark premium base, purple/green accent, একই spacing ও card treatment, responsive typography এবং reduced-motion fallback ব্যবহার করা হয়েছে। Color-blind mode অন্তর্ভুক্ত নয়; theme switcher শুধু Dark ও Light-এর মধ্যে কাজ করে।

## ফোল্ডার কাঠামো

```text
portfolio/
├── Fateha Binta Sharraf Tamanna (1).html   # মূল portfolio page
├── cv-fateha-binta-sharraf-tamanna.pdf     # ডাউনলোডযোগ্য CV
├── assets/
│   ├── certificates/                       # Certificate preview images
│   └── og-image.svg                        # Social sharing preview artwork
├── docs/                                   # Requirements, design ও maintenance docs
├── robots.txt                              # Search crawler নির্দেশনা
├── vercel.json                             # Root URL rewrite configuration
├── .gitignore
└── README.md
```

## চালানোর নিয়ম

### সরাসরি ফাইল খুলে

1. Repository/folder-টি download বা clone করুন।
2. `Fateha Binta Sharraf Tamanna (1).html`-এ double-click করুন, অথবা browser-এ খুলুন।
3. Build command বা package install দরকার নেই।

### Local HTTP server দিয়ে

Project folder-এ terminal খুলে Python থাকলে চালান:

```bash
python -m http.server 8000
```

এরপর browser-এ `http://localhost:8000/Fateha%20Binta%20Sharraf%20Tamanna%20%281%29.html` খুলুন। Server বন্ধ করতে terminal-এ `Ctrl+C` চাপুন।

## QA ও অ্যাক্সেসিবিলিটি

| যাচাই | অবস্থা |
| --- | --- |
| HTML structure ও section anchor | যাচাই করা হয়েছে |
| Skill badges | 27টি skill item-এ icon/monogram badge রয়েছে |
| Local image/CV references | যাচাই করা হয়েছে |
| JavaScript syntax | `node --check` দিয়ে যাচাই করা হয়েছে |
| Reduced-motion handling | CSS fallback রয়েছে |
| Keyboard focus / skip navigation | UI-তে অন্তর্ভুক্ত |
| Responsive behavior | Responsive rules রয়েছে; বিভিন্ন বাস্তব device-এ চূড়ান্ত browser QA এখনও করতে হবে |
| Contact delivery | Email app configured থাকলে draft তৈরি হয়; message delivery website-এর নিয়ন্ত্রণে নয় |
| Browser compatibility | আধুনিক browser লক্ষ্য; cross-browser production verification বাকি |

Public launch-এর আগে আসল browser ও mobile device-এ সব link, form mailto behavior, PDF download, theme persistence এবং responsive layout দেখে নেওয়া উচিত।

## SEO ও ডেপ্লয়মেন্ট

- `robots.txt` crawler access নির্দেশ করে।
- Social share-এর জন্য `assets/og-image.svg` আছে।
- `vercel.json` root path `/`-কে portfolio HTML page-এ rewrite করে।
- আলাদা build step নেই; static files serve করলেই চলে।
- Production domain নির্ধারিত না হওয়ায় canonical production URL ও `sitemap.xml` যোগ করা হয়নি।
- GitHub repository-তে push বা Vercel-এ production deploy এই workspace থেকে সম্পন্ন হয়েছে বলে দাবি করা হচ্ছে না। Deploy হলে README-র website link-কে public HTTPS URL-এ আপডেট করুন.

## প্রজেক্ট ডকুমেন্ট

- [User Requirement Analysis](./docs/user-requirements.md)
- [Project Scope](./docs/project-scope.md)
- [Competitor and Reference Research](./docs/competitor-research.md)
- [Functional and Non-functional Requirements](./docs/functional-nonfunctional-requirements.md)
- [Software Requirements Specification](./docs/srs.md)
- [Information Architecture and Sitemap](./docs/information-architecture.md)
- [UI/UX Design Specification](./docs/ui-ux-design.md)
- [Technology Stack Decision](./docs/technology-stack.md)
- [Maintenance Guide](./docs/maintenance.md)

## রক্ষণাবেক্ষণ

- নতুন project যোগ করলে title, সংক্ষিপ্ত বর্ণনা, link ও screenshot/asset একসঙ্গে আপডেট করুন।
- Skill পরিবর্তন করলে icon badge-এর label, বিকল্প text এবং category মিলিয়ে নিন।
- CV বদলালে বর্তমান PDF filename বা HTML-এর download link দুটোই মিলিয়ে আপডেট করুন।
- Certificate image-এ descriptive `alt` text রাখুন এবং image loading lazy রাখুন।
- নতুন production domain পাওয়ার পর `robots.txt`, canonical metadata ও sitemap-এর URL যাচাই করুন।
- Form-এর backend/email service যোগ করলে privacy ও delivery behavior README-তে স্পষ্ট করে লিখুন।

## ওয়েবসাইট খুলুন

[**Portfolio website খুলুন**](http://localhost:8765/Fateha%20Binta%20Sharraf%20Tamanna%20%281%29.html)

এই preview link-টি এই কম্পিউটারের local server-এ চলে; server চালু থাকলে একই কম্পিউটারে ক্লিক করে portfolio দেখা যাবে। এটি public internet link নয়। যেকোনো device থেকে খোলার মতো স্থায়ী link পেতে site-টি Vercel বা অন্য hosting-এ deploy করে উপরের link-টি production URL দিয়ে প্রতিস্থাপন করতে হবে।
