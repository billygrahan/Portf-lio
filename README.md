<p align="center"> 
    <img src="public/assets/images/ng-master.png" align="center" height="150"></img>
</p>

<h1 align="center"> Angular Master Portfolio 🔥 </h1> 
<h3 align="center"> A clean, beautiful, responsive, and 100% customizable portfolio template developed with Angular and SCSS! <h3>

<p align="center"> 
    <a href="https://angular-master-portfolio.web.app/" target="_blank">
    <img src="public/assets/images/ng-master-ss.png"></img>
  </a>
</p>

:star: Star us on GitHub — it helps!

# Sections 📚

✔️ Home\
✔️ About me\
✔️ Projects \
✔️ Experience\
✔️ Education

To view a live example, **[click here](https://angular-master-portfolio.web.app/)**


## 🚀 Getting Started

### Prerequisites
This portfolio is built with Angular. To use it, ensure you have Angular installed on your system.

#### Install Angular
Follow the official Angular documentation to [download and install Angular](https://angular.dev/tools/cli/setup-local).

### Clone and Use
1. Clone the repository:
   ```bash
   git clone https://github.com/dhruvilrathod/Angular-Master-Portfolio
   cd Angular-Master-Portfolio
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   ng s -o
   ```
   This will open the application in your default web browser.

---

## 🛠 High-Level Customization

### Data Customization
- All portfolio data is sourced from a file named `app-data.enum.ts`. Use your editor’s search shortcut to locate this file.
- Modify any section by updating the corresponding variable object in this file. To understand the details you can add to each section, refer to the predefined interfaces.

### Icons
- Icons used in the project are from [Simple Icons](https://simpleicons.org/). Visit their website to find and download icons along with their themes.

### Splash Logo
- The initial splash logo animation is not customizable but can be turned off from the `app-data.enum.ts` file.
- To create a custom splash logo:
  1. Use **Figma** or **Adobe Illustrator** to design an SVG.
  2. Animate it using [SVG Artista](https://svgartista.net/).

---

## 📦 Build and Deployment

### Building the Application
To create a production build of the project:
```bash
ng build
```

### Deploying as a Static Site
This project can be deployed as a static website after running a production build.

1. **Build the Project**
   ```bash
   ng build
   ```

2. **Publish the Build Output**
   - Upload the generated files from `dist/angular-master-portfolio/browser` to any static hosting provider (for example: GitHub Pages, Netlify, Vercel, Cloudflare Pages, or shared hosting).

3. **Configure Routing Fallback (Optional)**
   - If your host requires SPA fallback configuration, route unknown paths to `index.html`.

---

## 🛠 Technologies Used
- **Angular**: [Learn more](https://angular.dev/)
- **SCSS**: [Learn more](https://sass-lang.com/)
- **Tailwind CSS**: [Learn more](https://tailwindcss.com/)
- **AOS (Animate on Scroll)**: [Learn more](https://michalsnik.github.io/aos/)

### Illustrations
- Illustrations are sourced from [UnDraw](https://undraw.co/).

---

Happy Coding! 🎉

# References 👏🏻

- Some Design Ideas are taken from [Saad Pasta's Portfolio Project](https://github.com/saadpasta/developerFolio) and [Ashutosh Hathidara's Master Portfolio](https://github.com/ashutosh1919/masterPortfolio).