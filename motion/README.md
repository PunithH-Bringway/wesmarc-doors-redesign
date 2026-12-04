# Motion and 3D setup

Status: 2026-12-03

| Tool | State | Where |
|---|---|---|
| ffmpeg 9.1 | installed (Homebrew) | `/opt/homebrew/bin/ffmpeg` |
| Blender 5.3 | installed | `/Applications/Blender.app`, CLI `blender` |
| Blender MCP addon | **installed and enabled** in Blender 5.3 prefs | source: `blender/vendor/blender-mcp/addon.py` (repo ahujasid/blender-mcp @ b66b871) |
| Blender MCP server | added 2026-12-04 (project scope) | `.mcp.json` → `uvx mcp-for-blender` |
| Remotion | scaffolded, deps installed, renders | `remotion/` |
| lemo-opuscar | library cloned + core deps installed | `~/lemo-opuscar` (style: `styles/teardown`) |

## The one step left: connect Blender

Add the MCP server once in the project folder (`uvx mcp-for-blender`), then:

```bash
uvx mcp-for-blender
```

Open Blender, and in Blender's sidebar (N) → **BlenderMCP** tab, click **Connect**. The addon listens on `localhost:9876` only.

The addon also has optional cloud asset sources (Hyper3D Rodin, Sketchfab, Poly Pizza) that use API keys. Leave them off. Every model of the door is built from Wesmarc's own drawings.

## What each tool will make

| Output | Tool | Needs from client |
|---|---|---|
| Accurate door system model (rebated leaf, wall-wrap frame, seal, 2E/3E hinges, mortise lock, 5 locking points) | Blender (via MCP, or scripts in `blender/`) | CAD/DXF of the leaf, frame and seal profile; hardware drawings |
| "It closes into itself" scroll sequence (replaces the flat drawing on the Entrance page) | Blender → PNG/AVIF image sequence | same as above |
| Hero stills in each veneer (no text in images) | Blender | veneer scans (full-res) |
| "Anatomy of a Super Door" film, 30–60 s | lemo-opuscar `teardown` style | CAD + BOM + spec sheet answers (see `docs/spec-sheet.md`) |
| Homepage hero loop, social cuts, captions in code | Remotion | factory and install footage |

## Findings
- `reference/current-site/video/Door-Install872024-1.mp4` (1080p, 65 s) is a **3D animated install explainer**: walnut frame + door + lock. Its "Step 01…06" text is baked in, it sits on a dark ground, and it ends on a red logo card. It can't be used on the site as it is. It is useful as a **modelling reference**, and it means the client (or their agency) has a 3D model. **Ask the client for that source file (.blend/.max/.c4d/.fbx).** It would save the modelling phase.
- `blender/smoke_door.py` → `blender/renders/smoke.png` proves the headless render pipeline works. It is a placeholder box door, not a product model.
- **First door model (2026-12-04):** `blender/door_system.py` builds the door system in live Blender through MCP: wall, wall-wrap frame (jambs, head, 60 mm architraves on both faces), the 45 mm leaf with its rebate lip on 3 sides, the seal and the handle. It also sets up a light studio with two cameras. Saved as `blender/door_system.blend`. Renders: `renders/cam_hero_natural-oak.png` (3/4 view, door ajar) and `renders/cam_rebate_natural-oak.png` (85 mm macro of the rebate step).
  - Built from boxes to the published dimensions. Lip size, jamb thickness and the joints are guesses marked `TODO` in the script. The architraves use butt joints, not 45° mitres.
  - The oak is procedural, not a scan. It is a pipeline test, not hero quality. Hero quality needs the client's CAD, a real veneer scan, and a styled room.
  - **Rebate close animation:** `rebate_section()` in the same script cuts the model through the lock height and keys 120 frames: the leaf swings 32° to 0 (f1–70), the seal compresses 2 mm (f64–74) and the deadbolt throws 21 mm (f84–104). It is saved as `blender/door_rebate_section.blend`. Rendered every 2nd frame to `renders/rebate_seq/` (transparent PNG), with `renders/rebate_close.mp4` as a 12 fps preview. WebP copies for the Entrance page are in `design/mockups/entrance/img/rebate/`. ffmpeg here has no libwebp; use `cwebp`.
  - To rebuild: in Blender, run `runpy.run_path(".../door_system.py")["build"]()`, then `["stage"]()`.

## Commands
```bash
cd motion/remotion && npm run dev
```
```bash
blender -b --python motion/blender/smoke_door.py -- "$PWD/motion/blender/renders/smoke.png"
```
```bash
sh ~/lemo-opuscar/scripts/setup.sh
```
