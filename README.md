# The Next Ride

**A Singapore rider's field guide to Class 2B and 2A motorcycles.**

From a familiar underbone to a first bigger bike, The Next Ride makes exploring your options feel less like reading a spec sheet and more like talking bikes with a friend.

> **Work in progress:** The shortlist currently features 20 motorcycles and is not an exhaustive catalogue. GitHub Pages has not been enabled yet.

## What you'll find

- An approachable introduction to Singapore's motorcycle licence classes and buying considerations.
- A shortlist of 10 Class 2B and 10 Class 2A bikes, filterable by licence, style and brand.
- Light and dark themes, responsive layouts, and on-page navigation.
- Optional animated, section-aware scrolling on desktop, with reduced-motion support and ordinary scrolling on smaller screens.
- Photo credits and links to the original sources.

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
| `assets/` | Locally stored motorcycle photographs |
| `scripts/check-site.ps1` | Lightweight checks for local file references |
| `.github/` | Contribution templates and automated checks |

## Checking changes

Run the local file-reference checks with PowerShell:

```powershell
pwsh -NoProfile -File .\scripts\check-site.ps1
```

If Node.js is installed, also run `node --check app.js`. GitHub Actions runs both checks on pushes and pull requests. These checks do not replace viewing the site and testing interactions in a browser.

See [CONTRIBUTING.md](CONTRIBUTING.md) for how to propose a bike or contribute a change.

## Sources and image credits

The site links to the Singapore Police Force, BBDC and other references in its **Sources & photo credits** section. Motorcycle photos are resized from their originals; attribution, original links and licence details are listed there and in the bike records in `app.js`. Check each image's individual terms before reuse.

No project-wide licence has been selected for the code or editorial text. Please do not assume permission to reuse them.
