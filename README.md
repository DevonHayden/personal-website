# Devon Hayden — Personal Portfolio

My personal portfolio website, styled like a video game title screen.

**Live site:** [devon-hayden.vercel.app](https://devon-hayden.vercel.app/)

![Home page: a game-style title screen with a menu](docs/home.png)

## About

I'm a Computer Science student at Temple University (B.S. expected 2029, M.S. in Computer Engineering through the 4+1 program expected 2030). This site holds my projects, my resume, and how to contact me, presented like a game menu instead of a regular portfolio.

## Features

- **Title-screen home page.** Use the arrow keys (↑ ↓) to move through the menu and Enter to open a page, like a game menu. Clicking works too.
- **Character-sheet resume.** Skills, awards, and experience laid out like a game's character stats screen, with a download button for the PDF resume.
- **Flip cards for projects.** Each card shows the highlights on the front. Click it (or press "Flip me") to see the tech stack and GitHub link on the back. The cards work with a keyboard as well as a mouse.
- **Contact page.** Email, LinkedIn, and GitHub, plus a one-click button to copy my email address.
- **Works on any screen.** The layout adjusts for phones, tablets, and laptops, including short laptop screens.
- **No frameworks, no build step.** Plain HTML, CSS, and JavaScript.

![Projects page with one card flipped to show its tech stack](docs/projects.png)

## Built With

- **HTML5:** semantic page structure (`header`, `nav`, `main`, `article`, `aside`, `footer`)
- **CSS3:** Flexbox, CSS Grid, 3D transforms for the flip cards, and media queries for responsive layouts
- **JavaScript:** arrow-key menu navigation, flip cards, copy-to-clipboard, and the auto-updating footer year
- **Vercel:** hosting, with automatic deploys every time I push to GitHub

## Project Structure

```
personal-website/
├── index.html          Home: title screen and menu
├── projects.html       Project flip cards
├── resume.html         Character-sheet resume
├── contact.html        Contact info
├── css/
│   └── style.css       All styles, split into sections by page
├── js/
│   └── main.js         Menu, flip cards, copy button, footer year
├── assets/             Images, favicon, and the PDF resume
└── docs/               Screenshots used in this README
```

## Run It Locally

1. Clone the repo:
   ```
   git clone https://github.com/DevonHayden/personal-website.git
   ```
2. Open the folder in VS Code.
3. Right-click `index.html` and choose **Open with Live Server** (or just open `index.html` in a browser).

There's nothing to install. It's all plain HTML, CSS, and JavaScript.

## Contact

- **Email:** dhayden0903@gmail.com
- **LinkedIn:** [linkedin.com/in/devon-hayden-90823027b](https://www.linkedin.com/in/devon-hayden-90823027b)
- **GitHub:** [github.com/DevonHayden](https://github.com/DevonHayden)
