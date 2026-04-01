# Convert Words to Number

A sleek, professional web application that transforms written English numbers into their numerical equivalents. Built with modern React 19, TypeScript, and Vite for optimal performance and developer experience.

![React](https://img.shields.io/badge/React-19.2.4-blue?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue?logo=typescript)
![Vite](https://img.shields.io/badge/Vite-8.0-purple?logo=vite)
![License](https://img.shields.io/badge/License-MIT-green)

## 📋 Overview

**Convert Words to Number** is a production-ready web application that intelligently converts written number words into their numerical form. Whether you input "twenty three" or "two billion three hundred million fifty thousand," the app instantly returns the correct numerical value.

### Key Features

- ⚡ **Instant Conversion** - Real-time text-to-number conversion with smooth animations
- 🎨 **Professional UI** - Modern, responsive design with glassmorphism effects
- ♿ **Fully Accessible** - WCAG 2.1 compliant with keyboard navigation and ARIA labels
- 📱 **Mobile Optimized** - Responsive layout that works seamlessly on all devices
- 🌓 **Dark Mode** - Built-in light/dark mode support with automatic system detection
- 🚀 **Performance Focused** - Vite-powered fast builds and optimized runtime performance
- 📦 **Type Safe** - 100% TypeScript for robust error catching and excellent IDE support

## 🚀 Quick Start

### Prerequisites

- **Node.js** 16.0 or higher
- **npm** 7.0 or higher (or **yarn**, **pnpm**)

### Installation

1. **Clone the repository**
   \\\ash
   git clone https://github.com/yourusername/convert-words-to-number.git
   cd convert-words-to-number
   \\\

2. **Install dependencies**
   \\\ash
   npm install
   \\\

3. **Start the development server**
   \\\ash
   npm run dev
   \\\

   The app will be available at \http://localhost:5173/\

## 💡 Usage

### Basic Usage

1. Open the application in your browser
2. Enter written numbers in the input field
3. Click the "Convert" button or press Enter
4. View the numerical result with animated display

### Example Inputs

| Input | Output |
|-------|--------|
| "twenty three" | 23 |
| "one hundred fifty six" | 156 |
| "five million" | 5,000,000 |
| "two billion three hundred million" | 2,300,000,000 |
| "nineteen thousand four hundred eighty seven" | 19,487 |

### Supported Numbers

The converter supports numbers from **one** to **billion** range, including:
- **Units**: one through nine
- **Teens**: ten through nineteen
- **Tens**: twenty, thirty... ninety
- **Multipliers**: hundred, thousand, million, billion

## 📁 File Structure

\\\
convert-words-to-number/
├── src/
│   ├── App.tsx                 # Main React component with form UI
│   ├── App.css                 # Professional styling with animations
│   ├── main.tsx                # Application entry point
│   ├── index.css               # Base styles and global theme
│   ├── utils/
│   │   └── converter.ts        # Core word-to-number conversion logic
│   └── assets/                 # Images and media files
├── public/                     # Static assets
├── index.html                  # HTML entry point
├── package.json                # Project dependencies and scripts
├── tsconfig.json               # TypeScript configuration
├── tsconfig.app.json           # TypeScript config for app code
├── tsconfig.node.json          # TypeScript config for build tools
├── vite.config.ts              # Vite configuration
├── eslint.config.js            # ESLint rules and settings
└── README.md                   # This file
\\\

### Key Files Explained

#### \src/App.tsx\
The main React component that manages the UI state and user interactions. Features include:
- Input field with validation
- Conversion button with loading state
- Result display with smooth animations
- Form handling with error management

#### \src/utils/converter.ts\
Core conversion engine that implements the word-to-number logic:
- Maps English word tokens to numeric values
- Handles multiplier logic (hundred, thousand, million, billion)
- Validates and parses user input
- Returns accurate numerical results
- Throws errors for invalid input

#### \src/App.css\
Professional styling system providing:
- Modern design system with CSS variables
- Smooth animations and transitions
- Responsive grid layouts
- Glassmorphism effects
- Dark mode support
- Accessibility-first approach

#### \ite.config.ts\
Vite configuration for optimal development and production builds:
- React plugin integration
- Hot Module Replacement (HMR) setup
- Base path configuration for GitHub Pages deployment

## 🛠️ Available Scripts

### Development
\\\ash
npm run dev
\\\
Starts the development server with hot reload at \http://localhost:5173/\

### Build
\\\ash
npm run build
\\\
Compiles TypeScript and builds optimized production bundle to \dist/\ folder

### Preview
\\\ash
npm run preview
\\\
Previews the production build locally before deployment

### Lint
\\\ash
npm run lint
\\\
Runs ESLint to check code quality and style compliance

### Deploy (GitHub Pages)
\\\ash
npm run deploy
\\\
Builds and deploys the application to GitHub Pages

## 🎨 Design & UX

### Design System
The application uses a modern design system with:
- **Primary Colors**: Cyan/Turquoise accents (#06b6d4)
- **Typography**: System fonts for optimal performance
- **Spacing**: Fluid spacing using \clamp()\ for responsive scales
- **Shadows**: Layered shadows for depth perception
- **Animations**: Hardware-accelerated transforms for 60fps performance

### Responsive Breakpoints
- **Mobile**: \< 480px\ - Single column, touch-optimized
- **Tablet**: \480px - 768px\ - Adjusted spacing and typography
- **Desktop**: \> 768px\ - Full layout with all features

## 🧪 Testing & Quality

### Type Safety
- 100% TypeScript coverage with strict mode enabled
- Strong typing for React components and utilities

### Accessibility
- WCAG 2.1 Level AA compliance
- Semantic HTML structure
- ARIA labels and roles where needed
- Keyboard navigation support
- High contrast mode detection

### Performance
- Vite for ultra-fast development and builds
- CSS animations use \	ransform\ and \opacity\ only (no layout shifts)
- \prefers-reduced-motion\ support
- Optimized bundle size

### Code Quality
- ESLint configuration with React best practices
- TypeScript strict mode for compile-time safety
- Clean, commented code throughout

## 🌐 Deployment

### Deploy to GitHub Pages

The project is configured for easy GitHub Pages deployment:

1. Update \ite.config.ts\ with your repository name
2. Run the deploy script:
   \\\ash
   npm run deploy
   \\\
3. Your site will be live at \https://yourusername.github.io/convert-words-to-number/\

### Deploy to Other Platforms

**Vercel**
\\\ash
vercel
\\\

**Netlify**
\\\ash
netlify deploy --prod --dir=dist
\\\

**Traditional Hosting**
1. Run \
pm run build\
2. Upload the \dist/\ folder to your web server

## 🔧 Development

### Technology Stack
- **Framework**: React 19.2.4
- **Language**: TypeScript 5.9
- **Build Tool**: Vite 8.0
- **Styling**: CSS 3 with custom properties
- **Linting**: ESLint with TypeScript support

### Project Setup

The project uses modern ES modules and Vite's instant module serving. To extend the project:

1. **Add new components** in \src/components/\
2. **Add utilities** in \src/utils/\
3. **Update styles** in component-specific CSS or \App.css\

### Environment Variables

Create a \.env\ file if needed (not currently required for basic usage):
\\\nv
VITE_API_URL=http://localhost:3000
\\\

## 📦 Dependencies

### Production
- \eact@^19.2.4\ - Core React library
- \eact-dom@^19.2.4\ - React DOM rendering

### Development
- \@vitejs/plugin-react@^6.0.1\ - Vite React plugin
- \	ypescript@~5.9.3\ - TypeScript compiler
- \slint@^9.39.4\ - Code quality tool
- \gh-pages@^6.3.0\ - GitHub Pages deployment

## 🤝 Contributing

Contributions are welcome! Here's how to get started:

1. **Fork the repository**
2. **Create a feature branch**
   \\\ash
   git checkout -b feature/amazing-feature
   \\\
3. **Make your changes** and test thoroughly
4. **Commit with clear messages**
   \\\ash
   git commit -m 'Add amazing feature'
   \\\
5. **Push to your branch**
   \\\ash
   git push origin feature/amazing-feature
   \\\
6. **Open a Pull Request**

### Code Standards
- Follow existing code style and formatting
- Use TypeScript for all new code
- Ensure all tests pass: \
pm run lint\
- Update documentation as needed

## 📝 License

This project is open source and available under the MIT License. See the LICENSE file for details.

## 🙋 Support

Have questions or found a bug? Please open an issue on GitHub with:
- Clear description of the problem
- Steps to reproduce
- Expected vs actual behavior
- Environment details (browser, OS, Node version)

## 🎯 Future Enhancements

Potential features for future versions:
- [ ] Support for decimal numbers ("point five")
- [ ] Support for ordinal numbers ("first", "second")
- [ ] Multiple language support
- [ ] History of conversions
- [ ] Batch conversion API
- [ ] Browser extension

---

**Made with ❤️ by [Your Name]**
