# The Next Ride

**A Singapore rider's field guide to Class 2B and 2A motorcycles.**

From a familiar underbone to a first bigger bike, The Next Ride makes exploring your options feel less like reading a spec sheet and more like talking bikes with a friend.

> **Work in progress:** The shortlist currently features 71 motorcycles and is not an exhaustive catalogue.

**[Visit the guide](https://mingfei2001.github.io/singapore-moto-guide/)** — published with GitHub Pages.

**[Explore the motorcycle shortlist](BIKES.md)** — browse the same Class 2B and 2A bikes directly on GitHub.

## What you'll find

- An approachable introduction to Singapore's motorcycle licence classes, the 2B-to-2A journey and practical ownership considerations.
- A shortlist of 36 Class 2B and 35 Class 2A bikes, including new, used and older options, filterable by licence, style and brand.
- Light and dark themes, responsive layouts, and on-page navigation.
- Optional animated, section-aware scrolling on desktop, with reduced-motion support and ordinary scrolling on smaller screens.
- Model-specific research links, photo credits and clearly marked placeholders where no suitable photo is available.

Specifications, availability, prices and licence requirements can change. Photos may show different model years or markets. Confirm the exact model and current requirements with the seller and relevant authorities before making a decision. This guide is an independent starting point, not official advice or a live stock listing.

## Run locally

No build step or package installation is required. Open `index.html` in a browser, or serve this folder with any static web server. For example, with Python installed:

```shell
python -m http.server 8000
```

Then visit `http://localhost:8000`. JavaScript must be enabled to display and filter the motorcycle shortlist. Google Fonts requires an internet connection; fallback fonts are provided.

## Project layout

| Path | Purpose |
| --- | --- |
| `index.html` | Article, navigation, filters and source links |
| `styles.css` | Themes, layout and responsive styles |
| `app.js` | Bike data, filtering and interactive controls |
| `BIKES.md` | The motorcycle shortlist in a GitHub-friendly format |
| `assets/` | Locally stored motorcycle photographs and a photo placeholder |
| `tests/regression.html` | Browser regression checks for the site and shortlist |

## Checking changes

Start the local server as above, then open `http://localhost:8000/tests/regression.html`. The dependency-free browser checks cover filters, data and Markdown consistency, images, navigation, themes and responsive layout. They use browser local storage on the server's origin; use a private window if you want to keep existing preferences unchanged. Also review changed features manually in your target browsers.

See [CONTRIBUTING.md](CONTRIBUTING.md) for how to propose a bike or contribute a change.

## Sources and image credits

The site links to the Singapore Police Force, BBDC and other references in its **Sources & photo credits** section. Motorcycle photos are resized and may be compressed or converted from their originals; attribution, original links and licence details are listed there and in the bike records in `app.js`. Check each image's individual terms before reuse.

The GitHub icon is from [Simple Icons](https://simpleicons.org/), released under [CC0 1.0](https://github.com/simple-icons/simple-icons/blob/develop/LICENSE.md). Brand names and logos remain the property of their respective owners.

No project-wide licence has been selected for the code or editorial text. Please do not assume permission to reuse them.
