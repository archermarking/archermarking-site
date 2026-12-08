# Archer Marking website: setup

These files are the complete site. Upload everything in this folder, keeping the `assets` folder as it is.

## 1. Quote form (Formspree)

Already connected: quote.html sends to your Formspree form (mjyypayj), which delivers to quotes@archermarking.com. Once the site is live, send yourself a test quote from the website.

## 2. Put the site on GitHub Pages

1. On github.com, click **New repository** and name it `archermarking-site`. Make it **Public** (free GitHub Pages needs a public repo).
2. Click **uploading an existing file** and drag in everything from this folder: all the .html files, styles.css, CNAME, robots.txt, sitemap.xml and the `assets` folder. Then click **Commit changes**.
3. Go to **Settings → Pages**. Under "Build and deployment," choose **Deploy from a branch**, then **main** and **/(root)**, and click **Save**.
4. Under **Custom domain**, enter `www.archermarking.com` and click **Save**. The CNAME file already contains it.

## 3. Point archermarking.com at GitHub

Log in where you manage your domain's DNS (where you bought archermarking.com) and add these records. **Don't change your MX records.** Those run your Google Workspace email.

| Type  | Name / Host | Value |
|-------|-------------|-------|
| A     | @   | 185.199.108.153 |
| A     | @   | 185.199.109.153 |
| A     | @   | 185.199.110.153 |
| A     | @   | 185.199.111.153 |
| CNAME | www | YOUR-GITHUB-USERNAME.github.io |

Delete any existing A records on `@` or a CNAME on `www` that point to a parking page.

DNS can take a few minutes to 24 hours to update. Then go back to **Settings → Pages** and check **Enforce HTTPS**.

## 4. Tell Google about the site

1. In Google Search Console (search.google.com/search-console), add `archermarking.com` as a **Domain** property and verify it with the TXT record it gives you.
2. Under **Sitemaps**, submit `https://www.archermarking.com/sitemap.xml`.
3. In your Google Business Profile, add the website URL.

## Contact details on the site
- Phone: 832-526-1334
- Email: quotes@archermarking.com
- Turnaround: 5–7 business days after proof approval
- Payment: 100% up front on every order; 2% off orders of $500+ paid by ACH
- Quote form: connected to Formspree (form mjyypayj)
