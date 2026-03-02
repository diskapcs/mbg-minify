# MBG Flow System - Atomic Design Structure

![Atomic Design](https://atomicdesign.bradfrost.com/images/content/atomic-design-process.png)

## 📁 Struktur Folder

```
src/
├── components/
│   ├── atoms/           # Komponen paling dasar
│   │   ├── Badge.jsx
│   │   ├── Button.jsx
│   │   ├── Icon.jsx
│   │   └── Text.jsx
│   │
│   ├── molecules/       # Kombinasi atoms
│   │   ├── FlowCard.jsx
│   │   ├── FlowConnector.jsx
│   │   ├── FlowTab.jsx
│   │   ├── KeyPointItem.jsx
│   │   └── VisualBox.jsx
│   │
│   ├── organisms/       # Komponen kompleks
│   │   ├── Header.jsx
│   │   ├── FlowChart.jsx
│   │   ├── DetailedFlowDiagram.jsx
│   │   ├── FlowList.jsx
│   │   ├── FlowModal.jsx
│   │   └── Legend.jsx
│   │
│   ├── templates/       # Layout template
│   │   └── MainLayout.jsx
│   │
│   └── pages/          # Halaman aplikasi
│       └── MBGFlowPage.jsx
│
├── data/               # Data dan konstanta
│   └── flowsData.js
│
└── MBGFlow.jsx        # Entry point utama
```

## 🔬 Penjelasan Atomic Design

### 1. ⚛️ Atoms (Komponen Dasar)

Komponen terkecil yang tidak bisa dipecah lagi. Berfungsi sebagai building blocks.

**Badge.jsx**

```jsx
<Badge color="#00D4FF">
  <Activity size={12} />
  <span>END TO END FLOW JOURNEY</span>
</Badge>
```

- Props: `children`, `color`, `className`
- Digunakan untuk menampilkan badge dengan warna kustom

**Button.jsx**

```jsx
<Button color="#00D4FF" onClick={handleClick} disabled={false}>
  Click Me
</Button>
```

- Props: `children`, `onClick`, `color`, `disabled`, `variant`, `className`
- Button dengan styling dinamis berdasarkan color

**Text.jsx**

```jsx
<Title color="#00D4FF">MBG FLOW SYSTEM</Title>
<Subtitle>Your subtitle here</Subtitle>
<Label color="#00D4FF">LABEL TEXT</Label>
<Heading level={2} color="#00D4FF">Heading</Heading>
```

- Ekspor: `Title`, `Subtitle`, `Label`, `Heading`
- Komponen text dengan berbagai variant

**Icon.jsx**

```jsx
<Icon size="w-16 h-16">
  <svg>...</svg>
</Icon>
```

- Props: `children`, `size`, `className`
- Wrapper untuk icon dan SVG dengan hover effect

---

### 2. 🧬 Molecules (Kombinasi Atoms)

Kombinasi dari beberapa atoms yang membentuk unit fungsional sederhana.

**FlowCard.jsx**

- Menggabungkan: Icon, Text, Badge
- Props: `flow`, `onClick`, `hovered`, `onHover`
- Menampilkan card untuk setiap flow dengan animasi hover
- Menggunakan icons dari lucide-react: `ChevronRight`

**FlowConnector.jsx**

- Props: `color`
- Connector visual antar flow cards
- Menggunakan icon: `ChevronDown` dari lucide-react

**FlowTab.jsx**

- Props: `detail`, `flowColor`, `isActive`, `onClick`
- Tab button untuk navigasi sub-flow dalam modal

**KeyPointItem.jsx**

- Props: `point`, `index`, `color`
- List item untuk menampilkan key points

**VisualBox.jsx**

- Props: `visual`, `color`, `className`
- Container untuk SVG visualization

---

### 3. 🧩 Organisms (Komponen Kompleks)

Kombinasi molecules dan atoms yang membentuk bagian interface yang kompleks.

**Header.jsx**

- Menggabungkan: Badge, Title, Subtitle
- Menampilkan header aplikasi dengan animated badge
- Menggunakan icon: `Activity` dari lucide-react

**FlowChart.jsx**

- Komponen visualisasi diagram alur proses end-to-end
- Props: `flows`, `onNodeClick`
- Fitur:
  - Responsive design (horizontal di desktop, vertical di mobile)
  - Animasi fade-in bertahap untuk setiap node
  - Hover effects dengan pulse ring dan glow
  - Interactive nodes yang dapat diklik untuk membuka detail
  - Gradient connection lines antar node
  - Animated arrows dengan sliding effect
  - Feedback loop visualization (dari flow 10 ke 1)
  - Legend chips untuk mengelompokkan fase proses
  - Number badges untuk identifikasi flow
  - Step counter untuk setiap flow
- Icons: 11 icon berbeda dari lucide-react
  - Users (Flow 0), ClipboardList (Flow 1), ShoppingCart (Flow 2)
  - ChefHat (Flow 3), Container (Flow 4), Package (Flow 5)
  - Truck (Flow 6), UtensilsCrossed (Flow 7), ArrowLeftRight (Flow 8)
  - Droplets (Flow 9), RefreshCw (Flow 10), ChevronRight (connectors)
- Animasi CSS: fadeInUp, fadeInLeft, slideRight, pulse ring, scale transform

**DetailedFlowDiagram.jsx**

- Komponen diagram alur proses yang detail dengan simbol flowchart standar
- Props: `flows`
- Fitur:
  - Flowchart symbols: Start (oval), Process (rectangle), Decision (diamond), End (oval)
  - Menampilkan 4 path lengkap sesuai legend:
    - Path 1: 0 → 1 → 2 → 3 → 4 (Initial Process Chain)
    - Path 2: 4 → 5 → 6 → 7 (Continuation Process)
    - Path 3: 7 → 8 → 9 → 4 (Return Loop Path)
    - Path 4: 7 → 10 → 1 (Improvement Loop Path)
  - Decision point visualization di Flow 7
  - Loop indicators dengan RotateCw icon
  - Arrows dengan label (Return, Loop Back, Feedback, Improve)
  - Curved dashed arrows untuk loop paths
  - Responsive design (horizontal di desktop, vertical di mobile)
  - Color-coded berdasarkan flow colors
  - Themed (support dark & light mode)
  - Grouped paths dalam bordered containers
- Icons: PlayCircle (start), CheckCircle2 (end), GitBranch (decision), ArrowRight (flow), RotateCw (loop)
- SVG untuk curved arrows dengan markers

**FlowList.jsx**

- Menggabungkan: FlowCard, FlowConnector
- Props: `flows`, `connectorColors`, `onFlowClick`
- Menampilkan daftar flow dengan staggered animation
- Mengelola state visibility dan hover

**FlowModal.jsx**

- Menggabungkan: Button, Text, FlowTab, KeyPointItem, VisualBox
- Props: `flow`, `onClose`
- Modal dialog untuk menampilkan detail flow
- Fitur: keyboard navigation (ESC), tab navigation
- Menggunakan icons: `X`, `ChevronLeft`, `ChevronRight`

**Legend.jsx**

- Menampilkan legend untuk cycle loops
- Menggunakan icon: `RotateCw` dari lucide-react

---

### 4. 📐 Templates

Layout dasar untuk halaman aplikasi.

**MainLayout.jsx**

- Props: `children`
- Menyediakan:
  - Background gradient
  - Background grid pattern
  - Ambient glow effects (2 blob gradients)
  - Container dengan max-width responsive

---

### 5. 📄 Pages

Halaman aplikasi yang menggabungkan semua komponen.

**MBGFlowPage.jsx**

- Menggabungkan: MainLayout, Header, FlowChart, DetailedFlowDiagram, FlowList, FlowModal, Legend
- Mengelola state untuk modal (selectedFlow)
- Import data dari `flowsData.jsx`
- Layout: Header → FlowChart → DetailedFlowDiagram → Legend + Modal (conditional)

---

## 🎨 Icons dengan Lucide React

Aplikasi ini menggunakan **lucide-react** untuk icons:

```jsx
import {
  Activity,
  ChevronRight,
  ChevronDown,
  ChevronLeft,
  X,
  RotateCw,
  Users,
  ClipboardList,
  ShoppingCart,
  ChefHat,
  Container,
  Package,
  Truck,
  UtensilsCrossed,
  ArrowLeftRight,
  Droplets,
  RefreshCw,
} from "lucide-react";
```

### Icons yang digunakan:

**Header:**

- **Activity**: Animated pulse icon di header badge

**FlowChart:**

- **Users**: Flow 0 - Customer Request & Demand Planning
- **ClipboardList**: Flow 1 - Demand Planning & Forecasting
- **ShoppingCart**: Flow 2 - Procurement & Receiving
- **ChefHat**: Flow 3 - Production Planning
- **Container**: Flow 4 - Production Execution
- **Package**: Flow 5 - Quality Control & Packaging
- **Truck**: Flow 6 - Distribution & Logistics
- **UtensilsCrossed**: Flow 7 - Delivery & Customer Service
- **ArrowLeftRight**: Flow 8 - Return & Reverse Logistics
- **Droplets**: Flow 9 - Waste Management & Recycling
- **RefreshCw**: Flow 10 - Continuous Improvement
- **ChevronRight**: Connector arrows antar node

**FlowList:**

- **ChevronRight**: Arrow kanan di flow card
- **ChevronDown**: Arrow bawah di flow connector

**FlowModal:**

- **ChevronLeft**: Arrow kiri di modal navigation
- **ChevronRight**: Arrow kanan di modal navigation
- **X**: Close button di modal

**Legend:**

- **RotateCw**: Cycle icon di legend

### Keuntungan Lucide React:

- ✅ Ringan dan tree-shakeable
- ✅ SVG based (scalable)
- ✅ Customizable (size, color, strokeWidth)
- ✅ Konsisten dengan design system
- ✅ 1000+ icons tersedia
- ✅ Perfect untuk semantic representation

---

## 📊 Data Management

**flowsData.js**

```jsx
export const flows = [
  /* array of flow objects */
];
export const connector_colors = [
  /* array of colors */
];
```

Data terpisah dari UI components untuk:

- ✅ Separation of concerns
- ✅ Mudah di-maintain
- ✅ Bisa di-fetch dari API di masa depan
- ✅ Reusable

---

## 🚀 Cara Penggunaan

### 1. Import MBGFlow di App.jsx

```jsx
import MBGFlow from "./MBGFlow";

function App() {
  return <MBGFlow />;
}
```

### 2. Menambah Flow Baru

Edit `src/data/flowsData.js`:

```javascript
{
  id: 11,
  title: "NEW FLOW",
  subtitle: "Description",
  color: "#FF0000",
  icon: <svg>...</svg>,
  details: [
    {
      id: "11.1",
      title: "Sub Flow",
      description: "...",
      points: ["point 1", "point 2"],
      icon: "📌",
      color: "#FF0000",
      visual: <svg>...</svg>
    }
  ]
}
```

### 3. Customize Component

Setiap component bisa di-customize melalui props:

```jsx
<Button color="#custom-color" variant="primary" onClick={handler}>
  Custom Button
</Button>
```

---

## ✨ Best Practices

### 1. **Single Responsibility**

Setiap component hanya punya satu tanggung jawab

- ✅ Button hanya handle button styling
- ✅ FlowCard hanya handle card display
- ✅ FlowList handle list logic

### 2. **Reusability**

Component dirancang untuk bisa digunakan ulang

```jsx
<Button color="#00D4FF">Primary</Button>
<Button color="#FF0000">Danger</Button>
<Button color="#00FF88">Success</Button>
```

### 3. **Composition over Inheritance**

Gunakan composition untuk membuat component kompleks

```jsx
<MainLayout>
  <Header />
  <FlowList />
  <Legend />
</MainLayout>
```

### 4. **Props Validation**

Bisa ditambahkan PropTypes atau TypeScript untuk type safety

```jsx
Button.propTypes = {
  color: PropTypes.string.isRequired,
  onClick: PropTypes.func,
  disabled: PropTypes.bool,
};
```

---

## 🎯 Keuntungan Atomic Design

1. **Konsistensi**: UI components konsisten di seluruh aplikasi
2. **Maintainability**: Mudah di-maintain karena terstruktur rapi
3. **Scalability**: Mudah ditambah fitur baru
4. **Reusability**: Component bisa digunakan ulang
5. **Collaboration**: Tim bisa kerja parallel di berbagai level
6. **Testing**: Mudah di-test per layer

---

## 📚 Referensi

- [Atomic Design by Brad Frost](https://atomicdesign.bradfrost.com/)
- [Lucide React Documentation](https://lucide.dev/guide/packages/lucide-react)
- [React Component Patterns](https://reactpatterns.com/)

---

**Created with ❤️ using Atomic Design Pattern**
