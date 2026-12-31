# GST Registration Helper

An accessible, static pre-filing helper for preparing GST registration information. It does not submit data to the official GST portal and does not provide tax advice.

## Features

- Seven-step business, PAN, address, bank, signatory, HSN/SAC and review flow
- English and Hindi interface controls
- PAN, PIN, IFSC, email and mobile validation
- Business-type-specific document checklist
- Fictional sample data
- Browser-only local saving and clear-data control
- Printable preparation summary
- Keyboard, screen-reader and mobile-friendly layout
- Light and dark display modes

## Run locally

1. Install a current browser such as Chrome, Edge or Firefox.
2. Open the project folder.
3. Start a local static server:
   ```powershell
   python -m http.server 8000
   ```
4. Open `http://localhost:8000`.

No API keys, packages or environment variables are required.

## Use

1. Select a business type and complete every step.
2. Use **Load fictional sample** to test the full flow.
3. Review format errors beside fields.
4. Open **Review** to see the document checklist and printable summary.
5. Use **Print / save summary** to print or save it as PDF.

Sensitive entries remain in browser local storage. Use **Clear all data** before sharing the device.

## Deploy as a static site

Deploy this folder to Vercel, Netlify, Firebase Hosting or GitHub Pages. Any static host that serves `index.html`, `style.css` and `script.js` is sufficient.

### Vercel submission

1. Create a free Vercel account.
2. Sign in to the Vercel dashboard.
3. Import the project repository or drag the project folder into Vercel.
4. Keep the framework preset as **Other**.
5. Leave build command and output directory empty.
6. Deploy.
7. Open the generated `https://...vercel.app` URL and test it in a private window.
8. Paste that live HTTPS URL in the CEHPOINT submission portal.

## Troubleshooting

- If data is missing, confirm browser storage is enabled and this address is not in private browsing.
- If a field is rejected, use the format shown in its help text.
- If the page does not load, confirm the local server is running and the URL is `http://localhost:8000`.

## Privacy and limitations

The app only prepares information. It never submits a GST application or stores data on a server. HSN/SAC suggestions are examples for preparation and must be confirmed through official GST guidance or a qualified adviser.
