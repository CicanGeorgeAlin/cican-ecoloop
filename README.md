# CICAN ECOLOOP

**Make Every Journey Count.**

CICAN ECOLOOP is a mobile-first experiment in combining survey activity with safe, purposeful walking and eligible deposit-container returns. Its central idea is the **Combined Return Method**: use one journey to create more than one kind of value, and measure the result honestly.

## The Combined Return Method

1. Start one journey timer when you leave.
2. Walk safely and look for eligible deposit containers.
3. Complete surveys only when stationary and safe.
4. Return eligible containers through an authorised return point.
5. Finish the journey and record actual survey rewards, actual refunds, containers returned, distance and effort.
6. Review the combined return per hour.

**Accounting rule:** the journey clock measures total elapsed time once. Survey minutes may be recorded for analysis, but overlapping survey time is never added a second time.

## Features

- **The Method:** the project philosophy and practical manual.
- **Combined Journey Tracker:** persistent start, pause, resume and finish timer.
- **Combined results:** actual survey rewards plus actual deposit refunds, divided by total journey time.
- **Journey history:** review and delete saved journey records.
- **Survey bank:** separately record survey amounts, time, payment status and notes.
- **Physical recycling log:** separately record eligible 15c and 25c containers and refunds.
- **Calculator and dashboard:** compare values and track physical recycling goals.
- **Book section:** connect an existing recycling publication.
- **Data portability:** JSON backup/restore and CSV export include combined journey records.

## Data, privacy and limitations

- The site is static and does not require an account.
- Records are stored in the browser on the device being used. They are not automatically synchronised between devices or shared with other visitors.
- Export JSON backups regularly if you want to preserve or move your records.
- Journey records are kept separate from the older survey and recycling logs to avoid automatically double-counting entries.
- Only enter survey rewards actually earned and refunds actually received. Pending rewards are not confirmed earnings.
- Calculated deposit values are estimates. Scheme eligibility and machine acceptance determine the actual refund.
- This project is a personal measurement tool, not a promise of income. Results depend on survey availability, qualification, container availability, walking distance and time.
- Personal safety comes first. Do not use a phone while crossing roads or navigating hazards; stop somewhere safe before completing surveys. Never handle broken, sharp, contaminated or unsafe items.

## Run locally

Open `index.html` in a modern browser. No server or build step is required.

## GitHub Pages

The production site is intended to publish from the `main` branch, root folder:

https://cicangeorgealin.github.io/cican-ecoloop/

The protected original V1 baseline is kept on branch `v1-baseline-2026-11-26`.

© CICAN GEORGE ALIN · CICAN ECOLOOP


## Dublin Re-turn discovery map

The public return-point discovery map is available at:

https://cicangeorgealin.github.io/cican-ecoloop/return-map.html

It adds a searchable, mobile-first Leaflet map, shop/area/Eircode search, a staged map-pin loader, GPS centring, Google Maps directions, access-verification filters and a quick 15c/25c deposit estimator. The original journey tracker, history, survey log, recycling log, calculator, and data portability remain in the main application.

### Location data and verification

- `data/return-points.json` contains a selected set of Dublin and County Dublin reverse-vending-machine listings discovered through the independent Is It Full? directory: https://isitfull.ie/find/dublin/
- A source coverage check on 5 December 2026 found 523 listings displayed by that independent directory; the CICAN dataset contained 109 selected records at that snapshot. On 5 December 2026, 24 additional candidate entries were checked against the live directory listing, bringing the selected dataset to 133 records; this is still a partial subset, not a complete register. The website discloses this gap so visitors do not mistake the partial dataset for a complete directory. Counts can change as the source changes.
- The official Re-turn locator remains the authoritative consumer source: https://re-turn.ie/#WhereToReturn
- A separate comparison source is BinDay's Re-turn machine directory: https://www.binday.ie/machines. Its page reported 250 locations nationally, including 71 in Dublin, when reviewed on 5 December 2026. BinDay describes its directory as a convenience guide rather than a live machine-availability feed; confirm current details with Re-turn or the retailer. These are directory-level counts only: CICAN has not exhaustively matched the individual BinDay entries to its own records. The page content reviewed exposed 25 of 250 entries, so no complete record-level comparison is claimed.
- Directory inclusion is not proof of current operation, exact machine position, indoor/outdoor placement, or 24-hour access.
- Until a location is independently checked, its access classification remains `unverified`. The 24/7, outdoor, and in-store filters intentionally return only records with verified classifications; the initial dataset does not assume these facts.
- Map positions are resolved from shop/area/Eircode text using the Photon geocoder (OpenStreetMap-based) and cached locally in the browser. A geocoded shop position is a discovery aid, not a surveyed machine coordinate.
- The current 133-record dataset is a selected discovery list, not a complete official register and not a list of manual-only return points. The 24 additional entries (Aldi Adamstown through Daybreak Crumlin) were confirmed as named listings and Eircodes on the source directory page during the 5 December 2026 review; this confirms directory presence only, not current machine operation or access conditions.

### Map technology

Leaflet, Leaflet.markercluster, OpenStreetMap tiles and Photon geocoding are loaded from their public services. The map is independent of CICAN TRANSPORT and CICAN DUBLIN; their map interaction patterns are references, not merged application code.
