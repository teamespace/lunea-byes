#!/usr/bin/env python3
"""Generate CTA background image for LUNEA skincare."""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from generate_image import generate_image

BASE_PROMPT = (
    "Follow LUNÉA skincare visual direction: clean, natural, elegant, timeless. "
    "Warm cream and soft beige color palette, soft natural sunlight with gentle shadows, "
    "minimalist white skincare packaging with 'LUNÉA' wordmark, botanical accents, "
    "marble/linen/textured surfaces, self-care ritual mood. No harsh colors. "
    "Photorealistic, high-end beauty editorial style. "
)

CTA_PROMPT = (
    BASE_PROMPT
    + "A wide cinematic hero/background image for a skincare brand CTA section. "
    "Serene and atmospheric: soft focus on a woman's hands gently holding a LUNÉA white serum bottle, "
    "or a minimal product flatlay on warm linen with soft dappled sunlight. "
    "Plenty of calm negative space, slightly darker/muted tones on the sides so white headline text "
    "('Ready to Transform Your Skin?') will remain readable. No text overlays in the image. "
    "Luxury skincare editorial photography, 3:2 landscape composition."
)

OUTPUT = "public/assets/cta/cta-bg.png"

if __name__ == "__main__":
    if "OPENAI_API_KEY" not in os.environ:
        print("Error: OPENAI_API_KEY not set", file=sys.stderr)
        sys.exit(1)
    generate_image(CTA_PROMPT, OUTPUT, "1536x1024")
    print(f"CTA background saved to {OUTPUT}")
