# Manoj Sachdev Portfolio

Full single-page Next.js 14 portfolio website.

## Setup karo (3 steps)

```bash
# 1. Folder mein jao
cd manoj-portfolio

# 2. Packages install karo
npm install

# 3. Dev server start karo
npm run dev
```

Browser mein open karo: **http://localhost:3000**

---

## Apni images add karo

`public/image/` folder mein yeh files daalo:

| File | Description |
|------|-------------|
| `g1.jpeg` | Gallery photo 1 |
| `g2.jpeg` | Gallery photo 2 |
| `g3.jpeg` | Gallery photo 3 |
| `g4.jpeg` | Gallery photo 4 |
| `g5.jpeg` | Gallery photo 5 |
| `g6.jpeg` | Gallery photo 6 |
| `g7.jpeg` | Gallery photo 7 |
| `g8.jpeg` | Gallery photo 8 |
| `g9.jpeg` | Gallery photo 9 |
| `blood.jpeg` | Healthcare Hub image |
| `school.jpeg` | Vocational Skill image |
| `study.jpeg` | Education First image |

---

## Project Structure

```
manoj-portfolio/
├── app/
│   ├── globals.css       ← Global styles + Swiper overrides
│   ├── layout.tsx        ← Syne font + metadata
│   └── page.tsx          ← Full website (single file)
├── public/
│   └── image/            ← Apni photos yahan daalo
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
├── postcss.config.js
└── package.json
```

---

## Page Sections Order

1. 🎬 **Hero** — Video slider with music
2. 👤 **About** — Info + stats
3. 💪 **Skills** — Impact areas with progress bars
4. 🖼️ **Gallery** — Eminent personalities masonry grid
5. ❤️ **Wall of Love** — Testimonials
6. 📬 **Contact** — Form + contact info
7. 🦶 **Footer**

---

## Build for production

```bash
npm run build
npm start
```
