# Bon Pèpè 🧵

Sit e-commerce pou vann rad pèpè bon kalite. Bati ak React + Vite + Tailwind CSS, ak sipò PWA.

## Estati: Konekte ak Supabase ✅

Pwodwi, kòmand, ak paramèt yo kounye a estoke nan yon vrè baz done Supabase pataje ant tout aparèy. Panye ak Favori rete sou aparèy la (localStorage), paske yo pa bezwen kont kliyan.

### Fonksyon ki disponib
- Boutik ak rechèch, filtè pa kategori, klasman pa pri
- Paj detay pwodwi ak "Sold Out" otomatik lè stòk = 0
- Panye ak favori
- Checkout ak MonCash, NatCash, ak Cash on Delivery
- Konfimasyon kòmand pa WhatsApp ak Imèl (louvri yon lyen ak mesaj deja ranpli)
- Dashboard Admin: ajoute/modifye/efase pwodwi (ak upload foto sou Supabase Storage), jere kòmand, chanje paramèt kontak
- Chanjman stòk senkwonize an tan reyèl ant tout aparèy (Supabase Realtime)
- PWA (ka enstale sou telefòn)

### Enstalasyon Supabase (si w poko fè l)
1. Ale nan pwojè w la sou supabase.com → **SQL Editor** → kole tout kontni `supabase-schema.sql` la → **Run**
2. **Storage** → **New bucket** → non `product-images` → kòche "Public bucket"
3. **Authentication → Users → Add user** → kreye yon imèl/modpas pou ou menm kòm admin

### Login Admin
Ale sou `/admin` epi konekte ak imèl/modpas ou te kreye nan Supabase Authentication.

### Fichye `.env`
Kle Supabase yo (`VITE_SUPABASE_URL` ak `VITE_SUPABASE_ANON_KEY`) deja mete nan `.env` (li pa ale sou GitHub gras a `.gitignore`). Lè w deplwaye sou Netlify, ou ap bezwen mete menm 2 valè sa yo nan **Site settings → Environment variables**.

## Kòmanse devlope lokalman

```bash
npm install
npm run dev
```

Sit la ap louvri sou `http://localhost:5173`.

## Deplwaye sou Netlify

1. Mete pwojè a sou yon repo GitHub (gade pi ba pou etap yo)
2. Ale sou netlify.com, klike "Add new site" -> "Import an existing project"
3. Konekte repo GitHub ou a
4. Build command: `npm run build` -- Publish directory: `dist` (deja konfigire nan `netlify.toml`)
5. Klike "Deploy"

## Deplwaye sou GitHub Pages

```bash
npm run build
```
Answit voye kontni `dist/` la sou branch `gh-pages`, oswa itilize yon Aksyon GitHub pou fè l otomatikman.

## Mete pwojè a sou GitHub pou premye fwa

```bash
git init
git add .
git commit -m "Premye vèsyon Bon Pèpè"
git branch -M main
git remote add origin <lyen-repo-github-ou>
git push -u origin main
```

## Ajoute yon lòt admin pi devan

Ale nan Supabase Dashboard → **Authentication → Users → Add user**, kreye yon nouvo imèl/modpas. Nenpòt moun ki gen yon kont "authenticated" nan Supabase ka konekte sou `/admin` ak jere sit la.

## Notifikasyon WhatsApp/Imèl

Kounye a, apre yon kliyan pase yon kòmand, li ka klike yon bouton pou louvri WhatsApp oswa Imèl ak yon mesaj deja ranpli pou konfime kòmand lan. Pou fè sa vin otomatik san kliyan an pa bezwen fè anyen, n ap bezwen yon backend (egzanp: Supabase Edge Function ak Twilio oswa Resend) pou voye mesaj yo otomatikman.
