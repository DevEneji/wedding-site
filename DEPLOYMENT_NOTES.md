# Wedding Site Deployment Notes

## Build

```bash
npm ci
npm run build
```

Deploy the generated `dist/` directory through Netlify. The site uses Netlify Forms for RSVP submissions and no longer requires Supabase for registry or admin functionality.

## Netlify settings

- Build command: `npm run build`
- Publish directory: `dist`
- RSVP submissions are handled by the Netlify form named `rsvp`.
- Keep the `_redirects` file so direct navigation to the homepage works under the SPA setup.

## Gift modal

The gift button opens an on-page modal. Monetary transfer details are intentionally not hard-coded because the previous account details were demo-looking values. Add confirmed account details only after verifying them with the couple.
