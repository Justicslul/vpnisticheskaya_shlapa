@echo off
cd /d "%~dp0"
if not exist .venv\Scripts\python.exe (
  py -m venv .venv || exit /b 1
  .venv\Scripts\python.exe -m pip install -r requirements.txt || exit /b 1
)
.venv\Scripts\python.exe scripts\build_glossary.py || exit /b 1
start "NETWORK LAB MkDocs" /min cmd /c "cd /d "%~dp0" ^&^& .venv\Scripts\python.exe -m mkdocs serve --dev-addr 127.0.0.1:8000"
echo NETWORK LAB starting at http://127.0.0.1:8000
