# Product Brief — "Stargazer" (working title)

*A night-sky discovery app that lets anyone capture a real photo of a deep-sky
object through a network of smart telescopes.*

---

## 1. One-liner

Open the app, see the most beautiful objects above you tonight, tap one, and a
real smart telescope somewhere under clear skies captures it for you — delivered
to your phone, your cloud drive, or your wall.

## 2. The problem

Three things exist today but live in three different, unfriendly places:

1. **Sky discovery** — planetarium apps (Stellarium, Sky Guide) are great but
   end at "here's where it is." You can't *do* anything with the wonder.
2. **Remote imaging** — services like Telescope Live / iTelescope / Slooh rent
   observatory time, but they're built for hobbyists who already speak
   astrophotography. Intimidating UX, opaque pricing.
3. **Smart telescopes** — Seestar, Dwarf, Vaonis, Unistellar have made
   automated astrophotography genuinely point-and-shoot, but each scope serves
   one owner, often sitting idle under clear skies.

Nobody has connected "I want *that* one" to "now it's mine" in two taps.

## 3. The wedge

**Be the beautiful, beginner-friendly front door.** The free planetarium feed
makes someone *want* an object; the capture flow makes it theirs. The emotional
loop — desire → ownership of a real photo *you* commissioned — is the moat.

## 4. The key insight: build on consumer smart telescopes

Instead of owning observatories (capital-heavy, slow), start by orchestrating
**smart telescopes already on the market**:

- **Supply, capital-light.** A distributed, owner-hosted network — "Airbnb for
  smart telescopes." Owners list their Seestar / Vespera / Dwarf / eVscope and
  earn when it would otherwise sit idle. We bring demand, scheduling, payments,
  and delivery.
- **Geographic + weather arbitrage.** A clouded-out user in Seattle gets their
  capture from a clear-sky host in Arizona or Chile. The network *is* the
  cloud-resilience feature.
- **Known, bounded hardware.** A handful of supported models = predictable
  capture profiles, exposure math, and output formats. We can model "what
  you'll get" accurately because we know the optics.
- **Two supply modes:**
  - *Hosted network* (third-party owners) — scales fast, thin margin.
  - *Our own hosted scopes* at dark-sky sites — better control, premium tier.

MVP leans on a small set of our own + a few partner-hosted units to prove the
loop before opening hosting to the public.

## 5. Product layers

### Layer 1 — Discovery (free hook)
- AR sky map (compass + gyro) and a **"Tonight's Best"** feed personalized by
  location, light pollution (Bortle), moon phase, and weather.
- Every object carries a **capturability badge**: *easy tonight*, *needs long
  exposure*, *low on the horizon*, *southern sky only*. This quietly teaches
  users why captures cost what they cost.
- Beauty-first browsing: scroll gorgeous reference shots, tap "capture this."

### Layer 2 — Capture marketplace (the money)
- **Scope tiers** mapped to real hardware classes:
  - *Wide-field* (Seestar S50 / Vespera) — galaxies, large nebulae.
  - *Detail* (Dwarf 3 dual-cam / eVscope) — smaller, brighter targets.
  - *Premium hosted* — longer focal length / darker site for faint objects.
- **Transparent live pricing:** `price = scope tier × capture time × demand`.
  Shown plainly: *"M42 Orion Nebula — 20 min, AZ wide-field rig — $14."*
- **Good / Better / Best budget presets** so beginners never have to reason
  about integration time. Each preset shows a realistic preview.
- **Queue & weather transparency:** when it'll shoot, the forecast at the host
  site, and auto-reschedule + refund if clouds win. (Cloud handling is the #1
  trust issue in remote imaging — make it a visible feature, not fine print.)

### Layer 3 — Delivery & outputs
- **Formats:** social JPEG, print-ready TIFF, and **raw FITS + calibration
  frames** for the serious crowd (a real differentiator; justifies premium).
- **Destinations:** download, email, Google Drive / Dropbox, and "send to
  print" for framed wall art (high-margin upsell).
- **Processing tiers:** "we'll stack + color-balance it" vs. "give me the raw."

### Layer 4 — Automation & community (retention)
- **Standing orders:** "shoot Jupiter every clear night this month," "auto-shoot
  the next bright comet."
- **Events:** meteor showers, eclipses, oppositions, ISS transits — one-tap
  "reserve scope time for this event."
- **Astronomer-curated programs** (note: astronomer, not astrologer): a pro
  publishes "Beginner's Messier Marathon"; subscribers get images as captured.
- **Social:** shared galleries, "I shot this," gifting a capture to someone.

## 6. Monetization

| Stream | Notes |
|---|---|
| Pay-per-capture credits | Base transactional revenue |
| Subscription | Discovery + monthly capture credits + auto-processing |
| Pro tier | FITS data + priority queue + standing orders |
| Prints / merch | Framed wall art via print partner; high margin |
| Host revenue share | Take rate on owner-hosted captures |

## 7. Honest risks

1. **Supply reliability.** Owner-hosted scopes vary in upkeep/alignment. Needs
   a quality/rating system and automated capture-quality checks before delivery.
2. **Weather + queue latency** (hours to days for clear skies) fights the
   instant-gratification feel. Bridge with progress updates and the "while you
   wait" feed; lean on the multi-site network to shorten waits.
3. **Expectation management.** Beginners expect the Hubble shot. A short, cheap
   capture is noisier — *preview-what-you'll-get* is essential.
4. **Hardware/API access.** Smart-telescope control APIs are immature or closed;
   early integration may need owner-side companion software or our own units.

## 8. MVP scope

Discovery feed + "Tonight's Best" + capture of ~20 crowd-pleaser objects on a
small fleet (our units + a few partner hosts) + JPEG / TIFF / FITS delivery to
email / Drive. **Defer** public hosting, automation, and events until the core
desire → capture → delivery loop converts.

## 9. Success metrics

- Discovery → first capture conversion rate.
- Capture completion rate (clear-sky fulfillment without manual refund).
- Repeat-capture rate / credits reload rate.
- Delivered-image satisfaction (preview-vs-result gap).
