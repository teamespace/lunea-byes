#!/usr/bin/env python3
"""
Generate an image using OpenAI GPT-Image 2.
Usage:
  python generate_image.py --prompt "..." --output path/to/image.png --size 1536x1024 [--crop 5:3]
"""
import argparse
import base64
import os
import sys
from io import BytesIO
from pathlib import Path

from openai import OpenAI
from PIL import Image


def parse_size(size_str: str):
    """Parse '1536x1024' into (width, height)."""
    w, h = size_str.lower().split("x")
    return int(w), int(h)


def parse_ratio(ratio_str: str):
    """Parse '5:3' into (5, 3)."""
    a, b = ratio_str.split(":")
    return int(a), int(b)


def center_crop(img: Image.Image, target_w: int, target_h: int) -> Image.Image:
    """Center-crop image to exact target dimensions."""
    w, h = img.size
    # If target is wider than image (relative), crop height; else crop width
    img_ratio = w / h
    target_ratio = target_w / target_h

    if img_ratio > target_ratio:
        # Image is wider -> crop width
        new_w = int(h * target_ratio)
        new_h = h
        left = (w - new_w) // 2
        top = 0
        right = left + new_w
        bottom = new_h
    else:
        # Image is taller -> crop height
        new_w = w
        new_h = int(w / target_ratio)
        left = 0
        top = (h - new_h) // 2
        right = new_w
        bottom = top + new_h

    cropped = img.crop((left, top, right, bottom))
    return cropped.resize((target_w, target_h), Image.LANCZOS)


def generate_image(prompt: str, output_path: str, size: str, crop_ratio: str = None):
    client = OpenAI(
        api_key=os.environ["OPENAI_API_KEY"],
        base_url="https://api.openai.com/v1",
    )

    response = client.images.generate(
        model="gpt-image-2",
        prompt=prompt,
        n=1,
        size=size,
    )

    b64 = response.data[0].b64_json
    img_bytes = base64.b64decode(b64)
    img = Image.open(BytesIO(img_bytes))

    # Convert to RGB if necessary (remove alpha for PNG compatibility)
    if img.mode in ("RGBA", "P"):
        img = img.convert("RGB")

    if crop_ratio:
        ratio_w, ratio_h = parse_ratio(crop_ratio)
        gen_w, gen_h = parse_size(size)
        # Compute largest exact target that fits within generated size
        target_ratio = ratio_w / ratio_h
        gen_ratio = gen_w / gen_h
        if gen_ratio > target_ratio:
            target_h = gen_h
            target_w = int(gen_h * target_ratio)
        else:
            target_w = gen_w
            target_h = int(gen_w / target_ratio)
        img = center_crop(img, target_w, target_h)

    Path(output_path).parent.mkdir(parents=True, exist_ok=True)
    img.save(output_path, "PNG")
    print(f"Saved: {output_path} ({img.size[0]}x{img.size[1]})")


def main():
    parser = argparse.ArgumentParser(description="Generate image with GPT-Image 2")
    parser.add_argument("--prompt", required=True, help="Image prompt")
    parser.add_argument("--output", required=True, help="Output file path")
    parser.add_argument("--size", default="1536x1024", help="Generation size, e.g. 1536x1024")
    parser.add_argument("--crop", default=None, help="Optional crop ratio, e.g. 5:3")
    args = parser.parse_args()

    if "OPENAI_API_KEY" not in os.environ:
        print("Error: OPENAI_API_KEY not set", file=sys.stderr)
        sys.exit(1)

    generate_image(args.prompt, args.output, args.size, args.crop)


if __name__ == "__main__":
    main()
