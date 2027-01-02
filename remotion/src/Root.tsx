import { Composition } from "remotion";
import { ShortVideo } from "./ShortVideo";
import { ShortVideoPropsSchema } from "./types";
import { GtaReel, GtaReelSchema } from "./reel/GtaReel";
import { BazaarPromo, BAZAAR_DURATION } from "./promo/BazaarPromo";
import { BazaarGifts, GIFTS_DURATION } from "./promo/BazaarGifts";
import { BazaarGifts2, GIFTS2_DURATION, GIFTS2_FPS } from "./promo/BazaarGifts2";
import { BazaarCOD, COD_DURATION, COD_FPS } from "./promo/BazaarCOD";
import { BazaarCats3D, CATS3D_DURATION, CATS3D_FPS } from "./promo/BazaarCats3D";
import { BazaarAd, AD_DURATION, AD_FPS } from "./promo/BazaarAd";
import { BazaarCategories, CATS_DURATION, CATS_FPS } from "./promo/BazaarCategories";
import { ShadowClip, SHADOW_DURATION } from "./promo/ShadowClip";
import { ShadowDuo, DUO_DURATION } from "./promo/ShadowDuo";
import { ShadowTommy, TOMMY_DURATION } from "./promo/ShadowTommy";
import { ShadowNiko, NIKO_DURATION } from "./promo/ShadowNiko";
import { NikoAura, AURA_DURATION } from "./promo/NikoAura";
import { OggInterview, OGG_DURATION } from "./promo/OggInterview";
import { ShadowLeak, LEAK_DURATION } from "./promo/ShadowLeak";
import { LesterGold, LESTER_DURATION } from "./promo/LesterGold";
import { ShadowOnline, ONLINE_DURATION } from "./promo/ShadowOnline";
import { NikoDoc, DOC_DURATION } from "./promo/NikoDoc";
import { NikoThumb } from "./promo/NikoThumb";
import { GtaMapDoc, MAP_DURATION } from "./promo/GtaMapDoc";
import { GtaMapDoc2, MAP2_DURATION } from "./promo/GtaMapDoc2";
import { MapShort, shortDuration } from "./promo/MapShorts";
import { MapThumb } from "./promo/MapThumb";
import { HlUpdate, HL_DURATION } from "./promo/HlUpdate";
import { HlShort, hlShortDuration } from "./promo/HlShorts";
import { ShadowPcCrack, PC_DURATION } from "./promo/ShadowPcCrack";
import { ShadowUpdate, UPD_DURATION } from "./promo/ShadowUpdate";
import { ShadowDmca, DMCA_DURATION } from "./promo/ShadowDmca";
import { ShadowNikoRumor, NIKOR_DURATION } from "./promo/ShadowNikoRumor";
import { ShadowSaHouse, SA_DURATION } from "./promo/ShadowSaHouse";
import { ShadowFpGlitch, FP_DURATION } from "./promo/ShadowFpGlitch";
import { ShadowProfile, PROF_DURATION } from "./promo/ShadowProfile";
import { ShadowRdr, RDR_DURATION } from "./promo/ShadowRdr";
import { ShadowNpc, NPC_DURATION } from "./promo/ShadowNpc";
import { ShadowCh4, CH4_DURATION } from "./promo/ShadowCh4";
import { ShadowMh, MH_DURATION } from "./promo/ShadowMh";
import { ShadowTga, TGA_DURATION } from "./promo/ShadowTga";
import { ShadowTips1, TIPS1_DURATION } from "./promo/ShadowTips1";
import { ShadowTips2, TIPS2_DURATION } from "./promo/ShadowTips2";
import { ShadowCars, CARS_DURATION } from "./promo/ShadowCars";
import { ShadowJet, JET_DURATION } from "./promo/ShadowJet";
import { ShadowBot, BOT_DURATION } from "./promo/ShadowBot";
import { ShadowLan, LAN_DURATION } from "./promo/ShadowLan";
import { ShadowDec8, DEC8_DURATION } from "./promo/ShadowDec8";
import { ShadowLucia, LUCIA_DURATION } from "./promo/ShadowLucia";
import { ShadowAnimals, ANIMALS_DURATION } from "./promo/ShadowAnimals";
import { ShadowProperty, PROP_DURATION } from "./promo/ShadowProperty";
import { ShadowG4, G4_DURATION } from "./promo/ShadowG4";
import { ShadowRefs, REFS_DURATION } from "./promo/ShadowRefs";
import { ShadowJug, JUG_DURATION } from "./promo/ShadowJug";
import { ShadowCh3, CH3_DURATION } from "./promo/ShadowCh3";
import { ShadowDuc, DUC_DURATION } from "./promo/ShadowDuc";
import { ShadowMov, MOV_DURATION } from "./promo/ShadowMov";
import { ShadowTga26, TGA26_DURATION } from "./promo/ShadowTga26";
import { ShadowGoty, GOTY_DURATION } from "./promo/ShadowGoty";
import { ShadowKeys, KEYS_DURATION } from "./promo/ShadowKeys";
import { ShadowGuns, GUNS_DURATION } from "./promo/ShadowGuns";
import { ShadowAwards, AW_DURATION } from "./promo/ShadowAwards";
import { ShadowEvil, EVIL_DURATION } from "./promo/ShadowEvil";
import { ShadowCh4Tips, CH4T_DURATION } from "./promo/ShadowCh4Tips";
import { ShadowCh5End, CH5E_DURATION } from "./promo/ShadowCh5End";
import { ShadowCtl, CTL_DURATION } from "./promo/ShadowCtl";
import { ShadowDrv, DRV_DURATION } from "./promo/ShadowDrv";
import { ShadowPawn, PAWN_DURATION } from "./promo/ShadowPawn";
import { ShadowMis, MIS_DURATION } from "./promo/ShadowMis";
import { ShadowFits, FITS_DURATION } from "./promo/ShadowFits";
import { ShadowAim, AIM_DURATION } from "./promo/ShadowAim";
import { ShadowFlaw, FLAW_DURATION } from "./promo/ShadowFlaw";
import { ShadowMelee, MELEE_DURATION } from "./promo/ShadowMelee";
import { ShadowCheetah, CHEETAH_DURATION } from "./promo/ShadowCheetah";
import { ShadowQuest, QUEST_DURATION } from "./promo/ShadowQuest";
import { ShadowVig, VIG_DURATION } from "./promo/ShadowVig";
import { ShadowHc, HC_DURATION } from "./promo/ShadowHc";
import { ShadowTiny, TINY_DURATION } from "./promo/ShadowTiny";
import { ShadowOutfit, FIT_DURATION } from "./promo/ShadowOutfit";
import { ShadowWs, WS_DURATION } from "./promo/ShadowWs";
import { ShadowLoc, LOC_DURATION } from "./promo/ShadowLoc";
import { ShadowDlc, DLC_DURATION } from "./promo/ShadowDlc";
import { ShadowTips3, TIPS3_DURATION } from "./promo/ShadowTips3";
import { ShadowFight, FIGHT_DURATION } from "./promo/ShadowFight";
import { ShadowCapri, CAPRI_DURATION } from "./promo/ShadowCapri";
import { ShadowSpawn, SPAWN_DURATION } from "./promo/ShadowSpawn";
import { ShadowAvatar, AVATAR_DURATION } from "./promo/ShadowAvatar";
import { ShadowEd, ED_DURATION } from "./promo/ShadowEd";
import { ShadowRace, RACE_DURATION } from "./promo/ShadowRace";
import { ShadowRandy, RANDY_DURATION } from "./promo/ShadowRandy";
import { ShadowDog, DOG_DURATION } from "./promo/ShadowDog";
import { ShadowLoot, LOOT_DURATION } from "./promo/ShadowLoot";
import { ShadowTac, TAC_DURATION } from "./promo/ShadowTac";
import { ShadowBts, BTS_DURATION } from "./promo/ShadowBts";
import { ShadowAi, AI_DURATION } from "./promo/ShadowAi";
import { ShadowTruck, TRUCK_DURATION } from "./promo/ShadowTruck";
import { ShadowSec, SEC_DURATION } from "./promo/ShadowSec";
import { SecretsDoc, SECRETS_DOC_DURATION } from "./promo/SecretsDoc";
import { ShadowMonth, MONTH_DURATION } from "./promo/ShadowMonth";
import { ShadowVs, VS_DURATION } from "./promo/ShadowVs";
import { ShadowPets, PETS_DURATION } from "./promo/ShadowPets";
import { ShadowTips9, TIPS9_DURATION } from "./promo/ShadowTips9";
import { ShadowSet8, SET8_DURATION } from "./promo/ShadowSet8";
import { ShadowRatman, RAT_DURATION } from "./promo/ShadowRatman";
import { ShadowBatmobile, BAT_DURATION } from "./promo/ShadowBatmobile";
import { ShadowFast5, FAST5_DURATION } from "./promo/ShadowFast5";
import { ShadowSafe, SAFE_DURATION } from "./promo/ShadowSafe";
import { ShadowSelfAware, SELFAWARE_DURATION } from "./promo/ShadowSelfAware";
import { ShadowFree4, FREE4_DURATION } from "./promo/ShadowFree4";
import { ShadowFocus, FOCUS_DURATION } from "./promo/ShadowFocus";
import { ShadowWish, WISH_DURATION } from "./promo/ShadowWish";
import { ShadowAbHouse, ABHOUSE_DURATION } from "./promo/ShadowAbHouse";
import { ShadowChStats, CHSTATS_DURATION } from "./promo/ShadowChStats";
import { ShadowRandyShow, RSHOW_DURATION } from "./promo/ShadowRandyShow";
import { ShadowHGarage, HGARAGE_DURATION } from "./promo/ShadowHGarage";
import { ShadowCh2List, CH2L_DURATION } from "./promo/ShadowCh2List";
import { ShadowCops5, COPS5_DURATION } from "./promo/ShadowCops5";
import { ShadowRita, RITA_DURATION } from "./promo/ShadowRita";
import { ShadowMist6, MIST6_DURATION } from "./promo/ShadowMist6";
import { ShadowSneak10, SNEAK10_DURATION } from "./promo/ShadowSneak10";
import { ShadowGar7, GAR7_DURATION } from "./promo/ShadowGar7";
import { ShadowTroph9, TROPH9_DURATION } from "./promo/ShadowTroph9";
import { ShadowKodak, KODAK_DURATION } from "./promo/ShadowKodak";
import { ShadowCamp, CAMP_DURATION } from "./promo/ShadowCamp";
import { ShadowBridge, BRIDGE_DURATION } from "./promo/ShadowBridge";
import { ShadowRel, REL_DURATION } from "./promo/ShadowRel";
import { ShadowSet7, SET7_DURATION } from "./promo/ShadowSet7";
import { ShadowChains, CHAINS_DURATION } from "./promo/ShadowChains";
import { ShadowTrucks4, TRUCKS4_DURATION } from "./promo/ShadowTrucks4";
import { BazaarBackpacks, BP_DURATION, BP_FPS } from "./promo/BazaarBackpacks";
import { BazaarBpV2, BP2_DURATION, BP2_FPS } from "./promo/BazaarBpV2";
import { AwardsDoc, AW_DOC_DURATION } from "./promo/AwardsDoc";

export const Root: React.FC = () => {
  return (
    <>
      <Composition
        id="ShortVideo"
        component={ShortVideo}
        width={1080}
        height={1920}
        fps={30}
        durationInFrames={30 * 30}
        schema={ShortVideoPropsSchema}
        defaultProps={{
          clipSrc: "",
          sourceWidth: 1920,
          sourceHeight: 1080,
          crop: { x: 0, y: 0, w: 607, h: 1080 },
          cropKeyframes: [],
          captions: [],
          captionStyle: "bold" as const,
          hookLine1: "",
          hookLine2: "",
          showProgressBar: true,
          durationInSeconds: 30,
        }}
        calculateMetadata={({ props }) => {
          return {
            durationInFrames: Math.ceil(props.durationInSeconds * 30),
            fps: 30,
            width: 1080,
            height: 1920,
          };
        }}
      />
      <Composition
        id="GtaReel"
        component={GtaReel}
        width={1080}
        height={1920}
        fps={30}
        durationInFrames={30 * 30}
        schema={GtaReelSchema}
        defaultProps={{
          durationInSeconds: 30,
          assetBase: "",
          trailer: "",
          voiceover: "",
          tag: "",
          logo: "",
          logoText: "LOGO",
          source: { w: 1280, h: 720, top: 92, bottom: 628 },
          clips: [],
          overlays: [],
          captions: [],
          sfx: [],
        }}
        calculateMetadata={({ props }) => ({
          durationInFrames: Math.ceil(props.durationInSeconds * 30),
          fps: 30,
          width: 1080,
          height: 1920,
        })}
      />
      <Composition id="ShadowDuo" component={ShadowDuo} width={1080} height={1920} fps={30} durationInFrames={Math.round(DUO_DURATION * 30)} />
      <Composition id="ShadowTommy" component={ShadowTommy} width={1080} height={1920} fps={30} durationInFrames={Math.round(TOMMY_DURATION * 30)} />
      <Composition id="ShadowNiko" component={ShadowNiko} width={1080} height={1920} fps={30} durationInFrames={Math.round(NIKO_DURATION * 30)} />
      <Composition id="NikoAura" component={NikoAura} width={1080} height={1920} fps={30} durationInFrames={Math.round(AURA_DURATION * 30)} />
      <Composition id="OggInterview" component={OggInterview} width={1080} height={1920} fps={30} durationInFrames={Math.round(OGG_DURATION * 30)} />
      <Composition id="ShadowLeak" component={ShadowLeak} width={1080} height={1920} fps={30} durationInFrames={Math.round(LEAK_DURATION * 30)} />
      <Composition id="LesterGold" component={LesterGold} width={1080} height={1920} fps={30} durationInFrames={Math.round(LESTER_DURATION * 30)} />
      <Composition id="ShadowOnline" component={ShadowOnline} width={1080} height={1920} fps={30} durationInFrames={Math.round(ONLINE_DURATION * 30)} />
      <Composition id="NikoDoc" component={NikoDoc} width={1920} height={1080} fps={30} durationInFrames={Math.round(DOC_DURATION * 30)} />
      <Composition id="NikoThumb" component={NikoThumb} width={1280} height={720} fps={30} durationInFrames={1} defaultProps={{ v: 1 }} />
      <Composition id="GtaMapDoc" component={GtaMapDoc} width={1920} height={1080} fps={30} durationInFrames={Math.round(MAP_DURATION * 30)} />
      <Composition id="GtaMapDoc2" component={GtaMapDoc2} width={1920} height={1080} fps={30} durationInFrames={Math.round(MAP2_DURATION * 30)} />
      <Composition id="MapThumb" component={MapThumb} width={1280} height={720} fps={30} durationInFrames={1} defaultProps={{ v: 1 }} />
      <Composition id="HlUpdate" component={HlUpdate} width={1920} height={1080} fps={30} durationInFrames={Math.round(HL_DURATION * 30)} />
      <Composition id="ShadowPcCrack" component={ShadowPcCrack} width={1080} height={1920} fps={30} durationInFrames={Math.round(PC_DURATION * 30)} />
      <Composition id="ShadowUpdate" component={ShadowUpdate} width={1080} height={1920} fps={30} durationInFrames={Math.round(UPD_DURATION * 30)} />
      <Composition id="ShadowDmca" component={ShadowDmca} width={1080} height={1920} fps={30} durationInFrames={Math.round(DMCA_DURATION * 30)} />
      <Composition id="ShadowNikoRumor" component={ShadowNikoRumor} width={1080} height={1920} fps={30} durationInFrames={Math.round(NIKOR_DURATION * 30)} />
      <Composition id="ShadowSaHouse" component={ShadowSaHouse} width={1080} height={1920} fps={30} durationInFrames={Math.round(SA_DURATION * 30)} />
      <Composition id="ShadowFpGlitch" component={ShadowFpGlitch} width={1080} height={1920} fps={30} durationInFrames={Math.round(FP_DURATION * 30)} />
      <Composition id="ShadowProfile" component={ShadowProfile} width={1080} height={1920} fps={30} durationInFrames={Math.round(PROF_DURATION * 30)} />
      <Composition id="ShadowRdr" component={ShadowRdr} width={1080} height={1920} fps={30} durationInFrames={Math.round(RDR_DURATION * 30)} />
      <Composition id="ShadowNpc" component={ShadowNpc} width={1080} height={1920} fps={30} durationInFrames={Math.round(NPC_DURATION * 30)} />
      <Composition id="ShadowCh4" component={ShadowCh4} width={1080} height={1920} fps={30} durationInFrames={Math.round(CH4_DURATION * 30)} />
      <Composition id="ShadowMh" component={ShadowMh} width={1080} height={1920} fps={30} durationInFrames={Math.round(MH_DURATION * 30)} />
      <Composition id="ShadowTga" component={ShadowTga} width={1080} height={1920} fps={30} durationInFrames={Math.round(TGA_DURATION * 30)} />
      <Composition id="ShadowTips1" component={ShadowTips1} width={1080} height={1920} fps={30} durationInFrames={Math.round(TIPS1_DURATION * 30)} />
      <Composition id="ShadowTips2" component={ShadowTips2} width={1080} height={1920} fps={30} durationInFrames={Math.round(TIPS2_DURATION * 30)} />
      <Composition id="ShadowCars" component={ShadowCars} width={1080} height={1920} fps={30} durationInFrames={Math.round(CARS_DURATION * 30)} />
      <Composition id="ShadowJet" component={ShadowJet} width={1080} height={1920} fps={30} durationInFrames={Math.round(JET_DURATION * 30)} />
      <Composition id="ShadowBot" component={ShadowBot} width={1080} height={1920} fps={30} durationInFrames={Math.round(BOT_DURATION * 30)} />
      <Composition id="ShadowLan" component={ShadowLan} width={1080} height={1920} fps={30} durationInFrames={Math.round(LAN_DURATION * 30)} />
      <Composition id="ShadowDec8" component={ShadowDec8} width={1080} height={1920} fps={30} durationInFrames={Math.round(DEC8_DURATION * 30)} />
      <Composition id="ShadowLucia" component={ShadowLucia} width={1080} height={1920} fps={30} durationInFrames={Math.round(LUCIA_DURATION * 30)} />
      <Composition id="ShadowAnimals" component={ShadowAnimals} width={1080} height={1920} fps={30} durationInFrames={Math.round(ANIMALS_DURATION * 30)} />
      <Composition id="ShadowProperty" component={ShadowProperty} width={1080} height={1920} fps={30} durationInFrames={Math.round(PROP_DURATION * 30)} />
      <Composition id="ShadowG4" component={ShadowG4} width={1080} height={1920} fps={30} durationInFrames={Math.round(G4_DURATION * 30)} />
      <Composition id="ShadowRefs" component={ShadowRefs} width={1080} height={1920} fps={30} durationInFrames={Math.round(REFS_DURATION * 30)} />
      <Composition id="ShadowJug" component={ShadowJug} width={1080} height={1920} fps={30} durationInFrames={Math.round(JUG_DURATION * 30)} />
      <Composition id="ShadowCh3" component={ShadowCh3} width={1080} height={1920} fps={30} durationInFrames={Math.round(CH3_DURATION * 30)} />
      <Composition id="ShadowDuc" component={ShadowDuc} width={1080} height={1920} fps={30} durationInFrames={Math.round(DUC_DURATION * 30)} />
      <Composition id="ShadowMov" component={ShadowMov} width={1080} height={1920} fps={30} durationInFrames={Math.round(MOV_DURATION * 30)} />
      <Composition id="ShadowTga26" component={ShadowTga26} width={1080} height={1920} fps={30} durationInFrames={Math.round(TGA26_DURATION * 30)} />
      <Composition id="ShadowGoty" component={ShadowGoty} width={1080} height={1920} fps={30} durationInFrames={Math.round(GOTY_DURATION * 30)} />
      <Composition id="ShadowKeys" component={ShadowKeys} width={1080} height={1920} fps={30} durationInFrames={Math.round(KEYS_DURATION * 30)} />
      <Composition id="ShadowGuns" component={ShadowGuns} width={1080} height={1920} fps={30} durationInFrames={Math.round(GUNS_DURATION * 30)} />
      <Composition id="ShadowAwards" component={ShadowAwards} width={1080} height={1920} fps={30} durationInFrames={Math.round(AW_DURATION * 30)} />
      <Composition id="ShadowEvil" component={ShadowEvil} width={1080} height={1920} fps={30} durationInFrames={Math.round(EVIL_DURATION * 30)} />
      <Composition id="ShadowCh4Tips" component={ShadowCh4Tips} width={1080} height={1920} fps={30} durationInFrames={Math.round(CH4T_DURATION * 30)} />
      <Composition id="ShadowCh5End" component={ShadowCh5End} width={1080} height={1920} fps={30} durationInFrames={Math.round(CH5E_DURATION * 30)} />
      <Composition id="ShadowCtl" component={ShadowCtl} width={1080} height={1920} fps={30} durationInFrames={Math.round(CTL_DURATION * 30)} />
      <Composition id="ShadowDrv" component={ShadowDrv} width={1080} height={1920} fps={30} durationInFrames={Math.round(DRV_DURATION * 30)} />
      <Composition id="ShadowPawn" component={ShadowPawn} width={1080} height={1920} fps={30} durationInFrames={Math.round(PAWN_DURATION * 30)} />
      <Composition id="ShadowMis" component={ShadowMis} width={1080} height={1920} fps={30} durationInFrames={Math.round(MIS_DURATION * 30)} />
      <Composition id="ShadowFits" component={ShadowFits} width={1080} height={1920} fps={30} durationInFrames={Math.round(FITS_DURATION * 30)} />
      <Composition id="ShadowAim" component={ShadowAim} width={1080} height={1920} fps={30} durationInFrames={Math.round(AIM_DURATION * 30)} />
      <Composition id="ShadowFlaw" component={ShadowFlaw} width={1080} height={1920} fps={30} durationInFrames={Math.round(FLAW_DURATION * 30)} />
      <Composition id="ShadowMelee" component={ShadowMelee} width={1080} height={1920} fps={30} durationInFrames={Math.round(MELEE_DURATION * 30)} />
      <Composition id="ShadowCheetah" component={ShadowCheetah} width={1080} height={1920} fps={30} durationInFrames={Math.round(CHEETAH_DURATION * 30)} />
      <Composition id="ShadowQuest" component={ShadowQuest} width={1080} height={1920} fps={30} durationInFrames={Math.round(QUEST_DURATION * 30)} />
      <Composition id="ShadowVig" component={ShadowVig} width={1080} height={1920} fps={30} durationInFrames={Math.round(VIG_DURATION * 30)} />
      <Composition id="ShadowHc" component={ShadowHc} width={1080} height={1920} fps={30} durationInFrames={Math.round(HC_DURATION * 30)} />
      <Composition id="ShadowTiny" component={ShadowTiny} width={1080} height={1920} fps={30} durationInFrames={Math.round(TINY_DURATION * 30)} />
      <Composition id="ShadowOutfit" component={ShadowOutfit} width={1080} height={1920} fps={30} durationInFrames={Math.round(FIT_DURATION * 30)} />
      <Composition id="ShadowWs" component={ShadowWs} width={1080} height={1920} fps={30} durationInFrames={Math.round(WS_DURATION * 30)} />
      <Composition id="ShadowLoc" component={ShadowLoc} width={1080} height={1920} fps={30} durationInFrames={Math.round(LOC_DURATION * 30)} />
      <Composition id="ShadowDlc" component={ShadowDlc} width={1080} height={1920} fps={30} durationInFrames={Math.round(DLC_DURATION * 30)} />
      <Composition id="ShadowTips3" component={ShadowTips3} width={1080} height={1920} fps={30} durationInFrames={Math.round(TIPS3_DURATION * 30)} />
      <Composition id="ShadowFight" component={ShadowFight} width={1080} height={1920} fps={30} durationInFrames={Math.round(FIGHT_DURATION * 30)} />
      <Composition id="ShadowCapri" component={ShadowCapri} width={1080} height={1920} fps={30} durationInFrames={Math.round(CAPRI_DURATION * 30)} />
      <Composition id="ShadowSpawn" component={ShadowSpawn} width={1080} height={1920} fps={30} durationInFrames={Math.round(SPAWN_DURATION * 30)} />
      <Composition id="ShadowAvatar" component={ShadowAvatar} width={1080} height={1920} fps={30} durationInFrames={Math.round(AVATAR_DURATION * 30)} />
      <Composition id="ShadowEd" component={ShadowEd} width={1080} height={1920} fps={30} durationInFrames={Math.round(ED_DURATION * 30)} />
      <Composition id="ShadowRace" component={ShadowRace} width={1080} height={1920} fps={30} durationInFrames={Math.round(RACE_DURATION * 30)} />
      <Composition id="ShadowRandy" component={ShadowRandy} width={1080} height={1920} fps={30} durationInFrames={Math.round(RANDY_DURATION * 30)} />
      <Composition id="ShadowDog" component={ShadowDog} width={1080} height={1920} fps={30} durationInFrames={Math.round(DOG_DURATION * 30)} />
      <Composition id="ShadowLoot" component={ShadowLoot} width={1080} height={1920} fps={30} durationInFrames={Math.round(LOOT_DURATION * 30)} />
      <Composition id="ShadowTac" component={ShadowTac} width={1080} height={1920} fps={30} durationInFrames={Math.round(TAC_DURATION * 30)} />
      <Composition id="ShadowBts" component={ShadowBts} width={1080} height={1920} fps={30} durationInFrames={Math.round(BTS_DURATION * 30)} />
      <Composition id="ShadowAi" component={ShadowAi} width={1080} height={1920} fps={30} durationInFrames={Math.round(AI_DURATION * 30)} />
      <Composition id="ShadowTruck" component={ShadowTruck} width={1080} height={1920} fps={30} durationInFrames={Math.round(TRUCK_DURATION * 30)} />
      <Composition id="ShadowSec" component={ShadowSec} width={1080} height={1920} fps={30} durationInFrames={Math.round(SEC_DURATION * 30)} />
      <Composition id="SecretsDoc" component={SecretsDoc} width={1920} height={1080} fps={30} durationInFrames={Math.round(SECRETS_DOC_DURATION * 30)} />
      <Composition id="ShadowMonth" component={ShadowMonth} width={1080} height={1920} fps={30} durationInFrames={Math.round(MONTH_DURATION * 30)} />
      <Composition id="ShadowVs" component={ShadowVs} width={1080} height={1920} fps={30} durationInFrames={Math.round(VS_DURATION * 30)} />
      <Composition id="ShadowPets" component={ShadowPets} width={1080} height={1920} fps={30} durationInFrames={Math.round(PETS_DURATION * 30)} />
      <Composition id="ShadowTips9" component={ShadowTips9} width={1080} height={1920} fps={30} durationInFrames={Math.round(TIPS9_DURATION * 30)} />
      <Composition id="ShadowSet8" component={ShadowSet8} width={1080} height={1920} fps={30} durationInFrames={Math.round(SET8_DURATION * 30)} />
      <Composition id="ShadowRatman" component={ShadowRatman} width={1080} height={1920} fps={30} durationInFrames={Math.round(RAT_DURATION * 30)} />
      <Composition id="ShadowBatmobile" component={ShadowBatmobile} width={1080} height={1920} fps={30} durationInFrames={Math.round(BAT_DURATION * 30)} />
      <Composition id="ShadowFast5" component={ShadowFast5} width={1080} height={1920} fps={30} durationInFrames={Math.round(FAST5_DURATION * 30)} />
      <Composition id="ShadowSafe" component={ShadowSafe} width={1080} height={1920} fps={30} durationInFrames={Math.round(SAFE_DURATION * 30)} />
      <Composition id="ShadowSelfAware" component={ShadowSelfAware} width={1080} height={1920} fps={30} durationInFrames={Math.round(SELFAWARE_DURATION * 30)} />
      <Composition id="ShadowFree4" component={ShadowFree4} width={1080} height={1920} fps={30} durationInFrames={Math.round(FREE4_DURATION * 30)} />
      <Composition id="ShadowFocus" component={ShadowFocus} width={1080} height={1920} fps={30} durationInFrames={Math.round(FOCUS_DURATION * 30)} />
      <Composition id="ShadowWish" component={ShadowWish} width={1080} height={1920} fps={30} durationInFrames={Math.round(WISH_DURATION * 30)} />
      <Composition id="ShadowAbHouse" component={ShadowAbHouse} width={1080} height={1920} fps={30} durationInFrames={Math.round(ABHOUSE_DURATION * 30)} />
      <Composition id="ShadowChStats" component={ShadowChStats} width={1080} height={1920} fps={30} durationInFrames={Math.round(CHSTATS_DURATION * 30)} />
      <Composition id="ShadowRandyShow" component={ShadowRandyShow} width={1080} height={1920} fps={30} durationInFrames={Math.round(RSHOW_DURATION * 30)} />
      <Composition id="ShadowHGarage" component={ShadowHGarage} width={1080} height={1920} fps={30} durationInFrames={Math.round(HGARAGE_DURATION * 30)} />
      <Composition id="ShadowCh2List" component={ShadowCh2List} width={1080} height={1920} fps={30} durationInFrames={Math.round(CH2L_DURATION * 30)} />
      <Composition id="ShadowCops5" component={ShadowCops5} width={1080} height={1920} fps={30} durationInFrames={Math.round(COPS5_DURATION * 30)} />
      <Composition id="ShadowRita" component={ShadowRita} width={1080} height={1920} fps={30} durationInFrames={Math.round(RITA_DURATION * 30)} />
      <Composition id="ShadowMist6" component={ShadowMist6} width={1080} height={1920} fps={30} durationInFrames={Math.round(MIST6_DURATION * 30)} />
      <Composition id="ShadowSneak10" component={ShadowSneak10} width={1080} height={1920} fps={30} durationInFrames={Math.round(SNEAK10_DURATION * 30)} />
      <Composition id="ShadowGar7" component={ShadowGar7} width={1080} height={1920} fps={30} durationInFrames={Math.round(GAR7_DURATION * 30)} />
      <Composition id="ShadowTroph9" component={ShadowTroph9} width={1080} height={1920} fps={30} durationInFrames={Math.round(TROPH9_DURATION * 30)} />
      <Composition id="ShadowKodak" component={ShadowKodak} width={1080} height={1920} fps={30} durationInFrames={Math.round(KODAK_DURATION * 30)} />
      <Composition id="ShadowCamp" component={ShadowCamp} width={1080} height={1920} fps={30} durationInFrames={Math.round(CAMP_DURATION * 30)} />
      <Composition id="ShadowBridge" component={ShadowBridge} width={1080} height={1920} fps={30} durationInFrames={Math.round(BRIDGE_DURATION * 30)} />
      <Composition id="ShadowRel" component={ShadowRel} width={1080} height={1920} fps={30} durationInFrames={Math.round(REL_DURATION * 30)} />
      <Composition id="ShadowSet7" component={ShadowSet7} width={1080} height={1920} fps={30} durationInFrames={Math.round(SET7_DURATION * 30)} />
      <Composition id="ShadowChains" component={ShadowChains} width={1080} height={1920} fps={30} durationInFrames={Math.round(CHAINS_DURATION * 30)} />
      <Composition id="ShadowTrucks4" component={ShadowTrucks4} width={1080} height={1920} fps={30} durationInFrames={Math.round(TRUCKS4_DURATION * 30)} />
      <Composition id="BazaarBackpacks" component={BazaarBackpacks} width={1080} height={1920} fps={BP_FPS} durationInFrames={BP_DURATION * BP_FPS} />
      <Composition id="BazaarBackpacks2" component={BazaarBpV2} width={1080} height={1920} fps={BP2_FPS} durationInFrames={BP2_DURATION * BP2_FPS} />
      <Composition id="AwardsDoc" component={AwardsDoc} width={1920} height={1080} fps={30} durationInFrames={Math.round(AW_DOC_DURATION * 30)} />
      {(["story", "weather", "bugs", "wanted"] as const).map((id) => <Composition key={id} id={`HlShort-${id}`} component={HlShort} width={1080} height={1920} fps={30} durationInFrames={Math.round(hlShortDuration(id) * 30)} defaultProps={{ id }} />)}
      {(["casino", "son", "cut", "map"] as const).map((id) => <Composition key={id} id={`MapShort-${id}`} component={MapShort} width={1080} height={1920} fps={30} durationInFrames={Math.round(shortDuration(id) * 30)} defaultProps={{ id }} />)}
      <Composition id="ShadowClip" component={ShadowClip} width={1080} height={1920} fps={30} durationInFrames={Math.round(SHADOW_DURATION * 30)} />
      <Composition id="BazaarCOD" component={BazaarCOD} width={1080} height={1920} fps={COD_FPS} durationInFrames={COD_DURATION * COD_FPS} />
      <Composition id="BazaarCats3D" component={BazaarCats3D} width={1080} height={1920} fps={CATS3D_FPS} durationInFrames={CATS3D_DURATION * CATS3D_FPS} />
      <Composition id="BazaarAd" component={BazaarAd} width={1080} height={1920} fps={AD_FPS} durationInFrames={AD_DURATION * AD_FPS} />
      <Composition id="BazaarCategories" component={BazaarCategories} width={1080} height={1920} fps={CATS_FPS} durationInFrames={CATS_DURATION * CATS_FPS} />
      <Composition id="BazaarGifts2" component={BazaarGifts2} width={1080} height={1920} fps={GIFTS2_FPS} durationInFrames={GIFTS2_DURATION * GIFTS2_FPS} />
      <Composition id="BazaarGifts" component={BazaarGifts} width={1080} height={1920} fps={30} durationInFrames={GIFTS_DURATION * 30} />
      <Composition id="BazaarPromo" component={BazaarPromo} width={1080} height={1920} fps={30} durationInFrames={BAZAAR_DURATION * 30} />
    </>
  );
};
