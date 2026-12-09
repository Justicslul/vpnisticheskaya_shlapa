# NETWORK LAB

Material for MkDocs technical documentation demo. Existing architecture is retained; glossary pages and interactive data are generated from the single source `data/glossary.yml`.

## Run

1. Install Python 3.10+.
2. In PowerShell, run `py -m venv .venv` then `.venv\\Scripts\\activate`.
3. Run `python -m pip install -r requirements.txt`.
4. Double-click `start.bat`, or run `python scripts/build_glossary.py` followed by `python -m mkdocs serve`.
5. Open http://127.0.0.1:8000. `stop.bat` stops the server on port 8000.

## Build

Run `python scripts/build_glossary.py` then `python -m mkdocs build --strict`.

Add or edit definitions in `data/glossary.yml`. Link a term in any Markdown page using `[[term:ip]]` (slug is case-insensitive). The generator replaces this component with an interactive internal link. Ordinary Markdown links are unchanged; external HTTP(S) links open in a new tab.

Dependencies are pinned in requirements.txt. Theme, search, syntax highlighting and Mermaid remain configured in MkDocs.
