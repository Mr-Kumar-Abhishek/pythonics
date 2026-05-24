# Mobile Python IDE

A touch-optimized mobile Python Integrated Development Environment (IDE) built for Android using React, Vite, and Capacitor. This project provides a robust, on-the-go programming experience by blending web technologies with native Android capabilities.

## Features

- **Code Editor**: Powered by CodeMirror 6, featuring Python syntax highlighting, line numbers, and active linting.
- **Terminal Emulator**: Built with `xterm.js`, providing a fully functional bash console and interactive Python REPL.
- **File Explorer**: A visual directory browser to manage Python scripts and workspaces.
- **Package Manager**: A dedicated sidebar UI to search and install dependencies via Pip/Conda.
- **Custom Keyboard**: A virtual keyboard overlay providing quick access to frequent programming symbols (e.g., `_`, `{}`, `[]`, indentation) for touch screens.
- **Native Execution Bridge**: Uses a custom Android Capacitor plugin (`PtyPlugin`) to spawn pseudo-terminals and stream standard I/O between the React UI and the underlying Android execution environment.
- **Testing**: Comprehensive Test-Driven Development (TDD) setup using Vitest and React Testing Library.

## Getting Started

### Prerequisites
- Node.js
- Android Studio (for native Android compilation)
- Capacitor CLI

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd pythonics
   ```

2. Install web dependencies:
   ```bash
   npm install
   ```

3. Run the web app locally:
   ```bash
   npm run dev
   ```

### Android Build

1. Sync Capacitor with the Android project:
   ```bash
   npx cap sync android
   ```

2. Open the project in Android Studio to build and deploy:
   ```bash
   npx cap open android
   ```

## Documentation

For more detailed information on architecture, design, and requirements, please refer to the `documentation/` folder:
- [Software Design Document (SDD)](documentation/SDD.md)
- [Software Development Life Cycle (SDLC)](documentation/SDLC.md)
- [Software Requirements Specification (SRS)](documentation/SRS.md)

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
