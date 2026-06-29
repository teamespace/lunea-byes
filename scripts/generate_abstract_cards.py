#!/usr/bin/env python3
"""Generate AbstractCards floating images for LUNEA skincare.
Each image is cropped to the exact aspect ratio of its card placeholder."""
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

# Each card: output path, generation size, crop ratio, prompt
CARDS = [
    {
        "out": "public/assets/1.png",
        "size": "1024x1536",
        "crop": "13:15",
        "prompt": "A LUNÉA glass dropper serum bottle held delicately between fingers, soft beige linen background, natural window light, gentle botanical shadow, elegant skincare product photography, vertical portrait composition.",
    },
    {
        "out": "public/assets/2.png",
        "size": "1024x1536",
        "crop": "10:13",
        "prompt": "Close-up of a serene woman with glowing skin applying LUNÉA facial cream to her cheek, eyes closed, soft natural light, warm cream tones, vertical portrait beauty photography.",
    },
    {
        "out": "public/assets/3.png",
        "size": "1024x1536",
        "crop": "17:20",
        "prompt": "A LUNÉA white moisturizer jar with the lid off showing rich cream, placed on a stone tray with a small green leaf, warm beige background, soft sunlight, vertical product photography.",
    },
    {
        "out": "public/assets/4.png",
        "size": "1536x1024",
        "crop": "17:13",
        "prompt": "A flatlay of LUNÉA skincare products on warm linen fabric: cleanser tube, toner bottle, serum dropper, and cream jar arranged elegantly, dried flowers, soft natural light, horizontal landscape composition.",
    },
    {
        "out": "public/assets/5.png",
        "size": "1024x1536",
        "crop": "10:12",
        "prompt": "Elegant hands holding a LUNÉA white cleanser tube against a cream linen backdrop, soft sunlight casting gentle shadows, vertical portrait skincare editorial.",
    },
    {
        "out": "public/assets/6.png",
        "size": "1024x1024",
        "crop": "1:1",
        "prompt": "Top-down view of a LUNÉA toner bottle and cotton pad on a marble surface, soft natural light, clean minimal skincare flatlay, square composition.",
    },
    {
        "out": "public/assets/7.png",
        "size": "1024x1024",
        "crop": "18:19",
        "prompt": "A LUNÉA facial serum dropper bottle standing on a ceramic dish next to a small white flower, warm beige background, soft shadows, near-square composition.",
    },
    {
        "out": "public/assets/8.png",
        "size": "1024x1024",
        "crop": "14:15",
        "prompt": "A cozy self-care moment: LUNÉA products, a rolled beige towel, and a sprig of eucalyptus on a wooden surface, warm sunlight, near-square lifestyle photography.",
    },
]


def job(card):
    generate_image(BASE_PROMPT + card["prompt"], card["out"], card["size"], card["crop"])
    return card["out"]


if __name__ == "__main__":
    import argparse

    parser = argparse.ArgumentParser()
    parser.add_argument("--start", type=int, default=1, help="Start card number (1-based)")
    parser.add_argument("--end", type=int, default=8, help="End card number (1-based)")
    args = parser.parse_args()

    if "OPENAI_API_KEY" not in os.environ:
        print("Error: OPENAI_API_KEY not set", file=sys.stderr)
        sys.exit(1)

    selected = [c for c in CARDS if args.start <= int(os.path.basename(c["out"]).replace(".png", "")) <= args.end]

    with ThreadPoolExecutor(max_workers=3) as executor:
        futures = {executor.submit(job, card): card["out"] for card in selected}
        for future in as_completed(futures):
            path = futures[future]
            try:
                future.result()
                print(f"✓ {path}")
            except Exception as e:
                print(f"✗ {path} failed: {e}", file=sys.stderr)
                sys.exit(1)

    print(f"Cards {args.start}-{args.end} generated.")
