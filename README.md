# SentinelFlow

SentinelFlow is a plain HTML, CSS, JavaScript, JSON, and Python project for monitoring ETL pipeline health.

## Run the site

Open Terminal in this folder and run:

```bash
python3 run.py
```

Then open:

```text
http://127.0.0.1:4173/#dashboard
```

## Project structure

- `index.html` contains the page shell.
- `styles.css` contains the site design.
- `data.json` contains the sample pipeline, alert, action, and metric data.
- `run.py` starts the local website server.
- `js/components/` contains reusable UI pieces.
- `js/pages/` contains one JavaScript file for each site page.
- `js/utils/` contains small formatting helpers.
