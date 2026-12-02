Rebrand cafeivoire.co to the new Café Ivoire 2026 identity. The site is on Netlify and uses a Tally.so booking form.

Brand assets are in `brand/` at the repo root (unzipped from cafe-ivoire-web-assets.zip):
- `tokens.css`: colors, fonts, the one overlay shadow, and dark-mode values
- `fonts/ALTNadrey-Regular.woff2`: licensed for web use. Self-host it from /fonts. Never commit the .otf.
- `logos/`: SVG lockups (horizontal, stacked, seal, elephant) in espresso and ivory
- `icons/`: favicon-32, apple-touch-icon, icon-512, og-image (1200x630)

Before you change anything:
1. Read the codebase and tell me the framework, the pages, and where styles, fonts and images live.
2. Propose a short plan and wait for my OK. Work on a new branch, `rebrand-2026`.

Design direction:
- Quiet and editorial, like ikoyilondon.com or mosuke.co.uk. A single scrolling homepage, lots of space, large type, photography doing most of the work.
- Ground is ivory (#F4EEE3). Text and logos are espresso (#2A1D15). Savanna (#A94C25) is the accent, used once per screen at most. Forest (#2E4A3B) is the second accent. Sand (#E9E1D2) is for quiet panels and Muted (#4A3A2E) for secondary text. Use hairlines (#D4C8B4) and space to separate sections. No gradients, no drop shadows except the overlay token on menus or dialogs.
- Contrast rules: no savanna text on sand. Savanna text only on ivory. Ivory text on espresso, forest or savanna fills.
- Type: ALT Nadrey (Regular 400 only) for the logo and headlines. Instrument Sans (Google Fonts) for everything else. Remove all other fonts (Fraunces, Cormorant, Cinzel, etc.).
- Header: the horizontal lowercase lockup (`cafe-ivoire-horizontal-espresso.svg`). Use the elephant alone when the logo would render under 64px wide. The stacked lockup goes in the footer or hero. The seal is a small close-up mark only, never large.
- Remove the sticky orange "Book now" bar. Use one quiet text link to inquire, e.g. "Inquire about a gathering →".

Pages:
- Home: hero photo, one line from the narrative spine ("Raised here. Rooted there." or "Built between two worlds."), three signature drinks (Doussou Banani, Matcha Mandé, Bissap Spritz), and Alloco Cloud, our plantain cold foam. Then gatherings, then the inquiry link.
- Menu: drinks with one-line descriptions, no prices unless they're already on the site.
- Gatherings: weddings, henna nights, curated gatherings, brand activations. No package prices.
- Inquire: keep the existing Tally embed and restyle around it to match.

Copy rules:
- Say "Sahelian" once or twice on the whole site, not on every section.
- Show the identity, don't explain it. No "as first-gen immigrants" lines.
- Plain, warm sentences. No hype words, no "X isn't Y, it's Z" constructions, no em dashes.
- Phone (404) 981-2631, email cafeivoireofficial@gmail.com. Replace any old phone number.

Images: keep existing photos for now. Mark every image slot with a clear TODO comment and a descriptive filename so I can swap in new shots later. Add proper alt text.

Technical:
- Responsive down to 360px wide. No horizontal scroll.
- Dark mode via the tokens' prefers-color-scheme block.
- Preload the Nadrey woff2 with font-display: swap.
- Update favicon, apple-touch-icon, og:image, page titles and meta descriptions.
- Lighthouse accessibility 95 or higher. Check color contrast.

When done, run the site locally, screenshot the home page on mobile and desktop, and list what changed and what still needs real photos. Don't merge or deploy. I'll review the Netlify deploy preview first.
