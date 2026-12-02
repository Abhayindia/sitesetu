// Generates SiteSetu's policy pages (Terms, Privacy, Refund & Cancellation, Delivery, Contact) into public/.
// Run: node scripts/policies.mjs   (also runs automatically before every build, see package.json "prebuild")
// These are written for SiteSetu's actual model: a digital web-design service, 50% advance, payments via
// Razorpay / PayPal, governed by Indian law. They are a practical starting point, not legal advice.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const OUT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'public');
const BIZ = {
  name: 'SiteSetu',
  owner: 'Abhay Chaudhary',
  email: 'abhaychaudharyvit@gmail.com',
  country: 'India',
  // Fill these in (Razorpay usually asks for a phone number and an address on the Contact page):
  phone: '',
  address: '',
  updated: '2 December 2026',
};

const PAGES = [
  ['terms', 'Terms and Conditions'],
  ['privacy', 'Privacy Policy'],
  ['refund', 'Refund and Cancellation Policy'],
  ['delivery', 'Delivery Policy'],
  ['contact', 'Contact Us'],
];

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

const BODY = {
  terms: `
<p>These terms apply to all services provided by ${BIZ.name}, a web design and SEO service run by ${BIZ.owner} in ${BIZ.country} ("we", "us"). By paying for or using our services you ("the client") agree to them.</p>
<h2>1. Services</h2>
<p>We design, build and publish websites and landing pages, redesign existing websites, and provide search engine optimisation (SEO) and website care plans. The exact scope, price and timeline of each project are confirmed in writing (by email) before any payment.</p>
<h2>2. Prices and payment</h2>
<ul>
<li>Prices are shown in Indian Rupees (INR) for clients in India and in US Dollars (USD) for clients elsewhere, and are confirmed in your quote.</li>
<li>Website projects are paid in two parts: a 50% advance to start the work, and the remaining 50% after you approve the finished website.</li>
<li>Monthly plans (care, hosting support or SEO) are billed monthly in advance.</li>
<li>Payments are processed securely by Razorpay (India) or PayPal (international). We never see or store your card details.</li>
</ul>
<h2>3. Your content</h2>
<p>You are responsible for the text, images, logos and other material you give us, and confirm that you have the right to use them. Where you do not provide content, we may use information already public about your business (for example on Google Maps) and royalty-free material.</p>
<h2>4. Revisions</h2>
<p>Each package includes the number of revision rounds stated in your quote. Further changes, or work outside the agreed scope, are quoted separately.</p>
<h2>5. Ownership</h2>
<p>Once the full project price is paid, the website design and its files belong to you. Until then they remain ours. We may show the finished work in our portfolio unless you ask us not to.</p>
<h2>6. Hosting, domains and third-party services</h2>
<p>We can set up hosting and domains on your behalf. Domain registrars, hosting providers and other third-party services are governed by their own terms and fees; we are not responsible for their outages or policy changes.</p>
<h2>7. SEO results</h2>
<p>SEO improves your chances of ranking in search engines, but no one can guarantee a specific position on Google or any other search engine, and we do not.</p>
<h2>8. Liability</h2>
<p>Our total liability for any claim relating to a project is limited to the amount you paid for that project. We are not liable for indirect losses such as lost profits or lost data.</p>
<h2>9. Cancellation and refunds</h2>
<p>See our <a href="refund.html">Refund and Cancellation Policy</a>.</p>
<h2>10. Governing law</h2>
<p>These terms are governed by the laws of India, and any dispute is subject to the jurisdiction of the courts of India.</p>
<h2>11. Changes</h2>
<p>We may update these terms. The version that applies to your project is the one in force on the date of your first payment.</p>`,

  privacy: `
<p>This policy explains what personal information ${BIZ.name} collects, why, and how it is protected.</p>
<h2>1. What we collect</h2>
<ul>
<li><b>Contact details</b> you give us: name, email address, phone number, business name and address.</li>
<li><b>Project information</b>: text, images and other content you send for your website.</li>
<li><b>Publicly available business information</b>, such as your business listing on Google Maps or your existing website, which we may use to contact you about our services.</li>
<li><b>Payment records</b>: amount, date and status. Card and bank details are handled entirely by Razorpay or PayPal; we never receive or store them.</li>
</ul>
<h2>2. How we use it</h2>
<ul>
<li>To prepare quotes, build and deliver your website, and provide support.</li>
<li>To send project and payment emails, and occasional messages about our services. You can opt out of marketing emails at any time by replying "stop".</li>
<li>To meet legal, tax and accounting requirements.</li>
</ul>
<h2>3. Sharing</h2>
<p>We do not sell or rent your personal information. We share it only with services needed to run the business, such as payment processors (Razorpay, PayPal), email (Google) and website hosting providers, or when required by law.</p>
<h2>4. Storage and security</h2>
<p>We keep your information only as long as needed for the purposes above and for legal records, and take reasonable steps to protect it from unauthorised access.</p>
<h2>5. Your rights</h2>
<p>You can ask us to see, correct or delete your personal information, or to stop contacting you, by emailing <a href="mailto:${BIZ.email}">${BIZ.email}</a>. We will respond within 30 days.</p>
<h2>6. Cookies</h2>
<p>This website does not use advertising or tracking cookies.</p>
<h2>7. Contact</h2>
<p>Questions or complaints about privacy: <a href="mailto:${BIZ.email}">${BIZ.email}</a>.</p>`,

  refund: `
<p>We want you to be happy with your website. This policy explains when and how payments are refunded.</p>
<h2>1. Before work starts</h2>
<p>If you cancel within 24 hours of paying the advance, or at any time before we have sent you a first preview, you receive a <b>full refund</b> of the advance.</p>
<h2>2. After the first preview</h2>
<p>Once we have delivered a first preview of your website, the 50% advance covers the work already done and is <b>not refundable</b>. You are not obliged to pay the balance if you choose not to continue, and the unfinished work stays with us.</p>
<h2>3. If we cannot deliver</h2>
<p>If we fail to deliver a first preview within 7 days after the timeline promised in your quote, and you have not caused the delay, you may cancel and receive a <b>full refund</b> of the advance.</p>
<h2>4. Final payment</h2>
<p>The balance is paid after you approve the finished website. Once the website has been handed over or published, the final payment is not refundable, but we will fix any defects you report within 14 days of handover free of charge.</p>
<h2>5. Monthly plans</h2>
<p>Care, hosting-support and SEO plans can be cancelled at any time by email and stop at the end of the month already paid for. Payments for a month that has started are not refunded.</p>
<h2>6. How refunds are paid</h2>
<p>Approved refunds are issued to the original payment method through Razorpay or PayPal within <b>5 to 7 working days</b> of approval. Your bank may take a few more days to show the credit.</p>
<h2>7. How to request</h2>
<p>Email <a href="mailto:${BIZ.email}">${BIZ.email}</a> with your name and payment reference. We reply within 2 working days.</p>`,

  delivery: `
<p>${BIZ.name} provides digital services only. Nothing is shipped physically.</p>
<h2>1. What you receive</h2>
<ul>
<li>A link to a live preview of your website for review.</li>
<li>After full payment: your published website at its live address, and on request a downloadable copy of the website files.</li>
<li>For SEO and care plans: the agreed monthly work and a short monthly report by email.</li>
</ul>
<h2>2. Timelines</h2>
<ul>
<li>First preview: usually within <b>3 to 4 working days</b> (India) or <b>5 working days</b> (international) after the advance is received and we have the information we need.</li>
<li>Revisions: usually within 1 to 2 working days of your feedback.</li>
<li>Publishing: within 1 working day of the final payment.</li>
</ul>
<p>The exact timeline for your project is stated in your quote.</p>
<h2>3. How it is delivered</h2>
<p>All links, files and reports are sent by email to the address you gave us. If you have not received something within the stated time, please check your spam folder and then email <a href="mailto:${BIZ.email}">${BIZ.email}</a>.</p>
<h2>4. Delays</h2>
<p>Timelines may move if content or feedback is delayed on your side. If a delay is on our side, see the <a href="refund.html">Refund and Cancellation Policy</a>.</p>`,

  contact: `
<p>We usually reply within one working day.</p>
<div class="card">
<p><b>Business</b><br>${BIZ.name} (proprietor: ${BIZ.owner})</p>
<p><b>Email</b><br><a href="mailto:${BIZ.email}">${BIZ.email}</a></p>
${BIZ.phone ? `<p><b>Phone</b><br><a href="tel:${BIZ.phone.replace(/[^\d+]/g, '')}">${esc(BIZ.phone)}</a></p>` : ''}
<p><b>Address</b><br>${BIZ.address ? esc(BIZ.address) : BIZ.country}</p>
<p><b>Hours</b><br>Monday to Saturday, 10:00 to 19:00 IST</p>
</div>
<p>For refunds, cancellations or privacy requests, email us with your name and payment reference.</p>`,
};

const page = (slug, title) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title} | ${BIZ.name}</title>
<meta name="description" content="${title} for ${BIZ.name}, web design and SEO services.">
<link rel="icon" href="favicon.svg">
<link rel="stylesheet" href="policy.css">
</head>
<body>
<header><a class="brand" href="./">${BIZ.name}</a><a href="./#contact">Get a free sample</a></header>
<main>
<h1>${title}</h1>
<p class="updated">Last updated: ${BIZ.updated}</p>
${BODY[slug].trim()}
</main>
<footer>
<nav>${PAGES.map(([s, t]) => `<a href="${s}.html"${s === slug ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</nav>
<p>© ${new Date().getFullYear()} ${BIZ.name} · <a href="mailto:${BIZ.email}">${BIZ.email}</a></p>
</footer>
</body>
</html>
`;

const CSS = `:root{--bg:#fafaf9;--ink:#1c1917;--muted:#57534e;--line:#e7e5e4;--accent:#c2410c}
@media (prefers-color-scheme:dark){:root{--bg:#141210;--ink:#f5f3f0;--muted:#b5ada4;--line:#302b26;--accent:#ff922b}}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.7 system-ui,-apple-system,"Segoe UI",sans-serif}
a{color:var(--accent)}header,main,footer{width:min(760px,100% - 32px);margin-inline:auto}
header{display:flex;justify-content:space-between;align-items:center;padding:20px 0;border-bottom:1px solid var(--line)}
.brand{font-weight:800;font-size:1.25rem;color:var(--ink);text-decoration:none}
h1{font-size:clamp(1.8rem,5vw,2.4rem);line-height:1.15;margin:40px 0 4px}h2{font-size:1.15rem;margin:32px 0 6px}
.updated{color:var(--muted);margin-top:0}ul{padding-left:1.2em}li{margin:4px 0}
.card{border:1px solid var(--line);border-radius:14px;padding:4px 20px;margin:20px 0}
footer{border-top:1px solid var(--line);margin-top:56px;padding:24px 0 48px;color:var(--muted);font-size:.92rem}
footer nav{display:flex;flex-wrap:wrap;gap:8px 18px;margin-bottom:10px}footer a[aria-current]{font-weight:700}
`;

fs.writeFileSync(path.join(OUT, 'policy.css'), CSS);
for (const [slug, title] of PAGES) fs.writeFileSync(path.join(OUT, `${slug}.html`), page(slug, title));
console.log('Wrote', PAGES.map(([s]) => `${s}.html`).join(', '));
