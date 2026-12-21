# Full Stack Development – Installation and Environment Setup

## Objective

To install and configure the essential technologies required
for full stack web application development.

## Technologies Used

| Technology | Purpose |
|------------|---------|
| Node.js | Backend JavaScript runtime |
| npm | Package management |
| Angular | Frontend framework |
| React | Frontend UI library |
| MongoDB | NoSQL database |
| Git | Version control |
| GitHub | Code hosting and collaboration |
| VS Code | Code editor |

---

## 1. Node.js Installation

Node.js is a JavaScript runtime environment that allows
JavaScript to execute outside the web browser.

### Installation Steps

1. Visit https://nodejs.org/
2. Download a compatible LTS version for Windows.
3. Run the downloaded installer.
4. Follow the installation instructions.
5. Ensure npm is included during installation.
6. Complete the installation.

### Verification

Open Command Prompt and execute:

```bash
node -v
npm -v
```

These commands display the installed versions of Node.js and npm.

---

## 2. Angular Installation

Angular is a TypeScript-based frontend framework used to
develop web applications.

### Prerequisite

Install a compatible version of Node.js and npm.

### Install Angular CLI

```bash
npm install -g @angular/cli
```

### Verify Installation

```bash
ng version
```

### Create an Angular Application

```bash
ng new angular-app
```

### Run the Application

```bash
cd angular-app
ng serve
```

Open the application in the browser:

http://localhost:4200

Official website: https://angular.dev/

Version compatibility: https://angular.dev/reference/versions

---

## 3. React Installation

React is a JavaScript library used to build interactive
user interfaces and reusable UI components.

### Create a React Application Using Vite

```bash
npm create vite@latest react-app -- --template react
```

### Install Dependencies

```bash
cd react-app
npm install
```

### Run the Application

```bash
npm run dev
```

Open the application in the browser using the URL displayed
in the terminal, normally:

http://localhost:5173

### Verify React Installation

```bash
npm list react react-dom
```

Official website: https://react.dev/

Vite documentation: https://vite.dev/guide/

---

## 4. MongoDB Installation

MongoDB is a NoSQL database that stores information
in flexible, document-based structures.

### Installation Steps

1. Visit https://www.mongodb.com/try/download/community
2. Check the supported Windows versions.
3. Download MongoDB Community Server.
4. Run the MSI installer.
5. Select the installation options.
6. Configure MongoDB as a Windows service.
7. Install MongoDB Compass if required.
8. Complete the installation.

### Install MongoDB Shell

Download and install MongoDB Shell separately:

https://www.mongodb.com/try/download/shell

### Verify Installation

```bash
mongosh --version
```

### Connect to MongoDB

```bash
mongosh "mongodb://localhost:27017"
```

### Create a Sample Database

Execute the following commands inside MongoDB Shell:

```javascript
use studentDB
```

### Insert a Document

```javascript
db.students.insertOne({
    name: "Hari",
    department: "CSE"
})
```

### Display the Document

```javascript
db.students.find()
```

---

## 5. Git Installation

Git is a distributed version control system used to
track changes in source code.

### Installation Steps

1. Visit https://git-scm.com/download/win
2. Download Git for Windows.
3. Run the installer.
4. Follow the installation wizard.
5. Complete the installation.

### Verify Installation

```bash
git --version
```

### Configure Git

```bash
git config --global user.name "Hari"
git config --global user.email "your-email@example.com"
```

Replace the example email with your own GitHub commit email.

---

## 6. GitHub Desktop Installation

GitHub Desktop is a graphical application used to manage
Git repositories and collaborate through GitHub.

### Installation Steps

1. Visit https://desktop.github.com/
2. Download GitHub Desktop.
3. Run the installer.
4. Open GitHub Desktop.
5. Sign in to your GitHub account.
6. Create or clone a repository.
7. Commit and publish changes.

---

## 7. Visual Studio Code Installation

Visual Studio Code is a lightweight source code editor
used for software development.

### Installation Steps

1. Visit https://code.visualstudio.com/
2. Download the Windows installer.
3. Run the installation file.
4. Enable the Add to PATH option if available.
5. Complete the installation.
6. Open Visual Studio Code.

### Recommended Extensions

- Angular Language Service
- ESLint
- Prettier
- MongoDB for VS Code
- GitLens

---

## Full Stack Architecture

```mermaid
flowchart TD
    A[User] --> B[Frontend]
    B --> C[Angular or React]
    C --> D[Backend API]
    D --> E[Node.js]
    E --> F[MongoDB Database]
```

---

## Installation Status

- [ ] Node.js
- [ ] npm
- [ ] Angular
- [ ] React
- [ ] MongoDB
- [ ] MongoDB Shell
- [ ] Git
- [ ] GitHub Desktop
- [ ] Visual Studio Code

## Learning Outcomes

- Understand the full stack development environment.
- Learn to install and configure development tools.
- Create and run Angular and React applications.
- Understand basic MongoDB operations.
- Learn Git version control and GitHub repository management.
- Understand the connection between frontend, backend
  and database technologies.

## Conclusion

This setup provides the foundation required to develop
full stack web applications using modern frontend,
backend, database and version control technologies.
