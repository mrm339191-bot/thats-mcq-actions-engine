#!/usr/bin/env python3
"""
Generates a ready-to-import Anki (.apkg) English medical flashcard deck using genanki.
Supports Front/Back High-Yield Clinical Cards + Pearls + Mnemonics + Organ Tags.
"""
import hashlib
import html
import json
import sys
import genanki


MEDICAL_MODEL_CSS = """
.card {
  font-family: "Inter", "IBM Plex Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  font-size: 19px;
  line-height: 1.58;
  color: #0F172A;
  background-color: #F8FAFC;
  padding: 20px;
  direction: ltr;
  text-align: left;
}
.deck-header {
  background: #0B1F3A;
  color: #FACC15;
  font-size: 13px;
  font-weight: 800;
  padding: 7px 14px;
  border-radius: 10px 10px 0 0;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}
.card-box {
  background: #FFFFFF;
  border: 1.5px solid #CBD5E1;
  border-radius: 0 0 14px 14px;
  padding: 20px;
  box-shadow: 0 4px 14px rgba(15, 23, 42, 0.06);
}
.front-q {
  font-size: 20px;
  font-weight: 800;
  color: #0B1F3A;
}
.back-a {
  font-size: 19.5px;
  font-weight: 800;
  color: #047857;
  margin-bottom: 12px;
}
.extra-box {
  margin-top: 12px;
  padding: 12px 14px;
  background: #EFF6FF;
  border-left: 4px solid #0E4D8A;
  border-radius: 8px;
  font-size: 15.5px;
  color: #1E293B;
}
.mnemonic-box {
  margin-top: 10px;
  padding: 10px 14px;
  background: #FFFBEB;
  border: 1px solid #FDE68A;
  border-radius: 8px;
  font-size: 15px;
  color: #92400E;
  font-weight: 700;
}
"""


def stable_id(name: str) -> int:
    digest = hashlib.sha256(name.encode("utf-8")).hexdigest()
    return 1000000000 + (int(digest[:8], 16) % 1000000000)


def build_apkg(payload_path: str, output_path: str) -> None:
    with open(payload_path, "r", encoding="utf-8") as f:
        payload = json.load(f)

    deck_title = str(payload.get("deck_title") or "Thats MCQ High-Yield Medical Deck").strip()
    cards = payload.get("cards") or []
    if not cards:
        raise ValueError("No flashcards provided in payload")

    model = genanki.Model(
        stable_id("thats-mcq-medical-high-yield-model-v3-en"),
        "Thats MCQ High-Yield Medical Card (EN)",
        fields=[
            {"name": "Front"},
            {"name": "Back"},
            {"name": "Explanation"},
            {"name": "Mnemonic"},
            {"name": "Topic"},
        ],
        templates=[
            {
                "name": "High-Yield Clinical Card",
                "qfmt": """
                <div class="deck-header">THAT'S MCQ MEDICAL • {{Topic}}</div>
                <div class="card-box">
                  <div class="front-q">{{Front}}</div>
                </div>
                """,
                "afmt": """
                <div class="deck-header">THAT'S MCQ MEDICAL • {{Topic}}</div>
                <div class="card-box">
                  <div class="front-q">{{Front}}</div>
                  <hr id="answer" style="margin:16px 0;border:none;border-top:1.5px dashed #CBD5E1;" />
                  <div class="back-a">{{Back}}</div>
                  {{#Explanation}}<div class="extra-box">{{Explanation}}</div>{{/Explanation}}
                  {{#Mnemonic}}<div class="mnemonic-box">Pearl / Mnemonic: {{Mnemonic}}</div>{{/Mnemonic}}
                </div>
                """,
            }
        ],
        css=MEDICAL_MODEL_CSS,
    )

    deck = genanki.Deck(stable_id(f"deck:{deck_title}"), deck_title)

    for idx, card in enumerate(cards):
        front = html.escape(str(card.get("front") or "").strip()).replace("\n", "<br/>")
        back = html.escape(str(card.get("back") or "").strip()).replace("\n", "<br/>")
        if not front or not back:
            continue
        explanation = html.escape(str(card.get("explanation") or card.get("pearl") or "").strip()).replace("\n", "<br/>")
        mnemonic = html.escape(str(card.get("mnemonic") or "").strip()).replace("\n", "<br/>")
        topic = html.escape(str(card.get("topic") or deck_title).strip())
        raw_tags = card.get("tags") or []
        clean_tags = [
            str(t).strip().replace(" ", "_")
            for t in raw_tags
            if str(t).strip()
        ][:6] or ["ThatsMCQ", "HighYield"]
        guid = genanki.guid_for(deck_title, str(idx), front[:80])
        note = genanki.Note(
            model=model,
            fields=[front, back, explanation, mnemonic, topic],
            tags=clean_tags,
            guid=guid,
        )
        deck.add_note(note)

    package = genanki.Package(deck)
    package.write_to_file(output_path)


if __name__ == "__main__":
    if len(sys.argv) < 3:
        print("Usage: generate_anki.py <payload.json> <output.apkg>", file=sys.stderr)
        sys.exit(1)
    build_apkg(sys.argv[1], sys.argv[2])
