# Production Deployment Guide — Radhey Digital

Radhey Digital is built with Next.js App Router, Tailwind CSS, and TypeScript. It is designed to deploy seamlessly on zero-cost infrastructure platforms (Vercel or Cloudflare Pages) in accordance with the `free-for-dev` skill.

---

## 1. Recommended Zero-Cost Hosting: Vercel

### Step 1: Push Repository to GitHub
```bash
git add .
git commit -m "feat: complete Radhey Digital brand and website transformation"
git remote add origin https://github.com/<your-username>/radhey-digital.git
git branch -M main
git push -u origin main
```

### Step 2: Import into Vercel
1. Log in to [vercel.com](https://vercel.com) (Hobby tier is $0/month forever).
2. Click **Add New Project** and select `radhey-digital`.
3. Framework preset will automatically detect **Next.js**.
4. Click **Deploy**.

---

## 2. Cloudflare Pages Deployment Alternative

1. Log in to [cloudflare.com](https://cloudflare.com).
2. Navigate to **Workers & Pages** -> **Create Application** -> **Pages**.
3. Connect your GitHub repository.
4. Set Build command: `npm run build`
5. Output directory: `.next` (or use `@cloudflare/next-on-pages`).

---

## 3. Custom Domain Configuration
- Primary Domain: `radheydigital.com`
- In your DNS registrar (Namecheap, GoDaddy, Cloudflare Registrar), add:
  - **A Record**: `@` -> `76.76.21.21` (Vercel IP)
  - **CNAME Record**: `www` -> `cname.vercel-dns.com`
- Free automatic SSL certificates are provisioned within 5 minutes.

---

## 4. Verification Check After Deployment
- [ ] Test mobile menu and WhatsApp CTA (`https://wa.me/919415848436`).
- [ ] Verify phone dialer link (`tel:+919415848436`).
- [ ] Check `/sitemap.xml` and `/robots.txt`.
- [ ] Submit sitemap to [Google Search Console](https://search.google.com/search-console).
