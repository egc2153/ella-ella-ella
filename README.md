# MoMA Design Objects

A prototype for a fixed, interactive catalog about objects in the supplied MoMA Design Store dataset. The book uses a fixed 782.72 × 614.4 CSS-pixel stage based on the reference view, regardless of viewport aspect ratio. When the viewport is smaller, scroll to see the entire stage and use the navigation buttons to turn the pages. Otherwise scrolling, keyboard controls, or touch gestures advance the narrative; each seamless spread turns from its left edge to reveal the next.

## Run locally

The page fetches its CSV, so open it through a local web server instead of opening `index.html` directly. For example, from this folder:

```powershell
py -m http.server 8000
```

Then visit `http://localhost:8000`.

Open `http://localhost:8000/chart-lab.html` to explore chart prototypes independently. The studies include category share bands, design decades, price ranges, a category-colored stacked-dot price histogram on a logarithmic axis, and a design-to-acquisition timeline. This page reads the same CSV but is not embedded in or connected to the book experience.

## Project files

- `index.html` — the fixed book stage and its narrative spreads
- `styles.css` — the rendered-book shell, printed page styling, transitions, and controls
- `script.js` — CSV loading, timeline highlights, price-distribution chart, object details, catalog search/filter, and spread navigation
- `chart-lab.html`, `chart-lab.css`, and `chart-lab.js` — a standalone workbench for exploratory charts; it is separate from the book
- `MoMA Design Objects.csv` — dataset used by the prototype
- `Object Graphics/` — source artwork and exported PNG object illustrations used in the book

## Data notes

The prototype finds 104 rows with a product name, 21 distinct individual designers (20 distinct designer-credit entries), and 7 product categories. These are **product listings**, not necessarily unique designs: colorways, sizes, and other variations can appear as separate rows. Counts and visual claims should preserve that distinction. The three Kartell Componibili Smile variants are excluded from this project scope. Each remaining listing maps to one exported object icon, used in the product spotlights.

The book's full-spread price distribution is calculated from the CSV when it loads. It uses 16 logarithmic price intervals, category colors, and object illustrations as its legend. A summary shows the number of priced listings and their price range and explains the logarithmic scale. The horizontal axis labels product price in U.S. dollars, and the vertical axis labels the number of listings per price range. On this spread, Next cycles through the base chart, lowest-priced listing, median-priced listing, highest-priced listing, and back to the base chart before turning to the next spread. Hovering, focusing, or selecting a dot opens a listing card with its name, designer, year, category, manufacturer when available, and price on a yellow sticker; cards use product-specific artwork where available and category illustrations otherwise. The catalog displays one dot per listing in a ten-column grid, grouped and colored by category, with the seven object illustrations beneath it. The dots/icons switch replaces the dots with product illustrations; hovering, focusing, or selecting a listing opens the same card in either view. Catalog search covers product name, designer, category, manufacturer, and country of origin; designer and object-type dropdowns can be combined with it. The object-type menu uses matching category-color dots. Illustrations without matching listings fade, and nonmatching listings fade out before matching listings move to the start of the grid; reduced-motion users see the result immediately. Joint credits match either individual designer.

Product-detail cards use enlarged text and a black border, and center the visible artwork within a light category-colored circle. On the catalog spread, the card appears a fixed distance to the left of the highlighted dot, the left page fades to gray, and only the highlighted product's category illustration remains fully colored. Closing the card restores the left page and filter-based highlights.

The category-profile spread counts listings by category. Chairs (46), storage (26), and lighting (21) total 93 of 104 listings (89.4%, about 89%). Next highlights available products, then designers alongside a ten-figure approximation of the gender ratio, followed by women: 2 of 21 individual designers, about 10%. The caption then dims as portraits of Ray Eames and Anna Castelli Ferrieri appear. The next step adds Charles Eames and Alvar Aalto; another click highlights the four designers' share of 61 of 104 listings (58.7%, almost 59%), counting the Eames partnership once per listing. The portraits use the supplied visual references. The following click restores the full category overview; the next grays the product and designer totals. Subsequent clicks highlight chairs, storage, and lighting one at a time: the totals remain gray, the corresponding dot stays colored, and each outlined chart row and spotlight use that category's color. The final step emphasizes their combined share. The joint Eames credit is split into individuals for the designer count, while the Castiglioni names are split on commas and deduplicated.

The standalone workbench also includes a connected dot plot comparing design years with acquisition years. It uses the earliest listed design year, shows every recorded acquisition year, and leaves listings without an acquisition year as unpaired design dots. Four listings have acquisition years earlier than their design year; the chart preserves the source values. Design-style classifications are not assigned yet.

## Seven-spread storyboard

1. **Opening — MoMA Design Objects.** Introduce the museum/store relationship and the objects' two lives as collection pieces and retail products, with a decorative barcode from the supplied cover reference.
2. **History and context.** Contrast "Yesterday" milestones from MoMA's 1929 opening through the store's 1974 collection-related sales with "Today" facts about transactions and the collection's size compared with the 104 catalog listings. The supplied three-step collection-to-store illustration is hidden. Next dims the Today section and highlights the 1929, 1932, 1939, and 1974 milestones in sequence, keeping earlier milestones highlighted. The following step focuses on 1974 and shows the supplied catalog cover and interior page; the next highlights Arne Jacobsen's ashtray in that page, then the left page dims, and the annual transactions, collection size, and catalog listing statistics are highlighted in sequence. The final step emphasizes the 104 listings with their product icons.
3. **Catalog profile.** Start with 104 available listings, 21 designers, and 7 product categories. Highlight listings and designers, show the approximate gender ratio, then highlight chairs, storage, and lighting individually and show that the three categories together account for about 89% of listings.
4. **Price spectrum.** Use the editorial heading and folios, labeled category illustrations, and logarithmic price chart. The interaction reveals the base chart, lowest, median, and highest products, then returns to the base chart before advancing to the next spread.
5. **Design and acquisition timeline.** Compare the earliest recorded design year with every recorded acquisition year for listings with both dates, using category-colored markers, category icons beside the group labels, and a dashed current-year line. Color and other options sharing a product name and design year are combined into one row, preserving their recorded acquisition years. The first forward action highlights the earliest and most recently designed plotted listings with compact product cards; the next shows the Gifted By breakdown for the full catalog: manufacturer 67/104 (64%), designer 4/104 (4%), and other 33/104 (32%). Other groups individual donors, institutions, mixed credits, and blank or unlisted values. Design-style groupings remain unresolved.
6. **Catalog.** Keep the searchable, filterable listing index.
7. **Back cover.** Repeat the opening spread's seven object icons in the same positions, without text.

The book now has seven spreads. The existing printed folios and headings retain their original numbering; the back cover has no folios.

### Data and research to resolve

- The CSV has `Country of Origin`, but no separate manufacturer-country field. Do not treat those as equivalent; a manufacturer-country view needs another source or a revised scope.
- The CSV does not provide design style as a field. Define a style taxonomy and its source before grouping the timeline.
- The history/context spread will need sourced MoMA Design Store history and museum relationship details.

## Current scope

The prototype includes the opening, history/context, category-profile, price-spectrum, design-timeline, catalog, and back-cover spreads in that order. The design-timeline spread contains the category-colored, connected-dot chart across both pages; listings without a design year or an acquisition year are omitted. The opening and back-cover spreads use all seven simple category icons. The source Illustrator files are not embedded. The chart workbench remains a separate page and is not part of the book.
