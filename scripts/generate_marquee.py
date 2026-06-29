#!/usr/bin/env python3
"""Generate AboutAnimation marquee images for LUNEA skincare."""
import os
import sys
from concurrent.futures import ThreadPoolExecutor, as_completed

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from generate_image import generate_image

BASE_PROMPT = (
    "Follow LUNÉA skincare visual direction: clean, natural, elegant, timeless. "
    "Warm cream and soft beige color palette, soft natural sunlight with gentle shadows, "
    "minimalist white skincare packaging with 'LUNÉA' wordmark, botanical accents, "
    "marble/linen/textured surfaces, self-care ritual mood. No harsh colors. "
    "Photorealistic, high-end beauty editorial style. "
)

MARQUEE_PROMPTS = [
    "Close-up of a LUNÉA glass dropper serum bottle with a single golden drop falling, soft beige background, natural window light, elegant minimal skincare product photography.",
    "A neat lineup of three LUNÉA skincare products on a polished marble tray: tube, dropper bottle, and jar, warm morning sunlight, clean minimal arrangement.",
    "Side profile of a serene woman with glowing healthy skin gently applying LUNÉA facial cream to her cheek, eyes closed, soft natural light, warm cream tones.",
    "Top-down view of an open LUNÉA white cream jar with rich moisturizer inside, a small green botanical leaf beside it, linen texture background, soft shadows.",
    "Elegant hands holding a LUNÉA white cleanser tube against a cream linen backdrop, soft sunlight, minimal luxury skincare editorial.",
    "Minimal flatlay of LUNÉA skincare products on folded beige linen fabric, dried flowers, warm natural light, clean timeless aesthetic.",
    "Close-up beauty portrait of a woman with radiant dewy skin and closed eyes bathed in soft natural sunlight, warm beige tones, no products in frame, serene self-care mood.",
    "A single LUNÉA white toner bottle standing on a marble surface with soft dappled shadows, clean minimal product photography, warm cream background.",
    "Natural skincare ingredients scene: aloe leaf, green tea sprig, and a LUNÉA dropper bottle on a ceramic dish, warm earthy tones, soft focus background.",
    "A cozy self-care moment: LUNÉA products on a wooden bedside table next to an open book and a cup of herbal tea, warm sunlight, lifestyle skincare photography.",
]

OUTPUT_DIR = "public/assets/about"


def job(idx: int, prompt: str):
    output_path = os.path.join(OUTPUT_DIR, f"marquee-{idx}.png")
    generate_image(BASE_PROMPT + prompt, output_path, "1536x1024", "5:3")
    return output_path


if __name__ == "__main__":
    if "OPENAI_API_KEY" not in os.environ:
        print("Error: OPENAI_API_KEY not set", file=sys.stderr)
        sys.exit(1)

    os.makedirs(OUTPUT_DIR, exist_ok=True)

    with ThreadPoolExecutor(max_workers=3) as executor:
        futures = {executor.submit(job, i + 1, p): i + 1 for i, p in enumerate(MARQUEE_PROMPTS)}
        for future in as_completed(futures):
            idx = futures[future]
            try:
                path = future.result()
                print(f"✓ Marquee {idx}: {path}")
            except Exception as e:
                print(f"✗ Marquee {idx} failed: {e}", file=sys.stderr)
                sys.exit(1)

    print("All marquee images generated.")
