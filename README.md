# The Next Ride

**A Singapore rider's field guide to Class 2B and 2A motorcycles.**

From a familiar underbone to a first bigger bike, The Next Ride makes exploring your options feel less like reading a spec sheet and more like talking bikes with a friend.

> **Work in progress:** The shortlist currently features 54 motorcycles and is not an exhaustive catalogue. GitHub Pages has not been enabled yet.

**[Explore the motorcycle shortlist](BIKES.md)** — browse the same Class 2B and 2A bikes directly on GitHub.

## What you'll find

- An approachable introduction to Singapore's motorcycle licence classes and buying considerations.
- A shortlist of 27 Class 2B and 27 Class 2A bikes, including new and used options, filterable by licence, style and brand.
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

## Checking changes

Open the site in a browser and test any changed features, including at a smaller screen size.

See [CONTRIBUTING.md](CONTRIBUTING.md) for how to propose a bike or contribute a change.

## Sources and image credits

The site links to the Singapore Police Force, BBDC and other references in its **Sources & photo credits** section. Motorcycle photos are resized from their originals; attribution, original links and licence details are listed there and in the bike records in `app.js`. Check each image's individual terms before reuse.

No project-wide licence has been selected for the code or editorial text. Please do not assume permission to reuse them.
