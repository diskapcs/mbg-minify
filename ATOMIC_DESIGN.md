# Atomic Design Structure

Aplikasi ini menggunakan **Atomic Design Pattern** untuk struktur komponen yang lebih terorganisir dan mudah di-maintain.

## Struktur Folder

```
src/
├── components/
│   ├── atoms/           # Komponen paling dasar
│   │   ├── Button.jsx
│   │   ├── Icon.jsx
│   │   └── index.js
│   ├── molecules/       # Kombinasi dari atoms
│   │   ├── FlowStepButton.jsx
│   │   ├── DetailListItem.jsx
│   │   └── index.js
│   ├── organisms/       # Kombinasi molecules yang lebih kompleks
│   │   ├── FlowStepsContainer.jsx
│   │   ├── FlowDetailModal.jsx
│   │   └── index.js
│   └── templates/       # Layout halaman
│       ├── MainLayout.jsx
│       └── index.js
├── data/
│   └── flowStepsData.js # Data untuk flow steps
└── App.jsx              # Main page component
```

## Penjelasan Komponen

### Atoms (Komponen Dasar)

#### Button.jsx

- Komponen button yang reusable
- Props:
  - `variant`: "primary" | "secondary" | "ghost"
  - `size`: "sm" | "md" | "lg"
  - `onClick`: function handler
  - `className`: custom styling

#### Icon.jsx

- Wrapper untuk lucide-react icons
- Props:
  - `icon`: Komponen icon dari lucide-react
  - `size`: "sm" | "md" | "lg"
  - `className`: custom styling

### Molecules (Kombinasi Atoms)

#### FlowStepButton.jsx

- Button untuk setiap flow step dengan positioning
- Props:
  - `step`: object flow step
  - `onClick`: function handler

#### DetailListItem.jsx

- List item untuk detail di modal
- Props:
  - `number`: nomor urut
  - `text`: text detail

### Organisms (Kombinasi Molecules)

#### FlowStepsContainer.jsx

- Container untuk semua flow step buttons
- Props:
  - `flowSteps`: array of flow steps
  - `onStepClick`: function handler

#### FlowDetailModal.jsx

- Modal untuk menampilkan detail flow step
- Props:
  - `step`: selected step object
  - `isOpen`: boolean
  - `onClose`: function handler

### Templates

#### MainLayout.jsx

- Layout utama dengan background image
- Props:
  - `children`: React node

## Data

### flowStepsData.js

Berisi array data untuk flow steps dengan struktur:

- `id`: unique identifier
- `title`: judul step
- `actor`: actor/pelaku
- `iconName`: nama icon
- `icon`: komponen icon dari lucide-react
- `short`: deskripsi singkat
- `color`: tailwind color class
- `position`: { top, left } untuk positioning
- `details`: array of detail strings

## Icons dari Lucide React

Semua icon menggunakan library `lucide-react`:

- Settings
- Calendar
- ShoppingCart
- ChefHat
- Box
- Truck
- School
- RotateCcw
- Droplets
- MessageSquare
- X
- Info
- ChevronRight

## Cara Menambah Flow Step Baru

1. Tambahkan data di `src/data/flowStepsData.js`
2. Import icon yang dibutuhkan dari `lucide-react`
3. Komponen akan otomatis ter-render

## Cara Customize

### Menambah Variant Button Baru

Edit `src/components/atoms/Button.jsx` dan tambahkan di object `variants`

### Menambah Size Baru

Edit `src/components/atoms/Button.jsx` atau `Icon.jsx` dan tambahkan di object `sizes`

### Mengubah Background

Edit `src/components/templates/MainLayout.jsx` di bagian `style`
