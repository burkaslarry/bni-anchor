# How to add / update a member (including photo)

Live site: https://burkaslarry.github.io/bni-anchor/

## Golden rule

| What | Where |
|------|--------|
| Name, intro, category | `js/members.js` (`id` field) |
| Headshot | `images/members/{id}.png` |

Example: Judy Chai → `id: "judy-chai"` → photo file `judy-chai.png`.

If the photo is missing, the site shows `_placeholder.png` instead of a broken image.

## A. Replace / add a photo only (GitHub website)

1. Open https://github.com/burkaslarry/bni-anchor/blob/main/js/members.js  
2. Find the member and copy their `id` (e.g. `judy-chai`).  
3. Rename the photo to `{id}.png` (lowercase, hyphens, **PNG or convert JPEG → PNG**).  
4. Open https://github.com/burkaslarry/bni-anchor/tree/main/images/members  
5. **Add file → Upload files** → commit.  
6. Wait 1–3 minutes, hard-refresh the site (`Ctrl+Shift+R`).

**iPhone tip:** HEIC often fails. In Photos: Share → Options → Most Compatible (JPEG), then convert/save as PNG if needed.

## B. Add a brand-new member

1. Edit `js/members.js` — copy an existing block, change `id`, `name`, professions, `category`, intros.  
2. Upload `{id}.png` under `images/members/`.  
3. Commit both.  

Valid `category` values: `it`, `professional`, `construction`, `lifestyle`, `marketing`, `fb`, `medical`, `education`, `finance`.

## C. Admin portal (Next.js `/web`)

When the Vercel app is deployed:

1. Sign in at `/admin/login`.  
2. **Add member** or open an existing slug.  
3. Choose a JPEG/PNG, click **Save member**.  
4. Server crops to 512×512 WebP.  
5. Needs `MONGODB_URI`. Photo storage prefers `BLOB_READ_WRITE_TOKEN`; if Blob is missing, the photo is still saved as an embedded WebP so the portfolio is not blocked.

## Currently fixed in this change

- Added **Judy Chai** (`judy-chai`) and **Karen Cheung** (`karen-cheung`) to the public roster.  
- Placeholder avatars so missing photos no longer break the card / modal.  
- Hardened admin upload (clear errors, HEIC guidance, Blob fallback).
