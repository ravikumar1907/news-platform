Vaarthalu frontend - Eenadu-style layout
----------------------------------------
This build provides a landing page styled like eenadu.net with:
- full-height left and right ad bars (desktop)
- center column containing the site title, navigation, marquee of news flashes that scroll right-to-left,
  and the main feed (single-column article list)
- mobile responsive: sidebars hidden on small screens

To run:
  1. npm install
  2. npm run dev
  3. Backend expected at http://localhost:4000/api/feed?lang=en (or proxy /api accordingly)

If you want me to tweak the marquee speed/appearance or include server-side rendering, tell me and I'll regenerate.
