# МОЙ НЕЕБИЧЕСКИЙ ГАЙД ПО ВПН ДЛЯ ДУРАЧКОВ

Material for MkDocs technical documentation. The site includes a staged beginner course, the specialized Remnawave and Termius courses, and an interactive glossary generated from `data/glossary.yml`.

## Run locally

1. Install Python 3.10+.
2. In PowerShell, create and activate a virtual environment: `py -m venv .venv` and `.venv\\Scripts\\activate`.
3. Install pinned dependencies: `python -m pip install -r requirements.txt`.
4. Start the local site with `start.bat`, or run `python scripts/build_glossary.py` followed by `python -m mkdocs serve`.
5. Open https://justicslul.github.io/vpnisticheskaya_shlapa

## Build

Run `python scripts/build_glossary.py` then `python -m mkdocs build --strict`.

## Course

Start with [the course roadmap](docs/course/index.md), then complete [How the Internet works](docs/course/internet/index.md). The Remnawave and Termius courses are separate paths. Lesson completion is saved locally in the browser only.

Add or update glossary entries in `data/glossary.yml`. Markdown can link terms using `[[term:ip]]` or `[[term:routing|Маршрутизация]]`; run the glossary generator before building. Do not add credentials, private keys, subscription URLs, or production secrets to this public repository.

## Publication

The public Wiki is https://justicslul.github.io/vpnisticheskaya_shlapa/. GitHub Actions publishes updates pushed to `main`.
