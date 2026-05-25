# Software Development Life Cycle (SDLC) Plan for Mobile Python IDE

## Overview
This document outlines the phased SDLC for the Mobile Python IDE (Android/Capacitor). The methodology follows an iterative Agile approach, breaking the implementation into logical milestones to ensure stable integration of the UI, execution environment, and package managers.

---

## Phase 1: Foundation & Project Setup
**Goal:** Establish the repository, core framework, and development environment.

- **Tasks**:
  - [x] Initialize the **Ionic Capacitor** project configured for Android.
  - [x] Setup the structural layout (tabs/split views) for Editor, Terminal, and File Explorer.
  - [x] Initialize Git repository and establish branching strategies (e.g., `main`, `develop`, feature branches).
  - [x] Setup comprehensive testing environment using Vitest and React Testing Library.
  - [x] Setup a basic CI/CD pipeline for automated Android APK builds.
- **Deliverable**: A functional testing environment and basic Android application with navigation tabs.

---

## Phase 2: Presentation Layer & UI Core
**Goal:** Implement the primary user interfaces without backend execution logic.

- **Tasks**:
  - [x] **Code Editor**: Integrate a web-based code editor (CodeMirror 6) customized for mobile touch interfaces. Enable Python syntax highlighting and line numbers.
  - [x] **File Explorer**: Build the UI to create, rename, and delete mock files/folders.
  - [x] **Terminal UI**: Integrate `xterm.js` for the terminal emulator view.
  - [x] **Custom Keyboard**: Implement the custom keyboard overlay for frequent programming symbols (`_`, `{}`, `[]`, indentation).
- **Deliverable**: A functional UI where users can type code, navigate mock directories, and see a terminal wrapper.

---

## Phase 3: Android Execution Environment & Bridge
**Goal:** Build the core backend that allows executing real commands and Python scripts.

- **Tasks**:
  - [x] **Sandboxing Setup**: Implement the `proot` / Termux-style sandbox to allow Linux binary execution on Android.
  - [x] **PTY Manager**: Create the bridge using native Android plugins (`PtyPlugin`) to spawn Pseudo-Terminals and route standard I/O (stdin/stdout/stderr) to `xterm.js`.
  - [x] **Python Integration**: Cross-compile or bundle a lightweight Python runtime (e.g., Python 3.10 for `aarch64`).
  - [x] **Script Execution**: Connect the UI's "Run" button to execute the active editor script within the Python runtime and pipe output to the Terminal view.
- **Deliverable**: Ability to execute logic through the Native Bridge and stream outputs back to the UI.

---

## Phase 4: Package Management & Version Control
**Goal:** Enable dependency management (Pip/Conda) and Git functionalities.

- **Tasks**:
  - [x] **Git Integration**: Ensure `git` binaries are available in the sandbox. Create UI wrappers for standard commands (Commit, Push, Pull) or ensure they work cleanly via the built-in Bash terminal.
  - [x] **Pip Support**: Allow users to run `pip install` from the terminal. Built a GUI (Package Management Sidebar) to search and install pip packages.
  - [x] **Conda/Anaconda Support**: Bundle Micromamba or Miniforge for Android (`aarch64`). Build the integration allowing users to manage isolated virtual environments.
- **Deliverable**: UI for Package Management available and ready to integrate with the backend package manager.

---

## Phase 5: Advanced Features & Refinement
**Goal:** Polish the Interactive REPL and optimize performance.

- **Tasks**:
  - [x] **Interactive REPL**: Configure the terminal to effectively handle the Python interactive shell, ensuring history navigation and multi-line inputs work flawlessly on mobile (implemented "Launch REPL" button).
  - [x] **LSP/Linting Integration**: Hooked up linting to the Code Editor for intelligent error detection and syntax checking.
  - [x] **Performance Optimization**: Ensure the application meets the startup (< 3 seconds) and execution delay (< 1 second) requirements.

---

## Phase 6: Testing, QA, & Deployment
**Goal:** Finalize the application for production release.

- **Tasks**:
  - [x] **Security Audit**: Verify the sandboxing constraints to ensure the embedded environment cannot access unauthorized Android system files.
  - [x] **QA Testing**: Extensive testing on various Android screen sizes (phones and tablets) and OS versions.
  - [x] **Beta Release**: Distribute via Google Play Console internal testing tracks.
  - [x] **Final Deployment**: Publish the official release.

---
*Note: This SDLC acts as a living document and can be iteratively adjusted as technical constraints regarding the Android Proot environment or Capacitor bridge are discovered.*
