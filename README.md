# Jessica Rais: Portfolio

A simple static one-page portfolio (HTML + CSS, no build step) with Home, Work, About and Contact sections.

## Structure

```
index.html     The whole site: hero, what I do, now & next, work, about, contact
css/style.css  All styling (colours are at the top under :root)
js/main.js     Mobile menu, work filters, scroll animations
images/        Your photos (put project images in images/work/)
```

## Adding your work

1. Put images in `images/work/` (JPG/WebP, about 2000px wide max).
2. In `index.html` (Work section), copy an `<article class="item">` block.
3. Set `data-category` to `film`, `photo`, `social`, `newsletter` or `podcast`.
4. Replace the placeholder `<svg>` inside `.thumb` with
   `<img src="images/work/your-file.jpg" alt="Short description">`.

## Publishing (GitHub Pages)

Repository → Settings → Pages → Source: "Deploy from a branch" → choose the branch and `/ (root)`.
