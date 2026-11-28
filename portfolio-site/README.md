# Bakht Fatima - Portfolio

Personal portfolio for Bakht Fatima, Software Engineering undergraduate at the University of Sindh. Plain HTML, CSS and JavaScript. No framework, no runtime build step.

Sections: Home, About, Career Objective, Education, Technical Skills, Projects, Case Study, Experience, Certifications and Courses, Achievements, Resume, GitHub and Profiles, Contact, Footer.

The three project cards, the case-study screenshot and a couple of award cards are placeholders. They are marked "(sample)" on the page. Swap them for real work when it is ready.

## Folder layout

```
index.html
assets/
  cv.pdf              her CV (Download / View buttons point here)
  favicon.svg
  img/                portrait (webp), blink layer, project images, og-image.jpg
css/
  style.css           readable source
  style.min.css       minified, this is what the page loads
js/
  hero.js             orbit helper, blink timing, breathing, pointer tilt
  main.js             nav, scroll reveals, skill animations, contact form
  main.min.js         both files joined and minified, loaded by the page
  vendor/             gsap.min.js, ScrollTrigger.min.js (local copies)
vercel.json           headers and caching for Vercel
netlify.toml          headers and caching for Netlify
package.json          only used for the minify commands
```

## Run it locally

Any static server works:

```
python3 -m http.server 8000
```

Then open http://localhost:8000. (`npm start` does the same.)

## Edit the content

- Text, links, certificates, projects: edit `index.html`. Each section has an id (`#about`, `#skills`, `#projects` ...), so search for that.
- Colours and sizes: the variables at the top of `css/style.css`.
- Her CV: replace `assets/cv.pdf` with the new file, same name.
- Contact form: it is front-end only right now. To receive messages, point the form `action` at a form service and update `form-action` in the CSP (see below).

The page loads the minified files, so after editing `css/style.css`, `js/hero.js` or `js/main.js` run:

```
npm install
npm run build
```

Static files are cached for a year. When you change a css, js or image file, bump the number in `?v=1` in `index.html` (for example `?v=2`) so visitors get the new copy.

## Swap the photo and the blink layer

The portrait is `assets/img/avatar.webp` (640x700), with `avatar-480.webp` and `avatar-960.webp` as smaller and larger copies for `srcset`. Use a cut-out with a transparent background and keep the same aspect ratio.

The blink is a small image, `assets/img/blink-eyes.webp`, that sits on top of the eyes for a split second. It is the same eye area as the portrait, but with the eyes closed, and everything else transparent.

To use a new photo:

1. Make the new cut-out portrait and save the three webp sizes.
2. Make a closed-eye version of the same photo and line it up with the original. Crop only the eye area and save it as `blink-eyes.webp` with soft edges.
3. In `css/style.css`, change the `.blink` rule (`left`, `top`, `width`). These are percentages of the portrait, so they stay in place when the photo scales. Adjust until the closed eyes sit exactly on the open ones.
4. Update the `width` and `height` attributes of both images in `index.html`, run `npm run build`, bump `?v=`.

Blink timing is in `js/hero.js` (about every 3 to 6 seconds, sometimes twice in a row).

## Push to GitHub

```
cd portfolio-site
git init
git add .
git commit -m "Add portfolio site"
git branch -M main
git remote add origin https://github.com/Bukhtfatima/portfolio.git
git push -u origin main
```

## Deploy

Vercel:
1. Sign in at vercel.com and choose Add New, then Project.
2. Import the `Bukhtfatima/portfolio` repo.
3. Framework preset: Other. Leave the build command empty. Output directory: `.`
4. Deploy. `vercel.json` adds the security headers and caching.

Netlify:
1. Sign in at netlify.com and choose Add new site, then Import an existing project.
2. Pick the same GitHub repo.
3. Build command: leave empty. Publish directory: `.`
4. Deploy. `netlify.toml` adds the headers and caching.

After the first deploy, change the `og:image` and `og:url` values in `index.html` to your full site address (for example `https://your-site.vercel.app/assets/img/og-image.jpg`) so link previews work everywhere.

## Security headers

Both config files send a strict Content-Security-Policy (own files only, no inline scripts or styles), `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, a Referrer-Policy and a Permissions-Policy. Because of that, keep new JavaScript and CSS in files instead of inline `<script>` or `style=""` attributes. If you add a third-party script or font, allow its domain in the policy.

## Motion and accessibility

The orbit, breathing, blink, pointer tilt and scroll animations all switch off when the visitor has "reduce motion" turned on in their system settings.

## Credits

- [GSAP and ScrollTrigger](https://gsap.com) by GreenSock, used under the GreenSock standard license (vendored in `js/vendor/`).
- Fonts: system font stack, nothing to download.
