# Shapehaus master prompt

Delete the existing application files in this repository, but preserve the `.git` directory and repository history. Then build a new frontend-only website called **Shapehaus**.

Shapehaus is a women’s fitness and recovery brand focused specifically on strengthening the pelvic-floor muscles, reconnecting and strengthening the deep abdominal muscles, and progressively returning to whole-body strength after childbirth. The site should feel medically credible, calm, modern, supportive, and premium—never clinical in a cold way, and never like a generic gym website.

## Technical requirements

- Build a responsive single-page website using React, TypeScript, and Vite.
- Use a conventional project structure with `src/`, `src/assets/`, and `public/`.
- Do not add a backend, database, authentication, forms requiring submission, CMS, or external API.
- Connect every booking CTA to the client’s public Breely scheduling URL using a single `VITE_BREELY_BOOKING_URL` environment variable. Open the schedule in a new tab. Do not build a custom booking backend.
- Keep dependencies minimal and write semantic, accessible HTML.
- Make every layout work at desktop, tablet, and mobile widths.
- Respect `prefers-reduced-motion`.
- Ensure `npm run build` completes successfully.

## Visual direction

- Use navy blue and white as the dominant palette, with very limited pale sky blue or mint accents.
- Create an Apple-like feeling through generous whitespace, exact spacing, crisp typography, subtle translucent surfaces, large rounded corners, refined shadows, and exceptionally smooth transitions.
- Use bold sans-serif display typography paired with a refined italic serif for selected emotional phrases.
- Keep the site infographic-led, but add two purposeful, properly licensed online photos showing gentle women’s exercise and the reality of motherhood. Apply restrained crops and navy-toned treatment so they feel integrated rather than decorative.
- Use circular progress visuals, simple diagrams, numbered cards, timelines, data markers, and weekly-program tiles to explain the content.
- Include a custom medical brand mark that combines a medical cross with a snake/staff motif. Keep it simple, small, and tasteful.
- Use the supplied blue reference image as inspiration for the hero: vivid blue background, oversized centered or left-aligned white headline, italic serif accent, minimal copy, and a white pill-shaped CTA.

## Page structure and copy direction

1. Header: Shapehaus medical mark and wordmark, links for Method, Your Week, About, and a “Start gently” CTA.
2. Hero: headline “Rebuild from the inside out.”; supportive copy about pelvic-floor, abdominal, and whole-body strength after childbirth; “Book an assessment” CTA connected to Breely; an infographic snapshot showing Pelvic, Core, and Strength.
3. Principle strip: “Less pressure. More clarity.” with Listen, Layer, and Load.
4. Services: three large numbered cards—Pelvic Floor, Core + Abs, and Full-Body Strength—with concise postpartum-specific descriptions and a Breely booking link on each.
5. Safety/signals section: dark navy or deep blue section explaining pressure, breath, and energy signals. Include a clear note that symptoms deserve qualified care.
6. Weekly rhythm: a visual five-day sample showing short Core, Walk, Reset, Strength, and Rest sessions. Explicitly state that rest is part of the program.
7. Final CTA: “Meet your body where it is.” with a white pill button.
8. Footer: compact navigation and a disclaimer that the content is educational and does not replace advice from a doctor or pelvic-health physiotherapist.

## Motion requirements

Add exactly three core motion systems:

1. A staggered hero entrance for the eyebrow, heading, copy, CTAs, and infographic card.
2. A slow ambient rotation on decorative circular hero rings.
3. A scroll-triggered fade-and-rise reveal for section headings and content cards.

Keep all motion subtle, smooth, purposeful, and calm. Do not use flashy parallax, excessive bouncing, or autoplay video.

## Quality bar

The finished site should look intentional at first glance: a strong hero, clear content hierarchy, legible real copy, comfortable spacing, consistent radii, accessible contrast, visible focus states, and no placeholder content. Validate the production build before handing it off.
