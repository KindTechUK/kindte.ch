# The maps on the Evidence page

This folder keeps what is needed to draw the map pictures in
`src/assets/evidence/` again. They were last drawn on 15 December 2026.

The [uk-open-data](https://github.com/KindTechUK/uk-open-data) package draws
the maps. The places on maps 1 and 2 are real, and so are the public figures.
Every number of people is invented. Map 3 is on made-up places.

## The invented numbers

| File | For | What it holds |
| --- | --- | --- |
| `invented.csv` | Map 1 | A number of people for each of the 339 neighbourhoods of Lewisham and Greenwich |
| `invented-boroughs.csv` | Map 2 | A number of people for Lewisham, and one for Greenwich |

Nobody was counted. The numbers in `invented.csv` were written so that each
neighbourhood falls in the band it had on the live site's picture: 86
neighbourhoods with fewer than 5 people, 73 with 5 to 9, 146 with 10 to 19, and
34 with 20 to 49.

The two files are separate inventions. The borough numbers are not the
neighbourhood numbers added up.

## Drawing maps 1 and 2

1. Draw each map as an SVG. Run these in a copy of the uk-open-data package
   that has the map colours of decision 12 in `.stitch/SITE.md`, and give the
   path to each file in this folder. The package fetches the open data it
   needs.

   ```sh
   uv run uk-open-data analysis run reach-deprivation invented.csv \
     --column "lsoa_code=Neighbourhood code (LSOA 2021)" \
     --column "count=Number of people" \
     --map map1.svg --map-layer people

   uv run uk-open-data analysis run need-reach invented-boroughs.csv \
     --column "local_authority=Local authority" \
     --column "count=Number of people" \
     --option 'catchment=["Lambeth","Southwark","Lewisham","Greenwich","Bexley","Bromley"]' \
     --map map2.svg --map-layer reach
   ```

2. Save each SVG as a picture, cut to the map alone. Run these in this
   repository. They need Google Chrome, as `npm test` does.

   ```sh
   node .stitch/maps/picture.mjs map1.svg src/assets/evidence/deprivation-map.png 2 33 77 1407 1161
   node .stitch/maps/picture.mjs map2.svg src/assets/evidence/need-map.png 2 33 77 1407 1195
   node .stitch/maps/picture.mjs map2.svg src/assets/evidence/need-map-close.png 2 372 150 1292 886
   ```

   The first number is how many times its own size the map is saved at. The
   other four are the box to keep: left, top, right and bottom, in pixels of
   the saved picture.

3. Check the page, `src/pages/product/evidence.astro`. The title, key, notes
   and sources under each map are text on the page, so they must say what the
   package prints on its SVG.
   - If the package has moved the map inside its frame, measure the boxes
     again.
   - If it has changed a colour, change `shade` and `shadeOfThree` on the
     page, and check that the three labels on map 1 still point at the bands
     they name.

On 15 December 2026 these commands gave the four pictures on the page, byte
for byte.

## Map 3

Map 3 is the `provision-gap` analysis with the option `need=residents`, layer
`provision`. Its ten made-up places, with their shapes and figures, are kept in
a Kindtech repository that is not public. So map 3 cannot be drawn again from
this folder alone. With its SVG in hand, the picture is cut the same way, at
three times its size and without the scale line:

```sh
node .stitch/maps/picture.mjs map3.svg src/assets/evidence/provision-map.png 3 356 188 1804 1720
```
