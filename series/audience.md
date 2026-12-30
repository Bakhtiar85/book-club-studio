# What the audience data says (and the rules we took from it)

Read before writing, drawing or packaging an episode. The rules come from YouTube Studio's report on the first book's Shorts, checked against our own episodes. This repo is public: keep view counts, retention and other Studio numbers out of this file.

What it showed: most viewers swipe away early, almost all are new to the show, parts are often seen out of order, and people watch well under half of a 52–60 s Short. **The sample is small**, so these are hints, not proof. Compare again after about 6 Shorts made with the rules below.

## Rules from the next book on
| Area | Rule |
|---|---|
| Hook | Baba's first line is about 7 words and finished by 2.5 s: a question, a shock or a feeling. (Episode 001's hook ran to 4.3 s and its story began at 7.1 s.) |
| Story start | The book world is on screen by 4 s |
| Length | 30–45 s including the vote card; 60 s is the hard limit |
| Stands alone | The first narrator line says who the hero is and what they want or just lost, so a newcomer can follow. No "last time…" |
| Scenes | 3–5 narrator scenes, each at most 5 s, with a visible change (reveal, camera move, light shift) about every 3 s |
| Mood | Build each part around one emotional beat. Warm, moody light for feelings; brighter and sharper for action and twists |
| Ending | The last spoken line asks viewers the episode's question directly. The vote card shows the same question |
| Title | Story hook only, no hashtags in the title. 3 hashtags at the end of the description |
| Upload time | Evening, 8:30 PM–12:00 AM PKT, on the usual Monday and Thursday |

`python tools/pace.py <ep>` checks hook, story start, scene length and total. It only warns.

## Still being tested
- **Evening uploads:** the case for evenings rests on very few videos. Keep evenings for 6 uploads, then judge.
- **Shorter episodes:** watch whether "stayed to watch" and the share of each Short watched both rise.
