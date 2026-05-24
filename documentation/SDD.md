# Software Design Document (SDD) for Mobile Python IDE

## 1. Introduction
### 1.1 Purpose
The purpose of this document is to define the software architecture and design for the Mobile Python IDE. It details the system architecture, component design, and integration mechanisms required to support standard IDE features (like our Vite/React front-end), an interactive Python REPL, an inbuilt bash terminal, and comprehensive package management via `pip` and `conda`/Anaconda.

### 1.2 Scope
This document covers the architectural design of the mobile application, focusing on how the user interface communicates with the underlying execution environments (Python runtime and Bash shell) and how package management (Pip/Conda) and version control (Git) are implemented within the constraints of the Android operating system.

## 2. System Architecture
### 2.1 High-Level Architecture
The system follows a layered architecture, consisting of three primary layers:
1. **Presentation Layer (UI/UX)**: A web-based UI wrapped in **Ionic Capacitor**, handling user interactions and bridging web technologies with native Android APIs.
2. **Bridge/Integration Layer**: Middleware that routes commands from the UI to the appropriate execution environment using Pseudo-Terminals (PTY) and inter-process communication (IPC).
3. **Execution & Environment Layer**: The core isolated environment containing the embedded OS utilities (Bash), Python runtime, and package managers.

### 2.2 Architectural Constraints (Android Platform)
- **Android Sandboxing**: Can utilize mechanisms like `proot` (similar to the architecture of Termux) to create a sandboxed Linux-like filesystem hierarchy where `bash`, `git`, `python`, `pip`, and `conda` (e.g., Miniconda/Miniforge for aarch64) can operate natively.

## 3. Component Design

### 3.1 Presentation Layer (UI Components)
- **Code Editor Module**: Features a specialized text view (powered by CodeMirror 6) integrated with linting and language servers (LSP) for Python to provide syntax highlighting, auto-completion, and error checking.
- **Terminal Emulator Module**: Renders a virtual console using `xterm.js` connected to the backend PTY via Capacitor. It supports multiple tabs for the Bash shell and the Python REPL.
- **Package Manager UI**: A graphical interface that wraps `pip` and `conda` CLI commands, allowing users to visually search, install, and manage packages.
- **File Explorer Module**: Provides a visual representation of the sandbox filesystem, allowing users to interact with scripts, environments, and directories.

### 3.2 Bridge / Integration Layer
- **PTY Manager**: Manages pseudo-terminal instances using a custom Android Capacitor plugin (`PtyPlugin`). When a user opens a terminal, the PTY Manager spawns a `bash` or `python` process and streams standard input/output (stdin/stdout/stderr) between the UI Terminal Emulator and the process.
- **Task Runner**: Executes background tasks such as compiling scripts or installing dependencies without blocking the main UI thread.

### 3.3 Execution & Environment Layer
- **Bash Subsystem**: An embedded Linux utilities environment providing a fully functional `bash` shell, allowing users to run standard shell commands (`ls`, `cd`, `grep`, `git`).
- **Python Runtime Engine**: The embedded Python interpreter. It executes user scripts and hosts the interactive REPL.
- **Conda Environment Handler**: A localized installation of Conda (like Micromamba or Miniforge) designed for the target architecture (e.g., ARM64). It manages isolated Python environments and handles complex binary dependencies.
- **Pip Module**: The standard Python package installer, configured to install packages within user-accessible directories or active conda environments.

## 4. Package Management Design

### 4.1 Pip Integration
- **Mechanism**: The IDE intercepts package installation requests from the UI or executes them directly when typed in the embedded bash terminal.
- **Execution**: Runs pip in the background (`python -m pip install <package>`).
- **Feedback**: Streams output back to the UI to display progress bars or terminal text updates.

### 4.2 Conda/Anaconda Integration
- **Mechanism**: The system bundles a lightweight Conda distribution to conserve space on mobile devices.
- **Environment Management**: Users can create virtual environments (e.g., `conda create -n myenv python=3.10`) directly from the inbuilt bash terminal or via the GUI Package Manager.
- **Binary Compatibility**: Conda resolves and downloads pre-compiled binaries specifically for the mobile device's architecture (e.g., `aarch64` for modern smartphones).

## 5. File System & Storage Design
- **Sandbox Root**: The application maintains a sandboxed root directory acting as the simulated `/home/user/` directory.
- **Virtual File System**: 
  - `~/workspace/`: Stores user-created `.py` scripts and projects.
  - `~/.conda/`: Stores Conda environments, metadata, and downloaded packages.
  - `~/.local/lib/pythonX.Y/site-packages`: Default location for pip installations if a virtual environment is not explicitly active.

## 6. Security & Sandboxing Strategy
- **Process Isolation**: All bash and python processes execute securely under the application's user ID, preventing access to other apps' data.
- **Network Permissions**: Required for fetching packages via `pip` and `conda`.
- **Storage Scoping**: The IDE will utilize Scoped Storage (Android) or the App Sandbox (iOS) to ensure it only reads and modifies its own files unless explicitly granted access to external directories by the user.

## 7. Future Considerations
- **Cloud Synchronization**: Syncing workspaces and virtual environments across devices using Git or proprietary cloud storage.
- **Native Extension Compilation**: Supporting on-device compilation of C/C++ extensions using embedded `gcc`/`clang` for packages that do not provide pre-compiled Conda/Pip binaries for mobile architectures.
