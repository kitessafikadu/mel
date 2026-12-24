<div align="center">

<img src="public/assets/logos/logo.svg" alt="Mel" width="260">

### Sweetening the path to better health

The company website of Mel Medicated Confectionery PLC, which is developing sugar-free vitamin C gummies for children in Ethiopia and East Africa.<br>
**Current stage: pre-production, with a prototype developed. Nothing is on sale.**

![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-087ea4?logo=react&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06b6d4?logo=tailwindcss&logoColor=white)
![Vercel](https://img.shields.io/badge/Deploys_on-Vercel-black?logo=vercel)

<img src="docs/preview.png" alt="Screenshot of the home page" width="840">

</div>

## ✨ What's on the site

| Section | Purpose |
| --- | --- |
| Hero | States the mission and stage |
| Product | What is known and what is not yet final |
| Roadmap | Prototype → pre-production → production → market |
| Partners | Routes for research companies, investors and manufacturers |
| Company | Why Mel exists, and its founder |
| FAQ and contact | Common questions and the enquiry form |

## 🚀 Quick start

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm start` | Serve the production build |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Check types |
| `npm test` | Test the contact endpoint |

## 🗂️ Project structure

```text
app/
  api/contact/route.js   Contact form endpoint
  layout.tsx             Page shell and metadata
  page.tsx               Home page
  privacy/page.tsx       Privacy policy
  globals.css            Colors, type and shared styles
  manifest.ts            Web app manifest
components/              One file per page section
server/                  Backend code: contact storage, rate limit
lib/constants.ts         Navigation, partner and FAQ content
public/                  Favicons, app icons, social image, assets/logos, founder photo
```

## 🎨 Logo files

All brand files live in `public/`.

| File | Use |
| --- | --- |
| `assets/logos/logo.svg`, `logo.png` | Main logo, for light backgrounds |
| `assets/logos/logo-reversed.svg`, `logo-reversed.png` | Dark-mode logo, for navy or dark backgrounds |
| `assets/logos/mark.svg`, `mark.png` | The "m" mark alone |
| `favicon.ico`, `icon.svg` | Browser tab icons |
| `icon-192.png`, `icon-512.png`, `icon-maskable-512.png` | App icons (see `app/manifest.ts`) |
| `apple-touch-icon.png` | iOS home screen icon |
| `og.png` | Social sharing image (1200 x 630) |

## ✉️ Contact form

The form posts to `/api/contact`, which validates the input and forwards it to a Google Apps Script that writes to a Google Sheet. It includes a hidden spam trap and protection against spreadsheet formula injection.

Set `CONTACT_SCRIPT_URL` to the script URL (see `.env.example`). Without it, every submission fails. Never commit the URL: this repository is public.

Each IP address can send 5 messages per 10 minutes, counted per server instance.

> [!IMPORTANT]
> Use a test script for local development and Vercel previews, so test messages stay out of the real sheet.

## 🎨 Brand

| Color | Hex | Use |
| --- | --- | --- |
| Citrus | `#ffb020` | Vitamin C: hero and main buttons |
| Cobalt | `#064c8f` | Links and accents |
| Ink | `#041c47` | Text and dark sections |
| Zest | `#fff1d6` | Hero background |

Dark mode follows the device setting. Its colors are in `app/globals.css`. Use `fg` and `surface` for text and backgrounds that change with the theme.

Type: Manrope, self-hosted.

## 🧱 Backend

`app/api/` holds thin endpoints that read a request and return a response. `server/` holds the logic behind them. Never import `server/` from a client component. To store enquiries somewhere other than the Google Sheet, change `saveContact` in `server/contact.js`.

## ☁️ Deployment

Deploys on Vercel. `vercel.json` sets the framework to Next.js. Pushing a branch creates a preview. Work on `dev`, then open a pull request into `main`. GitHub Actions checks each one.

The public address used in metadata is set in `app/layout.tsx`. Update it when a custom domain is added.

## ✅ Content rules

Do not add health claims, certifications, testimonials or availability statements without evidence and any required regulatory clearance.
