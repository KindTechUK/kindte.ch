# kindte.ch

The Kindtech website: one page that shows every Kindtech project and how to get involved.

[The site](https://kindte.ch) · [Questions and ideas](https://github.com/KindTechUK/uk-open-data/discussions) · [Contribute](https://github.com/KindTechUK/.github/blob/main/CONTRIBUTING.md)

[Billy: Discussions is off on every Kindtech repo today. Turn it on in uk-open-data before this merges, or this link leads nowhere.]

<img src="assets/analysis-need-map.png" width="480" alt="Map of south-east London boroughs. Lewisham and Greenwich are shaded by how many people a charity reached for every 100 in need.">

People reached for each 100 in need, by local authority, as the site shows it.
Real boroughs and real need figures; the counts are invented.

## Try it

There is nothing to install. Open `index.html` in a browser, or serve the
folder:

```
python3 -m http.server 8000
```

Then open http://localhost:8000.

## What is here

The site lists every Kindtech project, shows the analyses of Kindtech Evidence,
and says how data is handled, how the work is paid for and how to contribute.
It is served by GitHub Pages at [kindte.ch](https://kindte.ch).

- `index.html`: the whole page, with its styles. Every outside address it
  links to is listed in the comment at the top of the file.
- `assets/`: the pictures. The two maps of reach are drawn by the
  uk-open-data package; the others come from the page that runs the
  analyses. Each caption on the page says which parts are real and which
  are invented.
- `CNAME`: tells GitHub Pages the site's address. Leave it as it is.

## Changing it

Read [AGENTS.md](AGENTS.md) first. The short version: no build step, nothing
loaded from other sites, plain words, and keep the list of projects in step
with the organisation page. To contribute to Kindtech's tools, see the
[contributing guide](https://github.com/KindTechUK/.github/blob/main/CONTRIBUTING.md).
