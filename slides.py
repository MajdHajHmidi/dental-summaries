"""
slides.py: يستخرج صور المحاضرة من ملف PDF ويجهّز نسخة مرقّمة لنوت بوك.

الاستخدام:
    python slides.py "لثة 3.pdf" --out "contents/اللثة/د.خطاب"
    python slides.py "PDFs" --out contents        (فولدر كامل بنفس ترتيب الفولدرات)

الناتج لكل محاضرة:
  1) contents/.../لثة 3/   فيه الصور المستخرجة (3_1.jpg, 3_2.jpg ...) وملف slides.json
       الرقم الأول = رقم صفحة الـ PDF (أول صفحة بالملف = 1)
  2) numbered/لثة 3.pdf    نفس المحاضرة وعلى كل صفحة ترقيم صغير P1, P2, ...
       ارفع هذه النسخة لنوت بوك (مو الأصلية) حتى يطابق رقم الصفحة عنده رقمها هنا.

بعدها احفظ صفحة Gemini باسم index.html داخل فولدر المحاضرة.

أوضاع الاستخراج:
  --mode images   (الافتراضي) الصور المدمجة داخل الـ PDF فقط، بحجمها الأصلي تقريبا
  --mode pages    تحويل كل صفحة كاملة إلى صورة (للشرائح اللي رسوماتها وأسهمها مرسومة كشكل وليست صورة)
خيارات أخرى: --name  --min-px  --min-pt  --max-width  --quality  --width  --no-numbered  --numbered-dir
"""
import argparse, json, os, sys
from collections import Counter

try:
    import pymupdf as fitz
except ImportError:  # نسخ قديمة
    import fitz


# ---------- نسخة مرقّمة لنوت بوك ----------
def stamp_pdf(pdf, out_path):
    doc = fitz.open(pdf)
    skipped = 0
    for i, page in enumerate(doc, start=1):
        if page.rotation:
            skipped += 1
            continue
        r = page.rect
        fs = max(11, r.height * 0.024)
        label = f"P{i}"
        w = fitz.get_text_length(label, fontname="helv", fontsize=fs)
        box = fitz.Rect(r.x1 - w - 16, r.y1 - fs - 12, r.x1 - 4, r.y1 - 4)
        page.draw_rect(box, color=None, fill=(1, 1, 1), overlay=True)
        page.insert_text((box.x0 + 6, box.y1 - 6), label, fontsize=fs, fontname="helv",
                         color=(0, 0, 0), overlay=True)
    os.makedirs(os.path.dirname(out_path) or ".", exist_ok=True)
    doc.save(out_path, garbage=3, deflate=True)
    if skipped:
        print(f"  تنبيه: {skipped} صفحة مُدوّرة ما انرقمت")


# ---------- استخراج الصور المدمجة ----------
def save_xref(doc, xref, path_noext, max_w, quality):
    """يحفظ صورة من الـ PDF ويرجع (اسم الملف، العرض، الارتفاع) أو None."""
    info = doc.extract_image(xref)
    if not info:
        return None
    smask = info.get("smask", 0)
    ext = (info.get("ext") or "").lower()
    # مسار سريع: JPEG عادي بدون شفافية ولا CMYK، يُحفظ كما هو بدون إعادة ضغط
    if ext in ("jpeg", "jpg") and not smask and info.get("colorspace") in (1, 3) and info["width"] <= max_w:
        with open(path_noext + ".jpg", "wb") as f:
            f.write(info["image"])
        return os.path.basename(path_noext) + ".jpg", info["width"], info["height"]
    pix = fitz.Pixmap(doc, xref)
    if smask:
        try:
            pix = fitz.Pixmap(pix, fitz.Pixmap(doc, smask))  # يضيف الشفافية
        except Exception:
            pix = fitz.Pixmap(fitz.csRGB, pix) if pix.n - pix.alpha >= 4 else pix
    elif pix.n - pix.alpha >= 4:
        pix = fitz.Pixmap(fitz.csRGB, pix)
    while pix.width > max_w:
        pix.shrink(1)
    if pix.alpha:
        name = os.path.basename(path_noext) + ".png"
        pix.save(path_noext + ".png")
    else:
        name = os.path.basename(path_noext) + ".jpg"
        pix.save(path_noext + ".jpg", jpg_quality=quality)
    return name, pix.width, pix.height


def extract_images(pdf, out_dir, a):
    doc = fitz.open(pdf)
    n_pages = len(doc)
    pages_of = Counter()
    for page in doc:
        for x in {im[0] for im in page.get_images(full=True)}:
            pages_of[x] += 1
    repeat_limit = max(3, int(n_pages * 0.3))  # صورة تتكرر بهالكثرة = شعار أو خلفية
    items, no_img_pages = [], []
    for pno, page in enumerate(doc, start=1):
        try:
            infos = page.get_image_info(xrefs=True)
        except Exception:
            infos = []
        cand, seen = [], set()
        for inf in infos:
            xref = inf.get("xref", 0)
            if not xref or xref in seen:
                continue
            x0, y0, x1, y1 = inf["bbox"]
            w_pt, h_pt = x1 - x0, y1 - y0
            wpx, hpx = inf.get("width", 0), inf.get("height", 0)
            if w_pt < a.min_pt or h_pt < a.min_pt or wpx < a.min_px or hpx < a.min_px:
                continue  # أيقونات وزخارف صغيرة
            if max(wpx, hpx) / max(1, min(wpx, hpx)) > 8:
                continue  # شرائط رفيعة
            if pages_of[xref] >= repeat_limit:
                continue
            seen.add(xref)
            cand.append((round(y0 / 10), x0, xref))
        cand.sort()
        k = 0
        for _, _, xref in cand:
            try:
                res = save_xref(doc, xref, os.path.join(out_dir, f"{pno}_{k + 1}"), a.max_width, a.quality)
            except Exception as e:
                print(f"  تعذر استخراج صورة من صفحة {pno}: {e}")
                continue
            if res:
                k += 1
                items.append({"file": res[0], "page": pno, "w": res[1], "h": res[2]})
        if k == 0:
            no_img_pages.append(pno)
    return n_pages, items, no_img_pages


# ---------- تحويل الصفحات كاملة إلى صور ----------
def render_pages(pdf, out_dir, a):
    doc = fitz.open(pdf)
    items = []
    for i, page in enumerate(doc, start=1):
        zoom = a.width / page.rect.width
        pix = page.get_pixmap(matrix=fitz.Matrix(zoom, zoom), alpha=False)
        pix.save(os.path.join(out_dir, f"{i}.jpg"), jpg_quality=a.quality)
        items.append({"file": f"{i}.jpg", "page": i, "w": pix.width, "h": pix.height})
    return len(doc), items, []


def process(pdf, rel, a):
    name = a.name or os.path.splitext(os.path.basename(pdf))[0]
    out_dir = os.path.normpath(os.path.join(a.out, rel, name))
    os.makedirs(out_dir, exist_ok=True)
    worker = render_pages if a.mode == "pages" else extract_images
    n_pages, items, no_img = worker(pdf, out_dir, a)
    with open(os.path.join(out_dir, "slides.json"), "w", encoding="utf-8") as f:
        json.dump({"mode": a.mode, "count": n_pages, "images": items}, f, ensure_ascii=False)
    size = sum(os.path.getsize(os.path.join(out_dir, x)) for x in os.listdir(out_dir)) / 1024 / 1024
    print(f"تم: {out_dir}  ({len(items)} صورة من {n_pages} صفحة، {size:.1f} MB)")
    if a.mode == "images" and no_img:
        shown = ", ".join(map(str, no_img[:25])) + (" ..." if len(no_img) > 25 else "")
        print(f"  صفحات بدون صور مدمجة: {shown}")
        if not items:
            print("  ما لقيت أي صورة مدمجة. جرّب: --mode pages")
    if not a.no_numbered:
        num_path = os.path.join(a.numbered_dir, rel, name + ".pdf")
        stamp_pdf(pdf, os.path.normpath(num_path))
        print(f"  النسخة المرقّمة لنوت بوك: {os.path.normpath(num_path)}")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("paths", nargs="+", help="ملفات PDF أو فولدرات")
    ap.add_argument("--out", default=".", help="الفولدر اللي بينشأ فيه فولدر المحاضرة (الافتراضي: الحالي)")
    ap.add_argument("--name", help="اسم فولدر المحاضرة (لملف PDF واحد فقط)")
    ap.add_argument("--mode", choices=["images", "pages"], default="images")
    ap.add_argument("--min-px", type=int, default=120, help="أصغر بُعد للصورة بالبكسل (الافتراضي 120)")
    ap.add_argument("--min-pt", type=float, default=50, help="أصغر حجم معروض على الصفحة (الافتراضي 50)")
    ap.add_argument("--max-width", type=int, default=1400, help="أقصى عرض للصورة المستخرجة (الافتراضي 1400)")
    ap.add_argument("--width", type=int, default=1200, help="عرض صورة الصفحة بوضع pages (الافتراضي 1200)")
    ap.add_argument("--quality", type=int, default=80, help="جودة JPEG (الافتراضي 80)")
    ap.add_argument("--numbered-dir", default="numbered", help="فولدر النسخ المرقّمة (الافتراضي numbered)")
    ap.add_argument("--no-numbered", action="store_true", help="لا تنشئ نسخة مرقّمة")
    a = ap.parse_args()

    jobs = []
    for p in a.paths:
        if os.path.isdir(p):
            for root, _, files in os.walk(p):
                for f in sorted(files):
                    if f.lower().endswith(".pdf"):
                        jobs.append((os.path.join(root, f), os.path.relpath(root, p)))
        elif p.lower().endswith(".pdf"):
            jobs.append((p, "."))
        else:
            print("تجاهل:", p)
    if not jobs:
        sys.exit("ما لقيت ملفات PDF")
    if a.name and len(jobs) != 1:
        sys.exit("--name بيشتغل مع ملف PDF واحد فقط")
    for pdf, rel in jobs:
        process(pdf, rel, a)


if __name__ == "__main__":
    main()
