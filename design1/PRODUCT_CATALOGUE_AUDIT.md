# Lotus Tubes — Product Catalogue Data Audit

**Audit Date:** 2026-12-17  
**Scope:** Full read-only inspection of all product data sources, category manifests, PDF catalogue mappings, and local product image assets in the Lotus Tubes repository.  
**Status:** Production files untouched; findings below are based on direct source-code inspection and visual inspection of product photographs.

---

## 1. Executive Summary

The Lotus Tubes repository currently contains **three separate product/category data sources** that are out of sync with each other and with the actual image files stored under `client/public/assets/images/products images/`:

| Data Source | File Path | Total Records | Missing Image Files | Confirmed Visual Mismatches | Duplicate Primary Images |
| :--- | :--- | :---: | :---: | :---: | :---: |
| **Client Master Products** | `client/src/data/productsData.js` | 30 | 0 | **6** (plus 1 composite kit) | 3 pairs (6 records) |
| **Client Mega-Menu / Categories** | `client/src/data/categoriesManifest.js` | 53 (across 11 categories) | 0 | **11+** (wrong product/category/link) | Multiple |
| **Server Seed / API Catalogue** | `server/src/data/catalogData.js` | 55 | **55 (100%)** | N/A (broken `.svg`/`.jpg` paths) | Multiple |

**Root Cause:**
1. **Unverified Image-to-Product Assignment:** Product photographs were originally organized into 35 folders under `client/public/assets/images/products images/` with camera filenames (`TPM-10.jpg`, `TPM-377.jpg`, etc.). Several folders were mislabelled or reused as generic placeholders (most critically, `PIPEHOLDING CLAMP/TPM-377.jpg` and `TPM-376.jpg` were assigned to all Sanitary Gaskets).
2. **Client vs. Server Schema Drift:** `server/src/data/catalogData.js` still references legacy `/assets/images/products/.../*.svg` paths that do not exist in `client/public/`, whereas `client/src/data/productsData.js` was updated to `/assets/images/products images/.../*.jpg` for 30 items.
3. **Mega-Menu Link & Image Recycling:** `client/src/data/categoriesManifest.js` lists 53 items across 11 categories (including Pumps, Semiconductor, Data Cooling), but maps many of them to unrelated product photos and unrelated `/product/<slug>` routes.

---

## 2. Detailed Findings — `client/src/data/productsData.js` (30 Products)

### 2.1 Confirmed Product-to-Image Mismatches (6 Products)

Visually inspected using image inspection against actual `.jpg` files:

1. **`epdm-tri-clamp-gasket` — EPDM Tri-Clamp Gasket (Black / White)**
   - **Assigned Image:** `/assets/images/products images/PIPEHOLDING CLAMP/TPM-377.jpg`
   - **Visual Reality:** Photograph shows a **Stainless Steel Pipe Holding Clamp** with a welded mounting stem and wing nut — **NOT a gasket**.
   - **Status:** `INCORRECT MAPPING` -> **NEEDS VERIFICATION** (no standalone EPDM gasket photograph exists in the verified image folders; `ss sms union/TPM-378.jpg` shows a black union gasket alongside union parts).

2. **`ptfe-tri-clamp-gasket` — PTFE (Teflon) Tri-Clamp Gasket**
   - **Assigned Image:** `/assets/images/products images/PIPEHOLDING CLAMP/TPM-376.jpg`
   - **Visual Reality:** Photograph shows a **Stainless Steel Pipe Holding Clamp** with a mounting stem — **NOT a PTFE gasket**.
   - **Status:** `INCORRECT MAPPING` -> **NEEDS VERIFICATION** (no standalone PTFE gasket photograph exists).

3. **`viton-tri-clamp-gasket` — Viton (FKM) Tri-Clamp Gasket**
   - **Assigned Image:** `/assets/images/products images/PIPEHOLDING CLAMP/TPM-377.jpg`
   - **Visual Reality:** Duplicate of `epdm-tri-clamp-gasket` and shows a **Stainless Steel Pipe Holding Clamp** — **NOT a Viton gasket**.
   - **Status:** `INCORRECT MAPPING` -> **NEEDS VERIFICATION**.

4. **`ss-sanitary-sampling-valve` — SS Sanitary Aseptic Sampling Valve**
   - **Assigned Image:** `/assets/images/products images/mini hex ball valve/TPM-318.jpg`
   - **Visual Reality:** Photograph shows a **Mini Hex Ball Valve** with a blue plastic wing handle and a "LOTUS IMPEX" sticker — **NOT an aseptic sanitary sampling valve**.
   - **Status:** `INCORRECT MAPPING` -> **NEEDS VERIFICATION** (no dedicated aseptic sampling valve photo found in `products images/`).

5. **`ss-sanitary-eccentric-reducer` — SS Sanitary Eccentric Reducer**
   - **Assigned Image:** `/assets/images/products images/SS CONCENTRIC REDUCER/TPM-125.jpg`
   - **Visual Reality:** Photograph shows a **Concentric Reducer** (symmetric cone, laser-marked `SS316L EP REDUCER 4" X 1.5"`) — **NOT an eccentric reducer** (which has an offset flat-top/flat-bottom centerline).
   - **Status:** `INCORRECT MAPPING` -> **NEEDS VERIFICATION** (no eccentric reducer folder exists in `products images/`).

6. **`ss-sanitary-reducing-tee` — SS Sanitary Reducing Tee**
   - **Assigned Image:** `/assets/images/products images/SS BUTWELDED TEE/TPM-132.jpg`
   - **Visual Reality:** Photograph shows an **Equal Butt-Weld Tee** (all three ports have the same diameter) — **NOT a reducing tee**.
   - **Status:** `INCORRECT MAPPING` -> **NEEDS VERIFICATION** (no reducing tee photo verified).

### 2.2 Composite / Kit Image Used for Single Product (1 Product)

- **`silicone-tri-clamp-gasket` — Silicone Tri-Clamp Gasket (Platinum Cured)**
  - **Assigned Image:** `/assets/images/products images/SS MP PIPE/TC CLAMP/TPM-391.jpg`
  - **Visual Reality:** Shows a complete Tri-Clamp assembly kit (1 hinged TC clamp, 2 ferrules, and 3 translucent silicone gaskets). While silicone gaskets are visible in the frame, it is a kit photo rather than a standalone gasket photo.
  - **Status:** `PARTIAL / ILLUSTRATIVE` — usable with a note, or replace with a dedicated gasket-only photo when available.

### 2.3 Duplicate Primary Images (3 Pairs)

1. `/assets/images/products images/SS EP PIPE/TPM-10.jpg` is used as primary image for both:
   - `ss-316l-ep-pipe` (SS 316L Electro Polished Sanitary Pipe)
   - `ss-304-ep-pipe` (SS 304 Electro Polished Sanitary Pipe)
   - *Available alternative in `SS EP PIPE/`:* `TPM-11.jpg`, `TPM-12.jpg`, `TPM-13.jpg`, `TPM-16.jpg` (note: `TPM-11.jpg` is already used by `ss-316l-sanitary-pipe`).
2. `/assets/images/products images/SS MP PIPE/TPM-2.jpg` is used as primary image for both:
   - `ss-304-mp-pipe` (SS 304 Mechanical Polished Sanitary Pipe)
   - `ss-304-dairy-tube` (SS 304 Dairy Tube)
   - *Available alternative:* `SS ROUND POLISH PIPE/TPM-58.jpg` or distinct `SS MP PIPE/` frames.
3. `/assets/images/products images/PIPEHOLDING CLAMP/TPM-377.jpg` is duplicated on `epdm-tri-clamp-gasket` and `viton-tri-clamp-gasket` (and both are wrong).

---

## 3. Detailed Findings — `client/src/data/categoriesManifest.js` (53 Items)

Critical category, image, and routing mismatches observed:

| Category | Listed Item | Assigned Image | Linked Route | Issue |
| :--- | :--- | :--- | :--- | :--- |
| `sanitary-valves` | Flow Diverter Valve | `SS SML CROSS TEE/TPM-153.jpg` | `/product/ss-sanitary-equal-tee` | **4-Way Cross Tee** photo & Equal Tee link used for a Valve! |
| `sanitary-valves` | Pressure Relief Standard | `mini hex ball valve/TPM-318.jpg` | `/product/ss-3-piece-ball-valve-tc` | **Mini Hex Ball Valve** photo used for Pressure Relief Valve! |
| `sanitary-valves` | Angle Seat Valve | `SS BLOCK VALVE TC END/sanitary-3-way-block-valve.jpg` | `/product/ss-316l-diaphragm-valve` | **3-Way Block Valve** photo & Diaphragm Valve link! |
| `sanitary-pumps` | All 4 Centrifugal Pumps | `SS PNUEMATIC BUTTERFLY VALVE/sanitary-centrifugal-pump.jpg` | `/product/pneumatic-sanitary-ball-valve` | Pump photo stored inside Butterfly Valve folder; all 4 link to Ball Valve! |
| `sanitary-gasket` | TC Clamp Gasket & Flange Gasket | `PIPEHOLDING CLAMP/TPM-377.jpg` & `TPM-376.jpg` | `/product/epdm-tri-clamp-gasket`, `/product/ptfe-tri-clamp-gasket` | **Pipe Holding Clamp** photos used for Gaskets! |
| `semiconductor` | Semi Conductor - Product Adapt | `SS CONCENTRIC REDUCER/TPM-123.jpg` | `/product/ss-316l-seamless-sanitary-tube` | Concentric Reducer photo linked to Seamless Tube! |
| `sanitary-fittings` | Bio Pharma (BPE) Fittings | `SS BUTWELDED TEE/TPM-132.jpg` | `/product/ss-tri-clamp-ferrule` | Butt-welded Tee photo linked to TC Ferrule! |
| `sanitary-fittings` | Sanitary Welded Fittings | `SS BUTWELDED ELBOW/TPM-136.jpg` | `/product/ss-sanitary-equal-tee` | Elbow photo linked to Equal Tee! |

---

## 4. Detailed Findings — `server/src/data/catalogData.js` (55 Items)

- **55 out of 55** product records reference non-existent paths under `/assets/images/products/pipes/*.svg`, `/assets/images/products/fittings/*.svg`, `/assets/images/products/valves/*.svg`, `/assets/images/products/gaskets/*.svg`, and `/assets/images/products/accessories/*.svg`.
- None of these `.svg` files exist in `client/public/assets/images/`.
- Additionally, `server/src/data/catalogData.js` contains 25 product IDs not present in `client/src/data/productsData.js` (e.g., `ss-304-pharma-tube`, `ss-316l-pharma-tube`, `ss-sanitary-cross`, `ss-sanitary-end-cap`, `ss-sanitary-manhole-cover`, `pneumatic-butterfly-valve`, `pneumatic-diaphragm-valve`). Note that photos for several of these (e.g., `SS SML CROSS TEE/TPM-153.jpg`, `SS MANHOLE/`, `SS PNUEMATIC BUTTERFLY VALVE/`, `SS PNUEMATIC DIAPHGRAM VALVE/`) **do** exist in `client/public/assets/images/products images/`!

---

## 5. Recommended Corrections

1. **Single Source of Truth:** Consolidate `client/src/data/productsData.js` and `server/src/data/catalogData.js` so both frontend and backend share verified `/assets/images/products images/...` paths.
2. **Quarantine Mismatched Images:** Remove `PIPEHOLDING CLAMP/TPM-376.jpg` and `TPM-377.jpg` from all Gasket products; assign them exclusively to a `SS Sanitary Pipe Holding Clamp` product.
3. **Photograph Missing SKUs:** Capture or source verified photographs for:
   - Standalone EPDM, PTFE, and Viton Tri-Clamp Gaskets
   - SS Sanitary Eccentric Reducer (offset centerline)
   - SS Sanitary Reducing Tee (smaller branch port)
   - SS Sanitary Aseptic Sampling Valve
4. **Fix `CATEGORIES_MANIFEST` Links:** Ensure every mega-menu item links to its matching product slug rather than an unrelated product.
5. **Prototype Handling:** The three redesign prototypes in `design1/` use a **strictly verified subset** of products whose photographs were visually confirmed, and clearly label any unverified items as `NEEDS VERIFICATION` rather than displaying wrong hardware photos.
