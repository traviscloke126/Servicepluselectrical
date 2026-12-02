# Service Plus Electrical Solutions — website (concept)

Concept redesign for Service Plus Electrical Solutions, Hutchinson, KS. Hosted on GitHub Pages (Jekyll).

## Where to edit

| What | File |
|---|---|
| Phone, email, hours, service area, form key, concept banner on/off | `_data/business.yml` |
| Customer reviews (home page section shows once one is added) | `_data/reviews.yml` |
| Blog posts | `_posts/` (steps in `_posts/HOW-TO-ADD-A-POST.md`) |
| Community program numbers, donate link | `_data/program.yml` |
| Owner's story (About page) | `_includes/owner-story.md` (plain Markdown) |
| Page text | `index.html`, `services.html`, `about.html`, `faq.html`, `contact.html` |
| Header, footer, menu | `_layouts/default.html` |
| Colors and fonts | `assets/style.css` (top of file) |

Boxes with a camera icon are where the company's own photos go.

## Going live
1. Add the company's own photos to `assets/images/` and swap them into the camera-icon boxes.
2. Turn on the forms: get a free access key at web3forms.com for the email that should receive requests, and paste it into `form_key` in `_data/business.yml`. Until then the forms are preview-only and send nothing.
3. In `_data/business.yml`, set `concept: false` (removes the banner and lets Google index the site).
