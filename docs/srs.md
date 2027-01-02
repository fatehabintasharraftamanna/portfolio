# Software Requirements Specification (SRS)

## 1. Project Overview

এই project হলো Fateha Binta Sharraf Tamanna-এর single-page personal portfolio। এটি professional identity, skills, project, research, education, achievements ও contact information উপস্থাপন করে। প্রধান user হলো recruiter, hiring manager, সম্ভাব্য employer এবং collaborator।

## 2. Objectives

- Portfolio owner-এর পরিচয় ও পেশাগত লক্ষ্য দ্রুত বোঝানো
- Project ও research-এর মাধ্যমে দক্ষতার প্রমাণ দেখানো
- CV ও professional profile সহজে পাওয়া
- সহজ contact flow দেওয়া
- বিভিন্ন device, browser ও motion preference-এ ব্যবহারযোগ্য থাকা

## 3. User Requirements

ব্যবহারকারী যেন Home থেকে পরিচিতি বুঝতে পারেন, Skills ও Projects দেখতে পারেন, Research/Education/Achievements যাচাই করতে পারেন, CV download করতে পারেন, profile link খুলতে পারেন এবং contact form দিয়ে email draft তৈরি করতে পারেন। Content non-CS visitor-এরও বোধগম্য হতে হবে।

## 4. Features

- Home, About, Skills, Projects, Research, Education and Training, Achievements, Certificates, Contact
- Sticky navigation, active section marker, mobile menu, skip link
- Dark/Light sun/moon theme toggle
- Project summary ও certificate viewer
- CV download
- Validated email-app contact form
- Social links, ownership footer ও back-to-top link

## 5. Technical Requirements

- Static HTML, CSS ও browser JavaScript
- Modern browser-এ local file বা static hosting থেকে চালানো যাবে
- Local CV PDF file-এর relative download link
- Contact form-এর required fields, email input validation ও `mailto:` handoff
- CSS media query দিয়ে responsive layout
- `prefers-reduced-motion` সমর্থন
- Theme preference localStorage-এ সংরক্ষণ; localStorage অনুপলব্ধ হলেও default theme চলবে
- Google Fonts external service থেকে load হয়; system font fallback আছে
- Search/social metadata: page title, meta description, Open Graph title/description/image এবং Twitter summary card
- Certificate WebP assets lazy load ও async decode হবে
- `robots.txt` crawler access ঘোষণা করে; absolute `sitemap.xml` production URL নির্ধারণের পর যোগ হবে

## 6. Constraints

- Form message server-এ জমা হয় না; user-এর device-এ configured email app লাগবে।
- Content update করতে HTML file edit করতে হয়; CMS নেই।
- Hosting, domain, analytics এবং backend অন্তর্ভুক্ত নয়।
- Public deployment-এর আগে ব্যক্তিগত profile ও CV-র তথ্য review করা উচিত।
- PDF brief-এর পূর্ণ content এই workspace-এ extract করা যায়নি; SRS ব্যবহারকারীর কথোপকথনে দেওয়া requirement ও pasted UI/UX brief-এর ভিত্তিতে লেখা।

## 7. Acceptance Criteria

- Navigation সব বিদ্যমান section-এ যায় এবং current section চিহ্নিত করে।
- CV link PDF file খুলে/download করে।
- Contact form ভুল/খালি input আটকে দেয় এবং email draft তৈরি করে।
- Theme, mobile menu ও certificate dialog কাজ করে।
- Keyboard, focus, responsive layout ও reduced-motion আচরণ উপলব্ধ থাকে।
- Metadata ও preview image render হয়; production domain যুক্ত হলে sitemap URL valid হয়।
