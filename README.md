<div align="center">
  <img src="img/mueid.jpeg" width="104" alt="Portrait of MD. Mueid Shahriar" />

  <h1>MyPortfolio</h1>
  <p><strong>MD. Mueid Shahriar · Frontend Developer &amp; Designer</strong></p>
  <p>Practical software for campus and community, alongside visual design and coursework.</p>

  <p>
    <a href="https://github.com/MueidShahriar"><img src="https://img.shields.io/badge/GitHub-MueidShahriar-181717?style=for-the-badge&logo=github" alt="GitHub: MueidShahriar" /></a>
    <a href="https://www.linkedin.com/in/mueid16"><img src="https://img.shields.io/badge/LinkedIn-Connect-6D28D9?style=for-the-badge" alt="Connect on LinkedIn" /></a>
    <a href="mailto:mueidshahriar_cse1616@std.bauet.ac.bd"><img src="https://img.shields.io/badge/Email-Get_in_touch-4C1D95?style=for-the-badge" alt="Get in touch by email" /></a>
  </p>

  <p>
    <a href="#project-directory">Project directory</a> ·
    <a href="#run-locally">Run locally</a> ·
    <a href="#maintain-the-site">Maintain the site</a> ·
    <a href="#deployment">Deployment</a>
  </p>
</div>

![Portfolio homepage showing the introduction, navigation, and profile card](docs/portfolio-preview.webp)

---

## At a glance

This portfolio brings web, Android, and desktop projects, a visual design gallery, leadership experience, and searchable credentials together in one responsive site.

- **Project case studies:** See the role, scope, technology, and delivery context, with live previews and source links where available.
- **Programming coursework:** Browse C++, Java, assembly, and GitHub Skills repositories separately from software projects.
- **Portfolio tools:** Browse a filterable design gallery and searchable certificates. The home-page assistant answers common questions, and the contact form prepares a message in your mail app.
- **Live and offline states:** Firebase powers visitor counters and presence. After a successful online visit, the production build shows a branded fallback if a later navigation has no connection.

**Built with** React 18 · Vite 6 · Tailwind CSS 4 · Lucide React · Firebase

## Project directory

### Software projects

| Project | What it does | Explore |
| :--- | :--- | :--- |
| **BAUET Blood Donation Club** | Coordinates donor searches, blood requests, live records, and club administration. | [Live site](https://blood-donation-community.vercel.app) · [Source](https://github.com/MueidShahriar/BAUET-BDC) |
| **BAUET Boral Hall Management System** | Android concept for hall information and student services. | Case study only |
| **Smart Hall Management System** | Provides student and admin workflows for rooms, meals, notices, and attendance. | [Live site](https://smart-hall-ms.vercel.app) · [Source](https://github.com/MueidShahriar/Smart-Hall-Management-System) |
| **Ontek Horizon Web App** | Presents company services, event registration, and career opportunities. | [Live site](https://mueidshahriar.github.io/Ontek-Horizon/) · [Source](https://github.com/MueidShahriar/Ontek-Horizon) |
| **CSE Resource Hub** | Makes notes, slides, books, and recordings from a shared Google Drive searchable. | [Live site](https://academic-pdf-drive.vercel.app/) · [Source](https://github.com/MueidShahriar/Academic-Pdf-Drive) |
| **Hall Attendance Tracker** | Tracks attendance by room and floor in a Firebase-powered web app. | [Source](https://github.com/MueidShahriar/Hall-Attendance-Tracker) |
| **Digital Image Processing Toolkit** | Applies image filters and transformations in a Python desktop app. | [Source](https://github.com/MueidShahriar/Digital-Image-Processing-Toolkit) |

### Coursework & practice

| Repository | Focus |
| :--- | :--- |
| [Data Structures & Algorithms I–II](https://github.com/MueidShahriar/DSA-I-II) | Data structures and algorithm implementations |
| [Object-Oriented Programming (C++)](https://github.com/MueidShahriar/OOP-CPP) | Object-oriented programming exercises |
| [Operating Systems (C++)](https://github.com/MueidShahriar/Operating-System-CPP) | Operating systems coursework |
| [Numerical Analysis (C++)](https://github.com/MueidShahriar/Numerical-Analysis-CPP) | Numerical methods |
| [Java](https://github.com/MueidShahriar/Java) | Java programming practice |
| [Assembly Language](https://github.com/MueidShahriar/Assembly-language) | Low-level programming practice |
| [Introduction to GitHub](https://github.com/MueidShahriar/skills-introduction-to-github) | Guided GitHub Skills exercise |

The [GitHub profile README](https://github.com/MueidShahriar/MueidShahriar) is maintained in a separate profile repository.

## Run locally

```bash
npm ci
npm run dev
```

Open [http://127.0.0.1:5173/](http://127.0.0.1:5173/). Vite compiles React JSX and refreshes the page as you edit. You can also use **Tasks: Run Task → Portfolio: Start development server** in VS Code.

| Command | Use it to |
| :--- | :--- |
| `npm run dev` | Work on the source at port `5173`, with hot reload |
| `npm run build` | Compile the full site into `dist/` |
| `npm run preview` | Serve the compiled site at port `4173` |

<details>
<summary><strong>Using VS Code Live Preview on port 3000?</strong></summary>

Run `npm run build`, then open `dist/index.html` with the Live Preview extension. The [workspace setting](.vscode/settings.json) serves `dist/` at the root, so [the Live Preview URL](http://127.0.0.1:3000/index.html?vscode-livepreview=true) and direct page links work. Restart an already-running Live Preview server if it still serves the source folder.

Rebuild to see source changes there, or use Vite at port `5173` for automatic updates. Opening the source `index.html` with a plain static server serves raw JSX instead of compiled JavaScript and leaves the page blank.

</details>

## Maintain the site

Ten HTML entries share [one React app](src/App.jsx), with a direct URL for each page. Start at `/` or open `/pages/projects.html`, `/pages/creative.html`, `/pages/certificates.html`, or `/pages/contact.html` directly.

| To update | Edit |
| :--- | :--- |
| Project case studies, repository cards, and coursework | [`src/data/projects.js`](src/data/projects.js) |
| Skills, leadership, creative work, and credentials | [`src/data/`](src/data/) |
| Theme and responsive layout | [`src/index.css`](src/index.css) |
| Design assets, certificate previews, and CV | [`public/`](public/) |
| Profile portrait | [`img/mueid.jpeg`](img/mueid.jpeg) |
| Offline fallback | [`public/offline.html`](public/offline.html) and [`public/sw.js`](public/sw.js) |

<details>
<summary><strong>Firebase visitor statistics</strong></summary>

Anonymous Firebase Authentication and Realtime Database track total, daily, and per-page views under `portfolioStats/`. Daily counts use Bangladesh time. Presence refreshes every 30 seconds and counts tabs seen within the last 90 seconds. Firebase Analytics events run only in production.

To use a different Firebase project, update [`src/firebase.js`](src/firebase.js), enable **Anonymous** sign-in, and add the site's hostname to **Authorized domains**. With the Firebase CLI targeting the intended project, deploy [`database.rules.json`](database.rules.json):

```bash
firebase deploy --only database
```

</details>

## Deployment

Run `npm run build` and deploy the entire `dist/` directory to a static host over HTTPS. Retain the `pages/` directory so direct routes work, and publish `sw.js` and `offline.html` at the site root. To test offline behavior locally, open a production preview online once before disconnecting and reloading.

---

<div align="center">
  <strong>Designed and built by MD. Mueid Shahriar</strong> · <a href="LICENSE">MIT License</a>
</div>
