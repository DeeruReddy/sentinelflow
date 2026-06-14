# SentinelFlow

SentinelFlow is a web dashboard for watching ETL pipeline activity in a simple and visual way. It shows pipeline status, recent anomalies, alerts, remediation actions, and metric trends from one place.

I made this project as a clean front-end version of an ETL monitoring system. The aim is to make pipeline health easier to understand without opening logs, database tables, or command-line tools every time something fails.

The project is intentionally written with technologies that are easy to read and edit:

- HTML
- CSS
- JavaScript
- JSON
- Python

There is no TypeScript, React, Vite, Node setup, or package installation required in this version.

## Why This Project Was Made

In data engineering, ETL pipelines usually run in the background. When something goes wrong, it can be hard to quickly understand:

- which pipeline failed,
- what kind of issue happened,
- whether the issue is critical,
- what action should be taken next,
- and how the pipeline has been performing recently.

SentinelFlow was made to solve that problem in a simple dashboard format. It gives a clear view of the system instead of forcing the user to read raw logs or scattered data.

This project is also useful as a college project because it explains a real-world engineering idea in a way that can be shown visually during a demo.

## What The Project Contains

The site has five main sections.

### Dashboard

The dashboard gives a quick summary of the selected ETL pipeline. It shows:

- current pipeline status,
- number of critical issues,
- latency,
- throughput,
- recent anomalies,
- open alerts,
- and quick action buttons.

### Pipeline Catalog

This page lists all pipelines in the system. It shows each pipeline's:

- name,
- description,
- status,
- last run time,
- success rate,
- and created date.

There is also a search box to filter pipelines by name or description.

### Metrics Explorer

The metrics page shows pipeline performance in chart form. It includes:

- latency,
- throughput,
- error rate,
- records processed,
- and SLA compliance.

The charts are made using plain SVG from JavaScript, so no external chart library is needed.

### Alerts and Anomalies

This page groups alerts and anomaly information. It helps identify what needs attention first.

It includes:

- critical alerts,
- warning alerts,
- open alerts,
- acknowledged alerts,
- anomaly scores,
- detection methods,
- and alert history.

### Auto-Healing Actions

This page shows remediation actions that can be used when a pipeline has a problem.

Examples of actions are:

- retry,
- skip batch,
- reroute,
- throttle,
- fallback.

The page also has a simple action dialog and an audit log section.

## How This Project Is Useful

SentinelFlow is useful because it turns technical pipeline information into an easy-to-read interface.

For a data engineering team, a dashboard like this can help with:

- faster issue detection,
- better pipeline monitoring,
- easier alert tracking,
- quick decision-making,
- and clear communication between technical and non-technical users.

For students, it is useful because it connects front-end development with backend engineering concepts like ETL, monitoring, anomaly detection, alerting, and remediation workflows.

## Tools And Technologies Used

### HTML

HTML is used for the main page structure. The main file is `index.html`.

### CSS

CSS is used for the full visual design of the site. The design is kept in `styles.css`.

### JavaScript

JavaScript is used for routing, rendering pages, handling clicks, opening dialogs, switching tabs, filtering pipelines, and drawing charts.

The JavaScript code is split into smaller files so it is easier to understand.

### JSON

The file `data.json` stores sample data for:

- pipelines,
- alerts,
- anomalies,
- actions,
- and metrics.

This keeps the project simple because the dashboard can run without a database.

### Python

Python is used only to run the local website server. The file `run.py` starts the project at:

```text
http://127.0.0.1:4173/#dashboard
```

## Backend Engineering Explanation

This version does not use a full backend with a database and API server. Instead, it uses a lightweight local backend approach.

The Python file `run.py` starts a local HTTP server. That server gives the browser access to:

- `index.html`,
- `styles.css`,
- JavaScript files,
- and `data.json`.

The browser loads `data.json` using JavaScript. After the data is loaded, the JavaScript files render the dashboard pages.

This means the project behaves like a small front-end application with a simple file-based backend.

In a larger production version, the same idea could be expanded like this:

- `data.json` could be replaced with a real database.
- JavaScript fetch calls could request live data from API endpoints.
- The Python server could be replaced with Flask, FastAPI, Express, or another backend framework.
- Alerts could come from a real monitoring engine.
- Metrics could be stored in a time-series database.
- Authentication could be added for users.

For this project, the file-based approach keeps the system easy to run and easy to explain.

## Clean Architecture Used In This Project

The project is separated into small parts instead of keeping everything in one large file.

This makes it easier to read, edit, debug, and explain.

```text
sentinelflow/
├── index.html
├── styles.css
├── data.json
├── run.py
├── README.md
└── js/
    ├── main.js
    ├── state.js
    ├── components/
    │   ├── cards.js
    │   ├── charts.js
    │   └── layout.js
    ├── pages/
    │   ├── actions.js
    │   ├── alerts.js
    │   ├── dashboard.js
    │   ├── metrics.js
    │   └── pipelines.js
    └── utils/
        └── format.js
```

### `index.html`

This is the entry point of the website. It contains the sidebar, the main content area, and the action dialog.

### `styles.css`

This file contains all styling for the dashboard, cards, buttons, tables, charts, layout, and responsive behavior.

### `data.json`

This file contains sample project data. It acts like a small local database for the dashboard.

### `run.py`

This file starts the local server. It is used so the browser can load JavaScript modules and JSON data correctly.

### `js/main.js`

This file controls the main application flow. It handles:

- route changes,
- page rendering,
- click events,
- dialog opening,
- action creation,
- and tab switching.

### `js/state.js`

This file stores the current application state, such as:

- selected route,
- selected pipeline,
- selected metric tab,
- selected alert tab,
- and loaded JSON data.

### `js/components/`

This folder contains reusable UI pieces, such as:

- cards,
- badges,
- pipeline chips,
- page headers,
- and charts.

### `js/pages/`

This folder contains one file for each page. This keeps the project readable because each page has its own code.

### `js/utils/`

This folder contains small helper functions for formatting text and dates.

## How To Run The Project On MacBook

Open Terminal and go to the project folder:

```bash
cd "/Users/sdreddy/Jain University/College/4th YEAR/8th SEMESTER/project2/sentinelflow"
```

Start the local server:

```bash
python3 run.py
```

You should see a message like:

```text
SentinelFlow is running at http://127.0.0.1:4173/#dashboard
Press Ctrl+C to stop the site.
```

Open this link in your browser:

```text
http://127.0.0.1:4173/#dashboard
```

To stop the server, go back to Terminal and press:

```text
Control + C
```

## How To Upload This Project To GitHub From Terminal

These steps are written from the beginning, assuming you are using a MacBook.

### Step 1: Open Terminal

Open the Terminal app on your Mac.

You can find it by pressing `Command + Space`, typing `Terminal`, and pressing `Enter`.

### Step 2: Go To The Project Folder

Run this command:

```bash
cd "/Users/sdreddy/Jain University/College/4th YEAR/8th SEMESTER/project2/sentinelflow"
```

This moves Terminal into the SentinelFlow project folder.

### Step 3: Check Whether Git Is Installed

Run:

```bash
git --version
```

If Git is installed, Terminal will show a version number.

Example:

```text
git version 2.50.1
```

If Git is not installed, macOS may ask you to install Command Line Tools. Allow it to install, then run the command again.

### Step 4: Set Your Git Name And Email

This is needed because Git stores your name and email with every commit.

Use your own name and GitHub email:

```bash
git config --global user.name "Your Name"
git config --global user.email "your-email@example.com"
```

Example:

```bash
git config --global user.name "Deeraj Reddy"
git config --global user.email "deerajreddy.naga@gmail.com"
```

You only need to do this once on your Mac.

### Step 5: Start Git In The Project Folder

Run:

```bash
git init
```

This creates a hidden `.git` folder. That hidden folder is what allows Git to track your project history.

### Step 6: Check Git Status

Run:

```bash
git status
```

This shows which files are changed, added, or already committed.

### Step 7: Add Files To Git

If you want to add all files at once, use:

```bash
git add .
```

For this project, it is better to add files separately with meaningful commit messages.

Add the entry file, Python runner, and documentation:

```bash
git add index.html run.py README.md
git commit -m "Add project entry file, runner, and documentation"
```

Then add the style and data files:

```bash
git add styles.css data.json
git commit -m "Add dashboard styling and sample monitoring data"
```

Then add the JavaScript folder:

```bash
git add js
git commit -m "Add JavaScript pages, components, and app state"
```

This way, each commit message explains what type of file or folder was uploaded.

### Step 8: Check Commit History

Run:

```bash
git log --oneline
```

This shows your commits in short form.

Example:

```text
abc1234 Add JavaScript pages, components, and app state
def5678 Add dashboard styling and sample monitoring data
ghi9012 Add project entry file, runner, and documentation
```

### Step 9: Create A Repository On GitHub

Go to:

```text
https://github.com
```

Then:

1. Sign in to your GitHub account.
2. Click the `+` icon in the top-right corner.
3. Click `New repository`.
4. Enter the repository name, for example:

```text
sentinelflow
```

5. Choose `Public` or `Private`.
6. Do not select `Add a README file`.
7. Do not select `.gitignore`.
8. Do not select a license.
9. Click `Create repository`.

GitHub will then show a repository URL. It will look like this:

```text
https://github.com/YOUR_USERNAME/sentinelflow.git
```

### Step 10: Connect Local Project To GitHub

In Terminal, run:

```bash
git remote add origin https://github.com/YOUR_USERNAME/sentinelflow.git
```

Replace `YOUR_USERNAME` with your GitHub username.

Example:

```bash
git remote add origin https://github.com/deerajreddy/sentinelflow.git
```

If Git says `remote origin already exists`, use this instead:

```bash
git remote set-url origin https://github.com/YOUR_USERNAME/sentinelflow.git
```

### Step 11: Push The Project

Run:

```bash
git push -u origin main
```

This uploads your committed project files to GitHub.

If GitHub asks for login, use your GitHub username. For the password field, GitHub usually requires a Personal Access Token instead of your normal account password.

### Step 12: Check GitHub

Open your GitHub repository page in the browser.

You should see:

- `README.md`
- `index.html`
- `styles.css`
- `data.json`
- `run.py`
- `js/` folder

You should also see the commit messages in the repository history.

## Good Commit Messages For This Project

Here are clean commit messages you can use when updating this project later:

```text
Update README with project explanation and GitHub upload steps
Update dashboard layout styles
Update sample pipeline monitoring data
Update JavaScript routing and page rendering
Update metrics chart component
Update alerts and actions pages
Fix quick action button text alignment
```

Good commit messages should be short but clear. They should explain what changed, not just say `update files`.

## Current Project Status

The current version includes:

- working dashboard navigation,
- modular JavaScript files,
- clean CSS layout,
- sample ETL monitoring data,
- local Python server,
- pipeline search,
- metric charts,
- alerts and anomalies section,
- remediation actions page,
- and a detailed README for running and uploading the project.

## Future Improvements

Some possible future improvements are:

- connect the dashboard to a real backend API,
- store pipeline data in a database,
- add login and user roles,
- add real-time metric updates,
- add downloadable reports,
- add alert acknowledgement history,
- and deploy the project online.

## Author

Deeraj Reddy
