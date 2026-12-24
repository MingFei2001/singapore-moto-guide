# Contributing

Thanks for helping make The Next Ride more useful to Singapore riders. The guide is a work in progress, and corrections and thoughtful bike suggestions are welcome.

## Suggest a motorcycle or correction

Open an issue describing your suggestion. Include the model year, engine capacity, Singapore licence class, whether it is available locally as a new or used bike, and links to reliable sources. Licence class can vary between model generations; check the exact variant rather than relying on its name.

For licence or training information, prefer current official sources such as the Singapore Police Force or the relevant driving centre. Listings can disappear, so include manufacturer or distributor specifications where possible.

## Make a change

1. Fork the repository and create a branch for your change.
2. Edit the site and keep the writing clear and approachable.
3. If adding a bike, update the `bikes` array in `app.js` and the shortlist in `BIKES.md`. Ensure its brand and type are available in the filters in `index.html`, and update any visible shortlist totals when appropriate.
4. If an appropriately licensed photo is available, save it in `assets/` and include the original source, creator and licence details in its bike record. Note any related model or market shown. Otherwise omit the image fields so the site uses its labelled placeholder, and use `assets/photo-placeholder.svg` with descriptive alt text in `BIKES.md`. Preserve existing attributions.
5. Open the site and test the affected features on desktop and a smaller screen.
6. Open a pull request describing the change, sources and checks performed. Include screenshots for visual changes.

Please keep contributions focused, respectful and relevant to the guide. Do not commit credentials or personal information.
