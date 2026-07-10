# react-practice-day_1-
learning react by developing portfolio

# DSU App

A simple and responsive React application built using **React 19** and **Vite**. This project follows a component-based architecture and is designed for fast development using Vite's modern tooling.

---

#Prerequisites

Before running this project, ensure the following software is installed on your system:

- Node.js (v18 or later recommended)
- npm (comes with Node.js)
- Git (optional, for cloning the repository)
- Visual Studio Code (recommended)

Verify installation:

```bash
node -v
npm -v
```

---

#Installing Dependencies

After downloading or cloning the project, open the project folder in a terminal and run:

```bash
npm install
```

This command installs all the required dependencies listed in `package.json`.

---

#Packages Used

### Production Dependencies

| Package | Purpose |
|---------|---------|
| react | Builds the user interface |
| react-dom | Renders React components in the browser |

Install manually if required:

```bash
npm install react react-dom
```

---

### Development Dependencies

| Package | Purpose |
|---------|---------|
| vite | Development server and build tool |
| @vitejs/plugin-react | Enables React support in Vite |
| eslint | JavaScript code linting |
| @eslint/js | ESLint configuration |
| eslint-plugin-react-hooks | React Hooks linting |
| eslint-plugin-react-refresh | Supports React Fast Refresh |
| globals | Global variables for ESLint |
| @types/react | React type definitions |
| @types/react-dom | React DOM type definitions |

Install manually if needed:

```bash
npm install -D vite @vitejs/plugin-react eslint @eslint/js eslint-plugin-react-hooks eslint-plugin-react-refresh globals @types/react @types/react-dom
```

---

#Running the Project

Start the development server:

```bash
npm run dev
```

Vite will provide a local URL similar to:

```
http://localhost:5173/
```

Open it in your browser.

---

#Building for Production

```bash
npm run build
```

The production-ready files will be generated inside the `dist` folder.

---

#Preview Production Build

```bash
npm run preview
```

---

#Run ESLint

```bash
npm run lint
```

---

#Project Structure

```
dsu-app/
│
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── About.jsx
│   │   ├── Header.jsx
│   │   ├── Hero.jsx
│   │   ├── Skills.jsx
│   │   ├── Header.css
│   │   └── Hero.css
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── eslint.config.js
├── .gitignore
└── README.md
```

---

#Technologies Used

- React 19
- Vite
- JavaScript (ES Modules)
- HTML5
- CSS3
- ESLint

---

#Common Issues

### `npm install` fails

Delete the following and reinstall:

```bash
rm -rf node_modules
rm package-lock.json
npm install
```

On Windows:

```cmd
rmdir /s /q node_modules
del package-lock.json
npm install
```

---

### `npm run dev` not working

Ensure all dependencies are installed:

```bash
npm install
```

---

### Port Already in Use

If port `5173` is occupied, Vite automatically selects the next available port.

---

#Available Scripts

| Command | Description |
|---------|-------------|
| `npm install` | Install project dependencies |
| `npm run dev` | Start development server |
| `npm run build` | Create production build |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

#Author

https://github.com/vimaleshbalachandran/react-practice-day_1/
---
