# Review 2 - Plan - Midnight Arcade T-shirt

**Plan checked:** December 15, 2026

**Brand direction:** Retro gaming-inspired streetwear

## 1. Shopper, brand promise, and store design

### Main shopper

The main shopper is someone who enjoys retro gaming, old-school arcades, and gaming nostalgia. A second audience is people who like retro-inspired streetwear, even if they are not gamers.

### Brand promise

**Bring old-school arcade style into everyday streetwear.**

### Comparing two store designs

**Option A: Simple clothing store**

This design would have a cleaner, more product-focused layout. The shirt, size options, price, and bag would be the main focus. It would be easy to shop, but it would not show as much of the arcade personality.

**Option B: Full arcade experience (chosen)**

This design uses bold retro visuals, glowing colors, animations, and arcade-inspired wording. It makes the website feel more like an old-school arcade. I chose this option because it fits the playful, bold, energetic, and nostalgic personality I want for Midnight Arcade. I still want the navigation and shopping details to stay simple so people can find what they need.

### Two honest ways to persuade shoppers

- **Liking:** The fun, nostalgic arcade design can help shoppers connect with the brand and enjoy browsing.
- **Consistency:** A clear shopping process makes it easy for someone to go from choosing a size to adding the shirt to their bag.

These are meant to make the experience enjoyable and easy. They do not rely on fake reviews, pressure, or claims about the product.

### Tools for the store

I am using HTML for the page structure, CSS for the arcade look and responsive layout, and JavaScript for the size selection, demo bag, and demo order. GitHub Pages hosts the website. These tools are enough for this project, so I do not need to rebuild it with React.

## 2. User stories and how I will test them

### Story 1: Choose a size

As a shopper, I want to select my T-shirt size so I can choose the one I want before adding it to my bag.

**How I will test it:** Select each available size (S, M, L, and XL) and check that the correct size appears in the bag.

### Story 2: Add the shirt to the bag

As a shopper, I want to add the T-shirt to my bag so I can review my selection before confirming a demo order.

**How I will test it:** Add a shirt and check that the correct size and quantity appear in the bag.

### Story 3: Confirm a demo order

As a shopper, I want to confirm my demo order so I can see a confirmation with an order reference and total.

**How I will test it:** Confirm a demo order and check that the confirmation displays an order reference and the correct total.

### Story 4: View past demo orders

As a shopper, I want to view previous demo orders so I can find their references and totals even after refreshing the page.

**How I will test it:** Confirm a demo order, refresh the page, and check that the same reference and total still appear in the order history.

### Story 5: Use the store on a phone

As a shopper, I want the store to work properly on my phone so I can browse and shop without struggling with the layout.

**How I will test it:** Open the store at a narrow screen size and check that the text, buttons, product details, and navigation are usable and do not overlap or get cut off.

## 3. Demo checkout and saving order information

The checkout is only a classroom demo. It does not take payment or collect personal information.

JavaScript keeps the current bag in memory while the page is open. When the shopper confirms the demo order, the script creates a reference that starts with `MA-`, calculates the total, and saves the demo order in the browser's `localStorage` under `midnight-arcade-demo-orders`. The saved order includes its reference, quantity, total, items, and date. When the page is opened or refreshed, JavaScript reads the saved order history and displays the references and totals again. The current bag itself does not stay after a refresh.

This is browser storage for a demo, not a real order database. No payment details, account details, or personal information are requested.

## 4. React documentary and how it connects to my site

The React documentary explained why reusable components and state are useful when building interactive websites. Components are smaller pieces of a page that can be reused. State is information that can change when someone interacts with the page.

I can connect these ideas to Midnight Arcade even though my current site uses HTML, CSS, and JavaScript instead of React. The product section, size selector, player inventory, and order history are separate parts of the experience. The selected size and the contents of the demo bag are examples of information that changes as a shopper uses the site. Thinking about the page in separate parts makes it easier to organize and test.

## 5. Accessibility, mobile, privacy, and measurement plan

### Keyboard check

I will use Tab and Shift + Tab to move through the store, and Enter or Space to activate controls. I will check that every link and button can be reached, the size can be selected with the keyboard, the focus is visible, and the demo checkout can be completed without a mouse.

### Phone check

I will test the store at a narrow screen size. The navigation, product details, size choices, quantity field, and buttons should remain easy to read and use without overlapping or being cut off.

### Privacy

The store is a demo only. It will not collect payment details, account information, or personal information. The browser only saves demo order information such as the reference, quantity, total, items, and date so the order history can still be shown after a refresh.

### One thing worth measuring

I want to measure how many visitors add the T-shirt to their bag. This can help me understand whether the product page makes visitors interested enough to interact with the shirt. Google Analytics could be used to measure page visits and add-to-bag clicks. This is only a measurement plan. I am not adding analytics tracking right now.

## 6. Classmate check and peer feedback

**Classmate check: pending.** I will ask a classmate to explain one of the user stories and try the related part of the website. I will use their feedback to see whether the goal and test make sense, and revise the plan if needed.

**GitHub peer feedback: pending.** I will review any feedback issues when they are available and decide whether to fix, investigate, save for later, or decline each suggestion. I will explain my decision and ask the reviewer to try again if I make a change.

## Project links

- [Midnight Arcade store](https://lekhasaravanakumar.github.io/is117-brand-studio/midnight-arcade/index.html)
- [Review 1 - Research](https://lekhasaravanakumar.github.io/is117-brand-studio/midnight-arcade/research.html)
- [GitHub repository](https://github.com/lekhasaravanakumar/is117-brand-studio)
