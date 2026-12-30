<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Standing Portfolio Showcase Rule (معرض أعمال إبراهيم مقبل)

Whenever Ibrahim creates or finishes ANY new project or deliverable (Website / Web App, PowerPoint `.pptx`, Slide Deck, Video, or even an initial preview image):
1. Add it to `lib/showcase.ts` (`showcaseItems`) with a unique `slug` so it automatically gets a dedicated view-only shareable URL at:
   `https://ibrahimahmedmeqbel.vercel.app/showcase/<slug>`
2. Place lightweight static assets under `public/showcase/<slug>/` (or `public/showcase/presentations/` for `.pptx` files). For large videos (>25 MB), use a cover/storyboard stills gallery or an external embed URL.
3. Run `npx tsc --noEmit`, `npm run lint`, and `npm run build`, then commit & push to `origin main` (Vercel auto-deploys `https://ibrahimahmedmeqbel.vercel.app`).
4. Always provide Ibrahim with the direct shareable link `https://ibrahimahmedmeqbel.vercel.app/showcase/<slug>`.
