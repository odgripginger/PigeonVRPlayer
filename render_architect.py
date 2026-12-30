"""Refresh the static guide from the exact plain text used by the Quest app."""
from html import escape
from pathlib import Path

folder = Path(__file__).resolve().parent / "PigeonVRPlayer"
page = folder / "architect.html"
blocks = (folder / "architect.txt").read_text(encoding="utf-8").strip().split("\n\n")
sections = {
    "Design a PigeonVR theater": "brief",
    "Compose the view from the seat": "seat",
    "Build depth in layers": "depth",
    "Finish materials and lighting": "lighting",
    "Place spatial speakers": "speakers",
    "Add soundtrack effects": "effects",
    "Export a portable GLB": "export",
    "Validate audio routing": "audio-checks",
    "Inspect and deliver": "checks",
}
assert [b for b in blocks if b in sections] == list(sections)
content = []
for block in blocks:
    if block in sections:
        if content:
            content.append("</section>")
        content.append(f'<section id="{sections[block]}">\n  <h2>{escape(block)}</h2>')
    elif block.startswith("    "):
        content.append(f"  <pre><code>{escape(block)}</code></pre>")
    else:
        content.append(f"  <p>{escape(block)}</p>")
content.append("</section>")
before, rest = page.read_text(encoding="utf-8").split("<!-- prompt start -->")
_, after = rest.split("<!-- prompt end -->")
page.write_text("\n".join([before + "<!-- prompt start -->", *content,
                           "<!-- prompt end -->" + after]), encoding="utf-8", newline="\n")
