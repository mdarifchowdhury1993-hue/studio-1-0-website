# STUDIO 1.0 — Asset Audit & Placement Plan
Date: 31 December 2026
Target branch: `studio-1-0-redesign-preview`
Status: Audit only; no existing page or asset has been changed.

## 1. Repository audit

The current preview branch contains these website files:
- `index.html`, `catalogue.html`, `materials.html`
- `styles.css`, `script.js`, `sitemap.xml`, `robots.txt`
- `README.md`, `WEBSITE_UPDATE_NOTES_BN.md`
- `assets/studio10-house-symbol.png`
- `assets/studio10-mark.png`

Only the two logo-related PNG files are present in the repository's `assets/` folder. No video files, room-specific render folders, or standalone project media files are present in this branch.

### Current image sources found in the pages
- Home-page package cards use six remote Unsplash reference photographs. They are labelled as concept/reference visuals, not completed STUDIO 1.0 projects.
- The catalogue reserve gallery uses eight remote Unsplash reference photographs for Architecture/Duplex, Apartment, Living, Kitchen, Showcase/Storage, Bathroom, Boards/Materials and Roller Blinds.
- The home-page portfolio contains externally hosted Google Sites image URLs from the earlier website. Their exact project/category association and current availability still need verification.
- No `<video>`, `<iframe>`, or video `<source>` elements were found in the current HTML pages.

## 2. Candidate source materials located in the Library

The following previously uploaded/generated STUDIO 1.0 graphics were found by targeted Library search. They are composite posters/infographics/storyboards, not individual original room photographs. They should be retained as complete editorial/guide assets unless their original component images are separately available.

| Source file | Intended content / safe placement |
|---|---|
| Smart Planning, Stylish Living.png | Space planning guide; floor-plan overview with Master Bedroom, Kitchen, Bathroom, Bedroom, Wardrobe/Storage, Study/Guest, Living and Dining zones. |
| Studio 1.0 Architectural Planning Infographic.png | Architectural planning / zoning guide; Guest Entry, Living + Dining, Private Bedrooms, Kitchen & Service Area. |
| Smart Storage, Better Living.png | Smart storage guide; includes labelled Bedroom Wardrobe, Kitchen Storage, Living Room Storage, Under-Stairs Storage and Walk-in Closet examples. |
| Future-Proof Design for Every Home.png | Future-proof planning guide; Living Room, Bedroom, Kitchen, Home Office + Study, Elderly-Friendly and Family Room examples. |
| Studio 1.0 Interior Design Standards Infographic.png | Interior planning standards guide; Living, Bedroom, Dining, Kitchen, Bathroom, Staircase, Door and Window dimensions. |
| Studio 1.0 Interior Design Storyboard.png | Video/storyboard planning reference; presenter sequence and interior scenes. This is a storyboard image, not a playable video. |
| Architectural Interior Showcase Presenter.png | Presenter/showcase visual reference; do not substitute an unrelated person or claim it is a verified client project. |
| Studio 1.0 Kitchen Cabinet Script Poster.png | Kitchen cabinet educational video-script reference; not a playable video. |
| Modern Residence Architectural Portfolio.png | Composite architecture portfolio board; concept status must be explicit unless project completion is verified. |
| Studio 1.0 Interior Design Poster.png | Composite interior promotional board; not a set of standalone room images. |

## 3. Required category mapping rules

- Living Room: only verified living-room renders/photos/videos and living-room-specific descriptions.
- Bedroom: only bedroom/wardrobe/bedroom-specific material.
- Kitchen: only kitchen/cabinet/modular-kitchen material.
- Dining: only dining-room material.
- Bathroom: only bathroom/vanity material.
- Office/Commercial: only office, showroom, consultancy and commercial-space material.
- Architecture/Exterior: only building, façade, floor-plan and exterior material.
- Materials: board, surface, hardware, lighting and finish references.
- Space Planning / Smart Storage / Future-Proof Design: keep the full infographic or guide in its own knowledge section; do not crop a composite poster into separate room galleries and imply that each thumbnail is a verified standalone project.

Every image/video must retain its original source filename, intended category, project/client label (if verified), and status: Completed Project, Concept/Proposal, Reference, or Educational Guide.

## 4. Video status

No playable video asset or embedded video was found in the current repository pages. Storyboard and script-poster images are planning references only. Add a video player only after an actual video file or a confirmed public video URL is located and its intended page/category is known.

## 5. Materials List — corrected scope

The user meant the existing **Materials List**, not “Meridian Sister”. Preserve the Materials List exactly as it was: same material names, order, categories and layout. Do not rename, reorder, redesign, merge, remove or replace its entries. The requested work is to restore/add the corresponding list-wise images so each image appears beside its matching material entry.

The current `materials.html` has 12 numbered entries and currently contains no image elements in the material cards. The visible sequence is:
1. MDF Board
2. Particle Board
3. Plywood
4. HPL & Decorative Laminate
5. PVC & WPC Board
6. Acrylic, Veneer & Melamine
7. Board Edging & Profiles
8. Furniture Hardware
9. Flooring & Wall Surfaces
10. Glass, Mirror & Smart Surfaces
11. Lighting & Ceiling Accessories
12. Blinds & Soft Finishes

Earlier discussion also identified material subtypes and related ranges including MDF, HDF, HMR, HDHMR, plywood, marine plywood, particle board, PVC, WPC, HPL, acrylic, PET, UV, melamine, veneer, charcoal board/panel, PVC louvers, hinges, drawer channels, soft-close systems, lift-up systems, smart-bed hardware, TV lifts, pull-out baskets, tandem boxes, sliding systems, wardrobe accessories, ceiling, wall panels, flooring, glass, aluminium profiles and lighting. Treat these as prior discussed material scope, not permission to add/reorder entries in the existing 12-item Materials List.

## 6. Next implementation checks

1. Locate the original list-wise material images in the user's project materials; do not substitute generic stock imagery or unrelated room renders.
2. Match each original image to the exact existing material entry, preserving names, order, categories and layout.
3. Keep material names and technical terms accurate; do not invent product brands, grades, prices or performance claims.
4. Verify all legacy and newly restored image paths before committing.
5. Preserve all current page content and assets; do not publish or merge to production without explicit approval.


## 7. Materials image source verification — 31 December 2026

A second targeted Library search was completed for the 12 existing material categories and their common terms (MDF, particle board, plywood, HPL, PVC/WPC, acrylic, veneer, melamine, edging, hardware, flooring, glass, lighting and blinds).

- The matching Library results available in this search were composite design posters, kitchen brochures, storyboards and promotional graphics.
- The storyboard images include a few small close-up references of cabinet hardware, board edges and board stacks, but they are embedded inside a multi-panel storyboard and are not individually supplied material photographs.
- The kitchen brochure/transformational graphics contain finish swatches and accessory thumbnails inside a composite layout. They are not suitable as verified, standalone product photos for each of the 12 entries.
- The premium service/rate catalogue DOCX was inspected at the embedded-media level. Its seven embedded images are brand header/footer graphics and small generic service icons, not the requested list-wise material photographs. The matching PDF likewise does not provide individual material product photos.
- The repository's known asset-bearing branches were checked for image files. The inspected branches contain only logo assets in their `assets/` folders; no standalone material-photo set was found.

**Decision:** no material images have been added to `materials.html` in this pass, because none of the located assets could be verified as the original matching material photos. The 12 entries and their layout remain untouched. Do not fill these slots with stock images, AI-generated substitutes, unrelated room renders or crops from composite posters. Resume placement only when the original individual material images are available and can be matched confidently.
