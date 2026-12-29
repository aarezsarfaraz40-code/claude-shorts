# Stickman Reels: research aur plan (28 Dec 2026)

## 1. Jo video bheji thi (youtu.be/WGnG3LbB_iA)
- "Editing with Rio", 17 Nov 2026, ~10.5 lakh views, 4:43.
- Tareeka: Claude skill se ~20 sec ki stickman reel, Cartesia se voiceover.
- "2 Shorts se 5000+ subscribers" wala daawa verify nahi hua.
- "Competition bahut low hai": ab sahi nahi lagta, milte-julte titles kai channels par hain.
- Channel "giveaway" ko ignore karo. Unki skill file (Drive/Telegram) anjaan source hai, install mat karo.

## 2. Abhi kya chal raha hai (vidIQ, pichhle 3 mahine ke Shorts)
| Video | Channel (subs) | Views |
|---|---|---|
| Pick your fighter. Now. | Mood Brawl (64K) | 3.21 crore |
| Mentalities Stuck In Prison: Who Escapes First? | Varkyn (71K) | 3.1 crore |
| Motivation vs Discipline vs Obsession: bear cave | The Mind Race (6K) | 1.17 crore |
| lessons most people learn too late | Stix Story (4K) | 93 lakh |
| Motivation vs Ego vs ... Don't Let Go | Peak _Shorts (3K) | 62 lakh |

Ye sabse bade hits mein se chune hue examples hain, average result nahi. Har hit ke peechhe bahut videos flop hote hain.

Pattern: pehle frame mein sawaal, 2-4 characters ek hi musibat mein, rang se pehchaan,
badi heading, 22-45 sec, aakhir mein jeetne wala.

## 3. Hamara angle
Format wahi (mukabla), lekin har reel mein **nayi kahani, nayi physics, ulta twist**.
"Motivation vs Discipline" ki copy nahi.

Wajah: YouTube ki monetization policy templated, ek jaisi situation aur outcome wali
videos ko ineligible maanti hai (support.google.com/youtube/answer/1311392).

## 4. Kamaai ka sach
- Full monetization: 1,000 subscribers **aur** 90 din mein 1 crore (10M) Shorts views
  (support.google.com/youtube/answer/72851). Meet karne ke baad bhi review hota hai.
- YPP terms 1 Feb 2027 se badal rahe hain, apply karne se pehle dobara check karna.
- Shorts RPM ke andaaze (third-party blogs): US audience ~$0.03-0.33 per 1,000 views,
  yaani 1M views par ~$30-330. India audience bahut kam (~$0.01 ya usse neeche).
- Instagram Reels par India mein pakki ad income mat maano.
- **1-5M views per reel ki guarantee koi nahi de sakta.** Ye target hai, vaada nahi.

## 5. Kharcha: zero
Animation: Remotion (code). Voice: Kokoro (open source). Music/SFX: khud generate.

## 6. Test plan
- 14 din, roz 1 reel, English (US audience). YouTube Shorts + Instagram Reels.
- Har reel par 48 ghante baad: "viewed vs swiped away" aur average % viewed.
- Shuruaati lakshya: viewed 70%+, average viewed 80%+. (Ye mera working target hai, official number nahi.)
- 14 din baad jo format best ho, usi par double down.

## 7. Agli 10 kahaniyan (har ek ka mechanism alag)
1. Frozen lake: bhaagne wala girta hai, let kar sarakne wala bachta hai.
2. Quicksand: zor lagane wala dhansta hai.
3. Door with no handle: dhakka, todna, ya bas pull.
4. Desert, ek bottle paani: ration vs piyo vs baanto.
5. Heavy bag on a bridge: kaun cheezein chhodta hai.
6. Elevator stuck: darr, shor, ya button padhna.
7. Snowstorm, ek maachis.
8. Treasure room jo lalach se band hota hai.
9. Do raaste: chhota toota pul vs lamba raasta.
10. Seed: roz paani vs ek din mein poora ped wala paani.

Survival wali baatein script se pehle fact-check hongi.

## 8. Reel dobara banana
    pip install kokoro-onnx soundfile
    python src/stickman/make_audio.py <model folder>     # remotion/ folder se
    npx remotion render src/stickman/index.tsx Well out.mp4
Model files: github.com/thewh1teagle/kokoro-onnx/releases (model-files-v1.0).
Export par loudness -14 LUFS: ffmpeg -i out.mp4 -c:v copy -af loudnorm=I=-14:TP=-1.5 final.mp4

## 9. Feedback ke baad naya style (29 Dec 2026)
"The Well" reject hui: ek hi set, ek camera, dheemi awaaz. Reference: @ricksclips3000.

Naya style (`src/molasses/`): 3D duniya (three.js) + bade gol sir wale 2D characters,
har ~2 sec naya shot, ek-ek word ke captions, ~3.1 words/sec, **sachchi kahani**.

Pehli kahani: Boston Molasses Flood, 15 Jan 1919.
Facts: en.wikipedia.org/wiki/Great_Molasses_Flood aur history.com/articles/great-molasses-flood-science
(21 mare, ~150 ghayal, ~35 mph, ~2.3 million gallons, tank leak hota tha aur brown paint kiya gaya,
company zimmedar thehri). Lehar ki height ke sources alag hain (25 ft ya zyada).

    pip install kokoro-onnx soundfile faster-whisper
    python src/molasses/make_audio.py <model folder>
    npx remotion render src/molasses/index.tsx Molasses out.mp4 --gl=swangle
