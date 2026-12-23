import io
from pathlib import Path
from pypdf import PdfReader
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent
PDF_PATH = ROOT / "SMR DuctoCraft Catalogue.pdf"
OUT_BRAND = ROOT / "public" / "images" / "brand"
OUT_HERO = ROOT / "public" / "images" / "hero"
OUT_PRODUCTS = ROOT / "public" / "images" / "products"

for d in (OUT_BRAND, OUT_HERO, OUT_PRODUCTS):
    d.mkdir(parents=True, exist_ok=True)

STUDIO_BG = (13, 13, 13)  # #0D0D0D


def fit_studio_frame(crop: Image.Image, target_size=(720, 540)) -> Image.Image:
    """Place a cropped product image centered on a 4:3 canvas matching its own studio edge tone."""
    rgb = crop.convert("RGB")
    w, h = rgb.size
    samples = [rgb.getpixel((3, 3)), rgb.getpixel((w - 4, 3)), rgb.getpixel((3, h - 4)), rgb.getpixel((w - 4, h - 4))]
    bg = tuple(sum(c[i] for c in samples) // 4 for i in range(3))
    tw, th = target_size
    pad_w = int(tw * 0.90)
    pad_h = int(th * 0.90)
    contained = ImageOps.contain(rgb, (pad_w, pad_h), method=Image.Resampling.LANCZOS)
    canvas = Image.new("RGB", target_size, bg)
    x = (tw - contained.width) // 2
    y = (th - contained.height) // 2
    canvas.paste(contained, (x, y))
    return canvas


def main():
    reader = PdfReader(str(PDF_PATH))

    # 1. Extract transparent logo (Page 1, image 1)
    logo_bytes = reader.pages[0].images[1].data
    logo_img = Image.open(io.BytesIO(logo_bytes)).convert("RGBA")
    logo_img.save(OUT_BRAND / "ductocraft-logo.png", format="PNG", optimize=True)
    print(f"Saved logo: {logo_img.size}")

    # 2. Extract architectural exposed-ductwork hero image (Page 1, image 0, top clean region)
    p1_img = Image.open(io.BytesIO(reader.pages[0].images[0].data)).convert("RGB")
    hero_crop = p1_img.crop((0, 0, p1_img.width, 480))
    hero_crop.save(OUT_HERO / "hero-ductwork.webp", format="WEBP", quality=90)
    print(f"Saved hero-ductwork.webp: {hero_crop.size}")

    # 3. Extract Page 2 (Duct Systems) - 6 cards
    # Gold frame bounds: cols (74..478), (495..899); rows (264..563), (578..877), (892..1227)
    # Trim bottom ~62px on rows 1-2 and ~95px on row 3 to exclude gold divider + label text
    p2_img = Image.open(io.BytesIO(reader.pages[1].images[0].data)).convert("RGB")
    p2_specs = [
        ("tdc-duct.webp", (79, 269, 473, 502)),
        ("round-duct.webp", (500, 269, 894, 502)),
        ("capsule-duct.webp", (79, 583, 473, 816)),
        ("aluminium-duct.webp", (500, 583, 894, 816)),
        ("ss-duct.webp", (79, 897, 473, 1135)),
        ("ms-crca-duct.webp", (500, 897, 894, 1135)),
    ]
    for fname, box in p2_specs:
        framed = fit_studio_frame(p2_img.crop(box))
        framed.save(OUT_PRODUCTS / fname, format="WEBP", quality=90)
        print(f"Saved {fname}")

    # 4. Extract Page 3 (Air Distribution & Kitchen) - 6 cards
    # Gold frame bounds: cols (58..473), (497..911); rows (126..476), (499..852), (875..1225)
    # Trim bottom ~68px inside each frame to exclude label text
    p3_img = Image.open(io.BytesIO(reader.pages[2].images[0].data)).convert("RGB")
    p3_specs = [
        ("damper.webp", (63, 131, 468, 408)),
        ("diffuser.webp", (502, 131, 906, 408)),
        ("louver.webp", (63, 504, 468, 784)),
        ("grilles.webp", (502, 504, 906, 784)),
        ("fire-damper.webp", (63, 880, 468, 1157)),
        ("hood.webp", (502, 880, 906, 1157)),
    ]
    for fname, box in p3_specs:
        framed = fit_studio_frame(p3_img.crop(box))
        framed.save(OUT_PRODUCTS / fname, format="WEBP", quality=90)
        print(f"Saved {fname}")

    # 5. Extract Page 4 (Custom Fabricated HVAC Components) - 6 cards (no labels)
    # Gold frame bounds: cols (64..463), (488..888); rows (132..492), (520..877), (905..1262)
    p4_img = Image.open(io.BytesIO(reader.pages[3].images[0].data)).convert("RGB")
    p4_specs = [
        ("custom-transitions.webp", (69, 137, 458, 487)),
        ("custom-flanged-spools.webp", (493, 137, 883, 487)),
        ("custom-duct-risers.webp", (69, 525, 458, 872)),
        ("custom-spigot-dampers.webp", (493, 525, 883, 872)),
        ("custom-oval-transitions.webp", (69, 910, 458, 1257)),
        ("custom-ms-elbows.webp", (493, 910, 883, 1257)),
    ]
    for fname, box in p4_specs:
        framed = fit_studio_frame(p4_img.crop(box))
        framed.save(OUT_PRODUCTS / fname, format="WEBP", quality=90)
        print(f"Saved {fname}")


if __name__ == "__main__":
    main()
