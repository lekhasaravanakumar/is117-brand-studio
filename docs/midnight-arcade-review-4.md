# Review 4 - Improve - Midnight Arcade T-shirt

**Project:** Midnight Arcade  
**Peer feedback:** [Issue #7 - Add max quantity limit](https://github.com/lekhasaravanakumar/is117-brand-studio/issues/7)

## 1. Launch version

I am choosing **Build A** as the launch version. Victoria said she preferred Build A, although she found both versions engaging and easy to follow. I will keep both Build A and Build B published so the two versions remain available for comparison.

## 2. Feedback and decision

Victoria tested the store and reported that size selection, quantity changes, cart totals, invalid quantity handling, demo checkout, and saved order history worked. She also found that the store allowed more than 5,000 shirts to be added.

I decided to **fix** this because an unlimited demo bag could lead to an unrealistic order and a very large total. The demo bag now has a maximum of 10 shirts across all sizes. If a shopper tries to add more than the remaining capacity, the form displays a validation message explaining the limit.

## 3. Change made

I updated the shared `public/midnight-arcade/shop.js` file, which is used by both storefront builds. The code checks the quantity already in the bag before adding more shirts. This means the 10-shirt limit applies to the whole bag, not just one addition or one size.

**Commit:** `25f1fbd04fa82500c3a1a3fbef02167c973c56f7`  
**Related issue:** [#7](https://github.com/lekhasaravanakumar/is117-brand-studio/issues/7)

## 4. Checks still to complete

- [ ] Test Build A and Build B: add 10 shirts, then try to add one more. Confirm the extra shirt is rejected and the message is clear.
- [ ] Test adding shirts in different sizes to confirm the 10-shirt limit applies across the whole bag.
- [ ] Confirm valid quantities still update the bag and total correctly.
- [ ] Complete a demo order and reload the page to confirm its reference and total remain in the game log.
- [ ] Check the chosen launch version at a phone-sized screen and check that links and controls work.
- [ ] Ask Victoria to retry the quantity-limit test and record her response here.
- [ ] Ask a classmate to use the chosen launch version without coaching, then record what they understood, where they hesitated, and whether they could complete the task.

## 5. Peer retry

**Status: waiting for reviewer retry.** I need to ask Victoria to retest the updated quantity limit before closing Issue #7. I will add her result here after she responds. I will not mark the issue as resolved until the retry is complete.

## 6. Current project links

- [Build A](https://lekhasaravanakumar.github.io/is117-brand-studio/midnight-arcade/index.html)
- [Build B](https://lekhasaravanakumar.github.io/is117-brand-studio/midnight-arcade/build-b.html)
- [GitHub repository](https://github.com/lekhasaravanakumar/is117-brand-studio)
- [Issue #7](https://github.com/lekhasaravanakumar/is117-brand-studio/issues/7)
