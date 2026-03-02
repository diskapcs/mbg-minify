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
          <svg viewBox="0 0 80 80" className="w-full h-full" fill="none">
            <rect
              x="20"
              y="20"
              width="40"
              height="40"
              rx="4"
              stroke="#00FF88"
              strokeWidth="2"
              fill="#00FF8808"
            />
            <circle
              cx="40"
              cy="40"
              r="6"
              stroke="#00FF88"
              strokeWidth="2"
              fill="#00FF8820"
            />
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
