# Shapehaus master prompt

Delete the existing application files in this repository, but preserve the `.git` directory and repository history. Then build a new frontend-only website called **Shapehaus**.

Shapehaus is an educational women’s fitness and recovery brand focused on postpartum strength after childbirth. The site should feel medically credible, calm, modern, supportive, and premium—never clinical in a cold way, and never like a generic gym website.

## Technical requirements

- Build a responsive single-page website using React, TypeScript, and Vite.
- Use a conventional project structure with `src/`, `src/assets/`, and `public/`.
- Do not add a backend, database, authentication, forms requiring submission, CMS, or external API.
- Keep dependencies minimal and write semantic, accessible HTML.
- Make every layout work at desktop, tablet, and mobile widths.
- Respect `prefers-reduced-motion`.
- Ensure `npm run build` completes successfully.

## Visual direction

- Use cobalt/medical blue and white as the dominant palette, with deep navy text and very limited pale sky blue or mint accents.
- Create an Apple-like feeling through generous whitespace, exact spacing, crisp typography, subtle translucent surfaces, large rounded corners, refined shadows, and exceptionally smooth transitions.
- Use bold sans-serif display typography paired with a refined italic serif for selected emotional phrases.
- Make the site infographic-led. Avoid stock photos and avoid image-heavy layouts.
- Use circular progress visuals, simple diagrams, numbered cards, timelines, data markers, and weekly-program tiles to explain the content.
- Include a custom medical brand mark that combines a medical cross with a snake/staff motif. Keep it simple, small, and tasteful.
- Use the supplied blue reference image as inspiration for the hero: vivid blue background, oversized centered or left-aligned white headline, italic serif accent, minimal copy, and a white pill-shaped CTA.

## Page structure and copy direction

1. Header: Shapehaus medical mark and wordmark, links for Method, Your Week, About, and a “Start gently” CTA.
2. Hero: eyebrow “Ready when you are”; headline “Your body deserves this reset.”; supportive copy about rebuilding strength after childbirth; primary CTA; an infographic recovery snapshot showing the three foundations Breath, Core, and Strength.
3. Principle strip: “Less pressure. More clarity.” with Listen, Layer, and Load.
4. Method: three large numbered cards—Restore, Rebuild, Return—with concise postpartum-specific descriptions and flexible timing language.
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
