export const flows = [
  {
    id: 1,
    title: "PLANNING",
    subtitle: "Perencanaan & Estimasi",
    color: "#00FF88",
    bg: "from-green-900/40 to-slate-900",
    accent: "#00FF88",
    icon: (
      <svg viewBox="0 0 80 80" className="w-full h-full" fill="none">
        <rect
          x="10"
          y="15"
          width="60"
          height="50"
          rx="6"
          stroke="#00FF88"
          strokeWidth="2"
          fill="#00FF8810"
        />
        <rect
          x="16"
          y="22"
          width="25"
          height="20"
          rx="3"
          fill="#00FF8820"
          stroke="#00FF88"
          strokeWidth="1.5"
        />
        <line
          x1="19"
          y1="28"
          x2="38"
          y2="28"
          stroke="#00FF88"
          strokeWidth="1.5"
        />
        <line
          x1="19"
          y1="33"
          x2="35"
          y2="33"
          stroke="#00FF88"
          strokeWidth="1"
          opacity="0.6"
        />
        <line
          x1="19"
          y1="38"
          x2="30"
          y2="38"
          stroke="#00FF88"
          strokeWidth="1"
          opacity="0.4"
        />
        <circle
          cx="56"
          cy="30"
          r="10"
          stroke="#00FF88"
          strokeWidth="2"
          fill="#00FF8815"
        />
        <path
          d="M50 30 L55 35 L63 24"
          stroke="#00FF88"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="16" y="50" width="48" height="8" rx="2" fill="#00FF8815" />
        <line
          x1="19"
          y1="54"
          x2="60"
          y2="54"
          stroke="#00FF88"
          strokeWidth="1.5"
          opacity="0.7"
        />
      </svg>
    ),
    details: [
      {
        id: "1.1",
        title: "Perencanaan Menu & Pendataan Sekolah",
        description:
          "Membuat perencanaan menu, melakukan pendataan sekolah untuk persiapan program makanan bergizi.",
        points: [
          "Perencanaan menu harian/mingguan",
          "Pendataan sekolah dan jumlah siswa",
          "Koordinasi dengan pihak sekolah",
          "Database sekolah terupdate",
        ],
        icon: "📋",
        color: "#00FF88",
        visual: (
          <svg viewBox="0 0 200 160" className="w-full h-full" fill="none">
            <circle
              cx="100"
              cy="75"
              r="45"
              stroke="#00FF88"
              strokeWidth="2"
              fill="#00FF8808"
            />
            <path
              d="M100 75 L100 35 A40 40 0 0 1 134.6 55 Z"
              fill="#00FF8830"
              stroke="#00FF88"
              strokeWidth="1"
            />
            <path
              d="M100 75 L134.6 55 A40 40 0 0 1 134.6 95 Z"
              fill="#00FF8820"
              stroke="#00FF88"
              strokeWidth="1"
            />
            <path
              d="M100 75 L134.6 95 A40 40 0 0 1 65.4 95 Z"
              fill="#00FF8815"
              stroke="#00FF88"
              strokeWidth="1"
            />
            <path
              d="M100 75 L65.4 95 A40 40 0 0 1 65.4 55 Z"
              fill="#00FF8825"
              stroke="#00FF88"
              strokeWidth="1"
            />
            <path
              d="M100 75 L65.4 55 A40 40 0 0 1 100 35 Z"
              fill="#00FF8835"
              stroke="#00FF88"
              strokeWidth="1"
            />
            <circle
              cx="100"
              cy="75"
              r="12"
              fill="#001a0d"
              stroke="#00FF88"
              strokeWidth="1.5"
            />
            <text
              x="100"
              y="72"
              textAnchor="middle"
              fill="#00FF88"
              fontSize="7"
              fontFamily="monospace"
            >
              MENU
            </text>
            <text
              x="100"
              y="81"
              textAnchor="middle"
              fill="#00FF88"
              fontSize="7"
              fontFamily="monospace"
            >
              CYCLE
            </text>
            <text x="113" y="50" fill="#00FF88" fontSize="7">
              AKG
            </text>
            <text x="138" y="78" fill="#00FF88" fontSize="7">
              HPP
            </text>
            <text x="110" y="108" fill="#00FF88" fontSize="7">
              GIZI
            </text>
            <text x="72" y="108" fill="#00FF88" fontSize="7">
              PORSI
            </text>
            <text x="52" y="70" fill="#00FF88" fontSize="7">
              SIKLUS
            </text>
          </svg>
        ),
      },
      {
        id: "1.2",
        title: "Gramasi Pemorsian & Perhitungan AKG",
        description:
          "Menghitung gramasi per porsi dan memastikan kesesuaian dengan Angka Kecukupan Gizi (AKG) yang dibutuhkan siswa.",
        points: [
          "Perhitungan gramasi per porsi",
          "Validasi nilai AKG",
          "Standarisasi porsi sesuai usia",
          "Approval ahli gizi",
        ],
        icon: "⚖️",
        color: "#00FF88",
        visual: (
          <svg viewBox="0 0 200 160" className="w-full h-full" fill="none">
            <rect
              x="20"
              y="20"
              width="70"
              height="120"
              rx="6"
              stroke="#00FF88"
              strokeWidth="2"
              fill="#00FF8808"
            />
            <rect
              x="27"
              y="30"
              width="56"
              height="12"
              rx="3"
              fill="#00FF8825"
            />
            <text
              x="55"
              y="39"
              textAnchor="middle"
              fill="#00FF88"
              fontSize="8"
              fontFamily="monospace"
            >
              SEKOLAH
            </text>
            <line
              x1="27"
              y1="52"
              x2="76"
              y2="52"
              stroke="#00FF88"
              strokeWidth="1"
              opacity="0.5"
            />
            <text x="30" y="64" fill="#00FF88" fontSize="7">
              Kelas A: 32 siswa
            </text>
            <text x="30" y="74" fill="#00FF88" fontSize="7">
              Kelas B: 28 siswa
            </text>
            <text x="30" y="84" fill="#00FF88" fontSize="7">
              Kelas C: 35 siswa
            </text>
            <text x="30" y="94" fill="#00FF88" fontSize="7">
              Total: 95 porsi
            </text>
            <line
              x1="27"
              y1="100"
              x2="76"
              y2="100"
              stroke="#00FF88"
              strokeWidth="1"
              opacity="0.5"
            />
            <text x="30" y="112" fill="#00FF88" fontSize="6" opacity="0.7">
              H-1 submission
            </text>
            <path d="M90 80 L110 80" stroke="#00FF88" strokeWidth="2" />
            <polygon points="108,76 116,80 108,84" fill="#00FF88" />
            <rect
              x="115"
              y="20"
              width="70"
              height="120"
              rx="6"
              stroke="#00FFAA"
              strokeWidth="2"
              fill="#00FFAA08"
            />
            <text
              x="150"
              y="38"
              textAnchor="middle"
              fill="#00FFAA"
              fontSize="8"
              fontFamily="monospace"
            >
              SPPG PLAN
            </text>
            <line
              x1="122"
              y1="45"
              x2="178"
              y2="45"
              stroke="#00FFAA"
              strokeWidth="1"
              opacity="0.5"
            />
            <text x="125" y="58" fill="#00FFAA" fontSize="6.5">
              Produksi: 95+10%
            </text>
            <text x="125" y="70" fill="#00FFAA" fontSize="6.5">
              = 105 porsi
            </text>
            <text x="125" y="85" fill="#00FFAA" fontSize="6.5">
              Ompreng bersih:
            </text>
            <text x="125" y="97" fill="#00FFAA" fontSize="6.5">
              105 + buffer
            </text>
            <rect
              x="122"
              y="108"
              width="53"
              height="22"
              rx="3"
              fill="#00FFAA20"
              stroke="#00FFAA"
              strokeWidth="1"
            />
            <text
              x="148"
              y="121"
              textAnchor="middle"
              fill="#00FFAA"
              fontSize="7"
            >
              LKP Generated
            </text>
          </svg>
        ),
      },
      {
        id: "1.3",
        title: "Estimasi Bahan Baku",
        description:
          "Menghitung estimasi kebutuhan bahan baku berdasarkan jumlah porsi dan menu yang telah direncanakan.",
        points: [
          "Hitung kebutuhan bahan baku",
          "Estimasi buffer stock 5-10%",
          "Generate shopping list",
          "Update inventory forecast",
        ],
        icon: "📦",
        visual: (
          <svg viewBox="0 0 200 160" className="w-full h-full" fill="none">
            <rect
              x="10"
              y="20"
              width="70"
              height="120"
              rx="6"
              stroke="#00FF88"
              strokeWidth="2"
              fill="#00FF8808"
            />
            <text
              x="45"
              y="38"
              textAnchor="middle"
              fill="#00FF88"
              fontSize="8"
              fontFamily="monospace"
            >
              MENU PLAN
            </text>
            <rect
              x="18"
              y="45"
              width="54"
              height="10"
              rx="2"
              fill="#00FF8820"
            />
            <text x="45" y="52" textAnchor="middle" fill="#00FF88" fontSize="6">
              105 porsi (95+10%)
            </text>
            <text x="18" y="68" fill="#00FF88" fontSize="6">
              📋 Bahan Baku:
            </text>
            <rect x="18" y="72" width="54" height="8" rx="2" fill="#00FF8815" />
            <text x="45" y="78" textAnchor="middle" fill="#00FF88" fontSize="5">
              Beras: 21 kg
            </text>
            <rect x="18" y="83" width="54" height="8" rx="2" fill="#00FF8815" />
            <text x="45" y="89" textAnchor="middle" fill="#00FF88" fontSize="5">
              Ayam: 15.75 kg
            </text>
            <rect x="18" y="94" width="54" height="8" rx="2" fill="#00FF8815" />
            <text
              x="45"
              y="100"
              textAnchor="middle"
              fill="#00FF88"
              fontSize="5"
            >
              Sayur: 10.5 kg
            </text>
            <rect
              x="18"
              y="105"
              width="54"
              height="8"
              rx="2"
              fill="#00FF8815"
            />
            <text
              x="45"
              y="111"
              textAnchor="middle"
              fill="#00FF88"
              fontSize="5"
            >
              Bumbu: 2.1 kg
            </text>
            <rect
              x="18"
              y="120"
              width="54"
              height="12"
              rx="3"
              fill="#FFB80020"
              stroke="#FFB800"
              strokeWidth="1"
            />
            <text
              x="45"
              y="128"
              textAnchor="middle"
              fill="#FFB800"
              fontSize="6"
            >
              +Buffer 5-10%
            </text>
            <path d="M80 80 L105 80" stroke="#00FF88" strokeWidth="2" />
            <polygon points="103,76 111,80 103,84" fill="#00FF88" />
            <rect
              x="110"
              y="20"
              width="80"
              height="120"
              rx="6"
              stroke="#00FFAA"
              strokeWidth="2"
              fill="#00FFAA08"
            />
            <text
              x="150"
              y="38"
              textAnchor="middle"
              fill="#00FFAA"
              fontSize="8"
              fontFamily="monospace"
            >
              SHOPPING LIST
            </text>
            <rect
              x="118"
              y="45"
              width="64"
              height="12"
              rx="3"
              fill="#00FFAA25"
            />
            <text
              x="150"
              y="53"
              textAnchor="middle"
              fill="#00FFAA"
              fontSize="7"
            >
              📝 Purchase Order
            </text>
            <line
              x1="118"
              y1="62"
              x2="182"
              y2="62"
              stroke="#00FFAA"
              strokeWidth="1"
              opacity="0.5"
            />
            <text x="122" y="72" fill="#00FFAA" fontSize="5.5">
              ✓ Beras: 22 kg (21 + buffer)
            </text>
            <text x="122" y="82" fill="#00FFAA" fontSize="5.5">
              ✓ Ayam: 17 kg (15.75 + buffer)
            </text>
            <text x="122" y="92" fill="#00FFAA" fontSize="5.5">
              ✓ Sayur: 11.5 kg (10.5 + buffer)
            </text>
            <text x="122" y="102" fill="#00FFAA" fontSize="5.5">
              ✓ Bumbu: 2.3 kg (2.1 + buffer)
            </text>
            <rect
              x="118"
              y="108"
              width="64"
              height="24"
              rx="3"
              fill="#00FFAA15"
              stroke="#00FFAA"
              strokeWidth="1"
            />
            <text
              x="150"
              y="118"
              textAnchor="middle"
              fill="#00FFAA"
              fontSize="6"
            >
              📊 Inventory Update
            </text>
            <text
              x="150"
              y="127"
              textAnchor="middle"
              fill="#00FFAA"
              fontSize="5"
            >
              Forecast: Kebutuhan H+1
            </text>
          </svg>
        ),
        color: "#00FF88",
      },
    ],
  },
  {
    id: 2,
    title: "PO & QC PRODUCT",
    subtitle: "Purchase Order & Quality Control",
    color: "#FFB800",
    bg: "from-amber-900/40 to-slate-900",
    accent: "#FFB800",
    icon: (
      <svg viewBox="0 0 80 80" className="w-full h-full" fill="none">
        <rect
          x="15"
          y="20"
          width="50"
          height="40"
          rx="4"
          stroke="#FFB800"
          strokeWidth="2"
          fill="#FFB80010"
        />
        <circle
          cx="50"
          cy="35"
          r="10"
          stroke="#FFB800"
          strokeWidth="2"
          fill="#FFB80020"
        />
        <path d="M45 35 L48 38 L55 31" stroke="#FFB800" strokeWidth="2" />
      </svg>
    ),
    details: [
      {
        id: "2.1",
        title: "Pembuatan & Pengiriman Purchase Order",
        description:
          "Membuat dokumen PO berdasarkan estimasi bahan baku dan mengirimkannya ke supplier melalui sistem Purchase Order Online.",
        points: [
          "Generate PO dari planning",
          "Kirim PO ke supplier online",
          "Konfirmasi penerimaan PO",
          "Tracking status pengiriman",
        ],
        icon: "📄",
        color: "#FFB800",
        visual: (
          <svg viewBox="0 0 200 160" className="w-full h-full" fill="none">
            <rect
              x="15"
              y="30"
              width="60"
              height="80"
              rx="6"
              stroke="#FFB800"
              strokeWidth="2"
              fill="#FFB80010"
            />
            <text
              x="45"
              y="50"
              textAnchor="middle"
              fill="#FFB800"
              fontSize="9"
              fontFamily="monospace"
            >
              SPPG
            </text>
            <rect
              x="22"
              y="58"
              width="46"
              height="12"
              rx="3"
              fill="#FFB80025"
            />
            <text x="45" y="67" textAnchor="middle" fill="#FFB800" fontSize="7">
              Purchase Order
            </text>
            <rect x="22" y="74" width="46" height="8" rx="2" fill="#FFB80015" />
            <text x="45" y="80" textAnchor="middle" fill="#FFB800" fontSize="6">
              Qty: 105 porsi
            </text>
            <rect x="22" y="85" width="46" height="8" rx="2" fill="#FFB80015" />
            <text x="45" y="91" textAnchor="middle" fill="#FFB800" fontSize="6">
              Beras, Ayam, Sayur
            </text>
            <path d="M75 70 L105 70" stroke="#FFB800" strokeWidth="2" />
            <polygon points="103,66 111,70 103,74" fill="#FFB800" />
            <rect
              x="110"
              y="30"
              width="60"
              height="80"
              rx="6"
              stroke="#FFD700"
              strokeWidth="2"
              fill="#FFD70010"
            />
            <text
              x="140"
              y="50"
              textAnchor="middle"
              fill="#FFD700"
              fontSize="9"
              fontFamily="monospace"
            >
              SUPPLIER
            </text>
            <circle
              cx="140"
              cy="75"
              r="15"
              fill="#FFD70015"
              stroke="#FFD700"
              strokeWidth="1.5"
            />
            <text
              x="140"
              y="72"
              textAnchor="middle"
              fill="#FFD700"
              fontSize="7"
            >
              ✓ ACC
            </text>
            <text
              x="140"
              y="82"
              textAnchor="middle"
              fill="#FFD700"
              fontSize="7"
            >
              KIRIM
            </text>
            <path
              d="M75 95 L105 95"
              stroke="#FFD700"
              strokeWidth="1.5"
              strokeDasharray="4,2"
            />
            <text x="90" y="91" textAnchor="middle" fill="#FFD700" fontSize="6">
              konfirmasi
            </text>
          </svg>
        ),
      },
      {
        id: "2.2",
        title: "Quality Control & Return Barang",
        description:
          "Melakukan QC saat barang tiba. Jika barang tidak sesuai standar kualitas, maka akan dilakukan proses return ke supplier.",
        points: [
          "Inspeksi fisik barang",
          "Cek kesesuaian dengan PO",
          "QC kualitas produk",
          "Return jika barang jelek/rusak",
        ],
        icon: "✅",
        color: "#FFB800",
        visual: (
          <svg viewBox="0 0 200 160" className="w-full h-full" fill="none">
            <rect
              x="10"
              y="50"
              width="45"
              height="60"
              rx="5"
              stroke="#FFB800"
              strokeWidth="2"
              fill="#FFB80010"
            />
            <text x="32" y="72" textAnchor="middle" fill="#FFB800" fontSize="7">
              BAHAN
            </text>
            <text x="32" y="82" textAnchor="middle" fill="#FFB800" fontSize="7">
              MASUK
            </text>
            <path d="M55 80 L80 80" stroke="#FFB800" strokeWidth="2" />
            <polygon points="78,76 86,80 78,84" fill="#FFB800" />
            <circle
              cx="100"
              cy="80"
              r="18"
              stroke="#00FF88"
              strokeWidth="2"
              fill="#00FF8810"
            />
            <text
              x="100"
              y="76"
              textAnchor="middle"
              fill="#00FF88"
              fontSize="7"
            >
              QUALITY
            </text>
            <text
              x="100"
              y="85"
              textAnchor="middle"
              fill="#00FF88"
              fontSize="7"
            >
              CONTROL
            </text>
            <path d="M118 80 L143 80" stroke="#00FF88" strokeWidth="2" />
            <polygon points="141,76 149,80 141,84" fill="#00FF88" />
            <path
              d="M100 62 L100 45"
              stroke="#FF4444"
              strokeWidth="1.5"
              strokeDasharray="3,2"
            />
            <rect
              x="80"
              y="30"
              width="40"
              height="15"
              rx="3"
              fill="#FF444415"
              stroke="#FF4444"
              strokeWidth="1.5"
            />
            <text
              x="100"
              y="40"
              textAnchor="middle"
              fill="#FF4444"
              fontSize="7"
            >
              REJECT ❌
            </text>
            <rect
              x="148"
              y="45"
              width="42"
              height="70"
              rx="5"
              stroke="#00FFAA"
              strokeWidth="2"
              fill="#00FFAA08"
            />
            <text
              x="169"
              y="63"
              textAnchor="middle"
              fill="#00FFAA"
              fontSize="7"
              fontFamily="monospace"
            >
              STORAGE
            </text>
            <text
              x="169"
              y="73"
              textAnchor="middle"
              fill="#00FFAA"
              fontSize="6"
            >
              FIFO
            </text>
            <rect
              x="155"
              y="78"
              width="28"
              height="8"
              rx="2"
              fill="#00FFAA25"
            />
            <rect
              x="155"
              y="88"
              width="28"
              height="8"
              rx="2"
              fill="#00FFAA20"
            />
            <rect
              x="155"
              y="98"
              width="28"
              height="8"
              rx="2"
              fill="#00FFAA15"
            />
            <text
              x="169"
              y="84"
              textAnchor="middle"
              fill="#00FFAA"
              fontSize="6"
            >
              Terlama
            </text>
            <text
              x="169"
              y="94"
              textAnchor="middle"
              fill="#00FFAA"
              fontSize="6"
            >
              Tengah
            </text>
            <text
              x="169"
              y="104"
              textAnchor="middle"
              fill="#00FFAA"
              fontSize="6"
            >
              Terbaru
            </text>
          </svg>
        ),
      },
    ],
  },
  {
    id: 3,
    title: "QC PERALATAN & ASSET",
    subtitle: "Ompreng & Asset Management",
    color: "#A855F7",
    bg: "from-purple-900/40 to-slate-900",
    accent: "#A855F7",
    icon: (
      <svg viewBox="0 0 80 80" className="w-full h-full" fill="none">
        <rect
          x="25"
          y="20"
          width="30"
          height="35"
          rx="3"
          stroke="#A855F7"
          strokeWidth="2"
          fill="#A855F710"
        />
        <circle
          cx="40"
          cy="60"
          r="6"
          stroke="#A855F7"
          strokeWidth="2"
          fill="#A855F720"
        />
      </svg>
    ),
    details: [
      {
        id: "3.1",
        title: "Perhitungan Asset Ompreng",
        description:
          "Menghitung jumlah ompreng yang dimiliki dan yang dipinjamkan ke pihak sekolah untuk keperluan distribusi makanan.",
        points: [
          "Inventaris ompreng tersedia",
          "Tracking ompreng di sekolah",
          "Perhitungan buffer kebutuhan",
          "Database asset terupdate",
        ],
        icon: "🗂️",
        color: "#A855F7",
        visual: (
          <svg viewBox="0 0 200 160" className="w-full h-full" fill="none">
            <rect
              x="10"
              y="20"
              width="80"
              height="100"
              rx="6"
              stroke="#A855F7"
              strokeWidth="2"
              fill="#A855F708"
            />
            <text
              x="50"
              y="38"
              textAnchor="middle"
              fill="#A855F7"
              fontSize="8"
              fontFamily="monospace"
            >
              INVENTORY
            </text>
            <rect
              x="18"
              y="45"
              width="64"
              height="20"
              rx="3"
              fill="#A855F720"
            />
            <text x="50" y="58" textAnchor="middle" fill="#A855F7" fontSize="7">
              Total Ompreng: 500
            </text>
            <rect
              x="18"
              y="70"
              width="64"
              height="15"
              rx="3"
              fill="#A855F715"
            />
            <text x="50" y="80" textAnchor="middle" fill="#A855F7" fontSize="6">
              Di SPPG: 250
            </text>
            <rect
              x="18"
              y="90"
              width="64"
              height="15"
              rx="3"
              fill="#A855F715"
            />
            <text
              x="50"
              y="100"
              textAnchor="middle"
              fill="#A855F7"
              fontSize="6"
            >
              Di Sekolah: 200
            </text>
            <rect
              x="18"
              y="108"
              width="64"
              height="8"
              rx="2"
              fill="#FFB80020"
            />
            <text
              x="50"
              y="114"
              textAnchor="middle"
              fill="#FFB800"
              fontSize="6"
            >
              Buffer: 50
            </text>
            <path d="M90 70 L115 70" stroke="#A855F7" strokeWidth="2" />
            <polygon points="113,66 121,70 113,74" fill="#A855F7" />
            <rect
              x="120"
              y="30"
              width="70"
              height="80"
              rx="6"
              stroke="#00D4FF"
              strokeWidth="2"
              fill="#00D4FF08"
            />
            <text
              x="155"
              y="48"
              textAnchor="middle"
              fill="#00D4FF"
              fontSize="8"
            >
              TRACKING
            </text>
            <text x="128" y="62" fill="#00D4FF" fontSize="6">
              📍 SDN 01: 30 pcs
            </text>
            <text x="128" y="72" fill="#00D4FF" fontSize="6">
              📍 SDN 02: 40 pcs
            </text>
            <text x="128" y="82" fill="#00D4FF" fontSize="6">
              📍 SDN 03: 35 pcs
            </text>
            <text x="128" y="92" fill="#00D4FF" fontSize="6">
              📍 SDN 04: 45 pcs
            </text>
            <text x="128" y="102" fill="#00D4FF" fontSize="6">
              📍 SDN 05: 50 pcs
            </text>
          </svg>
        ),
      },
      {
        id: "3.2",
        title: "Quality Control Peralatan",
        description:
          "Melakukan QC terhadap kondisi ompreng dan peralatan lainnya untuk memastikan kelayakan pakai dan kebersihan.",
        points: [
          "Inspeksi kondisi fisik",
          "QC kebersihan ompreng",
          "Identifikasi kerusakan",
          "Pemisahan layak/tidak layak",
        ],
        icon: "🔍",
        color: "#A855F7",
        visual: (
          <svg viewBox="0 0 200 160" className="w-full h-full" fill="none">
            <rect
              x="20"
              y="30"
              width="160"
              height="100"
              rx="6"
              stroke="#A855F7"
              strokeWidth="2"
              fill="#A855F708"
            />
            <text
              x="100"
              y="48"
              textAnchor="middle"
              fill="#A855F7"
              fontSize="8"
              fontFamily="monospace"
            >
              QUALITY CONTROL STATION
            </text>
            <rect
              x="30"
              y="60"
              width="50"
              height="60"
              rx="4"
              stroke="#00FF88"
              strokeWidth="2"
              fill="#00FF8810"
            />
            <text x="55" y="75" textAnchor="middle" fill="#00FF88" fontSize="7">
              LAYAK ✓
            </text>
            {[0, 1, 2].map((i) => (
              <ellipse
                key={i}
                cx={55}
                cy={85 + i * 12}
                rx="12"
                ry="5"
                stroke="#00FF88"
                strokeWidth="1"
                fill="#00FF8820"
              />
            ))}
            <rect
              x="90"
              y="60"
              width="50"
              height="60"
              rx="4"
              stroke="#FFB800"
              strokeWidth="2"
              fill="#FFB80010"
            />
            <text
              x="115"
              y="75"
              textAnchor="middle"
              fill="#FFB800"
              fontSize="7"
            >
              INSPECT 🔍
            </text>
            <circle
              cx="115"
              cy="90"
              r="15"
              stroke="#FFB800"
              strokeWidth="2"
              fill="#FFB80015"
            />
            <text
              x="115"
              y="88"
              textAnchor="middle"
              fill="#FFB800"
              fontSize="6"
            >
              Check
            </text>
            <text
              x="115"
              y="96"
              textAnchor="middle"
              fill="#FFB800"
              fontSize="6"
            >
              Kondisi
            </text>
            <rect
              x="150"
              y="60"
              width="50"
              height="60"
              rx="4"
              stroke="#FF4444"
              strokeWidth="2"
              fill="#FF444410"
            />
            <text
              x="175"
              y="75"
              textAnchor="middle"
              fill="#FF4444"
              fontSize="7"
            >
              REJECT ❌
            </text>
            {[0, 1].map((i) => (
              <ellipse
                key={i}
                cx={175}
                cy={90 + i * 15}
                rx="12"
                ry="5"
                stroke="#FF4444"
                strokeWidth="1"
                fill="#FF444420"
              />
            ))}
            <path
              d="M80 90 L90 90"
              stroke="#A855F7"
              strokeWidth="1.5"
              strokeDasharray="3,2"
            />
            <path
              d="M140 90 L90 90"
              stroke="#A855F7"
              strokeWidth="1.5"
              strokeDasharray="3,2"
            />
          </svg>
        ),
      },
    ],
  },
  {
    id: 4,
    title: "DISTRIBUTION",
    subtitle: "Pengiriman ke Sekolah (Opsional Tracking)",
    color: "#3B82F6",
    bg: "from-blue-900/40 to-slate-900",
    accent: "#3B82F6",
    icon: (
      <svg viewBox="0 0 80 80" className="w-full h-full" fill="none">
        <rect
          x="15"
          y="25"
          width="40"
          height="25"
          rx="3"
          stroke="#3B82F6"
          strokeWidth="2"
          fill="#3B82F610"
        />
        <circle
          cx="25"
          cy="55"
          r="5"
          stroke="#3B82F6"
          strokeWidth="2"
          fill="#3B82F620"
        />
        <circle
          cx="45"
          cy="55"
          r="5"
          stroke="#3B82F6"
          strokeWidth="2"
          fill="#3B82F620"
        />
      </svg>
    ),
    details: [
      {
        id: "4.1",
        title: "Tracking Distribusi (Opsional)",
        description:
          "Jika diperlukan tracking pengiriman, fitur ini akan mencatat proses distribusi makanan dari dapur pusat ke sekolah-sekolah.",
        points: [
          "Loading makanan ke kendaraan",
          "GPS tracking (opsional)",
          "Estimasi waktu tiba",
          "Konfirmasi handover ke sekolah",
        ],
        icon: "🚚",
        color: "#3B82F6",
        visual: (
          <svg viewBox="0 0 200 160" className="w-full h-full" fill="none">
            <rect
              x="10"
              y="20"
              width="50"
              height="50"
              rx="6"
              stroke="#3B82F6"
              strokeWidth="2"
              fill="#3B82F610"
            />
            <text x="35" y="38" textAnchor="middle" fill="#3B82F6" fontSize="7">
              SPPG
            </text>
            <text x="35" y="50" textAnchor="middle" fill="#3B82F6" fontSize="7">
              DAPUR
            </text>
            <circle cx="35" cy="60" r="6" fill="#00FF88" />
            <text x="35" y="63" textAnchor="middle" fill="#001a0a" fontSize="6">
              ✓
            </text>
            <path
              d="M60 45 Q100 30 140 45"
              stroke="#3B82F6"
              strokeWidth="2"
              strokeDasharray="5,3"
              fill="none"
            />
            <polygon points="138,42 145,45 138,48" fill="#3B82F6" />
            <rect
              x="70"
              y="50"
              width="60"
              height="40"
              rx="5"
              stroke="#3B82F6"
              strokeWidth="2"
              fill="#3B82F610"
            />
            <rect
              x="70"
              y="50"
              width="42"
              height="40"
              rx="5"
              fill="#3B82F618"
            />
            <path
              d="M112 50 L125 50 L130 60 L130 90 L112 90"
              stroke="#3B82F6"
              strokeWidth="2"
              fill="#3B82F618"
            />
            <path d="M112 50 L112 90" stroke="#3B82F6" strokeWidth="1.5" />
            <circle
              cx="82"
              cy="93"
              r="5"
              stroke="#3B82F6"
              strokeWidth="2"
              fill="#3B82F620"
            />
            <circle
              cx="115"
              cy="93"
              r="5"
              stroke="#3B82F6"
              strokeWidth="2"
              fill="#3B82F620"
            />
            <text
              x="100"
              y="72"
              textAnchor="middle"
              fill="#3B82F6"
              fontSize="6"
            >
              🚚 EN ROUTE
            </text>
            <circle
              cx="100"
              cy="85"
              r="8"
              stroke="#FFB800"
              strokeWidth="2"
              fill="#FFB80020"
            />
            <text
              x="100"
              y="88"
              textAnchor="middle"
              fill="#FFB800"
              fontSize="7"
            >
              📍
            </text>
            <rect
              x="140"
              y="20"
              width="50"
              height="50"
              rx="6"
              stroke="#10B981"
              strokeWidth="2"
              fill="#10B98110"
            />
            <rect
              x="155"
              y="20"
              width="20"
              height="15"
              rx="0"
              fill="#10B98115"
            />
            <rect
              x="160"
              y="10"
              width="10"
              height="12"
              rx="2"
              stroke="#10B981"
              strokeWidth="1.5"
              fill="#10B98110"
            />
            <text
              x="165"
              y="42"
              textAnchor="middle"
              fill="#10B981"
              fontSize="7"
            >
              SEKOLAH
            </text>
            <text
              x="165"
              y="53"
              textAnchor="middle"
              fill="#10B981"
              fontSize="7"
            >
              SDN 01
            </text>
            <rect
              x="147"
              y="58"
              width="36"
              height="8"
              rx="2"
              fill="#10B98120"
            />
            <text
              x="165"
              y="64"
              textAnchor="middle"
              fill="#10B981"
              fontSize="6"
            >
              ETA: 08:30
            </text>
            <path d="M100 25 L100 12" stroke="#00D4FF" strokeWidth="1.5" />
            <text
              x="100"
              y="10"
              textAnchor="middle"
              fill="#00D4FF"
              fontSize="6"
            >
              GPS Tracking
            </text>
          </svg>
        ),
      },
    ],
  },
  {
    id: 5,
    title: "MONITORING SEKOLAH",
    subtitle: "Pencatatan & Feedback",
    color: "#10B981",
    bg: "from-emerald-900/40 to-slate-900",
    accent: "#10B981",
    icon: (
      <svg viewBox="0 0 80 80" className="w-full h-full" fill="none">
        <circle
          cx="40"
          cy="25"
          r="8"
          stroke="#10B981"
          strokeWidth="2"
          fill="#10B98120"
        />
        <path
          d="M25 55 C25 44 30 40 40 40 C50 40 55 44 55 55"
          stroke="#10B981"
          strokeWidth="2"
        />
        <rect
          x="28"
          y="48"
          width="24"
          height="3"
          rx="1"
          fill="#10B981"
          opacity="0.6"
        />
      </svg>
    ),
    details: [
      {
        id: "5.1",
        title: "Pencatatan Ompreng & Distribusi Berbasis Absensi",
        description:
          "Guru melakukan pencatatan penerimaan ompreng dan mendistribusikan makanan berdasarkan data absensi siswa yang hadir.",
        points: [
          "Terima ompreng dari distribusi",
          "Cek absensi siswa hari ini",
          "Distribusi sesuai jumlah hadir",
          "Catat jumlah ompreng digunakan",
        ],
        icon: "📝",
        color: "#10B981",
        visual: (
          <svg viewBox="0 0 200 160" className="w-full h-full" fill="none">
            <rect
              x="10"
              y="20"
              width="60"
              height="120"
              rx="6"
              stroke="#10B981"
              strokeWidth="2"
              fill="#10B98108"
            />
            <text x="40" y="38" textAnchor="middle" fill="#10B981" fontSize="8">
              ABSENSI
            </text>
            <rect
              x="18"
              y="45"
              width="44"
              height="80"
              rx="4"
              fill="#10B98115"
            />
            <text x="40" y="58" textAnchor="middle" fill="#10B981" fontSize="6">
              Kelas 3A - 30 siswa
            </text>
            {[0, 1, 2, 3, 4].map((i) => (
              <g key={i}>
                <rect
                  x="22"
                  y={65 + i * 12}
                  width="36"
                  height="8"
                  rx="2"
                  fill="#10B98120"
                />
                <circle
                  cx="26"
                  cy={69 + i * 12}
                  r="2"
                  fill={i < 4 ? "#00FF88" : "#FF4444"}
                />
                <text x="31" y={71 + i * 12} fill="#10B981" fontSize="5">
                  Siswa {i + 1}: {i < 4 ? "Hadir" : "Sakit"}
                </text>
              </g>
            ))}
            <rect
              x="18"
              y="120"
              width="44"
              height="12"
              rx="3"
              fill="#10B98130"
            />
            <text
              x="40"
              y="128"
              textAnchor="middle"
              fill="#10B981"
              fontSize="6"
            >
              Total Hadir: 28
            </text>
            <path d="M70 80 L95 80" stroke="#10B981" strokeWidth="2" />
            <polygon points="93,76 101,80 93,84" fill="#10B981" />
            <rect
              x="100"
              y="30"
              width="90"
              height="100"
              rx="6"
              stroke="#3B82F6"
              strokeWidth="2"
              fill="#3B82F608"
            />
            <text
              x="145"
              y="48"
              textAnchor="middle"
              fill="#3B82F6"
              fontSize="8"
            >
              DISTRIBUSI
            </text>
            <circle
              cx="120"
              cy="70"
              r="10"
              fill="#3B82F620"
              stroke="#3B82F6"
              strokeWidth="1.5"
            />
            <text
              x="120"
              y="73"
              textAnchor="middle"
              fill="#3B82F6"
              fontSize="8"
            >
              👩‍🏫
            </text>
            <text
              x="145"
              y="68"
              textAnchor="middle"
              fill="#3B82F6"
              fontSize="6"
            >
              Guru Koordinator
            </text>
            {[0, 1, 2].map((i) => (
              <g key={i}>
                <ellipse
                  cx={120 + i * 25}
                  cy="95"
                  rx="10"
                  ry="5"
                  stroke="#3B82F6"
                  strokeWidth="1"
                  fill="#3B82F615"
                />
                <text
                  x={120 + i * 25}
                  y="108"
                  textAnchor="middle"
                  fill="#3B82F6"
                  fontSize="5"
                >
                  Ompreng
                </text>
              </g>
            ))}
            <text
              x="145"
              y="122"
              textAnchor="middle"
              fill="#3B82F6"
              fontSize="6"
            >
              28 ompreng dibagikan ✓
            </text>
          </svg>
        ),
      },
      {
        id: "5.2",
        title: "Pendataan Kembali Ompreng",
        description:
          "Setelah makan selesai, guru melakukan pendataan kembali jumlah ompreng yang dikembalikan siswa untuk proses return.",
        points: [
          "Kumpulkan ompreng dari siswa",
          "Hitung jumlah ompreng kembali",
          "Catat kondisi ompreng",
          "Siapkan untuk return ke dapur",
        ],
        icon: "🔢",
        color: "#10B981",
        visual: (
          <svg viewBox="0 0 200 160" className="w-full h-full" fill="none">
            <text
              x="100"
              y="20"
              textAnchor="middle"
              fill="#10B981"
              fontSize="9"
            >
              PENGUMPULAN OMPRENG KOTOR
            </text>
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <g key={i}>
                <circle
                  cx={30 + i * 28}
                  cy="50"
                  r="10"
                  fill="#10B98115"
                  stroke="#10B981"
                  strokeWidth="1.5"
                />
                <text
                  x={30 + i * 28}
                  y="53"
                  textAnchor="middle"
                  fill="#10B981"
                  fontSize="8"
                >
                  👦
                </text>
                <path
                  d={`M${30 + i * 28} 60 L${30 + i * 28} 75`}
                  stroke="#10B981"
                  strokeWidth="1.5"
                  strokeDasharray="3,2"
                />
              </g>
            ))}
            <rect
              x="20"
              y="80"
              width="160"
              height="60"
              rx="6"
              stroke="#10B981"
              strokeWidth="2"
              fill="#10B98110"
            />
            <text
              x="100"
              y="98"
              textAnchor="middle"
              fill="#10B981"
              fontSize="7"
            >
              MEJA PENGUMPULAN
            </text>
            {[0, 1, 2, 3, 4].map((i) => (
              <ellipse
                key={i}
                cx={40 + i * 30}
                cy="115"
                rx="12"
                ry="6"
                stroke="#10B981"
                strokeWidth="1"
                fill="#10B98120"
              />
            ))}
            <text
              x="100"
              y="132"
              textAnchor="middle"
              fill="#10B981"
              fontSize="6"
            >
              Jumlah terkumpul: 28 pcs
            </text>
            <rect
              x="10"
              y="145"
              width="80"
              height="12"
              rx="3"
              fill="#00FF8820"
              stroke="#00FF88"
              strokeWidth="1"
            />
            <text
              x="50"
              y="153"
              textAnchor="middle"
              fill="#00FF88"
              fontSize="6"
            >
              ✓ Baik: 26 pcs
            </text>
            <rect
              x="110"
              y="145"
              width="80"
              height="12"
              rx="3"
              fill="#FFB80020"
              stroke="#FFB800"
              strokeWidth="1"
            />
            <text
              x="150"
              y="153"
              textAnchor="middle"
              fill="#FFB800"
              fontSize="6"
            >
              ⚠️ Rusak: 2 pcs
            </text>
          </svg>
        ),
      },
      {
        id: "5.3",
        title: "Pemberian Feedback",
        description:
          "Guru memberikan feedback terkait kualitas makanan, penerimaan siswa, dan kendala yang dialami selama program makan.",
        points: [
          "Feedback kualitas makanan",
          "Tingkat penerimaan siswa",
          "Pencatatan waste/sisa makanan",
          "Input kendala operasional",
        ],
        icon: "💬",
        color: "#10B981",
        visual: (
          <svg viewBox="0 0 200 160" className="w-full h-full" fill="none">
            <rect
              x="10"
              y="20"
              width="80"
              height="120"
              rx="6"
              stroke="#10B981"
              strokeWidth="2"
              fill="#10B98108"
            />
            <text x="50" y="38" textAnchor="middle" fill="#10B981" fontSize="8">
              FEEDBACK FORM
            </text>
            <text x="18" y="52" fill="#10B981" fontSize="6">
              Kualitas Makanan:
            </text>
            {[0, 1, 2, 3, 4].map((i) => (
              <circle
                key={i}
                cx={20 + i * 12}
                cy="62"
                r="4"
                fill={i < 4 ? "#FFB800" : "#E5E7EB"}
                stroke="#FFB800"
                strokeWidth="1"
              />
            ))}
            <text x="75" y="65" fill="#FFB800" fontSize="6">
              ⭐ 4/5
            </text>
            <text x="18" y="78" fill="#10B981" fontSize="6">
              Penerimaan Siswa:
            </text>
            <rect x="18" y="82" width="64" height="8" rx="4" fill="#10B98115" />
            <rect x="18" y="82" width="54" height="8" rx="4" fill="#00FF88" />
            <text x="50" y="88" textAnchor="middle" fill="#001a0a" fontSize="5">
              85% habis
            </text>
            <text x="18" y="102" fill="#10B981" fontSize="6">
              Waste/Sisa:
            </text>
            <rect
              x="18"
              y="106"
              width="64"
              height="12"
              rx="3"
              fill="#FF444410"
              stroke="#FF4444"
              strokeWidth="1"
            />
            <text
              x="50"
              y="114"
              textAnchor="middle"
              fill="#FF4444"
              fontSize="6"
            >
              🗑️ 15% sisa
            </text>
            <text x="18" y="128" fill="#10B981" fontSize="6">
              Kendala:
            </text>
            <rect
              x="18"
              y="130"
              width="64"
              height="8"
              rx="2"
              fill="#10B98115"
            />
            <path d="M95 70 L115 70" stroke="#10B981" strokeWidth="2" />
            <polygon points="113,66 121,70 113,74" fill="#10B981" />
            <rect
              x="120"
              y="30"
              width="70"
              height="100"
              rx="6"
              stroke="#3B82F6"
              strokeWidth="2"
              fill="#3B82F608"
            />
            <text
              x="155"
              y="48"
              textAnchor="middle"
              fill="#3B82F6"
              fontSize="8"
            >
              SISTEM MBG
            </text>
            <rect
              x="128"
              y="55"
              width="54"
              height="60"
              rx="4"
              fill="#3B82F610"
            />
            <text
              x="155"
              y="68"
              textAnchor="middle"
              fill="#3B82F6"
              fontSize="6"
            >
              📊 Data Masuk
            </text>
            <circle
              cx="155"
              cy="80"
              r="12"
              stroke="#3B82F6"
              strokeWidth="1.5"
              fill="#3B82F615"
            />
            <text
              x="155"
              y="82"
              textAnchor="middle"
              fill="#3B82F6"
              fontSize="7"
            >
              ✓
            </text>
            <text
              x="155"
              y="98"
              textAnchor="middle"
              fill="#3B82F6"
              fontSize="5"
            >
              Auto-sync ke
            </text>
            <text
              x="155"
              y="106"
              textAnchor="middle"
              fill="#3B82F6"
              fontSize="5"
            >
              Dashboard
            </text>
            <rect
              x="128"
              y="115"
              width="54"
              height="10"
              rx="2"
              fill="#00FF8820"
            />
            <text
              x="155"
              y="122"
              textAnchor="middle"
              fill="#00FF88"
              fontSize="6"
            >
              Feedback Tersimpan
            </text>
          </svg>
        ),
      },
    ],
  },
];

export const connector_colors = [
  "#00FF88",
  "#FFB800",
  "#A855F7",
  "#3B82F6",
  "#10B981",
];
