# Functional & Non-functional Requirements

## Functional Requirements

| ID | Requirement | বিবরণ |
|---|---|---|
| FR-01 | Navigation | Header ও footer link দিয়ে section-এ যাওয়া; active section চিহ্নিত হবে। |
| FR-02 | Project details | নির্বাচিত project-এর পরিচিতি, উদ্দেশ্য/কাজ এবং technology দেখানো হবে। |
| FR-03 | CV download | অন্তর্ভুক্ত CV PDF download করা যাবে। |
| FR-04 | Contact form | নাম, email ও message নেওয়া হবে; native validation-এর পর email app-এ message তৈরি হবে। |
| FR-05 | Social links | GitHub, LinkedIn ও coding profile-এ link থাকবে। |
| FR-06 | Theme switching | Single sun/moon button দিয়ে Dark ও Light mode পাল্টানো যাবে; পছন্দ browser-এ সংরক্ষিত হবে। |
| FR-07 | Certificate preview | Certificate image preview বড় করে দেখা ও বন্ধ করা যাবে। |

## Non-functional Requirements

| ID | Requirement | শর্ত |
|---|---|---|
| NFR-01 | Responsive design | Desktop, tablet ও mobile-এ content reflow হবে; horizontal overflow থাকবে না। |
| NFR-02 | Fast loading | Static HTML, inline illustration এবং সীমিত dependency ব্যবহার; অপ্রয়োজনীয় ভারী animation এড়ানো। |
| NFR-03 | Accessibility | Keyboard focus দৃশ্যমান, skip link, labelled form, meaningful image alt text, readable contrast এবং reduced-motion support। |
| NFR-04 | Security | Form data website-এ সংরক্ষণ করা হবে না; link-এ external tab ব্যবহারে `noopener` থাকবে; কোনো secret key রাখা হবে না। |
| NFR-05 | Browser compatibility | আধুনিক Chrome, Edge, Firefox ও Safari-তে মূল navigation ও content কাজ করবে। |
| NFR-06 | Usability | পরিচিত label, সহজ ভাষা, touch-friendly control এবং দৃশ্যমান feedback থাকবে। |

## Constraint

Contact message পাঠানো visitor-এর default email app-এর ওপর নির্ভর করে। Server-side delivery বা message database এই সংস্করণে নেই।
