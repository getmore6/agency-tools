# Get More6 Meta ads

Three ads to test against each other. Upload the `.png` files to Meta Ads Manager.
To change wording, edit the matching `.html` file and re-export it (see the bottom of this page).

| File | Placement | Angle |
|---|---|---|
| `1-empty-calendar-1080x1080.png` | Feed (Facebook + Instagram) | The pain: empty week |
| `2-founding-offer-1080x1080.png` | Feed (Facebook + Instagram) | The offer: everything for $500/mo |
| `3-empty-calendar-story-1080x1920.png` | Stories + Reels | The pain, made for full-screen vertical |

Run ad 1 and ad 3 together as one ad (Meta uses the right size for each placement), and ad 2 as a separate ad.

---

## Ad copy

### Primary text A: the pain (use with ads 1 and 3)

> Detailers: your work is a 10, so why do you still have slow weeks?
>
> It's not your skill. Car owners near you just can't find you.
>
> Get More6 works only with detailers. We run your Facebook and Instagram ads, build you a website that books jobs, and track every call and booking so you know what is working.
>
> We're taking on 5 founding clients at $500/month, locked in for as long as you stay.
>
> 👉 Book a free 30-minute call. We'll show you where you're losing customers.

### Primary text B: the offer (use with ad 2)

> Ads + a website, built to book. From a team that only works with detailers.
>
> ✅ Meta ads aimed at car owners in your area
> ✅ A website with your prices and one-tap booking
> ✅ Every call and booking tracked, so you see what your ads bring in
>
> $500/month for our first 5 detailers, and that price never goes up for you. (Ad spend is paid to Meta separately.)
>
> Book a free call before the spots are gone.

### Primary text C: short (works with any of the three)

> You detail cars. We fill your calendar. Meta ads and a website, built only for detailers. 5 founding spots at $500/month. Book a free call.

### Headlines (pick one per ad, or add all to let Meta test)

- More booked jobs for detailers
- Your work is great. Let's get it seen.
- 5 founding spots at $500/month
- Stop waiting for the phone to ring

### Description

Free 30-minute call. No pressure.

### Button and link

- Button: **Book now** (or **Learn more**)
- Link: `https://calendly.com/getmore6marketing/30min`
  - Or your website, so they see the full offer first: `https://getmore6marketing.com`

---

## Who to show it to

- **Location:** United States (or start with 2–3 states to keep your budget focused)
- **Age:** 21–55
- **Interests (start broad, add a few):** Auto detailing, Car wash, Ceramic coating, Paint protection film, Small business owners
- **Placements:** Advantage+ placements (let Meta choose), with the story version added for Stories and Reels
- **Goal:** Leads or Traffic to Calendly. Switch to Leads once the Meta pixel tracks booked calls.

## Making it a winner

A "winning ad" is the one that gets you the cheapest booked calls, and you only find it by testing.

1. Start with about **$15–20/day** split between the two ads for **5–7 days**. Don't change anything for the first 3 days.
2. Track **cost per booked call** (not likes). Turn off the loser and put the budget into the winner.
3. Next round, test new hooks against the winner. Ideas:
   - "Still relying on word of mouth?"
   - "People find you, can't see your prices, and book someone else."
   - A real before-and-after from a detailer you've worked with (with their permission)
4. Once you have your first client results, make a new ad with **real numbers and a real testimonial**. That will usually beat everything here.

## Re-exporting after edits

Open the `.html` file in Chrome to check it, then run this from the `ads` folder:

```bash
for f in *.html; do size=$(echo "$f" | grep -oE '[0-9]+x[0-9]+' | tr x ,); "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --hide-scrollbars --virtual-time-budget=4000 --window-size=$size --screenshot="$PWD/${f%.html}.png" "file://$PWD/$f"; done
```
