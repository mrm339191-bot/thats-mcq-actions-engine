#!/usr/bin/env python3
"""
Generates a natural-sounding Medical English lecture audio podcast (.mp3)
using neural voices (two-host USMLE / clinical board-review dialogue).
"""
import asyncio
import json
import os
import sys
import tempfile
import edge_tts

VOICE_HOST_A = "en-US-AvaMultilingualNeural"
VOICE_HOST_B = "en-US-AndrewMultilingualNeural"


async def synthesize_segment(text: str, voice: str, rate: str, out_file: str) -> None:
    communicate = edge_tts.Communicate(text=text, voice=voice, rate=rate)
    await communicate.save(out_file)


async def build_podcast(payload_path: str, output_path: str) -> None:
    with open(payload_path, "r", encoding="utf-8") as f:
        payload = json.load(f)

    segments = payload.get("segments") or []
    rate = str(payload.get("rate") or "+4%")
    if not segments and payload.get("script_text"):
        segments = [{"speaker": "A", "text": str(payload["script_text"])}]

    if not segments:
        raise ValueError("No podcast segments provided")

    with tempfile.TemporaryDirectory() as tmpdir:
        mp3_parts = []
        for idx, seg in enumerate(segments[:40]):
            text = str(seg.get("text") or "").strip()
            if not text:
                continue
            speaker = str(seg.get("speaker") or ("A" if idx % 2 == 0 else "B")).upper()
            voice = str(seg.get("voice") or (VOICE_HOST_A if speaker == "A" else VOICE_HOST_B))
            part_path = os.path.join(tmpdir, f"part_{idx:03d}.mp3")
            await synthesize_segment(text, voice, rate, part_path)
            if os.path.exists(part_path) and os.path.getsize(part_path) > 0:
                mp3_parts.append(part_path)

        if not mp3_parts:
            raise RuntimeError("TTS engine produced no audio segments")

        with open(output_path, "wb") as out_f:
            for part in mp3_parts:
                with open(part, "rb") as in_f:
                    out_f.write(in_f.read())


if __name__ == "__main__":
    if len(sys.argv) < 3:
        print("Usage: generate_podcast.py <payload.json> <output.mp3>", file=sys.stderr)
        sys.exit(1)
    asyncio.run(build_podcast(sys.argv[1], sys.argv[2]))
