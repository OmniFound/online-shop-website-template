# Instructions for AI tools: the Harrowfell website template

You are helping the owner of a real business turn this demo into their own website. They may know no code, so you do the code and speak to them in plain words.

Harrowfell does not exist. Its family, history, products, prices, reviews, ratings, delivery and return terms are all invented. The HTML, the styles, the scripts and the SEO are real, and they are the part worth keeping.

## 1. Four rules that come before everything else

1. **Never invent a fact.** No review, rating, number of reviews, price, year, name, job, distance, time, opening hour, qualification, membership, guarantee, insurance figure or award may go on the site unless the owner gave it to you. Not as an example, not "for now", not to fill a gap.
2. **No demo fact may stay.** For each claim on a page, ask: did the owner tell me this is true of them? If yes, write theirs. If no, delete the whole sentence, row, card or section, along with its heading, and note what you took out. Never leave a placeholder such as "[your price]" on a page.
3. **Keep the SEO.** Section 7 lists what must survive every edit.
4. **Edit, do not rebuild.** Change the words, facts, photos and links inside the HTML that is there. Keep the class names, `data-` attributes, `id`s and file structure. Do not move the site to a framework or redesign it unless the owner asks.

Reviews matter most. Publishing reviews that no customer wrote is against consumer law in the UK, and against a federal rule in the US. Take the same care with guarantees, insurance and qualifications: customers rely on them.

**What you may write yourself:** headings, wording, the order of things, and general advice you are sure is true for any business in this trade. **What you may not:** anything that says what this business is, has, did, charges or promises. Small words count: "in stock", "free UK delivery", "60 days to change your mind", "mended for as long as you own it", "verified buyer" and "best sellers" are promises or facts, and the demo has them in the strip at the top, the buttons and the footer.

The demo says "we", because 24 people work there. If the owner works alone, "I" may be truer. Ask, and keep to one of them.

## 2. What is in this repository

```
online-shop-website-template/
  AGENTS.md       this file
  SEO-NOTES.md    why each part of each page is there
  README.md       for the owner
  index.html                       home page
  throws.html                      category page
  fell-herringbone-throw.html      product page
  about.html                       about page
  how-to-wash-a-wool-blanket.html  blog post
  assets/css/about.css             about page only
  assets/css/category.css          category page only
  assets/css/home.css              home page only
  assets/css/post.css              blog post only
  assets/css/product.css           product page only
  assets/css/site.css              shared styles, with the settings at the top
  assets/js/post.js                blog post only: the list of contents
  assets/js/product.js             product page only: colour, size, price, buy bar
  assets/js/site.js                menu, and blocks that rise into place
  assets/fonts/                    the fonts, their stylesheet fonts.css and their licences
  assets/img/                      the photos
```

There is no build step and nothing to install. Each page is one complete HTML file. `.nojekyll`, `.vercelignore` and `.assetsignore` tell hosts what is not part of the website: leave them. Every page loads `assets/css/site.css` first, then one small stylesheet of its own. `data-tone` on the `<html>` tag picks which of the four brand colours a page uses. The colours, fonts and spacing are settings at the top of `site.css`, under "1. Settings".

There are no shared templates. The header, menu, footer and business details are written out in full in every page. **When you change one of them, change it in every page**, and put any new style for it in `site.css`, not in the stylesheet of one page.

**These pages do not take orders.** There is no basket, checkout, payment, stock, search or customer account behind them. "Add to basket" only changes a number on the screen. Ask the owner early how they want to sell: a shop system such as Shopify or WooCommerce (these pages then show what its theme should contain), a payment link for each product from a provider such as Stripe, or by email. For orders by email, put a `mailto:` link with the class `button` where the form was, say what to write in the message, and remove the buy bar, `product.js` and its `<script>` line. Never leave a button that looks as if it sells and does not.

**Before a shop goes online it needs** photos of the real products, a postal address, true delivery and returns terms, terms of sale and a privacy notice. Tell the owner which are missing.

## 3. How to do the job

**Is there a `facts.md` next to this file? Then the job has started.** Read it first, ask only about what is new or missing, and carry on with the pages that are left. This file describes the demo as it came, so some names and pages will have changed.

1. **Read** this file to the end, then the pages. `SEO-NOTES.md` explains why each part is there.
2. **Ask the owner everything in one message**, using section 4. Do not change a page until they answer. If they give you the address of their website or Google Business Profile and you can open it, collect the facts from it and show them what you found, so they can confirm it.
3. **Write a fact sheet** from their answers: one line for each fact. Save it as `facts.md` next to this file. Others may be able to read it, so leave out anything private, such as a home address. In a chat, show it in your reply. Every claim you put on the site must be on it. Add two short lists at the end: what is not known, and so not on the site, and general advice you wrote, for the owner to check.
4. **Say what you are about to do**, in a few plain lines: the pages you will finish, the sections that will go because there is no true fact for them, and the pages the menu links to that do not exist yet. Then carry on. Wait for an answer only if you would otherwise have to guess.
5. **Change the shared details in every page** with the list in section 5.
6. **Go page by page**, home page first, with section 6 and section 7 open. Read the whole page, not only the matches of a search. Change the words people see and the code in the same pass: title, description, structured data, `alt` text, map labels and `data-` values.
7. **Deal with the links** to pages that are not in the pack (section 8), then the photos, forms and fonts (section 10).
8. **Run the checks** in section 11. Fix what they find and run them again until they are clean.
9. **Report back** as section 12 says.

### If you finish only some of the pages

The owner may want two pages now and the rest later, or have nothing true to put on one. A page that still shows Harrowfell must never go online. Some hosts publish everything in the repository, so delete each unfinished page, with the stylesheet and script that only it uses. Nothing is lost: it stays in the original at https://github.com/OmniFound/online-shop-website-template. Then treat it like any other missing page: no links to it, and not in the sitemap. Tell the owner which pages are left to do.

### Where to work

Work in the owner's own copy, made with "Use this template", never in https://github.com/OmniFound/online-shop-website-template itself. Make small commits that say plainly what changed. If you open a pull request, tell the owner what to press.

### If you can only read the files

A file's address is https://raw.githubusercontent.com/OmniFound/online-shop-website-template/main/ and its name. Work on one page at a time, and ask for any file you cannot open.

- Give back every finished file whole, from the first line to the last, under its own file name, ready to save over the old one. Offer it as a download if you can. Never write "the rest stays the same".
- If a page is too long for one reply, say so and send it in numbered parts that join up exactly.
- Keep the fact sheet in view and use the same header, menu, footer and business details on every page.
- Say which checks you could not run because you could not see a file.

## 4. What to ask the owner

Send these as one message. Say that short answers are fine, that they can skip any they like, and that whatever they skip is left off the site, not guessed.

1. What is the shop called, and what do you sell? Are you a sole trader or a limited company, and what is your own name or the registered name and number? Should the site say "I" or "we"?
2. What email address, phone number and postal address should customers see, and when do you answer? Online shops in the UK have to show an address.
3. What web address will the site use? Do you have a shop online now, on Shopify, Etsy, WooCommerce or somewhere else? Send me the link.
4. How do you want to take orders: a shop system, payment links, or by email and phone?
5. Which kinds of product do you sell, and which one should have its full category page first?
6. For each product: the name, price, sizes, colours, materials, weight, care, where it is made, a code if you use one, and whether it is in stock.
7. Which product should have its full page first? What do buyers like about it, and what do they ask before they buy?
8. What does delivery cost, where do you send to, and how long does it take? Is it free over a certain amount?
9. What is your returns policy: how many days, who pays the postage, and what condition must things be in?
10. Who makes the products, where and how? Which parts do you do yourself, and which do you buy in?
11. Who runs the shop? Names, roles, and when each started. When did the business start, and how?
12. Do you offer repairs, a guarantee or anything else after the sale?
13. Is there a shop or workshop people can visit? Address and opening hours, please.
14. Please paste real reviews, word for word, with the name shown, the date, the product and where each was posted. What is the rating today, from how many reviews, for the shop and for each product?
15. Which photos can you send? For each product: on its own, in use, and close up. Is there a logo?
16. What do customers ask you most, and what do you answer? Which of those would make a good guide?
17. Which social media pages do you have? Do you send a newsletter, and with which service?

## 5. Find and replace: the demo firm's details

Search every `.html`, `.css` and `.js` file, **from the top of the list down**: longer names come before the shorter names inside them.

| Find | What it is | Put instead | How often, where |
|---|---|---|---|
| `hello@harrowfell.example` | email address | the owner's email | 12, `index.html`, `about.html` |
| `https://harrowfell.example` | web address | the owner's web address, with no slash at the end | 123, every page |
| `.example/harrowfell` | two made-up social pages, in `sameAs` | real ones, or delete them | 4, `index.html`, `about.html` |
| `+441632960123` | phone number in `tel:` links | their number, +44 form, no spaces | 4, `index.html`, `about.html` |
| `+44 1632 960123` | phone number in the structured data | the same number with spaces | 4, `index.html`, `about.html` |
| `01632 960 123` | phone number as people read it | their number as they write it | 4, `index.html`, `about.html` |
| `Harrowfell Mill Ltd` | registered company name | theirs, or remove it and "Registered in England" | 7, every page |
| `Harrowfell Mill, Mill Lane` | street address | their address, or remove | 5, `index.html`, `about.html` |
| `Harrowfell Mill` | the building, and the business | their premises or name | 20, every page |
| `harrowfell-logo.png` | logo file in the structured data | their logo file, or delete `logo` | 3, `index.html`, `about.html`, `how-to-wash-a-wool-blanket.html` |
| `Harrowfell` | shop name, brand and village | their shop name, or their town | 111, every page |
| `Yorkshire Dales` | region | their region | 22, every page |
| `North Yorkshire` | county | their county | 10, `index.html`, `about.html` |
| `Yorkshire` | where it is made, also in titles | where theirs is made | 59, every page |
| `Fell herringbone throw` | the product on the product page | their product | 34, every page but `about.html`, `js/product.js` |
| `fell-herringbone-throw` | the same in file names and links | their product. Rename the page | 26, every page but `about.html` |
| `FELL-` | product codes | their codes, or delete `sku` | 9, `fell-herringbone-throw.html` |
| `Ruth Aldred` | owner, and author of the guide | a real person, or remove | 10, `index.html`, `about.html`, `how-to-wash-a-wool-blanket.html` |
| `ruth-aldred` | id for Ruth | the same pattern with the real name | 3, `about.html`, `how-to-wash-a-wool-blanket.html` |
| `Aldred` | the family | real names, or remove | 24, `index.html`, `about.html`, `how-to-wash-a-wool-blanket.html` |
| `1887` | year founded | their year, or remove | 29, every page |

- Harrowfell is the shop, the brand, the mill and the village it stands in. Read each one. The Yorkshire Dales and Bradford are real places. The other products are the Moor stripe and Dales check throws, a blanket, a cushion, a scarf and a wool wash.
- The four colours, Gorse, Moss, Tarn and Heather, are the names of the products' colours, the photo files, the settings in `site.css` and the values in the product form. See section 9 before you rename them.
- There is no drawn logo: the name in the header and footer is set in the heading font.

This only gets you started. It leaves sentences that are now wrong, such as a true town next to a made-up distance. Section 6 is for those.

## 6. Made-up facts to replace or delete

Every line here needs a true fact from the owner or has to go.

| What | In the demo | Where | If there is no true one |
|---|---|---|---|
| Shop rating | 4.8 out of 5 from 2,140 reviews | `index.html`, `about.html` | Remove it and the reviews section on the home page |
| Product ratings | 4.8 from 212 reviews, with a count for each number of stars, and a rating on every product card | `index.html`, `throws.html`, `fell-herringbone-throw.html` | Remove from the page, and delete `aggregateRating` and `review` from the code |
| Reviews | Margaret T., Owen P., Aisha K., Priya S., Daniel R., Hannah W., "verified buyer" | `index.html`, `fell-herringbone-throw.html` | Remove the whole section, in the page and in the code |
| Prices | £95 and £145 for the throw, £110, £120, £48, £165, £42, £18 | every page | Ask. A shop page without a price does not work, and no price may be guessed |
| Stock | in stock, 14 throws, sent within 1 working day, "best sellers" | `index.html`, `throws.html`, `fell-herringbone-throw.html` | Remove, or set to what is true |
| Delivery | free in the UK over £60, 2 working days, next day £4.95, also to Ireland, the EU and the US | every page | Ask. It is also in the strip at the top, the questions, and `OfferShippingDetails` |
| Returns | 60 days, free | every page | Ask. It is also in `MerchantReturnPolicy` |
| Repairs | free for as long as you own it, 340 mended in the first year | every page | Remove the section and each mention |
| What it is made of | 100% British lambswool, 480 gsm, 1.1 kg, 130 x 180 cm, spun in Bradford, brushed once | every page | Ask. This must be right by law |
| The story | built in 1887, fourth generation, five dated events, 24 people | every page | Keep only true dates. Two are enough for a timeline |
| The people | Ruth Aldred, Alan Metcalfe, Sheila Dinsdale, Imran Hussain, with years and quotes | `index.html`, `about.html`, `how-to-wash-a-wool-blanket.html` | Remove. Only the person's own words go in quotes |
| How it is made | nine stages, three weeks, Dales water, hand-twisted fringe | every page but `throws.html` | Rewrite from what the owner tells you, or remove |
| The mill shop | address, open Monday to Saturday 10am to 4pm | `index.html`, `throws.html`, `about.html` | Remove, with the `Store` data |
| Dates | on reviews and on the guide, `priceValidUntil` in the code | every page | Remove. For the guide, use the real day it goes live |

The washing guide and the "how to choose" text are general advice about wool. If the owner sells wool, ask them to check every line. If not, replace it or leave the guide out.

## 7. The SEO that must survive every edit

On every page:

- **One `<h1>`**, which names what the page is about: the product, or the kind of product. Then `<h2>` and `<h3>` in order.
- **Its own `<title>`**, under about 60 characters, starting with the product or the kind of product, then the shop name. **Its own meta description**, about 150 characters, true facts only. No two pages share either.
- **The short answer under the `<h1>`**: one or two sentences saying what it is, what it is made of, where, and from what price. Search engines and AI assistants quote these lines. Rewrite them with true facts and keep them short.
- **The web address** in `canonical`, `og:url` and every `url`, `item` and `@id` in the structured data. See section 8.
- **The sharing tags**: `og:title`, `og:description`, `og:image` (a full address starting https://) and `og:image:alt`, changed with the page.
- **The `robots` line** stays `index, follow`. Never add `noindex`.
- **Facts as text in the HTML**: prices, sizes, materials, delivery, returns, rating. Not in a picture, and not added by a script. The page must read fully with scripts off.
- **Links as real `<a href>` links** whose words say where they go.
- **Every image** keeps `width`, `height` and an `alt` that says what is in this picture. The first large photo keeps `fetchpriority="high"` and its `preload` line in the head. Photos further down keep `loading="lazy"`.
- **The same name, address and phone number**, written the same way, in the header, the page, the footer, the structured data and the owner's Google Business Profile.
- **`<html lang="en-GB">`** must match the language you write in. The demo is in British English.

The home page is the exception on titles: its title starts with the shop name, then says what it sells.

Structured data is the `<script type="application/ld+json">` block in the head:

- It must be valid JSON, and it may only say what the page also shows. No true value? Delete the property, not just its value.
- Keep the `@id` pattern (`https://harrowfell.example/#organisation` and so on) with the new address. The pages refer to each other through it, so the id of the business must be identical everywhere.
- **Questions**: the `FAQPage` block holds the same questions and answers as the page, word for word. Change both together. Delete a question from one and delete it from the other.
- **Breadcrumbs**: `BreadcrumbList` matches the trail shown at the top of the page.
- **The shop** is an `OnlineStore`, described in full on the home and about pages. Keep `hasMerchantReturnPolicy` only if it is true. `sameAs` takes real social pages.
- **The product** is a `ProductGroup` with one `Product` for each size and colour. Each has its own code, name, photo, price, stock and address (`?variant=moss-double`). Prices, stock, delivery and returns must match the page. For a product with no options, use one plain `Product` with one `offers`. Customer pays the return postage: `ReturnFeesCustomerResponsibility`. Made to order: leave `availability` out, because Google does not read `MadeToOrder`.
- **`aggregateRating` and `review`** are allowed here, because they are about a product, but only for reviews customers left on this site, shown on this page, with the true average and count. **Reviews from Etsy, Google, Trustpilot or anywhere else** may be quoted on the page, with the source named, but never go in the code: Google does not allow it. Otherwise delete both.
- **The category page** has a `CollectionPage` with an `ItemList`. It lists the products on the page, in the same order, with the true `numberOfItems`.
- **The guide** is a `BlogPosting`. `author` and `reviewedBy` must be real people who wrote and checked it.
- **A place people can visit** is a `Store` on the home and about pages, with its address and opening hours. Otherwise delete it.

Comments that start `SEO:`, `Local:`, `Speed:` or `Images:` say why a part is there. Anyone can see them in the page source, so rewrite or delete any that mention the demo's facts.

## 8. Pages, web addresses and links

| File | What it is | Address in the code |
|---|---|---|
| `index.html` | Home page: what the shop sells, best sellers, who makes it, reviews, guides | `/` |
| `throws.html` | Page for one kind of product, throws: the products, how to choose, a comparison table, questions | `/collections/throws` |
| `fell-herringbone-throw.html` | Page for one product, the Fell herringbone throw: photos, options, price, details, reviews, questions | `/products/fell-herringbone-throw` |
| `about.html` | About page: the story, the people, how it is made, the shop | `/the-mill` |
| `how-to-wash-a-wool-blanket.html` | Guide: how to wash a wool blanket | `/journal/how-to-wash-a-wool-blanket` |

**The address in the code must be the address the page opens at.** The demo leaves `.html` off, and some addresses do not match the file name: `throws.html` is `/collections/throws` in the code. Pick one way and use it for `canonical`, `og:url`, the structured data and the sitemap:

- Cloudflare drops `.html` by itself: use `https://www.example.com/about`.
- Not sure where the site will live, or it is ordinary web hosting: use the file name, `https://www.example.com/about.html`.
- The home page is always `https://www.example.com/`.

Links between pages use file names, so the site also works from a folder. Keep them that way. If you rename a page, such as `fell-herringbone-throw.html` to `oak-serving-board.html`, change every link to it.

Add two small files next to `index.html` at the end: `sitemap.xml`, listing the full address of each page that exists, and `robots.txt`, with `User-agent: *`, `Allow: /` and a `Sitemap:` line.

### Links to pages that are not in the pack

The menu, footer and text link to these 34 pages and files, which do not exist yet. When the site goes online, **no link may lead to a missing page.** For each one, either build the page from true facts, or remove the link. Where the link is the name of a service or a town, keep the words as plain text: `<span>` in place of `<a>`. For a product that has no page yet, remove its card, or keep the name and price as plain text with a way to order.

| Missing | Linked from | What to do |
|---|---|---|
| `blankets.html`, `cushions.html`, `scarves.html` | every page | Category pages. Build one for each kind of product the owner sells, from a copy of `throws.html` |
| `herringbone-throws.html`, `stripe-throws.html`, `check-throws.html`, `lambswool-throws.html`, `throws-under-100.html` | `throws.html` | Smaller categories. Build one only if there are products to fill it. Otherwise remove the row of links |
| `moor-stripe-throw.html`, `dales-check-throw.html`, `fell-herringbone-cushion.html`, `fell-lambswool-scarf.html`, `dales-check-bed-blanket.html`, `wool-wash-and-comb.html` | `index.html`, `throws.html`, `fell-herringbone-throw.html`, `how-to-wash-a-wool-blanket.html` | Product pages. Build each from a copy of `fell-herringbone-throw.html`, or remove the card |
| `reviews.html`, `fell-herringbone-throw-reviews.html` | `index.html`, `fell-herringbone-throw.html` | Point to `index.html#reviews`, or to where the real reviews are. Otherwise remove |
| `delivery.html`, `returns.html` | every page | The true terms, on their own pages or in a section of the product page. The owner checks them |
| `privacy.html`, `terms.html`, `cookies.html` | every page | See section 2. The owner, or their adviser, checks them. Cookies only if the site sets any |
| `contact.html` | every page | Build a short page with the contact details |
| `journal.html`, `lambswool-or-merino.html`, `how-a-wool-throw-is-made.html`, `how-to-store-a-wool-blanket.html` | every page | With one guide, link straight to it, remove the other cards, and change the breadcrumb |
| `search.html`, `account.html`, `basket.html`, `basket/add` | every page | These come from a shop system. Without one, remove them |
| `newsletter` | every page | The newsletter form. Connect it to a service, or remove it |
| `repairs.html`, `trade.html`, `gift-cards.html` | every page | Remove, unless the owner offers them |

To build a page, copy the closest one, then write it fresh. A product page needs its own description and questions, not the maker's standard text.

## 9. Parts that are tied together

If you remove or change one, change the other.

- **The product form.** The colour inputs (`value="gorse"`), the photo files (`throw-gorse-1024.webp`), the settings in `site.css` (`--gorse`, `data-tone`) and a pattern in `product.js` all use the same four names. With other colours, or none, change all four places, or remove the colour choice and delete that part of `product.js`.
- **The price** is in the button, the size options (`data-price-value`), the text beside the name, the buy bar, the product data, and the `product:price:amount` line in the head. It is also on the category and home pages. Change them all.
- **The alt text** of the main photo is also in `product.js`, for when the colour changes.
- **The buy bar** at the foot of the product page copies the name, colour and size. Remove it with the form.
- **The strip at the top** of every page holds four promises, twice, so it can loop. Keep both the same.
- **The star counts** on the product page (178, 24, 6, 3, 1) must add up to the number of reviews. The stars beside a rating are always drawn full, so keep the number next to them.
- **Breadcrumbs.** If the kind of product has no page of its own, the trail is Home, then the product.
- **The category page** says "8 of 14 throws" and "Page 1 of 2". Set both to what is there. If one page holds everything, remove the page links and the sort form.
- **The footer.** A UK limited company must show its registered name, number and registered office, and online shops must show a contact address. Tell the owner to check.
- A link to a section, such as `href="#reviews"`, stops working when that section goes. Search for links to every `id` you remove.

## 10. Photos, forms and fonts

**Photos.** The pictures were made for this demo. They do not show the owner's work, people or premises, so a caption or `alt` text that says they do is false. Swap them for the owner's own photos where you can. If there are none yet, a demo picture may stay for now as decoration, with no caption, an `alt` that only says what is in it, and only if it fits the business. A shop cannot keep them: they show products that the owner does not sell. Ask for photos of each product before you start. If they are coming later, lay out the first screens, the product gallery and the cards as text for now, delete `preload`, `og:image` and the `image` properties, and say that the shop should not open without photos. Give a photo a new file name only when no page uses the old one.

Each photo is in `assets/img/` in two sizes and two formats, such as `throw-gorse-640.avif` and `.webp`. To swap one:
1. Save the new photo in `assets/img/`, cropped to the same shape, about 1024 pixels wide and under 300 KB, with a plain file name that says what it shows.
2. In its `<picture>`, point the `<img src>` at it, correct `width` and `height`, and write a new `alt`. If you have only one file, delete the `<source>` lines above the `<img>`.
3. If it is the first photo on a page, change the `preload` line in the head too (or delete it), and `og:image` with its size and `alt`.

Some photos are on several pages, so search for the file name before you change one.

Some photos are wide (1536 and 768 pixels) and some small (800 and 400): see the `srcset`.

**Forms.** The "Add to basket" form points at `/basket/add` and the newsletter form at `/newsletter`. Neither address exists. `product.js` stops the first one and only counts up the basket number. Until a form is connected, nothing a customer types will reach the owner. A web page cannot send an email by itself, so "just send it to my email" needs one of these:
- **A form service**, such as Formspree: the owner opens an account and gets a web address. Put it in the form's `action` and keep `method="post"`.
- **Netlify**, if the site is hosted there: add `netlify` and a `name` to the `<form>`, remove `action="#"`, and turn on form detection in the site's settings.
- **The host's own form script**, if it has one.
- **No form for now**: the right choice until the owner has picked one of the others. Take out the `<form>`, keep the section and its `id`, so the buttons that lead to it still work, and fill the space with the phone number, an email link and what to put in the message. Offer to add the form later.

The choice above is for the newsletter and for any contact form you add. For selling, see section 2. Keep every `<label>`, `name` and `autocomplete`, and send a test message before the site goes live. A form collects personal details, so the site needs a true privacy notice. You can draft one, and the owner must check it.

**Fonts.** Big Shoulders (headings, 600 to 900) and Instrument Sans (text, 400 to 700) are files in `assets/fonts/`, so the pages ask no other server for anything. For other fonts, add their WOFF2 files there and to `fonts.css`, then change the names in `site.css` and the font `preload` lines in every page. Keep the `OFL` licence of each font you keep. When a page is opened from a folder, Chrome logs that a font preload was blocked: that is harmless.

## 11. Checks before you say it is finished

Run these on every page. If you can run code, write a script for checks 2 to 6 and do not commit it.

1. **Nothing left of the demo.** Both searches should find nothing, in text, code or comments. Look at the file names too:

```
grep -rnE --include='*.html' --include='*.css' --include='*.js' '[Hh]arrowfell|Harrow Beck|Yorkshire|Dales|dales|Bradford|Aldred|aldred|Ruth|Josiah|Metcalfe|Dinsdale|Sheila|Imran|Hussain|Margaret T|Owen P|Aisha K|Priya S|Daniel R|Hannah W|Skipton|1632|Mill Lane|FELL-|Fell |fell-|Moor stripe|moor-stripe|[Gg]orse|[Hh]eather|[Tt]arn\b|\bMoss\b|herringbone|\.example' .
grep -rnE --include='*.html' --include='*.js' '1887|2,140|\b212\b|4\.[789] (out|from)|£[0-9]+|60.day|\b340\b|team of 24|24 people|gsm|(January|February|March|April|May|June|July|August|September|October|November|December) 202[0-9]' .
```

   No search tool? Read each page and look for those names and figures. A match that is true of the real business is fine, but look at each one. If the owner sells something other than wool, search for the demo's own words too: `wool|throw|weav|woven|loom|mill|fringe|mend|repair|blanket|basket|in stock|best seller|verified`.
2. **Every link works.** Each `href`, `src`, `srcset` and `action` points at a file that exists, and each `#` link at an `id` on that page. Delete photos, styles and scripts that no page uses.
3. **The structured data parses** as JSON, uses only the new web address, and matches the page. Each question and answer is the same in both places.
4. **One `<h1>` per page.** Titles and descriptions are all different and the right length.
5. **Each `canonical` and `og:url`** is the address the page will open at.
6. **Every image** has `width`, `height` and an `alt` that is true of that picture.
7. **Every fact is on the fact sheet.** Read each page from top to bottom, including the head, as a stranger would. Stop at each name, number, date, price, place and promise and find it on the sheet. If it is not there, delete it.
8. **Look at it** in a browser if you can, on a wide screen and on a phone 360 pixels wide. No gap where a section was, no empty heading, no broken photo. The business name and the menu button fit on one line on the phone. Rows of cards still fill the width: the product cards are set four across in `.cards` and the guides three across in `.guides`, both in `site.css`.

## 12. What to tell the owner at the end

In plain words, and short:
- the pages that are ready, and what you changed
- what you took out because there was no true fact for it, so they can send one later
- what they must still do: photos, the form, the privacy notice, pages not built yet
- anything you were unsure of, and any general advice they should check
- how to put it online: "Put it online" in `README.md`
