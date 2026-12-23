# GTA 6 "35 secrets" long-form — script + visual plan (single source of truth).
# Each item: title, tag, images, VO text ("say"), bullets = [(cue word in say, chip text)].
INTRO = ("GTA 6 has been out for a month... and players are still finding secrets Rockstar never told us about. "
         "A free private jet. A cat that comes back from the dead. A ghost ship that kills your engine. "
         "So here are forty GTA 6 secrets, free stuff, and hidden locations... and by the end, you'll want to start a new save. "
         "Some of these are player-reported, so I'll tell you which ones to test yourself.")
OUTRO = ("And that's forty GTA 6 secrets. Which one did you not know about? Comment the number below. "
         "And if you want part two, subscribe to Shadow GTA Plays. See you in Leonida.")
CH = [
 ("FREE RIDES", "🚗", "#FF2E88", [
  dict(title="FREE PRIVATE JET", tag="CHAPTER 3", icon="✈️", imgs=[],
   say="You can get a free private jet as early as Chapter 3. Play as Lucia and clear all five of Andy's Cellerica jobs through Puff Puff Pass. Reply to his follow-up texts, then head to the Chateau Cellerica airstrip, northwest of Belville. Your Buckingham Shamal is waiting... and it respawns there, so it's yours forever.",
   bullets=[("Lucia","👩 PLAY AS LUCIA"),("five","✅ 5 CELLERICA JOBS"),("texts,","📱 REPLY TO ANDY"),("airstrip,","📍 CHATEAU CELLERICA AIRSTRIP"),("respawns","♻️ RESPAWNS")]),
  dict(title="FREE GROTTI CHEETAH", tag="CHAPTER 3 ONLY", imgs=["shadowcheetah/car.png","shadowcheetah/map.png","shadowcheetah/tow.png"],
   say="A free Grotti Cheetah, plus a hidden garage. Snap all five 1010 murals with your phone camera: North Vice Beach, Crosstown Station, Rockridge Parlor Apartments, Piker Financial Center, and New Quay Plaza. Then go behind Saltor Towing and enter 1010. It's Chapter 3 only, so save first.",
   bullets=[("murals","📸 SNAP 5 MURALS"),("Saltor","📍 BEHIND SALTOR TOWING"),("enter","🔢 CODE 1010"),("save","💾 SAVE FIRST")], swap=["Snap","Saltor"]),
  dict(title="FREE SUPERBIKE", tag="NO TRACKER", imgs=["shadowduc/hero.png","shadowduc/map.png","shadowduc/box.png"],
   say="A free superbike, the Nagasaki Smokescreen Carbon RS. Go to the construction yard just outside Port Gellhorn and find the yellow container. If pipes block the door, shove them with the bulldozer, then cut it open with the cut-off tool from Chapter 3.",
   bullets=[("construction","📍 PORT GELLHORN YARD"),("yellow","📦 YELLOW CONTAINER"),("bulldozer,","🚜 MOVE THE PIPES"),("cut-off","🔧 CUT-OFF TOOL")], swap=["construction","yellow"]),
  dict(title="BULLETPROOF GAUNTLET", tag="$8,500", imgs=["shadowcars/gauntlet.jpg"],
   say="Three cars in this game are basically bulletproof. First, the Bravado Devil's Rope Gauntlet, at Hog Stars Garage in Ambrosia. Bullet-resistant windows, and only eight and a half thousand dollars to register.",
   bullets=[("Hog","📍 HOG STARS GARAGE, AMBROSIA"),("Bullet-resistant","🛡️ BULLET-RESISTANT WINDOWS")]),
  dict(title="BOURBON WINDSOR", tag="$9,500", imgs=["shadowcars/windsor.jpg"],
   say="The Buckingham Bourbon Windsor, at Sound4Sound Studio in Stockyard. The body is protected... but the soft top is not.",
   bullets=[("Sound4Sound","📍 SOUND4SOUND, STOCKYARD"),("soft","⚠️ SOFT TOP NOT PROTECTED")]),
  dict(title="TSUNAMI ZORRUSSO", tag="$87,400", imgs=["shadowcars/zorrusso.jpg"],
   say="The Granforma Tsunami Zorrusso, in a mansion garage in Peacock Estates. Its tires hold up over spike strips! You'll need the key cloner though.",
   bullets=[("Peacock","📍 PEACOCK ESTATES"),("tires","🛞 SPIKE-PROOF TIRES"),("key","🔑 KEY CLONER")]),
  dict(title="BEST GETAWAY CAR", tag="$28,550", imgs=["shadowjug/white.png","shadowjug/spray.png","shadowjug/hero.png"],
   say="The best getaway car in the game, the Ocelot Bloodless Jugular. Head north past the Bellville sign, turn left, and it's in the detached garage of the first house. Clone the key, register it at Pay 'n' Spray, and respray it black.",
   bullets=[("Bellville","📍 PAST THE BELLVILLE SIGN"),("garage","🏠 DETACHED GARAGE"),("Spray,","💵 $28,550 TO REGISTER"),("black.","🖤 RESPRAY BLACK")], swap=["Clone","black."]),
  dict(title="GHOSTBUSTERS CAR", tag="SECRET SPAWN", imgs=["shadowspawn/c1.png","shadowspawn/m1.png"],
   say="Yes, there's a Ghostbusters car, parked in Capri. Keep an eye out next time you drive through.",
   bullets=[("Capri.","📍 PARKED IN CAPRI")], swap=["Capri."]),
 ]),
 ("FREE MONEY & LOOT", "💰", "#16A34A", [
  dict(title="MONEY TRUCK TIMES", tag="PLAYER-REPORTED", imgs=["shadowtruck/truck.png","shadowtruck/l1.png","shadowtruck/l2.png","shadowtruck/l4.png"],
   say="Players say money trucks spawn on a schedule. Eight to ten, Ocean Beach. Ten to twelve, Downtown Vice City. Twelve to two, Ocean Beach again. And two to five, Tequesta and the airport. Spot it, follow it, grab the cash.",
   bullets=[("Eight","⏰ 08–10 OCEAN BEACH"),("Ten","⏰ 10–12 DOWNTOWN VC"),("Twelve","⏰ 12–14 OCEAN BEACH"),("five,","⏰ 14–17 TEQUESTA + AIRPORT")], swap=["Eight","Ten","five,"]),
  dict(title="PAWN SHOP TOILETS", tag="RESPAWNS", imgs=["shadowpawn/toilet.png","shadowpawn/tank.png"],
   say="Go into a pawn shop bathroom and open the toilet tank. Players are finding rings, necklaces, and other jewelry inside... and it can respawn.",
   bullets=[("toilet","🚽 OPEN THE TANK"),("rings,","💍 JEWELRY TO SELL"),("respawn.","♻️ CAN RESPAWN")], swap=["rings,"]),
  dict(title="KALEIDOSCOPE WATCH", tag="LOOT", imgs=["shadowloot/p3.png","shadowloot/m3.png"],
   say="The rainbow Kaleidoscope watch, next to the red chair in a Casanova Island villa.",
   bullets=[("Casanova","📍 CASANOVA ISLAND VILLA")], swap=["red"]),
  dict(title="GOLD MIDAS WATCH", tag="LOOT", imgs=["shadowloot/p7.png","shadowloot/m7.png"],
   say="The gold Midas watch, sitting on a desk in Balsero.",
   bullets=[("Balsero.","📍 DESK IN BALSERO")], swap=["desk"]),
  dict(title="MERCENARY LMG", tag="WEAPON", imgs=["shadowloot/p2.png","shadowloot/m2.png"],
   say="A Mercenary LMG, up the ladder at Port Vice City's north dock.",
   bullets=[("ladder","🪜 UP THE LADDER"),("north","📍 PORT VICE CITY NORTH DOCK")], swap=["north"]),
  dict(title="PURPLE DRANK EMERUS", tag="CAR", imgs=["shadowloot/p1.png","shadowloot/m1.png"],
   say="The Purple Drank Emerus, hidden in a waterfront container on Waxman Island.",
   bullets=[("Waxman","📍 WAXMAN ISLAND CONTAINER")], swap=["waterfront"]),
  dict(title="CRABSHACK BIKE", tag="CODE 0212", imgs=["shadowloot/p8.png","shadowloot/m8.png"],
   say="A Crabshack VF5 in Pelican Valley. The code is zero, two, one, two.",
   bullets=[("Pelican","📍 PELICAN VALLEY"),("code","🔢 0212")], swap=["code"]),
  dict(title="PREPPER'S GOLD DUBSTA", tag="PLAYER-REPORTED", imgs=["shadowsec/s5.png"],
   say="Beat Freddie the prepper's mines and drones twice, and you walk away with cash and a gold Dubsta.",
   bullets=[("mines","💣 BEAT THE MINES + DRONES"),("twice,","✌️ TWICE"),("gold","🚙 GOLD DUBSTA")]),
 ]),
 ("SECRET WEAPONS", "🔫", "#E5243B", [
  dict(title="LEGENDARY SHOTGUN", tag="CAPRI'S DARK SECRET", imgs=["shadowcapri/s1.png","shadowcapri/s3.png","shadowcapri/s4.png","shadowcapri/s6.png"],
   say="Capri hides a dark secret. Play as Lucia, go to Capri town centre during the day, and taunt the cops harassing the street performers until they arrest you. You wake up in a cage. Escape, free the other prisoners, grab your gear... and take the legendary shotgun from the boot of the police SUV.",
   bullets=[("Lucia,","👩 LUCIA, DAYTIME"),("taunt","😤 TAUNT THE COPS"),("cage.","🔒 WAKE UP IN A CAGE"),("Escape,","🏃 ESCAPE + FREE THEM"),("legendary","🔫 SHOTGUN IN THE SUV")], swap=["taunt","cage.","legendary"]),
  dict(title="3 SECRET SNIPERS", tag="PLAYER-REPORTED", imgs=["shadowsec/s2.png"],
   say="Three secret sniper rifles. Go to the car park by Aichi Condos at night, watch the driver get shot... then check three rooftops.",
   bullets=[("Aichi","📍 AICHI CONDOS CAR PARK"),("night,","🌙 AT NIGHT"),("rooftops.","🎯 CHECK 3 ROOFTOPS")]),
  dict(title="CURSED KNIFE", tag="PLAYER-REPORTED", imgs=["shadowsec/s3.png"],
   say="A ghost ship. Be at St. Lucia Lighthouse at one thirty AM, sail east until the fog kills your engine... then dive for the cursed knife.",
   bullets=[("Lighthouse","📍 ST. LUCIA LIGHTHOUSE"),("thirty","🕐 1:30 AM"),("fog","🌫️ FOG KILLS ENGINE"),("dive","🤿 DIVE FOR THE KNIFE")]),
  dict(title="FURRY SMG", tag="NO MAP MARKER", imgs=["shadowquest/q1.png","shadowloot/p9.png"],
   say="The furry escape in Crosstown. Give the fox a ride between nine PM and four AM, lose three stars, and loot their hideout for a furry SMG.",
   bullets=[("Crosstown.","📍 CROSSTOWN"),("nine","🕘 9 PM – 4 AM"),("three","⭐ LOSE 3 STARS"),("SMG.","🔫 FURRY SMG")], swap=["SMG."]),
  dict(title="FULL-AUTO PISTOL", tag="NO MAP MARKER", imgs=["shadowquest/q5.png"],
   say="Find the dumpster lawyer in Bayside. Give him what he asks for, and he hands you a full-auto pistol.",
   bullets=[("Bayside.","📍 BAYSIDE"),("full-auto","🔫 FULL-AUTO PISTOL")]),
  dict(title="BUNTOSAURUS BAT", tag="MELEE", imgs=["shadowmelee/p1.png","shadowmelee/w1.png"],
   say="The Buntosaurus bat, in a fenced storage area north of the race track.",
   bullets=[("fenced","📍 NORTH OF THE RACE TRACK")], swap=["fenced"]),
  dict(title="CANDY SUXXX BAT", tag="MELEE", imgs=["shadowmelee/p2.png","shadowmelee/w2.png"],
   say="The Candy Suxxx bat, inside the pool hall near the marina in Vice Beach.",
   bullets=[("pool","📍 POOL HALL, VICE BEACH")], swap=["pool"]),
 ]),
 ("SECRET QUESTS & CREEPY PLACES", "👻", "#8B2CF5", [
  dict(title="BULLETPROOF UNDERWEAR", tag="NO MAP MARKER", imgs=["shadowquest/q2.png"],
   say="Show off your aim at the Griffin Shooting Range, meet Jackson, and win up to ten thousand dollars... and some bulletproof underwear.",
   bullets=[("Griffin","📍 GRIFFIN SHOOTING RANGE"),("ten","💵 UP TO $10,000")]),
  dict(title="HUNTER IN A DEER COSTUME", tag="NO MAP MARKER", imgs=["shadowquest/q3.png"],
   say="In the swamps, follow a gunshot. You'll find a hunter in a deer costume. Rush both hunters to a hospital, and you get the Laird 350.",
   bullets=[("gunshot.","🔊 FOLLOW THE GUNSHOT"),("hospital,","🏥 RUSH TO HOSPITAL"),("Laird","🚗 LAIRD 350")]),
  dict(title="VR GAMER'S HOUSE", tag="NO MAP MARKER", imgs=["shadowquest/q4.png"],
   say="The VR gamer's house, northwest of Manatee's Rest. Go when the gamer is home for a watch, cash, and an anime car.",
   bullets=[("Manatee's","📍 NW OF MANATEE'S REST"),("watch,","⌚ WATCH + 💵 CASH + 🚗 ANIME CAR")]),
  dict(title="GIANT PYTHON", tag="PLAYER-REPORTED", imgs=["shadowsec/s4.png"],
   say="Near Gullet Marsh there's a giant python... with a body in its mouth. Search the grass and you'll find her phone.",
   bullets=[("Gullet","📍 GULLET MARSH"),("phone.","📱 FIND HER PHONE")]),
  dict(title="ROBOT WAREHOUSE", tag="PLAYER-REPORTED", icon="🤖", imgs=[],
   say="Under the highway near MVP Parking, there's a warehouse full of malfunctioning robots. Go at night as Jason. The gate slams shut behind you... grab the collectible card at the back, and run.",
   bullets=[("MVP","📍 UNDER THE HIGHWAY, MVP PARKING"),("Jason.","🌙 NIGHT · JASON"),("slams","🚪 GATE SLAMS SHUT"),("card","🃏 COLLECTIBLE CARD")]),
  dict(title="SELKIE HOLE", tag="HIDDEN LOCATION", imgs=["shadowloc/l1.png"],
   say="Selkie Hole, a hidden natural pool inside a cave in Emerald Springs.",
   bullets=[("Emerald","📍 EMERALD SPRINGS")]),
  dict(title="UFO ANIMAL PEN", tag="HIDDEN LOCATION", imgs=["shadowloc/l5.png"],
   say="The unidentified animal pen. A strange, UFO-looking pen out in Watson Bay.",
   bullets=[("Watson","📍 WATSON BAY")]),
  dict(title="BELVILLE TOPIARY", tag="HIDDEN LOCATION", imgs=["shadowloc/l3.png"],
   say="Belville Topiary, a garden of giant sculpted hedges on Harmony Drive.",
   bullets=[("Harmony","📍 HARMONY DRIVE")]),
  dict(title="LOVERS LOOKOUT", tag="BEST VIEW", imgs=["shadowloc/l7.png","shadowloc/m7.png"],
   say="Lovers Lookout, on Mount Kalaga. One of the best views in all of Leonida.",
   bullets=[("Kalaga.","📍 MOUNT KALAGA")], swap=["Kalaga."]),
 ]),
 ("PETS & RARE ANIMALS", "🐾", "#F2731D", [
  dict(title="GOMEZ", tag="THE CAT THAT COMES BACK", imgs=["shadowpets/p7.png","shadowpets/m7.png"],
   say="Gomez... the cat that comes back. Find him at the pet cemetery, south of Grayson.",
   bullets=[("cemetery,","📍 PET CEMETERY, S. OF GRAYSON")], swap=["cemetery,"]),
  dict(title="ALIEN FRENCHIE", tag="PET IT + SNAP A PHOTO", imgs=["shadowpets/p6.png","shadowpets/m6.png"],
   say="The Alien Frenchie, at the Spaceship House in west Ambrosia. Pet it, and snap a photo.",
   bullets=[("Spaceship","📍 SPACESHIP HOUSE, W. AMBROSIA"),("photo.","📸 PET IT + PHOTO")], swap=["Spaceship"]),
  dict(title="POLICE POODLE", tag="RANDOM EVENT", imgs=["shadowpets/p4.png","shadowpets/m4.png"],
   say="The Police Poodle. It's a random event in Ocean Beach, so keep your eyes open.",
   bullets=[("random","🎲 RANDOM EVENT"),("Ocean","📍 OCEAN BEACH")], swap=["Ocean"]),
  dict(title="PATRIOT CAT", tag="FOCUS BUFF", imgs=["shadowpets/p1.png","shadowpets/m1.png"],
   say="The Patriot Cat, at the flag house on Tallaloko Lake Road. It gives you a focus buff.",
   bullets=[("flag","📍 TALLALOKO LAKE RD"),("focus","⚡ FOCUS BUFF")], swap=["flag"]),
  dict(title="KARKINOS", tag="PLAYER-REPORTED", imgs=["shadowanimals/a04.png"],
   say="Karkinos, a secret giant crab in Wetman Bay.",
   bullets=[("Wetman","📍 WETMAN BAY")]),
  dict(title="WHITE FOX", tag="SUPER RARE", imgs=["shadowanimals/a03.png"],
   say="The super rare white fox. Players are still hunting this one, so tell me if you've seen it.",
   bullets=[("rare","🦊 SUPER RARE"),("seen","💬 SEEN IT? COMMENT")]),
 ]),
 ("HIDDEN MECHANICS", "🧠", "#2563EB", [
  dict(title="DOG ISLAND TRICK", tag="CRIMINAL PROFILE", imgs=["shadowdog/hero.png","shadowdog/d2.png","shadowdog/d4.png"],
   say="You can change your criminal profile by petting dogs. Swim out from Key Lento, let Cool Dog pick you up, and ride to the dog camp on Corsair Key's east beach. Then pet every dog. Just remember, Irredeemable can't be reversed.",
   bullets=[("Key","📍 KEY LENTO"),("Cool","🐕 COOL DOG PICKS YOU UP"),("Corsair","🏝️ CORSAIR KEY EAST BEACH"),("pet","🐶 PET EVERY DOG"),("Irredeemable","⚠️ IRREDEEMABLE IS PERMANENT")], swap=["Cool","pet"]),
  dict(title="DARK SCREEN EDGES?", tag="NOT A BUG", imgs=["shadowvig/tired.png","shadowvig/rested.png"],
   say="If your screen gets dark around the edges, it's not a bug. Players found it means Jason or Lucia is tired. Sleep in a bed at a safehouse or motel, and it's gone.",
   bullets=[("tired.","😴 = TIRED"),("Sleep","🛏️ SLEEP IT OFF")], swap=["Sleep"]),
 ]),
]

NUM = ["one","two","three","four","five","six","seven","eight","nine","ten","eleven","twelve","thirteen","fourteen","fifteen","sixteen","seventeen","eighteen","nineteen","twenty"]
def numword(n):
    if n <= 20: return NUM[n-1]
    t = {2:"twenty",3:"thirty",4:"forty"}[n//10]
    return t if n % 10 == 0 else f"{t}-{NUM[n%10-1]}"
def items():
    n = 0
    for ci, (name, emo, col, its) in enumerate(CH):
        for it in its:
            n += 1
            lead = ("And number " if n == 40 else "Number ") + numword(n) + ". "
            yield ci, n, lead, it
CHSAY = ["Let's start with free rides.", "Now... free money.", "Next, secret weapons.",
         "Now it gets weird. Secret quests, and creepy places.", "Next up, pets and rare animals.", "Finally, two hidden mechanics."]
def pieces():
    """One VO piece per chapter: [(text, [segments])], segment = (kind, ref, text)."""
    out = []; cur = None; last = -1
    for ci, n, lead, it in items():
        if ci != last:
            if cur: out.append(cur)
            segs = []
            if ci == 0: segs.append(("intro", 0, INTRO))
            segs.append(("chapter", ci, CHSAY[ci]))
            cur = segs; last = ci
        cur.append(("item", n, lead + it["say"]))
    cur.append(("outro", 0, OUTRO)); out.append(cur)
    return out
