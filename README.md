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

The form posts to `/api/contact`, which validates the input and sends it to every channel you configure. It includes a hidden spam trap. Each IP address can send 5 messages per 10 minutes, counted per server instance.

| Variable | Purpose |
| --- | --- |
| `RESEND_API_KEY` | Emails each message through Resend |
| `RESEND_FROM` | Sender, on a domain verified in Resend, such as `Mel <website@your-domain>` |
| `CONTACT_TO` | Recipient, defaults to `bethlehem276@gmail.com` |
| `CONTACT_SCRIPT_URL` | Saves each message to a Google Sheet through an Apps Script |

Set `RESEND_API_KEY`, `CONTACT_SCRIPT_URL` or both. With neither, every submission fails. With both, the form succeeds if at least one works, and the other's error is logged.

Without `RESEND_FROM`, Resend's test sender is used. It only delivers to the address of the Resend account itself.

> [!IMPORTANT]
> Never commit these values: this repository is public. With real values in `.env`, the local form sends real messages.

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

`app/api/` holds thin endpoints that read a request and return a response. `server/` holds the logic behind them. Never import `server/` from a client component. To add or replace a delivery channel, change `saveContact` in `server/contact.js`.

## ☁️ Deployment

Deploys on Vercel. `vercel.json` sets the framework to Next.js. Pushing a branch creates a preview. Work on `dev`, then open a pull request into `main`. GitHub Actions checks each one.

The public address used in metadata is set in `app/layout.tsx`. Update it when a custom domain is added.

## ✅ Content rules

Do not add health claims, certifications, testimonials or availability statements without evidence and any required regulatory clearance.
