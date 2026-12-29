# InsightAI website

The new InsightAI website: plain HTML, CSS and JavaScript. There is no build step.

## See it on your computer

Run this in the project folder, then open http://localhost:8000

    python3 -m http.server 8000

## Where things are

| Folder or file | What it holds |
|---|---|
| `index.html` | Homepage |
| `deviceshield/`, `products/`, `services/`, `industries/`, `fraud/` | Product, service and industry pages |
| `blog/`, `resources/`, `labs/` | Articles, case studies, glossary, FAQs and reports |
| `shared/menu.js`, `shared/menu.css` | Menu and footer for every page. The footer replaces the older one written in each page |
| `shared/site.js` | Links, forms and animations used on most pages |
| `img/` | Images |

## How links work

Links such as `/contact` are turned into file links by `shared/site.js`, using the `PAGES` list at the top. A page that is not in the list opens the staging site, so add every new page to it.

## Before launch

- Forms are placeholders. They show "Preview only" and send nothing.
- Replace the staging address in `shared/site.js` and in the page scripts with the live one.
- Four case studies are modelled examples, not client results. Keep their "Modelled case study" label.
- Akash still needs to confirm some product facts and figures.
