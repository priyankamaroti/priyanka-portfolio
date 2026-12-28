# Priyanka Maroti: Portfolio

My portfolio site: projects, experience, skills and education on one page.

It includes a small working demo of rolling z-score anomaly detection on simulated data. Add `?for=data` to the address to put data work first.

**Live site:** https://priyanka-portfolio-823c9.web.app

## Built with

- Angular 22 with standalone components and signals
- TypeScript
- Tailwind CSS 4
- Firebase Hosting
- GitHub Actions, which builds and tests the site on every push to `main` and every pull request

## Run it locally

You need Node.js and npm.

```bash
git clone https://github.com/priyankamaroti/priyanka-portfolio.git
cd priyanka-portfolio
npm install
npm start
```

Then open http://localhost:4200.

| Command | What it does |
| --- | --- |
| `npm start` | Starts the development server |
| `npm run build` | Creates a production build in `dist/` |
| `npm test` | Runs the unit tests with Vitest |

## Publish it

```bash
npm run build
npx firebase-tools deploy --only hosting
```

## Project structure

```
src/app/
  data/profile.ts   All the site's content, in one typed file
  home/             Puts the sections together and reads ?for=data
  sidebar/          Name, menu and main links
  about/            Introduction
  signal-demo/      Anomaly detection demo, with anomaly.ts holding the logic
  projects/  experience/  skills/  contact/
```

To update the site, edit `src/app/data/profile.ts`. The introduction is in `about/about.ts` and education is in `skills/skills.html`.

## Contact

[LinkedIn](https://www.linkedin.com/in/priyanka-maroti-btech/) · [Email](mailto:priyankamaroti04@gmail.com)
