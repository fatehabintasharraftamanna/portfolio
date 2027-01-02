# UI/UX Design Specification

## Design Direction

Modern, premium এবং professional dark portfolio। Purple primary accent এবং green secondary accent ব্যবহার করা হবে। Visual identity আকর্ষণীয় থাকবে, তবে non-CS background-এর visitor যেন দ্রুত content বুঝতে ও খুঁজে পেতে পারেন—এটি প্রধান UX লক্ষ্য।

## Color Tokens

| Token | Dark theme | ব্যবহারের ক্ষেত্র |
|---|---|---|
| Background | `#101114` | Page background |
| Surface | `#1C1E24` | Cards ও form panel |
| Text | `#F5F5F5` | প্রধান লেখা |
| Secondary | `#A3A3A3` | Supporting text |
| Primary | `#8B5CF6` | Main button ও highlight |
| Accent | `#22C55E` | Secondary highlight ও focus |

## Design System Tokens

| Token group | System |
|---|---|
| Fonts | Headings: Bricolage Grotesque; body: Manrope; editorial emphasis: Instrument Serif; system sans-serif fallback |
| Spacing | 4 px base (`.25rem`) with `.25`, `.5`, `.75`, `1`, `1.5`, `2` and `3rem` steps; section padding uses responsive `clamp()` |
| Button | 48 px minimum height, pill shape, purple filled primary and outlined secondary; hover lift and visible keyboard focus |
| Card | Shared 22 px radius for skill/info cards; 28 px radius for project feature panels; subtle border and low-opacity shadow |
| Form control | 48 px minimum input height, 12 px radius, clear label and purple/green focus outline |
| Icons | Inline SVG, decorative icons hidden from assistive technology; text labels remain visible for actions |
| Motion | 200–700 ms transitions for hover/reveal, gentle illustration movement; disabled for `prefers-reduced-motion` |

Dark ও Light mode-এর compact sun/moon toggle থাকবে। Text contrast, control label ও focus outline বজায় রাখতে হবে।

## Layout and Navigation

- Sticky header-এ নাম/logo, Home ও প্রধান section link থাকবে।
- Active section স্পষ্টভাবে চিহ্নিত হবে।
- Mobile-এ menu button `aria-expanded` state জানাবে; Escape বা section link-এ menu বন্ধ হবে।
- Skip-to-content link keyboard user-কে সরাসরি মূল content-এ নিয়ে যাবে।
- Hero-তে পরিচিতি এবং Projects, Contact ও CV action থাকবে।
- Footer-এ quick links, ownership statement এবং back-to-top থাকবে।

## Content and Typography

- Hero-তে normal-case বড় headline; অযথা all-caps এড়ানো।
- পরিচিত jargon-এর পাশে সহজ ভাষায় project-এর উদ্দেশ্য ব্যাখ্যা।
- Section heading, body copy ও metadata-র মধ্যে পরিষ্কার hierarchy।
- Skill percentage-এর বদলে বাস্তব project ও experience দিয়ে evidence দেখানো।

## Components and Interaction

- Project card: preview, title, short description, technology এবং available link।
- Project card viewport-এ এলে নিচের edge থেকে unfold হয়ে উঠবে; pointer hover ও keyboard focus-এ card সামান্য lift হবে। Reduced-motion preference-এ transform বন্ধ থাকবে।
- Button: text label, দৃশ্যমান focus এবং pointer/touch-এর জন্য যথেষ্ট hit area।
- Contact form: name, email, message; required/email validation এবং status feedback। Submit করলে default email app-এ draft খুলবে; website message store করবে না।
- Certificate preview: keyboard-operable button ও modal dialog; close control স্পষ্ট।
- Theme toggle: Dark ও Light mode; icon এবং accessible label বদলাবে, preference browser-এ রাখা।
- Skill card-এ প্রতিটি skill-এর আগে ছোট color-coded icon badge থাকবে।
- Scroll reveal ও hover motion সূক্ষ্ম; `prefers-reduced-motion` পেলে motion বন্ধ।
- Card, control, shadow, spacing ও typography একই tokens থেকে নেওয়া হবে।

## Responsive Rules

- Desktop-এ দুই-column hero/about এবং project layout।
- Tablet/mobile-এ single-column reflow, readable text ও flexible card grid।
- Image, form, navigation এবং button viewport-এর মধ্যে থাকবে; horizontal overflow হবে না।
- Touch control যথেষ্ট বড় হবে এবং mobile menu সহজে ব্যবহারযোগ্য থাকবে।

## Design Handoff Status

বর্তমান HTML implementation-এ color tokens, responsive navigation, project/certificate sections, two display modes, skill icon badges, contact form, CV link, skip link, focus style এবং reduced-motion behavior রাখা হয়েছে। আলাদা Figma prototype এই workspace-এ নেই।
