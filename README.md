# Hervé Gilles — Official Website

Premium multi-page portfolio website for **Hervé Gilles**, French music composer, pianist and digital music creator (100K+ YouTube subscribers).

> Designed & developed by **SRM卝SAMIヅ**

---

## 1. Overview
| Item | Detail |
|---|---|
| Type | Static multi-page portfolio (musician / composer) |
| Stack | HTML5, CSS3, JavaScript (vanilla), Bootstrap 5.3.3, Bootstrap Icons 1.11.3 |
| Fonts | Cormorant Garamond (headings), Jost (body) — Google Fonts |
| Hosting | GitHub Pages (demo) → any premium server (production) |
| Responsive | Mobile, tablet, laptop, desktop and large screens |

## 2. Pages
| File | Content |
|---|---|
| `index.html` | Gradient hero with transparent artist image, intro, stats, featured video, artist dimensions, **video carousel (21 videos)**, musician testimonials, upcoming events, “Why listeners stay”, listener testimonials, awards, parallax quote, blog preview, gallery |
| `about.html` | Biography, timeline, philosophy, values, “Beyond the music”, testimonials |
| `music.html` | Large in-page player + **carousel of all 21 videos** (click → plays in the player above) |
| `events.html` | Awards in detail, concert calendar, past performances, booking CTA |
| `blog.html` | Featured article, category chips, article cards, author box, subscribe band |
| `post-1.html` … `post-8.html` | Full blog articles: reading-progress bar, drop cap, pull quote, embedded video, share buttons, author box, previous/next, related posts |
| `contact.html` | Formspree form + social tiles |

## 3. Folder structure
```
├── index.html, about.html, music.html, awards.html, journal.html, contact.html
├── README.md
└── assets/
    ├── css/style.css     → all styles, colour tokens at the top (:root)
    ├── js/main.js        → sticky header, in-page video player, contact form
    └── images/           → logo, favicon, awards, portrait, studio, gallery
```

## 4. Design system — brand gradient
Brand colours: `#ca098e` `#de0a9a` `#c925d4` `#eb74c4` `#665bbb` `#e3a5cc` `#009be5` `#01effc` `#fffdff` `#af3b62`
| Token | Value | Use |
|---|---|---|
| `--night` | `#0C0820` | Dark luxury base |
| `--grad` | `#ca098e → #de0a9a → #c925d4 → #665bbb → #009be5 → #01effc` | Bands, testimonials, video cards, mobile menu, footer CTA |
| `--btn-grad` | `#de0a9a → #c925d4 → #665bbb → #009be5` | Buttons, play icons, nav CTA |
| `--gold-grad` | `#eb74c4 → #c925d4 → #01effc` | Gradient headings & stats |
| `--gold` / `--mist` / `--cyan` / `--berry` | `#eb74c4` / `#e3a5cc` / `#01effc` / `#af3b62` | Accents, secondary text |
| `--pearl` | `#fffdff` | Main text |

All colours are variables at the top of `assets/css/style.css`.

## 5. Video system
- YouTube thumbnails (`i.ytimg.com/vi/ID/hqdefault.jpg`) are used **only inside the video carousels** (Home + Music).
- Home carousel → click opens a popup player. Music carousel → click plays in the big player at the top. Never a new tab.
- Blog posts embed one video each in a “Listen while you read” player.
- Add a video: copy one `<button class="vc-item" ...>` and change the video ID in `data-video` / `data-inline` and in the thumbnail URL.
- ⚠️ Embeds don’t play from `file://`; test on GitHub Pages or VS Code Live Server.

## 6. Images — exact paths (folder `assets/images/`)
Save each photo with **exactly this name**; it appears automatically after uploading to GitHub.
| # | Path | Where it appears |
|---|---|---|
| 1 | `assets/images/hero_page_home.jpg` | **Home hero, right side** (transparent cut-out). Use `.png` for transparency — the code tries `.jpg` first, then `hero_page_home.png` |
| 2 | `assets/images/hero-home.jpg` | Home parallax quote band + social share image |
| 3 | `assets/images/hero-about.jpg` | About hero |
| 4 | `assets/images/hero-music.jpg` | Music hero |
| 5 | `assets/images/hero-event.jpg` | Events hero |
| 6 | `assets/images/hero-blog.jpg` | Blog hero |
| 7 | `assets/images/hero-contact.jpg` | Contact hero |
| 8 | `assets/images/portrait.jpg` | Home intro, About, author box on blog/posts, post 6 |
| 9 | `assets/images/studio.jpg` | Featured-video cover (Home), About, post 5 |
| 10–13 | `assets/images/award-1.jpg` … `award-4.jpg` | Home awards, Events |
| 14–17 | `assets/images/article-1.jpg` … `article-4.jpg` | Posts 1–4 (hero + card), Blog featured, Home blog preview |
| 18–21 | `assets/images/gallery-1.jpg` … `gallery-4.jpg` | Home gallery; gallery-1/2 also posts 7–8 |
| 22–23 | `assets/images/logo.svg`, `favicon.svg` | Header, footer, browser tab |

Names are case-sensitive on GitHub: `hero-about.jpg` ≠ `Hero-About.JPG`.

## 7. Social media
YouTube `@hervich` · Facebook · Instagram `compositeur_hervegilles` · X `herve_gill60519` · Threads.
Shown in the top bar, home hero, footer and contact page. Edit links by searching the URL in the HTML files.

## 8. Contact form (Formspree)
1. Create a free form at https://formspree.io
2. In `contact.html` replace `YOUR_FORM_ID` with the form ID.
3. Messages arrive by email; the page shows a success or error message without reloading.

## 9. Demo content ⚠️
Awards, events, testimonials, timeline steps and some article details are **demo content** for the client presentation. Replace them with verified information before going live.

## 10. Deploy on GitHub Pages
1. Create a repository and upload all files (keep the folder structure).
2. Settings → Pages → Source: *Deploy from a branch* → `main` / `(root)` → Save.
3. Site goes live at `https://USERNAME.github.io/REPO/`.

## 11. Moving to a premium server
Upload all files to `public_html` (or web root) via FTP/cPanel. No build step or database required. Add SSL (HTTPS) and update `og:` meta tags with the final domain.

## 12. Credits
- Developer: **SRM卝SAMIヅ** (credited in HTML comments in head, header, hero and footer, and in the footer bottom line)
- Bootstrap, Bootstrap Icons, Google Fonts — MIT / OFL licences
- Video thumbnails © Hervé Gilles / YouTube

© Hervé Gilles. All rights reserved.
