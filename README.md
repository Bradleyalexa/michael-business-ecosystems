# MH Bespoke Tailor (`tailor.michaelhuang.id`)

Standalone Next.js App Router single-page deployment untuk layanan **Jasa Home Service Pembuatan & Custom Jas Pria** dalam ekosistem Michael Huang.

Dipisah dari domain utama `www.michaelhuang.id` agar tidak mengencerkan *topical authority* SEO cluster Hukum/Notaris di domain utama, sementara seluruh navigasi logo & ekosistem tetap terhubung ke `https://www.michaelhuang.id`.

## Local Development

```bash
cd tailor-michael
npm install
npm run dev
```

## Deploy ke Vercel (Subdomain `tailor.michaelhuang.id`)

1. Buka Vercel Dashboard → **Add New Project** → Import repository `StevieAdrian/michael-huang`.
2. Pada bagian **Root Directory**, klik **Edit** lalu pilih `tailor-michael`.
3. Tambahkan Environment Variable (opsional):
   - `NEXT_PUBLIC_SITE_URL=https://tailor.michaelhuang.id`
4. Klik **Deploy**.
5. Setelah live, masuk ke **Project Settings → Domains** → tambahkan `tailor.michaelhuang.id`.
6. Di DNS provider `michaelhuang.id`, tambahkan record `CNAME`:
   - Host: `tailor`
   - Value: `cname.vercel-dns.com`
