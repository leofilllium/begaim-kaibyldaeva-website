# Begaim Kaibyldaeva — Personal Executive Website

Personal portfolio and international arbitration practice website for **Begaim Mukhitovna Kaibyldaeva (MCIArb)** — International Arbitrator, LegalTech, Cybersecurity & IT Law Expert, Mediation & ADR Trainer.

## Features
- **Samarkand Architectural Design**: Crisp white canvas with Samarkand lapis blue, turquoise, and emerald green palette, Timurid pointed-arch (`pishtaq`) portrait framing, 8-pointed Majolica star medallions, and subtle girih geometric patterns.
- **Complete CV & Arbitral Record**: Overview, About, Arbitration & Experience (35 appointments, work history, speaking engagements, moot judging, publications), Documents, and Contact.
- **Downloadable & Previewable CV**: Attached `Begaim_Kaibyldaeva_CV.pdf` in `public/documents/`.
- **Single-Owner Website Constructor**: Private visual studio locked to a single owner account (`/constructor` or `Cmd/Ctrl + Shift + E`) with a Page & Block Builder (Articles, Card Grids, Timelines, Samarkand Callout Banners, Images), Portrait Uploader, JSON Backup/Import, and optional direct GitHub/Vercel live publishing.

## Single-Owner Constructor Access
1. Visit `/constructor` (or press `Cmd/Ctrl + Shift + E`, or click the subtle lock icon in the footer).
2. Sign in with the designated owner credentials:
   - **Owner Email**: `begaimkaibyldaeva@gmail.com` (override with `VITE_OWNER_EMAIL` in Vercel)
   - **Passcode**: verified via SHA-256 salted hash (`VITE_OWNER_PASS_HASH` in Vercel; rotate anytime using the built-in hash generator in **Publish & Security**).

## Replacing Reference Portraits
Replace the placeholder reference images in `public/images/` with final studio photography:
- `public/images/portrait-hero.jpg` (3:4 portrait)
- `public/images/portrait-about.jpg` (4:3 editorial office portrait)

## Local Development
```bash
npm install
npm run dev
```

## Deploy to Vercel
This repository includes `vercel.json` pre-configured for Vite.
1. Import the GitHub repository in [Vercel](https://vercel.com/new).
2. Keep the default Root Directory (`.`) and Framework Preset (`Vite`).
3. Click **Deploy**.
