"""Generate glossary pages and the shared browser data from data/glossary.yml."""
from pathlib import Path
import json
import posixpath
import re
import yaml

ROOT = Path(__file__).resolve().parents[1]
DOCS = ROOT / "docs"
DATA = yaml.safe_load((ROOT / "data/glossary.yml").read_text(encoding="utf-8"))
TERMS = DATA["terms"]

def md(text):
    return str(text).replace("\\", "\\\\").replace("|", "\\|")

glossary = ["# Glossary", "", "Интерактивный справочник терминов. Краткие пояснения помогают сориентироваться; записи не заменяют технические руководства.", ""]
for category in DATA["categories"]:
    glossary += [f"## {category['name']}", ""]
    for slug in category["terms"]:
        term = TERMS[slug]
        glossary.append(f"- [{term['title']}](glossary/{slug}.md) — {term['simple']}")
    glossary.append("")
(DOCS / "glossary.md").write_text("\n".join(glossary), encoding="utf-8")

pages = DOCS / "glossary"
pages.mkdir(exist_ok=True)
for slug, term in TERMS.items():
    links = "\n".join(f"- [{link['label']}]({link['url']}){{ target=_blank rel=noopener }}" for link in term.get("links", [])) or "- Внешние ссылки пока не добавлены."
    related = ", ".join(f"[{TERMS[item]['title']}]({item}.md)" for item in term.get("related", [])) or "Пока нет."
    body = f"""# {term['title']}

!!! info \"Краткая справка\"
    Определения помогают понять термин и не являются полноценным техническим руководством.

## Простое объяснение

{term['simple']}

## Техническое объяснение

{term['technical']}

## Пример использования

{term['example']}

## Связанные понятия

{related}

## Официальная документация и внешние ресурсы

{links}
"""
    (pages / f"{slug}.md").write_text(body, encoding="utf-8")

payload = {"categories": DATA["categories"], "terms": TERMS}
(DOCS / "assets" / "glossary.json").write_text(json.dumps(payload, ensure_ascii=False), encoding="utf-8")

# Explicit inline syntax: [[term:IP]]; leave normal Markdown untouched.
pattern = re.compile(r"\[\[term:([a-z0-9_-]+)(?:\|([^\]]+))?\]\]", re.IGNORECASE)
for path in DOCS.rglob("*.md"):
    if path.parent == pages or path.name == "glossary.md":
        continue
    original = path.read_text(encoding="utf-8")
    def replace(match):
        slug = match.group(1).lower()
        term = TERMS.get(slug)
        if not term:
            raise ValueError(f"Unknown glossary term {slug!r} in {path}")
        label = match.group(2) or term["title"]
        depth = len(path.relative_to(DOCS).parent.parts)
        relative = "../" * depth + f"glossary/{slug}/"
        return f'<a class="glossary-term" href="{relative}" data-glossary="{slug}">{md(label)}</a>'
    rendered = pattern.sub(replace, original)
    if rendered != original:
        path.write_text(rendered, encoding="utf-8")

print(f"Generated glossary index and {len(TERMS)} term pages from data/glossary.yml")
