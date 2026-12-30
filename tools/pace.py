"""Check an episode's pacing against the targets in series/audience.md.
Usage: python tools/pace.py <episode: latest|001|folder-name>
Reads episodes/<id>/data/lines.json (voice.py writes it, then runs this check itself).
Targets only warn; the hard limit is still 60 s.
"""
import sys
from common import find_episode, load_json

CARD = 2.4       # vote card (Main.tsx)
HOOK_END = 2.5   # Baba's hook line is finished
STORY_START = 4.0  # the narrator (book world) begins
SCENE_MAX = 5.0  # longest single story scene
TOTAL_MIN, TOTAL_MAX, HARD_MAX = 30, 45, 60  # including the vote card

def pace(data):
    """Return (summary, warnings) for a lines.json dict."""
    lines = data["lines"]; total = data["duration"] + CARD
    summary = [f"total {total:.1f}s"]; warn = []
    if total > HARD_MAX: warn.append(f"total {total:.1f}s is over the {HARD_MAX}s limit for the show: trim the script")
    elif total > TOTAL_MAX: warn.append(f"total {total:.1f}s, target {TOTAL_MIN}-{TOTAL_MAX}s: cut a scene or shorten lines")
    elif total < TOTAL_MIN: warn.append(f"total {total:.1f}s, target {TOTAL_MIN}-{TOTAL_MAX}s: there is room for more story")
    hook = lines[0]["end"]; summary.append(f"hook ends {hook:.1f}s")
    if hook > HOOK_END: warn.append(f"hook ends at {hook:.1f}s, target {HOOK_END}s: about 7 words")
    nar = [i for i, l in enumerate(lines) if l["who"] == "narrator"]
    if nar:
        story = lines[nar[0]]["start"]; summary.append(f"story starts {story:.1f}s")
        if story > STORY_START: warn.append(f"story starts at {story:.1f}s, target {STORY_START}s: shorten the opening")
        for i in nar:
            d = lines[i]["end"] - lines[i]["start"]
            if d > SCENE_MAX: warn.append(f"scene '{lines[i].get('scene')}' lasts {d:.1f}s, target {SCENE_MAX}s: shorten the line")
    return ", ".join(summary), warn

def report(data):
    summary, warn = pace(data)
    print(f"Pacing: {summary}")
    for w in warn: print(f"  WARNING: {w}")
    if not warn: print("  all pacing targets met")

if __name__ == "__main__":
    if len(sys.argv) < 2: sys.exit(__doc__)
    report(load_json(find_episode(sys.argv[1]) / "data" / "lines.json"))
