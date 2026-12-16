# Lotus Tubes — Product-to-Image Mapping Report

**Comparison:** Existing Mapping (`client/src/data/productsData.js`) vs. Visually Verified Mapping  
**Inspection Method:** Direct visual inspection of `.jpg` assets in `client/public/assets/images/products images/`.

---

## 1. Old Mapping vs. Verified Mapping Table (30 Client Products)

| # | Product ID | Product Name | Current Assigned Image | Visual Reality | Status | Recommended / Verified Image |
| :---: | :--- | :--- | :--- | :--- | :---: | :--- |
| 1 | `ss-316l-ep-pipe` | SS 316L Electro Polished (EP) Sanitary Pipe | `SS EP PIPE/TPM-10.jpg` | Mirror-finish EP SS pipe bore | **VERIFIED** | `SS EP PIPE/TPM-10.jpg` |
| 2 | `ss-304-ep-pipe` | SS 304 Electro Polished (EP) Sanitary Pipe | `SS EP PIPE/TPM-10.jpg` | Mirror-finish EP SS pipe bore (duplicate of #1) | **DUPLICATE** | `SS EP PIPE/TPM-12.jpg` (distinct EP pipe angle) |
| 3 | `ss-316l-mp-pipe` | SS 316L Mechanical Polished (MP) Sanitary Pipe | `SS MP PIPE/TPM-1.jpg` | Brushed/MP SS pipe | **VERIFIED** | `SS MP PIPE/TPM-1.jpg` |
| 4 | `ss-304-mp-pipe` | SS 304 Mechanical Polished (MP) Sanitary Pipe | `SS MP PIPE/TPM-2.jpg` | Brushed/MP SS pipe | **VERIFIED** | `SS MP PIPE/TPM-2.jpg` |
| 5 | `ss-316l-fittings-range` | SS 316L Sanitary Pipe Fittings Range | `cover page/TPM-195.jpg` | Group shot of SS pipes, bends, tees, reducers, ferrules | **VERIFIED** | `cover page/TPM-195.jpg` |
| 6 | `ss-sanitary-90-bend` | SS Sanitary 90° Bend (SS 304 & SS 316L) | `SS LONG BEND/TPM-100.jpg` | 90° sanitary long bend | **VERIFIED** | `SS LONG BEND/TPM-100.jpg` |
| 7 | `ss-sanitary-equal-tee` | SS Sanitary Equal Tee (SS 304 & SS 316L) | `SS EQUAL TEE/TPM-103.jpg` | Equal-diameter sanitary tee | **VERIFIED** | `SS EQUAL TEE/TPM-103.jpg` |
| 8 | `ss-sanitary-reducing-tee` | SS Sanitary Reducing Tee | `SS BUTWELDED TEE/TPM-132.jpg` | Equal-diameter butt-weld tee (all 3 ports equal) | **MISMATCH** | **NEEDS VERIFICATION** (supply reducing tee photo) |
| 9 | `ss-sanitary-concentric-reducer` | SS Sanitary Concentric Reducer | `SS CONCENTRIC REDUCER/TPM-121.jpg` | Concentric reducer (`SS316L EP REDUCER 4" X 1.5"`) | **VERIFIED** | `SS CONCENTRIC REDUCER/TPM-121.jpg` |
| 10 | `ss-sanitary-eccentric-reducer` | SS Sanitary Eccentric Reducer | `SS CONCENTRIC REDUCER/TPM-125.jpg` | Concentric reducer (symmetric cone, not eccentric) | **MISMATCH** | **NEEDS VERIFICATION** (supply eccentric reducer photo) |
| 11 | `ss-tri-clamp-ferrule` | SS Tri-Clamp Ferrule (Long & Short) | `SS MP PIPE/TC CLAMP/TPM-394.jpg` | Two SS Tri-Clamp ferrules | **VERIFIED** | `SS MP PIPE/TC CLAMP/TPM-394.jpg` |
| 12 | `ss-tri-clamp-clamp` | SS Tri-Clamp Heavy Duty Clamp | `SS MP PIPE/TC CLAMP/TPM-396.jpg` | Single-pin hinged Tri-Clamp clamp | **VERIFIED** | `SS MP PIPE/TC CLAMP/TPM-396.jpg` |
| 13 | `silicone-tri-clamp-gasket` | Silicone Tri-Clamp Gasket (Platinum Cured) | `SS MP PIPE/TC CLAMP/TPM-391.jpg` | Full TC kit (clamp + ferrules + 3 silicone gaskets) | **PARTIAL** | `SS MP PIPE/TC CLAMP/TPM-391.jpg` (label as assembly kit until gasket-only photo added) |
| 14 | `ss-sms-union` | SS SMS Union Complete | `ss sms union/TPM-378.jpg` | SMS union nut, liner, male part & black gasket | **VERIFIED** | `ss sms union/TPM-378.jpg` |
| 15 | `ss-sanitary-butterfly-valve` | SS Sanitary Butterfly Valve | `SS BUTTERFLY VALVE/TPM-225.jpg` | SS butterfly valve with TC ends & pull handle | **VERIFIED** | `SS BUTTERFLY VALVE/TPM-225.jpg` |
| 16 | `ss-316l-diaphragm-valve` | SS 316L Sanitary Diaphragm Valve | `SS DAIPHGRAM VALVE CASTING/TPM-205.jpg` | DN25 316L diaphragm valve with handwheel & TC ends | **VERIFIED** | `SS DAIPHGRAM VALVE CASTING/TPM-205.jpg` |
| 17 | `ss-3-piece-ball-valve-tc` | SS 3-Piece Sanitary Ball Valve with TC End | `SS 3PCS BALL VALVE TC END/TPM-370.jpg` | Three 3-piece TC ball valves with blue handles | **VERIFIED** | `SS 3PCS BALL VALVE TC END/TPM-370.jpg` |
| 18 | `pneumatic-sanitary-ball-valve` | Pneumatic Actuated Sanitary Ball Valve | `SS 3PCS BALL VALVE TC END/pneumatic-sanitary-ball-valve-tc.jpg` | Pneumatic actuator mounted on 3-piece TC ball valve | **VERIFIED** | `SS 3PCS BALL VALVE TC END/pneumatic-sanitary-ball-valve-tc.jpg` |
| 19 | `ss-sanitary-sampling-valve` | SS Sanitary Aseptic Sampling Valve | `mini hex ball valve/TPM-318.jpg` | Mini Hex Ball Valve with blue wing handle | **MISMATCH** | **NEEDS VERIFICATION** (reassign `TPM-318.jpg` to Mini Hex Ball Valve) |
| 20 | `ss-sanitary-spray-ball` | SS Sanitary Rotary & Static Spray Ball | `SS SPRAY BALL VALVE/TPM-310.jpg` | Rotary slotted SS spray ball | **VERIFIED** | `SS SPRAY BALL VALVE/TPM-310.jpg` |
| 21 | `ss-304-sanitary-pipe` | SS 304 Sanitary Pipe | `SS MP PIPE/TPM-14.jpg` | SS MP sanitary pipe | **VERIFIED** | `SS MP PIPE/TPM-14.jpg` |
| 22 | `ss-316l-sanitary-pipe` | SS 316L Sanitary Pipe | `SS EP PIPE/TPM-11.jpg` | SS EP sanitary pipe | **VERIFIED** | `SS EP PIPE/TPM-11.jpg` |
| 23 | `ss-304-seamless-sanitary-tube` | SS 304 Seamless Sanitary Tube | `SS ROUND POLISH PIPE/TPM-57.jpg` | Round polished SS tube with Lotus Tubes label | **VERIFIED** | `SS ROUND POLISH PIPE/TPM-57.jpg` |
| 24 | `ss-316l-seamless-sanitary-tube` | SS 316L Seamless Sanitary Tube | `SS EP PIPE/TPM-16.jpg` | SS EP sanitary tube | **VERIFIED** | `SS EP PIPE/TPM-16.jpg` |
| 25 | `ss-304-dairy-tube` | SS 304 Dairy Tube | `SS MP PIPE/TPM-2.jpg` | Duplicate of #4 (`ss-304-mp-pipe`) | **DUPLICATE** | `SS ROUND POLISH PIPE/TPM-58.jpg` (or distinct MP pipe photo) |
| 26 | `epdm-tri-clamp-gasket` | EPDM Tri-Clamp Gasket | `PIPEHOLDING CLAMP/TPM-377.jpg` | SS Pipe Holding Clamp with mounting stem | **MISMATCH** | **NEEDS VERIFICATION** (supply EPDM gasket photo) |
| 27 | `ptfe-tri-clamp-gasket` | PTFE (Teflon) Tri-Clamp Gasket | `PIPEHOLDING CLAMP/TPM-376.jpg` | SS Pipe Holding Clamp with mounting stem | **MISMATCH** | **NEEDS VERIFICATION** (supply PTFE gasket photo) |
| 28 | `viton-tri-clamp-gasket` | Viton (FKM) Tri-Clamp Gasket | `PIPEHOLDING CLAMP/TPM-377.jpg` | SS Pipe Holding Clamp with mounting stem (duplicate of #26) | **MISMATCH** | **NEEDS VERIFICATION** (supply Viton gasket photo) |
| 29 | `ss-sanitary-non-return-valve` | SS Sanitary Non-Return / Check Valve | `ss nrv tc end/TPM-238 - Copy.jpg` | SS sanitary spring check valve with TC clamp | **VERIFIED** | `ss nrv tc end/TPM-238 - Copy.jpg` |
| 30 | `ss-sanitary-pipe-spool` | SS Sanitary Pipe Spool | `cover page/TPM-195.jpg` | Group fittings shot (duplicate of #5) | **ILLUSTRATIVE** | `cover page/TPM-195.jpg` (or custom fabricated spool photo) |

---

## 2. Verified Assets Available But Under-Utilized in `productsData.js`

The following genuine, studio-photographed product folders exist in `client/public/assets/images/products images/` and can be added cleanly as verified catalogue items:

- **SS Sanitary 4-Way Cross Tee:** `SS SML CROSS TEE/TPM-153.jpg` (visually verified)
- **SS Sanitary In-Line Sight Glass (TC End):** `SS SLIGHT GLASS TC END/TPM-324.jpg` (visually verified)
- **SS Sanitary Pipe Holding Clamp:** `PIPEHOLDING CLAMP/TPM-377.jpg` & `TPM-376.jpg` (visually verified)
- **SS Mini Hex Ball Valve:** `mini hex ball valve/TPM-318.jpg` (visually verified)
- **SS TC 90° Bend:** `SS TC BEND/TPM-177.jpg`
- **SS Short Elbow:** `SS SHORT ELBOW/TPM-118.jpg`
- **SS Pneumatic Butterfly Valve:** `SS PNUEMATIC BUTTERFLY VALVE/pneumatic-sanitary-butterfly-valve.jpg`
- **SS Pneumatic Diaphragm Valve:** `SS PNUEMATIC DIAPHGRAM VALVE/pneumatic-sanitary-diaphragm-valve.jpg`
- **SS Flush Bottom Diaphragm Valve:** `SS FLUSH BOTTOM DIAPHGRAM VALVE/sanitary-flush-bottom-diaphragm-valve.jpg`
- **SS 3-Way Block Valve (TC End):** `SS BLOCK VALVE TC END/sanitary-3-way-block-valve.jpg`
- **SS Sanitary Manhole:** `SS MANHOLE/` (11 files)
