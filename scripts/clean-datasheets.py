# Removes the draft catalogue's page-number placeholders from the website copies
# of the datasheets in public/datasheets. Run it after scripts/sync-datasheets.mjs:
#
#   python scripts/clean-datasheets.py            (needs: pip install pymupdf)
#
# It removes only text, never drawings or images:
#   - the footer "Page ???"
#   - "Pages ??-??" captions beside the overview pictures
#   - the "?" cells of a table's "Page" column, and that column's heading
# Missing spec figures ("?" in other columns) are left alone: they need real
# values from BiS. The untouched sources stay in "PDFS NEW/BiS PDFs".

import pathlib
import sys

import pymupdf

root = pathlib.Path(__file__).resolve().parent.parent
folder = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else root / "public" / "datasheets"


PLACEHOLDERS = {"Page", "Pages", "???", "??-??", "?"}


def shrink(r, d=0.6):
    """Keep redactions inside the placeholder so neighbouring text survives."""
    return pymupdf.Rect(r.x0 + d, r.y0 + d, r.x1 - d, r.y1 - d)


def page_column_cells(page):
    """'?' cells under a 'Page' table heading, plus the heading itself."""
    words = page.get_text("words")  # x0, y0, x1, y1, word, block, line, word_no
    found = []
    for w in words:
        if w[4] != "Page":
            continue
        # A column heading has "?" cells below it, centred on the same x.
        cx = (w[0] + w[2]) / 2
        cells = [
            v for v in words
            if v[4] == "?" and v[1] > w[3] and abs((v[0] + v[2]) / 2 - cx) < 8
        ]
        # The footer "Page ???" also contains "Page"; a heading needs a column.
        if len(cells) >= 2:
            found.append(pymupdf.Rect(w[:4]))
            found += [pymupdf.Rect(v[:4]) for v in cells]
    return found


def clean(path):
    doc = pymupdf.open(path)
    removed = 0
    for page in doc:
        rects = page.search_for("Page ???") + page.search_for("Pages ??-??")
        rects += page_column_cells(page)
        # Skip a placeholder that overlaps real text (a draft layout clash), so
        # removing it can never bite into a neighbouring word.
        others = [pymupdf.Rect(w[:4]) for w in page.get_text("words") if w[4] not in PLACEHOLDERS]
        rects = [r for r in rects if not any(shrink(r).intersects(o) for o in others)]
        for r in rects:
            page.add_redact_annot(shrink(r), fill=False)
        if rects:
            page.apply_redactions(
                images=pymupdf.PDF_REDACT_IMAGE_NONE,
                graphics=pymupdf.PDF_REDACT_LINE_ART_NONE,
                text=pymupdf.PDF_REDACT_TEXT_REMOVE,
            )
            removed += len(rects)
    if removed:
        tmp = path.with_suffix(".tmp.pdf")
        doc.save(tmp, garbage=3, deflate=True)
        doc.close()
        tmp.replace(path)
    else:
        doc.close()
    return removed


if __name__ == "__main__":
    total = changed = 0
    for pdf in sorted(folder.glob("*.pdf")):
        n = clean(pdf)
        if n:
            changed += 1
            total += n
            print(f"{pdf.name}: {n} placeholder(s) removed")
    print(f"{changed} file(s) cleaned, {total} placeholder(s) removed")
