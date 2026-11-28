# Brand Studio decisions

This is the durable agreement between the learner and agent. Keep it concise and update it only with agreed choices or actual evidence. `Not chosen yet` is a valid status. Persona cards are hypotheses unless supported by real research.

[LEARNING.md](LEARNING.md) holds the short, reviewable record of learner explanations and help received. Keep the brand decisions and implementation evidence here; link rather than duplicate them.

## Current stage

- Stage: First branded storefront and live style guide implemented; final review in progress.
- Current feature: `BRAND-001` — first branded storefront and live style guide.
- Status: BRAND-001 implemented, merged, documented, tested, and visually reviewed.
- Next small decision: Complete the final review of the branded storefront, style guide, and recorded evidence.

## Product boundary

The product is the same white T-shirt throughout the comparison. The baseline offers a size selector and temporary demo bag. No real orders, payment, accounts, or persistence. Keep product facts stable between directions; do not add unsupported claims about materials, manufacturing, sustainability, fit, delivery, scarcity, reviews, or sales.

## Audience hypotheses

The primary need guides the page. Give the secondary card one contrasting need to check that same page; keep both cards brief.

| Tiny card                             | Primary audience                                            | Secondary audience                                        |
| ------------------------------------- | ----------------------------------------------------------- | --------------------------------------------------------- |
| Person in a concrete situation        | Someone looking for clothes that reflect their personality. | A young shopper looking for current, fashionable clothes. |
| Goal or meaning they seek             | Express themselves and stand out.                           | Find clothes that feel stylish and current.               |
| Concern before choosing               | Feeling like they have to dress like everyone else.         | Choosing something that fits their personal style.        |
| What the page should help them decide | Whether the design feels personal and expressive.           | Whether the design matches their style preferences.       |
| Evidence or assumption                | Assumption; not validated                                   | Assumption; not validated                                 |

## Early brand brief

| Decision                                 | Agreement                                                                                                                                                                            |
| ---------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Brand name                               | Wildflower Studio                                                                                                                                                                    |
| One-sentence promise                     | Bloom in your own way.                                                                                                                                                               |
| Primary archetype: the brand's character | The Creator                                                                                                                                                                          |
| Three voice traits                       | Creative, quirky, and bold                                                                                                                                                           |
| One example line in this voice           | Who said you had to follow the rules?                                                                                                                                                |
| Learner's predicted audience effect      | Use bright colors and playful graphics to bring happiness into everyday life and encourage people to express themselves without feeling like they have to fit in with everyone else. |

## Visual decision

Compare two small hero previews before building the whole page. Hold the product, headline, supporting copy, and action identical. Use specific real design references and annotate visual choices, intended effect, and risk.

A simple original SVG wordmark is enough. Show small-size and one-color presentations; they may use the same asset when it works.

| Item                                              | Agreement or evidence                                                                                                                                                                                                                                                                   |
| ------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Shared headline / support / action                | “Bloom in your own way.” / “Your style, your rules. Bring a little more color, creativity, and personality into the everyday.” / “Explore the tee”                                                                                                                                      |
| Modernist preview, reference, and annotations     | Reference: [Bauhaus typography — Letterform Archive](https://exhibitions.letterformarchive.org/bauhaus/exhibit/introduction). Use a structured grid, clean sans-serif type, and generous spacing. Intended effect: clarity and focus. Risk: may feel too restrained for this brand.     |
| Postmodernist preview, reference, and annotations | Reference: [Memphis — Design Museum](https://designmuseum.org/memphis). Use vivid color blocks, unexpected geometric shapes, and expressive typography. Intended effect: joy, individuality, and creative energy. Risk: visual clutter could make the text or product harder to notice. |
| Chosen direction and reason                       | Playful and unconventional (postmodernist), because it better supports the brand’s expressive, colorful personality.                                                                                                                                                                    |
| Original SVG logo                                 | Create an original Wildflower Studio wordmark with a simple flower-inspired graphic.                                                                                                                                                                                                    |
| Monochrome and small-size variants                | Test the same SVG in one color and at a small display size.                                                                                                                                                                                                                             |
| Logo review at actual use size                    | Reviewed in the browser: main, small-size, and one-color logo versions were checked and looked good.                                                                                                                                                                                    |
| Shared palette, typography, spacing, and assets   | Vivid pink, deep purple, tangerine, teal, and warm ivory; expressive display type paired with readable body text; consistent spacing and shared assets.                                                                                                                                 |

## Ethical persuasion

Choose two applications that help the visitor make a voluntary, informed decision. Record their real implementation and mechanism rather than a principle name alone. Required size selection or validation alone does not establish consistency. Do not invent social proof, scarcity, authority, or product facts.

| Principle       | Actual copy or interaction                                                                                                                    | Visitor benefit / factual support                                                         |
| --------------- | --------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| Self-expression | “Bloom in your own way.” Supporting copy: “Your style, your rules. Bring a little more color, creativity, and personality into the everyday.” | Communicates personal style and creative expression without promising a specific outcome. |
| Transparency    | “A classroom interaction, using fictional product data. No order, payment, or personal information is collected.”                             | Sets accurate expectations about the demo and what it does.                               |

## BRAND-001 — first branded storefront and live style guide

**Scope:** turn the working neutral storefront into the chosen brand's first coherent page. Keep the existing size selector and demo bag usable. Do not add checkout or all future features.

Keep when:

- The learner has chosen the audience hypotheses, brief, visual direction, and logo; the page visibly expresses those choices.
- Two annotated hero directions compare modernist/postmodernist thinking with the same content and real source links.
- The selected SVG logo works at small size and in one color; the presentations may share one asset.
- The storefront and live style guide share CSS variables, typography, components, and assets; they do not drift into separate identities.
- Two ethical persuasion applications are visible and their claims are supportable.
- Prepared checks pass, the agent has reviewed the slice and discussed one actual check, and the learner has reported a browser impression plus keyboard/mobile observations.
- The issue, branch, commit, and PR explain this feature in the learner's repository; agreed decisions and actual evidence are saved here. The learner has approved keeping and merging the change, and the merge into `main` is verified. Publishing is a separate choice.

## Evidence

Write a short result and link only evidence that exists. A passing browser check is evidence for its assertions, not customer research or proof of full accessibility.

| Spec ID   | Files                                                                          | Issue / PR                                         | Actual checks and observations                                                                                                                                                                                                                                                                              |
| --------- | ------------------------------------------------------------------------------ | -------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| BRAND-001 | `public/index.html`, `public/studio.html`, `public/styleguide.html`, `SPEC.md` | PR #2 — merged into `main`; merge commit `17569b8` | `npm run check` passed: Prettier, ESLint, HTML validation, Stylelint, 7 server tests, and 10 Playwright tests. Automated keyboard, accessibility, and narrow-screen checks passed. Learner visual review completed for the storefront, Studio page, Style Guide, logo variations, and narrow-screen layout. |

## Later

No follow-up is selected. After keeping `BRAND-001`, choose one next cycle: perhaps a brand story, a supported fit guide, or richer demo-bag behavior. Agree its scope and add one new spec ID at that time.

## Research — audience, competitors, and feature direction

**Research question:** How can Wildflower Studio present a plain white T-shirt to someone who wants clothing to express their personality?

**Research date:** November 28, 2026

### 1. Competitor research and positioning

I considered two ways to present the same plain white T-shirt:

**Position A — An everyday essential**

The T-shirt is presented as a simple, versatile basic for someone who wants an easy clothing choice. The focus would be on simplicity, practicality, and clear product information.

**Position B — A starting point for personal expression**

The T-shirt is presented as a blank starting point for someone who wants their clothing to reflect their personality. The focus would be on creativity, individuality, and expressive branding.

**Chosen position: Position B**

I chose Position B because it connects more closely with Wildflower Studio's Creator archetype and the promise "Bloom in your own way." The product remains the same plain white T-shirt; the difference is how the brand presents it and the audience it speaks to.

**Threadless**  
Website: https://www.threadless.com/

- Observation: The homepage identifies Threadless as an Artist Marketplace. Its navigation organizes products into categories such as apparel, headwear, accessories, and wall art. It also highlights popular designs, new designs, themes, and trending designs. The page uses bold colors, large promotional text, and sale banners.
- What I took from this: Threadless makes its variety of designs and products easy to explore. Its visual presentation gives the shopping experience a strong personality.
- Possible lesson: Wildflower Studio should make its own personality noticeable through its colors, typography, and product presentation rather than relying only on the T-shirt itself.

**Hot Topic**  
Website: https://www.hottopic.com/tees/

- Observation: Hot Topic's Graphic Tees page displays categories such as Music Tees, Anime Tees, Pop Culture Tees, Horror Tees, Gamer Tees, and Movie Tees. Shoppers can also use Gender, License, Product Type, and Filter & Sort controls. Product listings display images, names, prices, and discounts.
- What I took from this: Hot Topic makes it easier for shoppers to find graphic tees based on their interests. The variety of designs also gives shoppers different ways to show what they enjoy.
- Possible lesson: Wildflower Studio should communicate its own visual identity clearly and make the product easy to understand, even with a much smaller product selection.

**ASOS**  
Website: https://www.asos.com/us/women/tops/printed-graphic-t-shirts/cat/?cid=19825

- Observation: ASOS's Women's Graphic Tees page displays 679 styles and describes designs that include butterflies, flowers, statement slogans, and logos. Shoppers can use Sort and Filter controls. The product images show models wearing the shirts, making the clothing easier to view as part of an outfit.
- What I took from this: ASOS connects graphic T-shirts with personal style by showing different designs being worn. Its product photography helps shoppers picture how a shirt might look as part of an outfit.
- Possible lesson: Wildflower Studio should present its T-shirt clearly while using its own colors, typography, and brand personality to make the product feel connected to the overall identity.

_Note: These are observations of the websites and their product presentation. They do not prove what customers prefer or validate either audience hypothesis._

### 2. Audience options

I considered two possible audiences for Wildflower Studio.

**Option A — The expressive-style shopper**

- Situation: Someone looking for clothes that reflect their personality.
- Goal: Express themselves and stand out.
- Concern: Feeling like they have to dress like everyone else.
- Information needed: A clear sense of the brand's personality and what makes its style different.

**Option B — The trend-conscious shopper**

- Situation: Someone looking for current and fashionable clothing.
- Goal: Find something that feels stylish and fits their preferences.
- Concern: Choosing something that does not match their personal style.
- Information needed: A clear view of the product and its visual style.

**Chosen direction: Option A**

I chose the expressive-style shopper as the primary audience because it connects more closely with Wildflower Studio's Creator archetype and its promise, "Bloom in your own way." The trend-conscious shopper remains a secondary audience to consider.

This is a brand-direction decision based on the existing project, not a proven customer preference. Both audience descriptions are still hypotheses that need to be tested.

### 3. Research-to-feature decisions

The competitor research supports keeping the brand's personality visible while making the shopping experience understandable.

The following user stories describe what the visitor should be able to do:

1. As a shopper, I want to understand the brand's personality so I can decide whether it matches my style.
2. As a shopper, I want to see the T-shirt clearly so I can understand what the product looks like.
3. As a shopper, I want the colors, typography, and logo to feel consistent so the brand is recognizable.
4. As a shopper, I want to select a size and use the demo bag so I can understand how the classroom shopping interaction works.
5. As a shopper, I want the page to explain that the interaction is only a demo so I know what information is and is not collected.

### Acceptance checks

The following checks describe what should be true when each user story is addressed:

1. **Brand personality:** A visitor can identify Wildflower Studio's creative and expressive identity from the headline, supporting copy, and visual design.
2. **Product clarity:** A visitor can identify the plain white T-shirt and understand what product is being presented.
3. **Visual consistency:** The storefront uses the same brand colors, typography, logo, and shared design elements as the live style guide.
4. **Shopping interaction:** A visitor can select a size and use the temporary demo bag without completing a purchase.
5. **Transparency:** A visitor can find the classroom-demo notice and understand that no real order, payment, or personal information is collected.

These are acceptance criteria, not additional customer research. They should be checked against the actual storefront, and any observations or failed checks should be recorded honestly.

### 4. What still needs to be checked

The research suggests that Wildflower Studio should focus on personal expression while keeping product information and interactions clear. However, website research alone cannot confirm that the selected audience actually responds to the design.

The next check is to ask a classmate to use the storefront without coaching. I should observe whether they can explain the brand, identify the product, select a size, and understand the demo bag. Their actual feedback and any changes made afterward will be recorded separately.

**Peer feedback:** Not collected yet.

**Screenshots:** Threadless, Hot Topic, and ASOS screenshots captured and saved in the `research/` folder on November 28, 2026.

**AI assistance:** I used AI as a support tool to help organize my research, refine some of my writing, and think through how my competitor observations could connect to possible features. I selected the brand direction and audience based on my existing project decisions and reviewed the competitor websites myself. The final choices and project decisions are my own.

### 5. Research summary

The research supports continuing with the expressive-style audience as Wildflower Studio's primary direction. Threadless, Hot Topic, and ASOS each show different ways that graphic T-shirts can connect with interests, artwork, and personal style. Wildflower Studio will use these ideas to support its own Creator identity without copying another brand.

The audience hypotheses and proposed features still need to be checked through actual peer feedback.
