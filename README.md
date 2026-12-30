# The Grand Archives of House Javier

![The Javier estate at golden hour, with Jerra Kirsten Javier's name](public/link-preview.jpg)

The portfolio of Jerra Kirsten Javier, software developer, presented as the estate of a noble house from a romance fantasy manhwa. Every room has a plain name beside its fancy one, so it still reads as a portfolio.

| Room | Page |
| --- | --- |
| The Grand Hall | Home |
| Family Chronicle | About |
| Royal Library | Projects |
| The Academy | Skills and education |
| House Records | Experience and resume |
| Correspondence | Contact |

## Built with

React, Vite, Tailwind CSS, React Router, Motion, and Lucide. The estate artwork is SVG drawn by a script in this repository. The contact form sends through [Web3Forms](https://web3forms.com).

## Running it

```sh
npm install
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the site at http://localhost:5173 |
| `npm run build` | Builds the finished site into `dist` |
| `npm run preview` | Serves the finished build |
| `npm run lint` | Checks the code |
| `npm run art` | Redraws the estate artwork in `src/assets/images` |

### Contact form

Copy `.env.example` to `.env.local` and add a Web3Forms access key as `VITE_WEB3FORMS_KEY`. Without one, the form opens the visitor's own email app instead.

## Updating the content

Text and lists live in `src/data`, apart from the About page, which is written in `src/pages/About.jsx`.

| To change | Edit |
| --- | --- |
| Projects | `projects.js`, with screenshots in `src/assets/projects` |
| Skills | `skills.js` |
| Work and academic experience | `experience.js` |
| Education | `education.js` |
| Timeline | `journey.js` |
| Email and social links | `site.js` |
| Resume | Replace the one PDF in `src/assets/documents` |

## Publishing

The site is set up for Netlify, with the build command `npm run build` and the publish directory `dist`. Add `VITE_WEB3FORMS_KEY` to the site's environment variables first. `public/_redirects` makes direct links such as `/projects/mohab` open correctly.
