#!/usr/bin/env python3
"""Build web-optimized WebP images for the folio site.

Reads curated source images from the mercor archive, resizes to <=1600px
long edge, exports WebP q82 into public/images/<slug>/NN.webp, and writes
src/data/images.json mapping slug -> [{src, w, h}] (first image = card thumb).
"""
import json
import os
from PIL import Image

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))  # mercor/
OUT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "public", "images"))
MANIFEST = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "src", "data", "images.json"))
MAX_EDGE = 1600
QUALITY = 82

AIC = "AI consulting"
W3 = "portfolios/Suede_Web3_Design_Portfolio"
V2A = "portfolios/stuart_paul_portfolio-FINAL-v2a"
SDP = "portfolios/suede_design_portfolio"

# slug -> list of source paths relative to mercor root (first = card thumbnail)
SELECTIONS: dict[str, list[str]] = {
    # ---- flagship engagements ----
    "rumi": [
        "RUMI/sample-02-product-ui.png",
        "RUMI/sample-01-cover.png",
        "RUMI/sample-03-product-features.png",
        # sample-04-invitation.png excluded: contains colleagues' personal contact info
    ],
    "raidguild": [
        "RaidGuild/website-screens_0000s_0000_c1.png",
        "RaidGuild/website-screens_0000s_0001_c2.png",
        "RaidGuild/website-screens_0000s_0003_7.png",
        "RaidGuild/website-screens_0000s_0005_c1.png",
        "RaidGuild/website-screens_0000s_0007_c2.png",
        "RaidGuild/website-screens_0000s_0008_6.png",
        "RaidGuild/website-screens_0000s_0009_c4.png",
        "RaidGuild/website-screens_0000s_0010_1.png",
        "RaidGuild/website-screens_0000s_0011_1.png",
        "RaidGuild/website-screens_0000s_0012_3.png",
    ],
    "tergar": [
        "tergar/sample-01-cover.png",
        "tergar/sample-02-ecosystem-infographic.png",
        "tergar/sample-03-samadhi-aerial-render.png",
        "tergar/sample-04-logo-close.png",
    ],
    # ---- portfolio decks ----
    "hats-signer-gate": [
        f"{W3}/Hats Signer Gate Frontend/page3_asset_04.png",
        f"{W3}/Hats Signer Gate Frontend/page3_asset_03.png",
        f"{W3}/Hats Signer Gate Frontend/page3_asset_02.png",
        f"{W3}/Hats Signer Gate Frontend/page3_asset_01.png",
        f"{W3}/Hats Signer Gate Frontend/page3_asset_05.png",
        f"{W3}/Hats Signer Gate Frontend/page3_asset_07.png",
        f"{W3}/Hats Signer Gate Frontend/spread.png",
    ],
    "collab-land": [
        f"{W3}/Collab.Land Token Gate Demo/page4_asset_01.png",
        f"{W3}/Collab.Land Token Gate Demo/page4_asset_05.png",
        f"{W3}/Collab.Land Token Gate Demo/page4_asset_06.png",
        f"{W3}/Collab.Land Token Gate Demo/page4_asset_02.png",
        f"{W3}/Collab.Land Token Gate Demo/page4_asset_03.png",
        f"{W3}/Collab.Land Token Gate Demo/page4_asset_07.png",
        f"{W3}/Collab.Land Token Gate Demo/spread.png",
    ],
    "threshr": [
        f"{W3}/Threshr - App and B2B Landing/page2_asset_09.png",
        f"{W3}/Threshr - App and B2B Landing/page2_asset_08.png",
        f"{W3}/Threshr - App and B2B Landing/page2_asset_01.png",
        f"{W3}/Threshr - App and B2B Landing/page2_asset_02.png",
        f"{W3}/Threshr - App and B2B Landing/page2_asset_04.png",
        f"{W3}/Threshr - App and B2B Landing/page2_asset_06.png",
        f"{W3}/Threshr - App and B2B Landing/spread.png",
    ],
    "3d-poaps": [
        f"{W3}/3D POAPs, Logos, Hype and Ruminations/page4_asset_13.png",
        f"{W3}/3D POAPs, Logos, Hype and Ruminations/page4_asset_19.png",
        f"{W3}/3D POAPs, Logos, Hype and Ruminations/page4_asset_20.png",
        f"{W3}/3D POAPs, Logos, Hype and Ruminations/page4_asset_02.png",
        f"{W3}/3D POAPs, Logos, Hype and Ruminations/page4_asset_21.png",
        f"{W3}/3D POAPs, Logos, Hype and Ruminations/page4_asset_28.png",
        f"{W3}/3D POAPs, Logos, Hype and Ruminations/spread.png",
    ],
    "groundwork": [
        f"{V2A}/Groundwork/page2_asset_01.png",
        f"{V2A}/Groundwork/page2_asset_02.png",
        f"{V2A}/Groundwork/page2_asset_03.png",
        f"{V2A}/Groundwork/page2_asset_04.png",
        f"{V2A}/Groundwork/page3_asset_01.png",
        f"{V2A}/Groundwork/page3_asset_02.png",
        f"{V2A}/Groundwork/spread_p1.png",
        f"{V2A}/Groundwork/spread_p2.png",
    ],
    "filmfunds": [
        f"{V2A}/FilmFunds/page7_asset_01.png",
        f"{V2A}/FilmFunds/page7_asset_02.png",
        f"{V2A}/FilmFunds/page7_asset_03.png",
        f"{V2A}/FilmFunds/page7_asset_05.png",
        f"{V2A}/FilmFunds/page7_asset_07.png",
        f"{V2A}/FilmFunds/page7_asset_08.png",
        f"{V2A}/FilmFunds/spread.png",
    ],
    "literacypro": [
        f"{V2A}/LiteracyPro Systems/page6_asset_01.png",
        f"{V2A}/LiteracyPro Systems/page6_asset_02.png",
        f"{V2A}/LiteracyPro Systems/page6_asset_03.png",
        f"{V2A}/LiteracyPro Systems/page6_asset_04.png",
        f"{V2A}/LiteracyPro Systems/page6_asset_06.png",
        f"{V2A}/LiteracyPro Systems/spread.png",
    ],
    "logos-brands": [
        f"{V2A}/Logos and Brands/page9_asset_21.png",
        f"{V2A}/Logos and Brands/page9_asset_17.png",
        f"{V2A}/Logos and Brands/page9_asset_16.png",
        f"{V2A}/Logos and Brands/page9_asset_10.png",
        f"{V2A}/Logos and Brands/page9_asset_08.png",
        f"{V2A}/Logos and Brands/page9_asset_05.png",
        f"{V2A}/Logos and Brands/page9_asset_04.png",
        f"{V2A}/Logos and Brands/page9_asset_03.png",
        f"{V2A}/Logos and Brands/spread.png",
    ],
    "savoya": [
        f"{V2A}/Savoya/page4_asset_01.png",
        f"{V2A}/Savoya/page4_asset_02.png",
        f"{V2A}/Savoya/page5_asset_03.png",
        f"{V2A}/Savoya/page5_asset_01.png",
        f"{V2A}/Savoya/page5_asset_02.png",
        f"{V2A}/Savoya/spread_p1.png",
        f"{V2A}/Savoya/spread_p2.png",
    ],
    "vitreous-partners": [
        f"{V2A}/Vitreous Partners/page8_asset_10.png",
        f"{V2A}/Vitreous Partners/page8_asset_11.png",
        f"{V2A}/Vitreous Partners/page8_asset_01.png",
        f"{V2A}/Vitreous Partners/page8_asset_03.png",
        f"{V2A}/Vitreous Partners/page8_asset_05.png",
        f"{V2A}/Vitreous Partners/page8_asset_06.png",
        f"{V2A}/Vitreous Partners/spread.png",
    ],
    "crypto-mondays": [
        f"{SDP}/Crypto Mondays - Asheville Event Flyer/page2_asset_03.png",
        f"{SDP}/Crypto Mondays - Asheville Event Flyer/page2_asset_01.png",
        f"{SDP}/Crypto Mondays - Asheville Event Flyer/spread.png",
    ],
    "delegate-match": [
        f"{SDP}/Delegate Match Frame/page4_asset_06.png",
        f"{SDP}/Delegate Match Frame/page4_asset_05.png",
        f"{SDP}/Delegate Match Frame/page4_asset_04.png",
        f"{SDP}/Delegate Match Frame/page4_asset_11.png",
        f"{SDP}/Delegate Match Frame/page4_asset_01.png",
        f"{SDP}/Delegate Match Frame/page4_asset_08.png",
        f"{SDP}/Delegate Match Frame/spread.png",
    ],
    "metacamp": [f"{SDP}/MetaCamp - ETHDenver Invite Card/spread.png"],
    "pokt-network": [f"{SDP}/POKT Network/spread.png"],
    "pocket-arbitrage": [
        f"{SDP}/Pocket Arbitrage DeFi Dashboard/page5_asset_01.png",
        f"{SDP}/Pocket Arbitrage DeFi Dashboard/spread.png",
    ],
    "skungkwurks": [
        f"{SDP}/Skungkwurks/page6_asset_01.png",
        f"{SDP}/Skungkwurks/spread.png",
    ],
}

# AI consulting projects: every folder maps to slug -> sample-01.png
AI_FOLDERS = {
    "agent-blueprint": f"{AIC}/sedim3nt/Agent Blueprint",
    "agent-memory-sprint": f"{AIC}/sedim3nt/Agent Memory Sprint",
    "agent-vitals": f"{AIC}/sedim3nt/Agent Vitals",
    "agent-wallet": f"{AIC}/sedim3nt/Agent Wallet",
    "agentorchard": f"{AIC}/sedim3nt/AgentOrchard",
    "agentic-diagnostic": f"{AIC}/sedim3nt/Agentic Diagnostic",
    "cmprssn-diagnostic": f"{AIC}/sedim3nt/CMPRSSN Diagnostic and Survey",
    "cmprssn-signal": f"{AIC}/sedim3nt/CMPRSSN Signal",
    "claude-remote": f"{AIC}/sedim3nt/Claude Remote",
    "clean-slate": f"{AIC}/sedim3nt/Clean Slate",
    "contact-enrichment": f"{AIC}/sedim3nt/Contact Enrichment Agent",
    "displacement-index": f"{AIC}/sedim3nt/Displacement Index",
    "displacement-weather": f"{AIC}/sedim3nt/Displacement Weather",
    "enough-gauge": f"{AIC}/sedim3nt/Enough Gauge",
    "geolayers": f"{AIC}/sedim3nt/GeoLayers",
    "health-records": f"{AIC}/sedim3nt/Health Records",
    "lost-america": f"{AIC}/sedim3nt/Lost America",
    "mycomaps": f"{AIC}/sedim3nt/MycoMaps",
    "narrativedb": f"{AIC}/sedim3nt/NarrativeDB",
    "proof-of-care": f"{AIC}/sedim3nt/Proof of Care",
    "relational-layers": f"{AIC}/sedim3nt/Relational Layers",
    "rootbound": f"{AIC}/sedim3nt/Rootbound (Postage Floral)",
    "rootwork": f"{AIC}/sedim3nt/Rootwork",
    "sacred-compounds": f"{AIC}/sedim3nt/Sacred Compounds",
    "safespace": f"{AIC}/sedim3nt/SafeSpace",
    "safety-net": f"{AIC}/sedim3nt/Safety Net",
    "signal-intelligence": f"{AIC}/sedim3nt/Signal Intelligence Dashboard",
    "spirittree-dashboards": f"{AIC}/sedim3nt/SpiritTree Dashboards",
    "spirittree": f"{AIC}/sedim3nt/SpiritTree",
    "spore": f"{AIC}/sedim3nt/Spore",
    "telegram-knowledge-graph": f"{AIC}/sedim3nt/Telegram Knowledge Graph",
    "design-system-atlas": f"{AIC}/Suede0619/Design System Atlas",
    "landon-ridge": f"{AIC}/Suede0619/Landon Ridge",
    "lexstack": f"{AIC}/Suede0619/LexStack",
    "natural": f"{AIC}/Suede0619/Natural",
    "nrvana-ai": f"{AIC}/Suede0619/Nrvana AI",
    "nrvana-literature": f"{AIC}/Suede0619/Nrvana Literature",
    "nrvana-site": f"{AIC}/Suede0619/Nrvana Site",
    "psychedelic": f"{AIC}/Suede0619/Psychedelic",
    "regen-pioneers": f"{AIC}/Suede0619/Regen Pioneers",
    "studio-ai": f"{AIC}/Suede0619/Studio AI",
    "trad3wise": f"{AIC}/Suede0619/Trad3wise",
    "trading-research-agent": f"{AIC}/Suede0619/Trading Research Agent",
    "cryptolumenati": f"{AIC}/Suede0619/cryptoLumenati",
}
for slug, folder in AI_FOLDERS.items():
    SELECTIONS[slug] = [f"{folder}/sample-01.png"]


def process(slug: str, sources: list[str]) -> list[dict]:
    dest_dir = os.path.join(OUT, slug)
    os.makedirs(dest_dir, exist_ok=True)
    entries = []
    for i, rel in enumerate(sources, 1):
        src = os.path.join(ROOT, rel)
        if not os.path.exists(src) or os.path.getsize(src) < 1000:
            print(f"  !! missing/tiny source: {rel}")
            continue
        im = Image.open(src).convert("RGB")
        if max(im.size) > MAX_EDGE:
            im.thumbnail((MAX_EDGE, MAX_EDGE), Image.LANCZOS)
        name = f"{i:02d}.webp"
        im.save(os.path.join(dest_dir, name), "WEBP", quality=QUALITY, method=6)
        entries.append({"src": f"images/{slug}/{name}", "w": im.width, "h": im.height})
    return entries


def main() -> None:
    manifest = {}
    for slug, sources in SELECTIONS.items():
        print(f"-- {slug}")
        manifest[slug] = process(slug, sources)
    os.makedirs(os.path.dirname(MANIFEST), exist_ok=True)
    with open(MANIFEST, "w") as f:
        json.dump(manifest, f, indent=1)
    total = sum(len(v) for v in manifest.values())
    empty = [k for k, v in manifest.items() if not v]
    print(f"\n{total} images across {len(manifest)} projects. Empty: {empty or 'none'}")


if __name__ == "__main__":
    main()
