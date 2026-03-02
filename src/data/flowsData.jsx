export const flows = [
  {
    id: 0,
    title: "MANAGEMENT EMPLOYEE",
    subtitle: "Sistem Kehadiran & Data",
    color: "#00D4FF",
    bg: "from-cyan-900/40 to-slate-900",
    accent: "#00D4FF",
    icon: (
      <svg viewBox="0 0 80 80" className="w-full h-full" fill="none">
        <circle
          cx="40"
          cy="22"
          r="12"
          stroke="#00D4FF"
          strokeWidth="2.5"
          fill="#00D4FF22"
        />
        <path
          d="M18 58c0-12.15 9.85-22 22-22s22 9.85 22 22"
          stroke="#00D4FF"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <rect
          x="52"
          y="38"
          width="22"
          height="28"
          rx="4"
          stroke="#00D4FF"
          strokeWidth="2"
          fill="#00D4FF15"
        />
        <rect
          x="55"
          y="42"
          width="16"
          height="3"
          rx="1.5"
          fill="#00D4FF"
          opacity="0.7"
        />
        <rect
          x="55"
          y="48"
          width="16"
          height="3"
          rx="1.5"
          fill="#00D4FF"
          opacity="0.5"
        />
        <rect
          x="55"
          y="54"
          width="10"
          height="3"
          rx="1.5"
          fill="#00D4FF"
          opacity="0.3"
        />
        <circle cx="63" cy="62" r="2" fill="#00D4FF" />
        <path
          d="M40 44 L55 50"
          stroke="#00D4FF"
          strokeWidth="1.5"
          strokeDasharray="3,2"
          opacity="0.6"
        />
      </svg>
    ),
    details: [
      {
        id: "0.1",
        title: "Fingerprint & Absensi Karyawan",
        description:
          "Karyawan melakukan submit kehadiran menggunakan mesin fingerprint. Sistem mencatat waktu masuk, jam kerja, dan identitas karyawan secara otomatis.",
        points: [
          "Scan biometrik fingerprint",
          "Timestamp otomatis tercatat",
          "Identitas karyawan terverifikasi",
          "Data real-time tersimpan",
        ],
        icon: "👆",
        color: "#00D4FF",
        visual: (
          <svg viewBox="0 0 200 160" className="w-full h-full" fill="none">
            <rect
              x="70"
              y="20"
              width="60"
              height="80"
              rx="8"
              stroke="#00D4FF"
              strokeWidth="2"
              fill="#00D4FF10"
            />
            <rect
              x="80"
              y="30"
              width="40"
              height="25"
              rx="4"
              fill="#00D4FF20"
              stroke="#00D4FF"
              strokeWidth="1.5"
            />
            <circle
              cx="100"
              cy="42"
              r="8"
              stroke="#00D4FF"
              strokeWidth="1.5"
              fill="#00D4FF15"
            />
            <path
              d="M95 42 Q100 37 105 42 Q100 47 95 42"
              fill="#00D4FF"
              opacity="0.7"
            />
            <rect
              x="83"
              y="65"
              width="34"
              height="4"
              rx="2"
              fill="#00D4FF"
              opacity="0.5"
            />
            <rect
              x="87"
              y="73"
              width="26"
              height="3"
              rx="1.5"
              fill="#00D4FF"
              opacity="0.3"
            />
            <rect
              x="83"
              y="82"
              width="34"
              height="12"
              rx="3"
              fill="#00D4FF30"
            />
            <circle cx="100" cy="88" r="3" fill="#00D4FF" />
            <path
              d="M100 104 L100 118"
              stroke="#00D4FF"
              strokeWidth="2"
              strokeDasharray="4,2"
            />
            <rect
              x="70"
              y="118"
              width="60"
              height="30"
              rx="6"
              stroke="#00FFAA"
              strokeWidth="2"
              fill="#00FFAA10"
            />
            <text
              x="100"
              y="136"
              textAnchor="middle"
              fill="#00FFAA"
              fontSize="10"
              fontFamily="monospace"
            >
              APLIKASI KY
            </text>
            <circle
              cx="155"
              cy="40"
              r="15"
              stroke="#00D4FF"
              strokeWidth="1.5"
              fill="#00D4FF10"
              opacity="0.6"
            />
            <text
              x="155"
              y="37"
              textAnchor="middle"
              fill="#00D4FF"
              fontSize="8"
            >
              DATA
            </text>
            <text
              x="155"
              y="47"
              textAnchor="middle"
              fill="#00D4FF"
              fontSize="8"
            >
              MASUK
            </text>
            <path
              d="M130 88 L145 88"
              stroke="#00D4FF"
              strokeWidth="1.5"
              strokeDasharray="3,2"
              opacity="0.5"
            />
          </svg>
        ),
      },
      {
        id: "0.2",
        title: "Integrasi ke Aplikasi KY",
        description:
          "Data fingerprint karyawan secara otomatis dikirim ke Aplikasi KY sebagai input perencanaan produksi. Sistem memetakan ketersediaan SDM untuk tahap planning.",
        points: [
          "Data masuk ke sistem KY",
          "Pemetaan SDM tersedia",
          "Kapasitas produksi terkalkulasi",
          "Trigger ke Planning Phase",
        ],
        icon: "🔗",
        color: "#00D4FF",
        visual: (
          <svg viewBox="0 0 200 160" className="w-full h-full" fill="none">
            <rect
              x="10"
              y="60"
              width="50"
              height="40"
              rx="6"
              stroke="#00D4FF"
              strokeWidth="2"
              fill="#00D4FF10"
            />
            <text
              x="35"
              y="83"
              textAnchor="middle"
              fill="#00D4FF"
              fontSize="8"
              fontFamily="monospace"
            >
              FINGER
            </text>
            <text
              x="35"
              y="93"
              textAnchor="middle"
              fill="#00D4FF"
              fontSize="8"
              fontFamily="monospace"
            >
              PRINT
            </text>
            <path d="M60 80 L90 80" stroke="#00D4FF" strokeWidth="2" />
            <polygon points="88,76 96,80 88,84" fill="#00D4FF" />
            <rect
              x="95"
              y="55"
              width="60"
              height="50"
              rx="8"
              stroke="#00FFAA"
              strokeWidth="2"
              fill="#00FFAA10"
            />
            <text
              x="125"
              y="77"
              textAnchor="middle"
              fill="#00FFAA"
              fontSize="9"
              fontFamily="monospace"
            >
              APLIKASI
            </text>
            <text
              x="125"
              y="89"
              textAnchor="middle"
              fill="#00FFAA"
              fontSize="9"
              fontFamily="monospace"
            >
              KY
            </text>
            <text
              x="125"
              y="99"
              textAnchor="middle"
              fill="#00FFAA"
              fontSize="7"
              fontFamily="monospace"
            >
              DATABASE
            </text>
            <path d="M155 80 L178 80" stroke="#00FFAA" strokeWidth="2" />
            <polygon points="176,76 184,80 176,84" fill="#00FFAA" />
            <circle
              cx="188"
              cy="80"
              r="12"
              stroke="#FFD700"
              strokeWidth="2"
              fill="#FFD70010"
            />
            <text
              x="188"
              y="76"
              textAnchor="middle"
              fill="#FFD700"
              fontSize="7"
            >
              PLAN
            </text>
            <text
              x="188"
              y="86"
              textAnchor="middle"
              fill="#FFD700"
              fontSize="7"
            >
              NEXT
            </text>
            <circle
              cx="35"
              cy="40"
              r="8"
              fill="#00D4FF20"
              stroke="#00D4FF"
              strokeWidth="1.5"
            />
            <circle cx="35" cy="37" r="3" fill="#00D4FF" opacity="0.7" />
            <path d="M28 48 Q35 44 42 48" stroke="#00D4FF" strokeWidth="1.5" />
            <circle
              cx="55"
              cy="40"
              r="8"
              fill="#00D4FF20"
              stroke="#00D4FF"
              strokeWidth="1.5"
            />
            <circle cx="55" cy="37" r="3" fill="#00D4FF" opacity="0.7" />
            <path d="M48 48 Q55 44 62 48" stroke="#00D4FF" strokeWidth="1.5" />
          </svg>
        ),
      },
    ],
  },
  {
    id: 1,
    title: "PLANNING PHASE",
    subtitle: "SPPG – Dapur Pusat",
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
        title: "Menu Cycle Planning – Ahli Gizi",
        description:
          "Tim ahli gizi merancang siklus menu 10 hari hingga 1 bulan dengan mempertimbangkan nilai gizi (AKG), biaya per porsi (HPP), dan mendapatkan approval dari Yayasan.",
        points: [
          "Siklus menu 10 hari / 1 bulan",
          "Perhitungan AKG per porsi",
          "Kalkulasi HPP akurat",
          "Approval Yayasan wajib",
        ],
        icon: "🥗",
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
        title: "Daily Production Planning",
        description:
          "Sekolah mengirimkan data jumlah riil siswa pada H-1. SPPG menyusun lembar kerja produksi, estimasi bahan baku, dan kebutuhan ompreng termasuk buffer 5–10%.",
        points: [
          "Data siswa H-1 dari sekolah",
          "Lembar Kerja Produksi dibuat",
          "Estimasi bahan baku dihitung",
          "Buffer ompreng 5–10% disiapkan",
        ],
        icon: "📋",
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
    ],
  },
  {
    id: 2,
    title: "PROCUREMENT & RECEIVING",
    subtitle: "Pengadaan & Penerimaan Bahan",
    color: "#FFB800",
    bg: "from-yellow-900/40 to-slate-900",
    accent: "#FFB800",
    icon: (
      <svg viewBox="0 0 80 80" className="w-full h-full" fill="none">
        <rect
          x="8"
          y="35"
          width="30"
          height="30"
          rx="4"
          stroke="#FFB800"
          strokeWidth="2"
          fill="#FFB80015"
        />
        <path d="M8 45 L38 45" stroke="#FFB800" strokeWidth="1.5" />
        <circle
          cx="17"
          cy="68"
          r="4"
          stroke="#FFB800"
          strokeWidth="2"
          fill="#FFB80020"
        />
        <circle
          cx="30"
          cy="68"
          r="4"
          stroke="#FFB800"
          strokeWidth="2"
          fill="#FFB80020"
        />
        <path
          d="M38 50 L55 50 L65 42 L65 58 L55 65 L38 65"
          stroke="#FFB800"
          strokeWidth="2"
          fill="#FFB80010"
        />
        <line
          x1="45"
          y1="42"
          x2="45"
          y2="65"
          stroke="#FFB800"
          strokeWidth="1"
          opacity="0.5"
        />
        <line
          x1="55"
          y1="42"
          x2="55"
          y2="65"
          stroke="#FFB800"
          strokeWidth="1"
          opacity="0.5"
        />
        <path d="M20 28 L20 35" stroke="#FFB800" strokeWidth="2" />
        <path
          d="M15 20 L25 20 L28 28 L12 28 Z"
          stroke="#FFB800"
          strokeWidth="2"
          fill="#FFB80015"
        />
        <line
          x1="12"
          y1="24"
          x2="28"
          y2="24"
          stroke="#FFB800"
          strokeWidth="1"
          opacity="0.6"
        />
      </svg>
    ),
    details: [
      {
        id: "2.1",
        title: "Purchase Order ke Supplier",
        description:
          "SPPG menerbitkan Purchase Order ke supplier berdasarkan kebutuhan bahan baku hasil kalkulasi Daily Production Planning. PO mencakup spesifikasi kualitas dan jadwal pengiriman.",
        points: [
          "PO diterbitkan ke supplier",
          "Spesifikasi bahan baku jelas",
          "Jadwal pengiriman terdata",
          "Harga sesuai kontrak",
        ],
        icon: "📦",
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
        title: "Incoming QC & Storage",
        description:
          "Bahan baku yang diterima melewati proses Quality Control ketat. Hanya bahan yang lolos standar yang masuk ke storage dengan sistem FIFO (First In First Out).",
        points: [
          "Pemeriksaan visual & aroma",
          "Pengecekan suhu bahan dingin",
          "Timbang gramasi aktual",
          "FIFO storage management",
        ],
        icon: "🔍",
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
    title: "PRE-PROCESS & COOKING",
    subtitle: "Persiapan & Proses Memasak",
    color: "#FF6B35",
    bg: "from-orange-900/40 to-slate-900",
    accent: "#FF6B35",
    icon: (
      <svg viewBox="0 0 80 80" className="w-full h-full" fill="none">
        <circle
          cx="40"
          cy="45"
          r="22"
          stroke="#FF6B35"
          strokeWidth="2"
          fill="#FF6B3510"
        />
        <path
          d="M28 45 Q40 28 52 45"
          stroke="#FF6B35"
          strokeWidth="2"
          fill="none"
        />
        <path
          d="M30 52 Q40 40 50 52"
          stroke="#FF6B35"
          strokeWidth="1.5"
          fill="none"
          opacity="0.6"
        />
        <line
          x1="33"
          y1="45"
          x2="33"
          y2="58"
          stroke="#FF6B35"
          strokeWidth="1.5"
        />
        <line
          x1="40"
          y1="45"
          x2="40"
          y2="60"
          stroke="#FF6B35"
          strokeWidth="2"
        />
        <line
          x1="47"
          y1="45"
          x2="47"
          y2="58"
          stroke="#FF6B35"
          strokeWidth="1.5"
        />
        <path d="M25 62 L55 62" stroke="#FF6B35" strokeWidth="2" />
        <path d="M30 62 L30 68" stroke="#FF6B35" strokeWidth="2" />
        <path d="M50 62 L50 68" stroke="#FF6B35" strokeWidth="2" />
        <path
          d="M35 22 Q38 16 36 12"
          stroke="#FF6B35"
          strokeWidth="1.5"
          opacity="0.5"
        />
        <path
          d="M40 20 Q43 14 41 10"
          stroke="#FF6B35"
          strokeWidth="1.5"
          opacity="0.7"
        />
        <path
          d="M45 22 Q48 16 46 12"
          stroke="#FF6B35"
          strokeWidth="1.5"
          opacity="0.5"
        />
      </svg>
    ),
    details: [
      {
        id: "3.1",
        title: "Thawing & Pre-Process",
        description:
          "Bahan beku di-thawing secara aman sesuai standar food safety. Area basah dan kotor dipisahkan secara ketat untuk mencegah cross-contamination.",
        points: [
          "Thawing aman (chiller/cold water)",
          "Pemisahan area basah & kotor",
          "Prep cutting terstandar",
          "Cegah cross-contamination",
        ],
        icon: "🧊",
        color: "#FF6B35",
        visual: (
          <svg viewBox="0 0 200 160" className="w-full h-full" fill="none">
            <rect
              x="10"
              y="30"
              width="80"
              height="100"
              rx="6"
              stroke="#4488FF"
              strokeWidth="2"
              fill="#4488FF08"
            />
            <text x="50" y="52" textAnchor="middle" fill="#4488FF" fontSize="8">
              AREA KOTOR
            </text>
            <rect
              x="20"
              y="60"
              width="30"
              height="20"
              rx="4"
              fill="#4488FF20"
              stroke="#4488FF"
              strokeWidth="1.5"
            />
            <text x="35" y="73" textAnchor="middle" fill="#4488FF" fontSize="7">
              THAWING
            </text>
            <rect
              x="20"
              y="88"
              width="30"
              height="20"
              rx="4"
              fill="#4488FF15"
              stroke="#4488FF"
              strokeWidth="1"
            />
            <text
              x="35"
              y="101"
              textAnchor="middle"
              fill="#4488FF"
              fontSize="7"
            >
              CUTTING
            </text>
            <line
              x1="10"
              y1="30"
              x2="10"
              y2="130"
              stroke="#FF4444"
              strokeWidth="3"
              strokeDasharray="6,3"
            />
            <text
              x="5"
              y="90"
              textAnchor="middle"
              fill="#FF4444"
              fontSize="6"
              transform="rotate(-90,5,90)"
            >
              BATAS ZONA
            </text>
            <line
              x1="90"
              y1="30"
              x2="90"
              y2="130"
              stroke="#FF4444"
              strokeWidth="3"
              strokeDasharray="6,3"
            />
            <rect
              x="110"
              y="30"
              width="80"
              height="100"
              rx="6"
              stroke="#00FF88"
              strokeWidth="2"
              fill="#00FF8808"
            />
            <text
              x="150"
              y="52"
              textAnchor="middle"
              fill="#00FF88"
              fontSize="8"
            >
              AREA BERSIH
            </text>
            <rect
              x="120"
              y="60"
              width="30"
              height="20"
              rx="4"
              fill="#00FF8820"
              stroke="#00FF88"
              strokeWidth="1.5"
            />
            <text
              x="135"
              y="73"
              textAnchor="middle"
              fill="#00FF88"
              fontSize="7"
            >
              CLEAN
            </text>
            <rect
              x="120"
              y="88"
              width="30"
              height="20"
              rx="4"
              fill="#00FF8815"
              stroke="#00FF88"
              strokeWidth="1"
            />
            <text
              x="135"
              y="101"
              textAnchor="middle"
              fill="#00FF88"
              fontSize="7"
            >
              PREP
            </text>
            <text x="158" y="75" fill="#00FF88" fontSize="7">
              ✓ Steril
            </text>
            <text x="158" y="85" fill="#00FF88" fontSize="7">
              ✓ Monitor
            </text>
            <text x="158" y="95" fill="#00FF88" fontSize="7">
              ✓ PPE
            </text>
          </svg>
        ),
      },
      {
        id: "3.2",
        title: "Staggered Cooking & CCP Suhu",
        description:
          "Proses memasak dilakukan secara bertahap (staggered) untuk menjaga kualitas. Critical Control Point (CCP) suhu dimonitor ketat, dilanjutkan dengan tasting panel sebelum packing.",
        points: [
          "Staggered cooking schedule",
          "CCP suhu >74°C terpantau",
          "Tasting panel tim gizi",
          "Dokumentasi setiap batch",
        ],
        icon: "🌡️",
        color: "#FF6B35",
        visual: (
          <svg viewBox="0 0 200 160" className="w-full h-full" fill="none">
            <rect
              x="10"
              y="20"
              width="50"
              height="120"
              rx="6"
              stroke="#FF6B35"
              strokeWidth="2"
              fill="#FF6B3508"
            />
            <text
              x="35"
              y="38"
              textAnchor="middle"
              fill="#FF6B35"
              fontSize="7"
              fontFamily="monospace"
            >
              BATCH 1
            </text>
            <rect
              x="17"
              y="45"
              width="36"
              height="15"
              rx="3"
              fill="#FF6B3525"
            />
            <text x="35" y="55" textAnchor="middle" fill="#FF6B35" fontSize="7">
              07:00
            </text>
            <text x="35" y="70" textAnchor="middle" fill="#FF6B35" fontSize="6">
              30 porsi
            </text>
            <text x="35" y="85" textAnchor="middle" fill="#FF6B35" fontSize="6">
              BATCH 2
            </text>
            <text
              x="35"
              y="100"
              textAnchor="middle"
              fill="#FF6B35"
              fontSize="7"
            >
              08:30
            </text>
            <text
              x="35"
              y="112"
              textAnchor="middle"
              fill="#FF6B35"
              fontSize="6"
            >
              40 porsi
            </text>
            <rect
              x="75"
              y="50"
              width="50"
              height="60"
              rx="6"
              stroke="#FFB800"
              strokeWidth="2"
              fill="#FFB80010"
            />
            <text
              x="100"
              y="68"
              textAnchor="middle"
              fill="#FFB800"
              fontSize="7"
              fontFamily="monospace"
            >
              CCP SUHU
            </text>
            <rect
              x="82"
              y="73"
              width="36"
              height="20"
              rx="3"
              fill="#FFB80020"
            />
            <text
              x="100"
              y="82"
              textAnchor="middle"
              fill="#FFB800"
              fontSize="8"
              fontWeight="bold"
            >
              74°C+
            </text>
            <text
              x="100"
              y="94"
              textAnchor="middle"
              fill="#FFB800"
              fontSize="6"
            >
              MINIMUM
            </text>
            <circle cx="100" cy="100" r="6" fill="#00FF88" opacity="0.8" />
            <text
              x="100"
              y="103"
              textAnchor="middle"
              fill="#001a0a"
              fontSize="7"
            >
              ✓
            </text>
            <rect
              x="140"
              y="50"
              width="50"
              height="60"
              rx="6"
              stroke="#00D4FF"
              strokeWidth="2"
              fill="#00D4FF10"
            />
            <text
              x="165"
              y="68"
              textAnchor="middle"
              fill="#00D4FF"
              fontSize="7"
              fontFamily="monospace"
            >
              TASTING
            </text>
            <text
              x="165"
              y="78"
              textAnchor="middle"
              fill="#00D4FF"
              fontSize="7"
            >
              PANEL
            </text>
            <circle
              cx="157"
              cy="90"
              r="5"
              fill="#00D4FF20"
              stroke="#00D4FF"
              strokeWidth="1"
            />
            <circle
              cx="165"
              cy="92"
              r="5"
              fill="#00D4FF20"
              stroke="#00D4FF"
              strokeWidth="1"
            />
            <circle
              cx="173"
              cy="90"
              r="5"
              fill="#00D4FF20"
              stroke="#00D4FF"
              strokeWidth="1"
            />
            <text
              x="165"
              y="107"
              textAnchor="middle"
              fill="#00D4FF"
              fontSize="6"
            >
              Ahli Gizi
            </text>
          </svg>
        ),
      },
    ],
  },
  {
    id: 4,
    title: "FLOW OMPRENG",
    subtitle: "Persiapan Wadah Sebelum Packing",
    color: "#A855F7",
    bg: "from-purple-900/40 to-slate-900",
    accent: "#A855F7",
    icon: (
      <svg viewBox="0 0 80 80" className="w-full h-full" fill="none">
        <ellipse
          cx="40"
          cy="50"
          rx="28"
          ry="12"
          stroke="#A855F7"
          strokeWidth="2"
          fill="#A855F715"
        />
        <path
          d="M12 50 L12 40 Q12 28 40 28 Q68 28 68 40 L68 50"
          stroke="#A855F7"
          strokeWidth="2"
          fill="none"
        />
        <ellipse
          cx="40"
          cy="28"
          rx="28"
          ry="10"
          stroke="#A855F7"
          strokeWidth="2"
          fill="#A855F720"
        />
        <path
          d="M25 28 L25 50"
          stroke="#A855F7"
          strokeWidth="1"
          opacity="0.4"
        />
        <path
          d="M40 18 L40 28"
          stroke="#A855F7"
          strokeWidth="1.5"
          opacity="0.6"
        />
        <path
          d="M55 28 L55 50"
          stroke="#A855F7"
          strokeWidth="1"
          opacity="0.4"
        />
        <ellipse cx="40" cy="28" rx="10" ry="4" fill="#A855F730" />
        <path
          d="M15 22 Q25 15 40 13 Q55 15 65 22"
          stroke="#A855F7"
          strokeWidth="1.5"
          fill="none"
          opacity="0.5"
        />
      </svg>
    ),
    details: [
      {
        id: "4.1",
        title: "Persiapan & QC Ompreng Bersih",
        description:
          "Ompreng hasil pencucian hari sebelumnya disimpan di rak steril area bersih. Dilakukan QC visual kebersihan dan random swab test sesuai SOP hygiene.",
        points: [
          "Rak steril clean zone",
          "QC visual 100% ompreng",
          "Random swab test sampling",
          "Reject ompreng kotor/rusak",
        ],
        icon: "🫙",
        color: "#A855F7",
        visual: (
          <svg viewBox="0 0 200 160" className="w-full h-full" fill="none">
            <rect
              x="10"
              y="20"
              width="80"
              height="120"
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
              CLEAN ZONE
            </text>
            <rect
              x="18"
              y="45"
              width="20"
              height="25"
              rx="3"
              fill="#A855F720"
              stroke="#A855F7"
              strokeWidth="1.5"
            />
            <rect
              x="41"
              y="45"
              width="20"
              height="25"
              rx="3"
              fill="#A855F720"
              stroke="#A855F7"
              strokeWidth="1.5"
            />
            <rect
              x="64"
              y="45"
              width="20"
              height="25"
              rx="3"
              fill="#A855F720"
              stroke="#A855F7"
              strokeWidth="1.5"
            />
            <text x="50" y="79" textAnchor="middle" fill="#A855F7" fontSize="6">
              RAK STERIL
            </text>
            <rect
              x="18"
              y="85"
              width="20"
              height="25"
              rx="3"
              fill="#A855F715"
              stroke="#A855F7"
              strokeWidth="1"
            />
            <rect
              x="41"
              y="85"
              width="20"
              height="25"
              rx="3"
              fill="#A855F715"
              stroke="#A855F7"
              strokeWidth="1"
            />
            <rect
              x="64"
              y="85"
              width="20"
              height="25"
              rx="3"
              fill="#A855F715"
              stroke="#A855F7"
              strokeWidth="1"
            />
            <circle cx="28" cy="57" r="4" fill="#00FF88" opacity="0.8" />
            <circle cx="51" cy="57" r="4" fill="#00FF88" opacity="0.8" />
            <circle cx="74" cy="57" r="4" fill="#FF4444" opacity="0.8" />
            <text x="74" y="78" textAnchor="middle" fill="#FF4444" fontSize="6">
              REJECT
            </text>
            <path d="M90 80 L115 80" stroke="#A855F7" strokeWidth="2" />
            <polygon points="113,76 121,80 113,84" fill="#A855F7" />
            <rect
              x="120"
              y="50"
              width="70"
              height="60"
              rx="6"
              stroke="#00D4FF"
              strokeWidth="2"
              fill="#00D4FF08"
            />
            <text
              x="155"
              y="68"
              textAnchor="middle"
              fill="#00D4FF"
              fontSize="8"
            >
              QC CHECK
            </text>
            <text
              x="155"
              y="82"
              textAnchor="middle"
              fill="#00D4FF"
              fontSize="7"
            >
              👁️ Visual
            </text>
            <text
              x="155"
              y="92"
              textAnchor="middle"
              fill="#00D4FF"
              fontSize="7"
            >
              🧪 Swab
            </text>
            <text
              x="155"
              y="102"
              textAnchor="middle"
              fill="#00D4FF"
              fontSize="7"
            >
              ✓ Approved
            </text>
          </svg>
        ),
      },
      {
        id: "4.2",
        title: "Sterilisasi & Setup Assembly Line",
        description:
          "Ompreng yang lolos QC menjalani sterilisasi menggunakan UV cabinet, hot steam, atau sanitizer food-grade. Kemudian disusun rapi di assembly line dengan tutup terpisah.",
        points: [
          "UV cabinet / hot steam / sanitizer",
          "Air-dry di rak pengering",
          "Assembly line setup",
          "Cek tidak retak / bocor",
        ],
        icon: "⚡",
        color: "#A855F7",
        visual: (
          <svg viewBox="0 0 200 160" className="w-full h-full" fill="none">
            <rect
              x="10"
              y="30"
              width="55"
              height="70"
              rx="6"
              stroke="#A855F7"
              strokeWidth="2"
              fill="#A855F708"
            />
            <text x="37" y="48" textAnchor="middle" fill="#A855F7" fontSize="7">
              STERILISASI
            </text>
            <rect
              x="18"
              y="55"
              width="39"
              height="35"
              rx="4"
              fill="#A855F715"
              stroke="#A855F7"
              strokeWidth="1"
            />
            <circle
              cx="37"
              cy="65"
              r="5"
              fill="#A855F730"
              stroke="#A855F7"
              strokeWidth="1"
            />
            <text x="37" y="68" textAnchor="middle" fill="#A855F7" fontSize="6">
              UV
            </text>
            <path
              d="M30 73 L31 80 M37 75 L37 80 M44 73 L43 80"
              stroke="#A855F7"
              strokeWidth="1.5"
              opacity="0.6"
            />
            <text x="37" y="96" textAnchor="middle" fill="#A855F7" fontSize="6">
              Steam/Sanitizer
            </text>
            <path d="M65 65 L85 65" stroke="#A855F7" strokeWidth="2" />
            <polygon points="83,61 91,65 83,69" fill="#A855F7" />
            <rect
              x="90"
              y="20"
              width="100"
              height="120"
              rx="6"
              stroke="#00FFAA"
              strokeWidth="2"
              fill="#00FFAA08"
            />
            <text
              x="140"
              y="38"
              textAnchor="middle"
              fill="#00FFAA"
              fontSize="8"
              fontFamily="monospace"
            >
              ASSEMBLY LINE
            </text>
            <line
              x1="97"
              y1="45"
              x2="183"
              y2="45"
              stroke="#00FFAA"
              strokeWidth="1"
              opacity="0.5"
            />
            {[0, 1, 2, 3, 4].map((i) => (
              <g key={i}>
                <ellipse
                  cx={105 + i * 18}
                  cy="85"
                  rx="7"
                  ry="3"
                  stroke="#00FFAA"
                  strokeWidth="1.5"
                  fill="#00FFAA15"
                />
                <path
                  d={`M${98 + i * 18} 85 L${98 + i * 18} 70 Q${105 + i * 18} 60 ${112 + i * 18} 70 L${112 + i * 18} 85`}
                  stroke="#00FFAA"
                  strokeWidth="1"
                  fill="#00FFAA10"
                />
              </g>
            ))}
            <text
              x="140"
              y="108"
              textAnchor="middle"
              fill="#00FFAA"
              fontSize="7"
            >
              Ompreng siap isi
            </text>
            <text
              x="140"
              y="118"
              textAnchor="middle"
              fill="#00FFAA"
              fontSize="7"
            >
              Tutup terpisah ✓
            </text>
            <text
              x="140"
              y="128"
              textAnchor="middle"
              fill="#00FFAA"
              fontSize="7"
            >
              Tidak retak/bocor ✓
            </text>
          </svg>
        ),
      },
    ],
  },
  {
    id: 5,
    title: "PACKING & PORTIONING",
    subtitle: "Pengemasan Menggunakan Ompreng",
    color: "#F43F5E",
    bg: "from-rose-900/40 to-slate-900",
    accent: "#F43F5E",
    icon: (
      <svg viewBox="0 0 80 80" className="w-full h-full" fill="none">
        <ellipse
          cx="40"
          cy="55"
          rx="25"
          ry="10"
          stroke="#F43F5E"
          strokeWidth="2"
          fill="#F43F5E15"
        />
        <path
          d="M15 55 L15 45 Q15 33 40 33 Q65 33 65 45 L65 55"
          stroke="#F43F5E"
          strokeWidth="2"
          fill="none"
        />
        <ellipse
          cx="40"
          cy="33"
          rx="25"
          ry="9"
          stroke="#F43F5E"
          strokeWidth="2"
          fill="#F43F5E20"
        />
        <rect
          x="28"
          y="40"
          width="8"
          height="5"
          rx="1"
          fill="#F43F5E"
          opacity="0.6"
        />
        <rect
          x="38"
          y="38"
          width="8"
          height="7"
          rx="1"
          fill="#F43F5E"
          opacity="0.7"
        />
        <rect
          x="48"
          y="41"
          width="8"
          height="4"
          rx="1"
          fill="#F43F5E"
          opacity="0.5"
        />
        <rect
          x="28"
          y="48"
          width="5"
          height="3"
          rx="1"
          fill="#4CAF50"
          opacity="0.8"
        />
        <rect
          x="37"
          y="47"
          width="5"
          height="4"
          rx="1"
          fill="#FF9800"
          opacity="0.8"
        />
        <rect
          x="46"
          y="48"
          width="12"
          height="2"
          rx="1"
          fill="#F43F5E"
          opacity="0.6"
        />
        <path
          d="M18 27 L32 15 L62 15 L62 28"
          stroke="#F43F5E"
          strokeWidth="2"
          fill="none"
        />
        <rect
          x="32"
          y="15"
          width="30"
          height="13"
          rx="2"
          stroke="#F43F5E"
          strokeWidth="1.5"
          fill="#F43F5E10"
        />
      </svg>
    ),
    details: [
      {
        id: "5.1",
        title: "Hot Holding & Assembly Line",
        description:
          "Makanan matang dipertahankan pada suhu >60°C di alat hot holding. Assembly line disiapkan dengan urutan: nasi → lauk protein → sayur → buah sesuai standar gizi.",
        points: [
          "Hot holding >60°C dijaga ketat",
          "Urutan: Nasi → Protein → Sayur → Buah",
          "Setiap station ada QC gramasi",
          "Waktu assembly dicatat",
        ],
        icon: "🍱",
        color: "#F43F5E",
        visual: (
          <svg viewBox="0 0 200 160" className="w-full h-full" fill="none">
            <rect
              x="5"
              y="55"
              width="30"
              height="50"
              rx="5"
              stroke="#F43F5E"
              strokeWidth="2"
              fill="#F43F5E10"
            />
            <text x="20" y="73" textAnchor="middle" fill="#F43F5E" fontSize="6">
              HOT
            </text>
            <text x="20" y="82" textAnchor="middle" fill="#F43F5E" fontSize="6">
              HOLD
            </text>
            <text x="20" y="92" textAnchor="middle" fill="#F43F5E" fontSize="6">
              &gt;60°C
            </text>
            <line
              x1="35"
              y1="80"
              x2="50"
              y2="80"
              stroke="#F43F5E"
              strokeWidth="2"
            />
            <polygon points="48,76 56,80 48,84" fill="#F43F5E" />
            {[
              { x: 55, label: "NASI", color: "#FFD700" },
              { x: 92, label: "PROTEIN", color: "#FF8C42" },
              { x: 129, label: "SAYUR", color: "#4CAF50" },
              { x: 162, label: "BUAH", color: "#E91E63" },
            ].map((s, i) => (
              <g key={i}>
                <rect
                  x={s.x}
                  y="55"
                  width="28"
                  height="50"
                  rx="4"
                  stroke={s.color}
                  strokeWidth="1.5"
                  fill={`${s.color}15`}
                />
                <text
                  x={s.x + 14}
                  y="73"
                  textAnchor="middle"
                  fill={s.color}
                  fontSize="6"
                >
                  {s.label}
                </text>
                <circle
                  cx={s.x + 14}
                  cy="88"
                  r="8"
                  fill={`${s.color}25`}
                  stroke={s.color}
                  strokeWidth="1"
                />
                {i < 3 && (
                  <path
                    d={`M${s.x + 28} 80 L${s.x + 37} 80`}
                    stroke={s.color}
                    strokeWidth="1.5"
                  />
                )}
                {i < 3 && (
                  <polygon
                    points={`${s.x + 35},77 ${s.x + 40},80 ${s.x + 35},83`}
                    fill={s.color}
                  />
                )}
              </g>
            ))}
          </svg>
        ),
      },
      {
        id: "5.2",
        title: "Portioning, Penutupan & Labeling",
        description:
          "Gramasi porsi dikontrol konsisten untuk setiap elemen makanan. Ompreng ditutup rapat dan dilabeli dengan identitas sekolah, tanggal, dan jam produksi.",
        points: [
          "Gramasi nasi terstandar",
          "Gramasi protein & sayur dicek",
          "Label sekolah + tanggal + jam",
          "Sticker QC pass ditempel",
        ],
        icon: "🏷️",
        color: "#F43F5E",
        visual: (
          <svg viewBox="0 0 200 160" className="w-full h-full" fill="none">
            <rect
              x="40"
              y="50"
              width="120"
              height="60"
              rx="8"
              stroke="#F43F5E"
              strokeWidth="2"
              fill="#F43F5E08"
            />
            <ellipse
              cx="100"
              cy="50"
              rx="55"
              ry="12"
              stroke="#F43F5E"
              strokeWidth="2"
              fill="#F43F5E20"
            />
            <rect
              x="55"
              y="60"
              width="28"
              height="20"
              rx="3"
              fill="#FFD70025"
              stroke="#FFD700"
              strokeWidth="1"
            />
            <text x="69" y="73" textAnchor="middle" fill="#FFD700" fontSize="6">
              NASI
            </text>
            <rect
              x="86"
              y="60"
              width="28"
              height="20"
              rx="3"
              fill="#FF8C4225"
              stroke="#FF8C42"
              strokeWidth="1"
            />
            <text
              x="100"
              y="73"
              textAnchor="middle"
              fill="#FF8C42"
              fontSize="6"
            >
              PROTEIN
            </text>
            <rect
              x="117"
              y="60"
              width="15"
              height="15"
              rx="2"
              fill="#4CAF5025"
              stroke="#4CAF50"
              strokeWidth="1"
            />
            <text
              x="124"
              y="70"
              textAnchor="middle"
              fill="#4CAF50"
              fontSize="5"
            >
              SAYUR
            </text>
            <rect
              x="134"
              y="60"
              width="15"
              height="15"
              rx="2"
              fill="#E91E6325"
              stroke="#E91E63"
              strokeWidth="1"
            />
            <text
              x="141"
              y="70"
              textAnchor="middle"
              fill="#E91E63"
              fontSize="5"
            >
              BUAH
            </text>
            <rect
              x="30"
              y="118"
              width="140"
              height="32"
              rx="5"
              stroke="#00FFAA"
              strokeWidth="2"
              fill="#00FFAA10"
            />
            <text
              x="100"
              y="130"
              textAnchor="middle"
              fill="#00FFAA"
              fontSize="8"
              fontFamily="monospace"
            >
              🏷️ SDN 01 JAKARTA
            </text>
            <text
              x="100"
              y="142"
              textAnchor="middle"
              fill="#00FFAA"
              fontSize="7"
            >
              02-03-2026 | 07:30 WIB | Batch A
            </text>
          </svg>
        ),
      },
    ],
  },
  {
    id: 6,
    title: "DISTRIBUTION",
    subtitle: "Pengiriman ke Sekolah",
    color: "#3B82F6",
    bg: "from-blue-900/40 to-slate-900",
    accent: "#3B82F6",
    icon: (
      <svg viewBox="0 0 80 80" className="w-full h-full" fill="none">
        <rect
          x="5"
          y="35"
          width="45"
          height="30"
          rx="4"
          stroke="#3B82F6"
          strokeWidth="2"
          fill="#3B82F615"
        />
        <path
          d="M50 42 L70 42 L75 55 L75 65 L50 65 Z"
          stroke="#3B82F6"
          strokeWidth="2"
          fill="#3B82F615"
        />
        <path d="M50 42 L50 65" stroke="#3B82F6" strokeWidth="1.5" />
        <circle
          cx="18"
          cy="68"
          r="6"
          stroke="#3B82F6"
          strokeWidth="2"
          fill="#3B82F620"
        />
        <circle
          cx="58"
          cy="68"
          r="6"
          stroke="#3B82F6"
          strokeWidth="2"
          fill="#3B82F620"
        />
        <rect x="12" y="40" width="30" height="18" rx="2" fill="#3B82F615" />
        <line
          x1="12"
          y1="48"
          x2="42"
          y2="48"
          stroke="#3B82F6"
          strokeWidth="1"
          opacity="0.5"
        />
        <rect x="53" y="47" width="18" height="12" rx="2" fill="#3B82F615" />
        <path
          d="M10 35 L10 28 L20 22 L35 22 L35 35"
          stroke="#3B82F6"
          strokeWidth="1.5"
          fill="none"
          opacity="0.5"
        />
      </svg>
    ),
    details: [
      {
        id: "6.1",
        title: "Packaging Thermal Box & Loading",
        description:
          "Ompreng yang telah siap dimasukkan ke thermal box untuk menjaga suhu selama pengiriman. Armada distribusi di-loading sesuai jadwal dan rute masing-masing sekolah.",
        points: [
          "Masuk thermal box berinsulasi",
          "Suhu terjaga minimal 60°C",
          "Loading sesuai urutan sekolah",
          "Manifest pengiriman dibuat",
        ],
        icon: "📦",
        color: "#3B82F6",
        visual: (
          <svg viewBox="0 0 200 160" className="w-full h-full" fill="none">
            <rect
              x="10"
              y="40"
              width="60"
              height="80"
              rx="6"
              stroke="#3B82F6"
              strokeWidth="2"
              fill="#3B82F610"
            />
            <text
              x="40"
              y="60"
              textAnchor="middle"
              fill="#3B82F6"
              fontSize="8"
              fontFamily="monospace"
            >
              THERMAL
            </text>
            <text
              x="40"
              y="72"
              textAnchor="middle"
              fill="#3B82F6"
              fontSize="8"
              fontFamily="monospace"
            >
              BOX
            </text>
            {[0, 1, 2].map((i) => (
              <g key={i}>
                <ellipse
                  cx="40"
                  cy={85 + i * 15}
                  rx="20"
                  ry="6"
                  stroke="#3B82F6"
                  strokeWidth="1"
                  fill="#3B82F615"
                />
                <text
                  x="40"
                  y={88 + i * 15}
                  textAnchor="middle"
                  fill="#3B82F6"
                  fontSize="5"
                >
                  OMPRENG {i + 1}
                </text>
              </g>
            ))}
            <path d="M70 80 L100 80" stroke="#3B82F6" strokeWidth="2" />
            <polygon points="98,76 106,80 98,84" fill="#3B82F6" />
            <rect
              x="105"
              y="55"
              width="85"
              height="50"
              rx="6"
              stroke="#3B82F6"
              strokeWidth="2"
              fill="#3B82F610"
            />
            <rect
              x="105"
              y="55"
              width="60"
              height="50"
              rx="6"
              fill="#3B82F618"
            />
            <path
              d="M165 55 L185 55 L190 70 L190 105 L165 105"
              stroke="#3B82F6"
              strokeWidth="2"
              fill="#3B82F618"
            />
            <path d="M165 55 L165 105" stroke="#3B82F6" strokeWidth="1.5" />
            <circle
              cx="125"
              cy="108"
              r="8"
              stroke="#3B82F6"
              strokeWidth="2"
              fill="#3B82F620"
            />
            <circle
              cx="175"
              cy="108"
              r="8"
              stroke="#3B82F6"
              strokeWidth="2"
              fill="#3B82F620"
            />
            <text
              x="147"
              y="82"
              textAnchor="middle"
              fill="#3B82F6"
              fontSize="8"
              fontFamily="monospace"
            >
              ARMADA
            </text>
            <text
              x="147"
              y="93"
              textAnchor="middle"
              fill="#3B82F6"
              fontSize="7"
            >
              Ready to Go
            </text>
          </svg>
        ),
      },
      {
        id: "6.2",
        title: "Handover di Sekolah",
        description:
          "Armada tiba di sekolah, dilakukan pengecekan suhu ompreng dan serah terima formal dengan penanda tanganan Berita Acara distribusi oleh pihak sekolah.",
        points: [
          "Pengecekan suhu saat tiba",
          "TTD Berita Acara distribusi",
          "Foto dokumentasi serah terima",
          "Timestamp dicatat sistem",
        ],
        icon: "🏫",
        color: "#3B82F6",
        visual: (
          <svg viewBox="0 0 200 160" className="w-full h-full" fill="none">
            <rect
              x="110"
              y="30"
              width="80"
              height="100"
              rx="6"
              stroke="#3B82F6"
              strokeWidth="2"
              fill="#3B82F608"
            />
            <rect
              x="125"
              y="30"
              width="50"
              height="25"
              rx="0"
              fill="#3B82F615"
            />
            <rect
              x="140"
              y="10"
              width="20"
              height="22"
              rx="2"
              stroke="#3B82F6"
              strokeWidth="1.5"
              fill="#3B82F610"
            />
            <text
              x="150"
              y="23"
              textAnchor="middle"
              fill="#3B82F6"
              fontSize="6"
            >
              🏫
            </text>
            <line
              x1="110"
              y1="55"
              x2="190"
              y2="55"
              stroke="#3B82F6"
              strokeWidth="1"
            />
            <rect
              x="140"
              y="60"
              width="20"
              height="30"
              rx="2"
              stroke="#3B82F6"
              strokeWidth="1.5"
              fill="#3B82F620"
            />
            <text
              x="150"
              y="76"
              textAnchor="middle"
              fill="#3B82F6"
              fontSize="8"
            >
              PINTU
            </text>
            <rect
              x="10"
              y="60"
              width="90"
              height="70"
              rx="6"
              stroke="#00FFAA"
              strokeWidth="2"
              fill="#00FFAA08"
            />
            <text
              x="55"
              y="78"
              textAnchor="middle"
              fill="#00FFAA"
              fontSize="7"
              fontFamily="monospace"
            >
              HANDOVER
            </text>
            <line
              x1="17"
              y1="85"
              x2="93"
              y2="85"
              stroke="#00FFAA"
              strokeWidth="1"
              opacity="0.4"
            />
            <text
              x="55"
              y="96"
              textAnchor="middle"
              fill="#00FFAA"
              fontSize="6.5"
            >
              🌡️ Cek suhu: 65°C ✓
            </text>
            <text
              x="55"
              y="107"
              textAnchor="middle"
              fill="#00FFAA"
              fontSize="6.5"
            >
              📝 TTD Berita Acara
            </text>
            <text
              x="55"
              y="118"
              textAnchor="middle"
              fill="#00FFAA"
              fontSize="6.5"
            >
              📸 Foto dokumentasi
            </text>
          </svg>
        ),
      },
    ],
  },
  {
    id: 7,
    title: "KONSUMSI DI SEKOLAH",
    subtitle: "Makan Bersama & Monitoring",
    color: "#10B981",
    bg: "from-emerald-900/40 to-slate-900",
    accent: "#10B981",
    icon: (
      <svg viewBox="0 0 80 80" className="w-full h-full" fill="none">
        <circle
          cx="25"
          cy="28"
          r="8"
          stroke="#10B981"
          strokeWidth="2"
          fill="#10B98120"
        />
        <circle
          cx="55"
          cy="28"
          r="8"
          stroke="#10B981"
          strokeWidth="2"
          fill="#10B98120"
        />
        <path
          d="M12 55 C12 44 18 40 25 40 C32 40 38 44 38 55"
          stroke="#10B981"
          strokeWidth="2"
          fill="none"
        />
        <path
          d="M42 55 C42 44 48 40 55 40 C62 40 68 44 68 55"
          stroke="#10B981"
          strokeWidth="2"
          fill="none"
        />
        <ellipse
          cx="40"
          cy="58"
          rx="22"
          ry="8"
          stroke="#10B981"
          strokeWidth="2"
          fill="#10B98115"
        />
        <path
          d="M30 54 L32 60 L36 52 L40 62 L44 52 L48 60 L50 54"
          stroke="#10B981"
          strokeWidth="1.5"
          fill="none"
          opacity="0.7"
        />
        <path
          d="M10 68 L70 68"
          stroke="#10B981"
          strokeWidth="1.5"
          opacity="0.4"
        />
      </svg>
    ),
    details: [
      {
        id: "7.1",
        title: "Distribusi Ompreng ke Siswa",
        description:
          "Ompreng dibagikan ke setiap siswa per kelas secara tertib. Guru kelas bertindak sebagai koordinator distribusi dan memastikan setiap siswa mendapatkan porsi yang tepat.",
        points: [
          "Distribusi per kelas tertib",
          "Guru sebagai koordinator",
          "Setiap siswa dapat 1 ompreng",
          "Absensi penerima dicatat",
        ],
        icon: "🎒",
        color: "#10B981",
        visual: (
          <svg viewBox="0 0 200 160" className="w-full h-full" fill="none">
            <rect
              x="80"
              y="20"
              width="40"
              height="50"
              rx="5"
              stroke="#10B981"
              strokeWidth="2"
              fill="#10B98110"
            />
            <circle
              cx="100"
              cy="38"
              r="10"
              fill="#10B98120"
              stroke="#10B981"
              strokeWidth="1.5"
            />
            <text
              x="100"
              y="41"
              textAnchor="middle"
              fill="#10B981"
              fontSize="8"
            >
              GURU
            </text>
            <text
              x="100"
              y="56"
              textAnchor="middle"
              fill="#10B981"
              fontSize="6"
            >
              Koordinator
            </text>
            {[
              { x: 20, y: 90 },
              { x: 50, y: 90 },
              { x: 80, y: 90 },
              { x: 120, y: 90 },
              { x: 150, y: 90 },
              { x: 180, y: 90 },
            ].map((p, i) => (
              <g key={i}>
                <circle
                  cx={p.x}
                  cy={p.y}
                  r="12"
                  fill="#10B98115"
                  stroke="#10B981"
                  strokeWidth="1.5"
                />
                <circle
                  cx={p.x}
                  cy={p.y - 5}
                  r="4"
                  fill="#10B981"
                  opacity="0.7"
                />
                <path
                  d={`M${p.x - 6} ${p.y + 8} Q${p.x} ${p.y + 4} ${p.x + 6} ${p.y + 8}`}
                  stroke="#10B981"
                  strokeWidth="1"
                />
                <text
                  x={p.x}
                  y={p.y + 22}
                  textAnchor="middle"
                  fill="#10B981"
                  fontSize="6"
                >
                  S{i + 1}
                </text>
              </g>
            ))}
            <path d="M100 70 L100 78" stroke="#10B981" strokeWidth="2" />
            <path
              d="M100 78 L20 90 M100 78 L50 90 M100 78 L80 90 M100 78 L120 90 M100 78 L150 90 M100 78 L180 90"
              stroke="#10B981"
              strokeWidth="1"
              strokeDasharray="3,2"
              opacity="0.5"
            />
          </svg>
        ),
      },
      {
        id: "7.2",
        title: "Makan & Monitoring Guru",
        description:
          "Siswa menikmati makan bersama sementara guru melakukan monitoring kualitas makanan, memastikan lingkungan makan kondusif, dan mencatat sisa makanan (waste) per kelas.",
        points: [
          "Makan bersama tertib & kondusif",
          "Guru monitor kualitas makanan",
          "Pencatatan waste per kelas",
          "Feedback siswa dikumpulkan",
        ],
        icon: "🍽️",
        color: "#10B981",
        visual: (
          <svg viewBox="0 0 200 160" className="w-full h-full" fill="none">
            <rect
              x="20"
              y="50"
              width="160"
              height="90"
              rx="8"
              stroke="#10B981"
              strokeWidth="2"
              fill="#10B98108"
            />
            <line
              x1="100"
              y1="50"
              x2="100"
              y2="140"
              stroke="#10B981"
              strokeWidth="1"
              strokeDasharray="4,3"
              opacity="0.4"
            />
            <text x="60" y="68" textAnchor="middle" fill="#10B981" fontSize="8">
              SISWA MAKAN
            </text>
            {[0, 1, 2].map((i) => (
              <g key={i}>
                <circle
                  cx={35 + i * 25}
                  cy={90}
                  r="8"
                  fill="#10B98115"
                  stroke="#10B981"
                  strokeWidth="1"
                />
                <ellipse
                  cx={35 + i * 25}
                  cy={102}
                  rx="10"
                  ry="5"
                  stroke="#10B981"
                  strokeWidth="1"
                  fill="#10B98110"
                />
              </g>
            ))}
            <text
              x="140"
              y="68"
              textAnchor="middle"
              fill="#FFB800"
              fontSize="8"
            >
              MONITORING
            </text>
            <rect
              x="115"
              y="73"
              width="50"
              height="55"
              rx="4"
              fill="#FFB80010"
              stroke="#FFB800"
              strokeWidth="1.5"
            />
            <text
              x="140"
              y="88"
              textAnchor="middle"
              fill="#FFB800"
              fontSize="6"
            >
              📋 Checklist
            </text>
            <text
              x="140"
              y="100"
              textAnchor="middle"
              fill="#FFB800"
              fontSize="6"
            >
              🗑️ Waste log
            </text>
            <text
              x="140"
              y="112"
              textAnchor="middle"
              fill="#FFB800"
              fontSize="6"
            >
              ⭐ Rating
            </text>
            <text
              x="140"
              y="122"
              textAnchor="middle"
              fill="#FFB800"
              fontSize="6"
            >
              📸 Foto
            </text>
          </svg>
        ),
      },
    ],
  },
  {
    id: 8,
    title: "PENGEMBALIAN OMPRENG",
    subtitle: "Flow Paralel Harian",
    color: "#F97316",
    bg: "from-orange-900/40 to-slate-900",
    accent: "#F97316",
    icon: (
      <svg viewBox="0 0 80 80" className="w-full h-full" fill="none">
        <path
          d="M40 15 A25 25 0 1 1 15 40"
          stroke="#F97316"
          strokeWidth="2.5"
          fill="none"
        />
        <polygon points="15,28 15,40 27,40" fill="#F97316" />
        <ellipse
          cx="52"
          cy="52"
          rx="15"
          ry="6"
          stroke="#F97316"
          strokeWidth="2"
          fill="#F9731615"
        />
        <path
          d="M37 52 L37 42 Q37 35 52 35 Q67 35 67 42 L67 52"
          stroke="#F97316"
          strokeWidth="2"
          fill="none"
        />
        <ellipse
          cx="52"
          cy="35"
          rx="15"
          ry="5"
          stroke="#F97316"
          strokeWidth="2"
          fill="#F9731625"
        />
      </svg>
    ),
    details: [
      {
        id: "8.1",
        title: "Pengumpulan & Pre-Rinse Ompreng",
        description:
          "Setelah makan selesai, ompreng kosong dikumpulkan per kelas secara tertib. Sisa makanan dibuang terpisah ke tempat sampah organik. Pre-rinse opsional dilakukan sesuai SOP.",
        points: [
          "Kumpul ompreng per kelas",
          "Sisa makanan ke sampah organik",
          "Pre-rinse opsional (bilas ringan)",
          "Pisahkan dari kontaminan lain",
        ],
        icon: "🔄",
        color: "#F97316",
        visual: (
          <svg viewBox="0 0 200 160" className="w-full h-full" fill="none">
            {[0, 1, 2, 3, 4].map((i) => (
              <g key={i}>
                <ellipse
                  cx={20 + i * 35}
                  cy="50"
                  rx="12"
                  ry="5"
                  stroke="#F97316"
                  strokeWidth="1.5"
                  fill="#F9731615"
                />
                <path
                  d={`M${8 + i * 35} 50 L${8 + i * 35} 40 Q${20 + i * 35} 32 ${32 + i * 35} 40 L${32 + i * 35} 50`}
                  stroke="#F97316"
                  strokeWidth="1"
                  fill="#F9731610"
                />
                <text
                  x={20 + i * 35}
                  y="64"
                  textAnchor="middle"
                  fill="#F97316"
                  fontSize="6"
                >
                  Kls {i + 1}
                </text>
              </g>
            ))}
            <path d="M100 70 L100 90" stroke="#F97316" strokeWidth="2" />
            <polygon points="96,88 100,96 104,88" fill="#F97316" />
            <rect
              x="60"
              y="95"
              width="80"
              height="40"
              rx="6"
              stroke="#F97316"
              strokeWidth="2"
              fill="#F9731610"
            />
            <text
              x="100"
              y="112"
              textAnchor="middle"
              fill="#F97316"
              fontSize="8"
            >
              KUMPUL OMPRENG
            </text>
            <text
              x="100"
              y="127"
              textAnchor="middle"
              fill="#F97316"
              fontSize="7"
            >
              Pre-rinse (opsional)
            </text>
            <rect
              x="160"
              y="75"
              width="35"
              height="35"
              rx="5"
              stroke="#4CAF50"
              strokeWidth="1.5"
              fill="#4CAF5015"
            />
            <text
              x="177"
              y="88"
              textAnchor="middle"
              fill="#4CAF50"
              fontSize="6"
            >
              SISA
            </text>
            <text
              x="177"
              y="98"
              textAnchor="middle"
              fill="#4CAF50"
              fontSize="6"
            >
              MAKANAN
            </text>
            <text
              x="177"
              y="106"
              textAnchor="middle"
              fill="#4CAF50"
              fontSize="6"
            >
              ORGANIK
            </text>
          </svg>
        ),
      },
      {
        id: "8.2",
        title: "Packing Kotor & Return Armada",
        description:
          "Ompreng kotor dikemas ke dalam crate khusus terpisah dari thermal box makanan. Armada yang sama digunakan sore hari untuk mengembalikan ompreng kotor ke dapur SPPG.",
        points: [
          "Crate khusus ompreng kotor",
          "Dipisah dari thermal box bersih",
          "1 armada 2 fungsi: antar + ambil",
          "Return ke SPPG sore hari",
        ],
        icon: "🚛",
        color: "#F97316",
        visual: (
          <svg viewBox="0 0 200 160" className="w-full h-full" fill="none">
            <rect
              x="10"
              y="40"
              width="55"
              height="50"
              rx="5"
              stroke="#F97316"
              strokeWidth="2"
              fill="#F9731610"
            />
            <text
              x="37"
              y="58"
              textAnchor="middle"
              fill="#F97316"
              fontSize="7"
              fontFamily="monospace"
            >
              CRATE KOTOR
            </text>
            {[0, 1].map((i) => (
              <ellipse
                key={i}
                cx="37"
                cy={68 + i * 14}
                rx="18"
                ry="5"
                stroke="#F97316"
                strokeWidth="1"
                fill="#F9731615"
              />
            ))}
            <path d="M65 65 L90 65" stroke="#F97316" strokeWidth="2" />
            <polygon points="88,61 96,65 88,69" fill="#F97316" />
            <rect
              x="95"
              y="50"
              width="100"
              height="50"
              rx="5"
              stroke="#3B82F6"
              strokeWidth="2"
              fill="#3B82F610"
            />
            <rect
              x="95"
              y="50"
              width="70"
              height="50"
              rx="5"
              fill="#3B82F615"
            />
            <path
              d="M165 50 L185 50 L190 65 L190 100 L165 100"
              stroke="#3B82F6"
              strokeWidth="2"
              fill="#3B82F615"
            />
            <path d="M165 50 L165 100" stroke="#3B82F6" strokeWidth="1.5" />
            <circle
              cx="115"
              cy="103"
              r="8"
              stroke="#3B82F6"
              strokeWidth="2"
              fill="#3B82F620"
            />
            <circle
              cx="170"
              cy="103"
              r="8"
              stroke="#3B82F6"
              strokeWidth="2"
              fill="#3B82F620"
            />
            <text
              x="147"
              y="77"
              textAnchor="middle"
              fill="#3B82F6"
              fontSize="7"
            >
              ARMADA BALIK
            </text>
            <text
              x="147"
              y="90"
              textAnchor="middle"
              fill="#3B82F6"
              fontSize="6"
            >
              Sore hari → SPPG
            </text>
            <text
              x="37"
              y="108"
              textAnchor="middle"
              fill="#F97316"
              fontSize="6"
            >
              Terpisah dari thermal bersih
            </text>
          </svg>
        ),
      },
    ],
  },
  {
    id: 9,
    title: "WASHING & SANITATION",
    subtitle: "Loop Dapur – Siklus Harian",
    color: "#06B6D4",
    bg: "from-cyan-900/40 to-slate-900",
    accent: "#06B6D4",
    icon: (
      <svg viewBox="0 0 80 80" className="w-full h-full" fill="none">
        <rect
          x="10"
          y="30"
          width="60"
          height="38"
          rx="6"
          stroke="#06B6D4"
          strokeWidth="2"
          fill="#06B6D415"
        />
        <path
          d="M18 30 L18 22 Q18 16 40 16 Q62 16 62 22 L62 30"
          stroke="#06B6D4"
          strokeWidth="2"
          fill="none"
        />
        <path
          d="M25 38 Q30 32 35 38 Q40 44 45 38 Q50 32 55 38"
          stroke="#06B6D4"
          strokeWidth="2"
          fill="none"
          opacity="0.7"
        />
        <path
          d="M25 48 Q30 42 35 48 Q40 54 45 48 Q50 42 55 48"
          stroke="#06B6D4"
          strokeWidth="2"
          fill="none"
          opacity="0.5"
        />
        <line
          x1="20"
          y1="58"
          x2="60"
          y2="58"
          stroke="#06B6D4"
          strokeWidth="1.5"
          opacity="0.4"
        />
        <path d="M35 68 L35 58" stroke="#06B6D4" strokeWidth="2" />
        <path d="M45 68 L45 58" stroke="#06B6D4" strokeWidth="2" />
        <path d="M30 68 L50 68" stroke="#06B6D4" strokeWidth="2" />
      </svg>
    ),
    details: [
      {
        id: "9.1",
        title: "Area Kotor – Sortir & Proses Cuci",
        description:
          "Di area kotor SPPG, ompreng disortir dan diperiksa kondisinya. Yang rusak dibuang, yang baik masuk proses cuci 3 tahap: Pre-wash → Wash (sabun food grade) → Rinse → Sanitizing.",
        points: [
          "Sortir ompreng di dirty zone",
          "Cek & buang yang rusak",
          "Pre-wash: buang sisa makanan",
          "Wash: sabun food grade → Rinse",
        ],
        icon: "🧼",
        color: "#06B6D4",
        visual: (
          <svg viewBox="0 0 200 160" className="w-full h-full" fill="none">
            {[
              { label: "PRE-WASH", x: 10, color: "#9CA3AF" },
              { label: "WASH", x: 55, color: "#06B6D4" },
              { label: "RINSE", x: 100, color: "#00D4FF" },
              { label: "SANITIZE", x: 148, color: "#00FF88" },
            ].map((step, i) => (
              <g key={i}>
                <rect
                  x={step.x}
                  y="45"
                  width="40"
                  height="70"
                  rx="5"
                  stroke={step.color}
                  strokeWidth="2"
                  fill={`${step.color}10`}
                />
                <text
                  x={step.x + 20}
                  y="62"
                  textAnchor="middle"
                  fill={step.color}
                  fontSize="6"
                  fontFamily="monospace"
                >
                  {step.label}
                </text>
                <rect
                  x={step.x + 5}
                  y="68"
                  width="30"
                  height="35"
                  rx="3"
                  fill={`${step.color}15`}
                />
                <path
                  d={`M${step.x + 10} 78 Q${step.x + 20} 72 ${step.x + 30} 78 Q${step.x + 20} 84 ${step.x + 10} 78`}
                  fill={step.color}
                  opacity="0.4"
                />
                <path
                  d={`M${step.x + 10} 88 Q${step.x + 20} 82 ${step.x + 30} 88 Q${step.x + 20} 94 ${step.x + 10} 88`}
                  fill={step.color}
                  opacity="0.3"
                />
                {i < 3 && (
                  <polygon
                    points={`${step.x + 40},80 ${step.x + 45},80 ${step.x + 43},76 ${step.x + 47},80 ${step.x + 43},84`}
                    fill={step.color}
                  />
                )}
              </g>
            ))}
            <text
              x="168"
              y="62"
              textAnchor="middle"
              fill="#00FF88"
              fontSize="6"
            >
              &gt;82°C
            </text>
          </svg>
        ),
      },
      {
        id: "9.2",
        title: "Drying, QC & Clean Storage",
        description:
          "Setelah sanitasi, ompreng dikeringkan di rak pengering dengan air-dry (tidak dilap manual untuk menghindari kontaminasi). Sampling QC dilakukan sebelum disimpan di clean storage siap pakai besok.",
        points: [
          "Air-dry di rak pengering",
          "Tidak dilap manual (anti kontaminasi)",
          "Random sampling QC kebersihan",
          "Simpan di clean storage → ke Tahap 4",
        ],
        icon: "✨",
        color: "#06B6D4",
        visual: (
          <svg viewBox="0 0 200 160" className="w-full h-full" fill="none">
            <rect
              x="10"
              y="30"
              width="55"
              height="100"
              rx="6"
              stroke="#06B6D4"
              strokeWidth="2"
              fill="#06B6D408"
            />
            <text
              x="37"
              y="48"
              textAnchor="middle"
              fill="#06B6D4"
              fontSize="7"
              fontFamily="monospace"
            >
              DRYING RACK
            </text>
            {[0, 1, 2, 3].map((i) => (
              <g key={i}>
                <line
                  x1="17"
                  y1={58 + i * 18}
                  x2="58"
                  y2={58 + i * 18}
                  stroke="#06B6D4"
                  strokeWidth="1.5"
                />
                <ellipse
                  cx="37"
                  cy={58 + i * 18}
                  rx="10"
                  ry="4"
                  fill="#06B6D420"
                  stroke="#06B6D4"
                  strokeWidth="1"
                />
                <path
                  d={`M${30 + i * 2} ${53 + i * 18} L${28 + i * 2} ${48 + i * 18}`}
                  stroke="#06B6D4"
                  strokeWidth="0.8"
                  opacity="0.5"
                />
              </g>
            ))}
            <path d="M65 80 L90 80" stroke="#06B6D4" strokeWidth="2" />
            <polygon points="88,76 96,80 88,84" fill="#06B6D4" />
            <rect
              x="95"
              y="50"
              width="45"
              height="60"
              rx="5"
              stroke="#FFB800"
              strokeWidth="2"
              fill="#FFB80010"
            />
            <text
              x="117"
              y="68"
              textAnchor="middle"
              fill="#FFB800"
              fontSize="7"
            >
              QC
            </text>
            <text
              x="117"
              y="80"
              textAnchor="middle"
              fill="#FFB800"
              fontSize="7"
            >
              SAMPLING
            </text>
            <circle cx="110" cy="94" r="4" fill="#00FF88" />
            <circle cx="117" cy="94" r="4" fill="#00FF88" />
            <circle cx="124" cy="94" r="4" fill="#FF4444" />
            <text
              x="117"
              y="107"
              textAnchor="middle"
              fill="#FFB800"
              fontSize="6"
            >
              Random check
            </text>
            <path d="M140 80 L155 80" stroke="#00FF88" strokeWidth="2" />
            <polygon points="153,76 161,80 153,84" fill="#00FF88" />
            <rect
              x="160"
              y="40"
              width="35"
              height="80"
              rx="5"
              stroke="#00FF88"
              strokeWidth="2"
              fill="#00FF8808"
            />
            <text
              x="177"
              y="58"
              textAnchor="middle"
              fill="#00FF88"
              fontSize="6"
            >
              CLEAN
            </text>
            <text
              x="177"
              y="68"
              textAnchor="middle"
              fill="#00FF88"
              fontSize="6"
            >
              STORAGE
            </text>
            <path
              d="M160 100 L177 100"
              stroke="#00FF88"
              strokeWidth="1.5"
              strokeDasharray="3,2"
            />
            <text
              x="177"
              y="110"
              textAnchor="middle"
              fill="#00FF88"
              fontSize="6"
            >
              → Tahap 4
            </text>
          </svg>
        ),
      },
    ],
  },
  {
    id: 10,
    title: "FEEDBACK LOOP",
    subtitle: "Evaluasi & Continuous Improvement",
    color: "#EC4899",
    bg: "from-pink-900/40 to-slate-900",
    accent: "#EC4899",
    icon: (
      <svg viewBox="0 0 80 80" className="w-full h-full" fill="none">
        <path
          d="M40 15 C55 15 65 25 65 40 C65 55 55 65 40 65 C25 65 15 55 15 40 C15 25 25 15 40 15"
          stroke="#EC4899"
          strokeWidth="2"
          fill="none"
        />
        <path
          d="M40 65 A25 25 0 0 0 65 40"
          stroke="#EC4899"
          strokeWidth="2.5"
          fill="none"
          opacity="0.4"
        />
        <polygon points="65,40 58,34 71,34" fill="#EC4899" />
        <line
          x1="27"
          y1="40"
          x2="53"
          y2="40"
          stroke="#EC4899"
          strokeWidth="2"
        />
        <line
          x1="33"
          y1="32"
          x2="33"
          y2="48"
          stroke="#EC4899"
          strokeWidth="2"
        />
        <line
          x1="47"
          y1="32"
          x2="47"
          y2="48"
          stroke="#EC4899"
          strokeWidth="2"
        />
        <circle cx="40" cy="32" r="4" fill="#EC4899" opacity="0.7" />
        <circle cx="40" cy="48" r="4" fill="#EC4899" opacity="0.7" />
        <circle cx="28" cy="40" r="4" fill="#EC4899" opacity="0.7" />
        <circle cx="52" cy="40" r="4" fill="#EC4899" opacity="0.7" />
      </svg>
    ),
    details: [
      {
        id: "10.1",
        title: "Waste Analysis & Input Sistem MBG",
        description:
          "Data sisa makanan (waste) dari setiap sekolah dianalisis untuk mendeteksi pola ketidaksesuaian menu. Data ini diinput ke Sistem MBG sebagai dasar evaluasi.",
        points: [
          "Waste per kelas dikumpulkan",
          "Analisis pola waste mingguan",
          "Input ke Sistem MBG digital",
          "Identifikasi menu bermasalah",
        ],
        icon: "📊",
        color: "#EC4899",
        visual: (
          <svg viewBox="0 0 200 160" className="w-full h-full" fill="none">
            <rect
              x="10"
              y="20"
              width="80"
              height="120"
              rx="6"
              stroke="#EC4899"
              strokeWidth="2"
              fill="#EC489908"
            />
            <text
              x="50"
              y="38"
              textAnchor="middle"
              fill="#EC4899"
              fontSize="8"
              fontFamily="monospace"
            >
              WASTE DATA
            </text>
            {[
              { school: "SDN 01", pct: 75, waste: "15%" },
              { school: "SDN 02", pct: 40, waste: "35%" },
              { school: "SDN 03", pct: 90, waste: "8%" },
              { school: "SDN 04", pct: 60, waste: "22%" },
            ].map((d, i) => (
              <g key={i}>
                <text x="17" y={55 + i * 22} fill="#EC4899" fontSize="6">
                  {d.school}
                </text>
                <rect
                  x="17"
                  y={58 + i * 22}
                  width="60"
                  height="8"
                  rx="2"
                  fill="#EC489920"
                />
                <rect
                  x="17"
                  y={58 + i * 22}
                  width={(60 * d.pct) / 100}
                  height="8"
                  rx="2"
                  fill="#EC489980"
                />
                <text x="80" y={65 + i * 22} fill="#EC4899" fontSize="6">
                  {d.waste}
                </text>
              </g>
            ))}
            <path d="M90 80 L120 80" stroke="#EC4899" strokeWidth="2" />
            <polygon points="118,76 126,80 118,84" fill="#EC4899" />
            <rect
              x="125"
              y="40"
              width="65"
              height="80"
              rx="6"
              stroke="#00D4FF"
              strokeWidth="2"
              fill="#00D4FF08"
            />
            <text
              x="157"
              y="58"
              textAnchor="middle"
              fill="#00D4FF"
              fontSize="7"
              fontFamily="monospace"
            >
              SISTEM MBG
            </text>
            <rect
              x="133"
              y="65"
              width="49"
              height="45"
              rx="4"
              fill="#00D4FF10"
            />
            <text
              x="157"
              y="78"
              textAnchor="middle"
              fill="#00D4FF"
              fontSize="6"
            >
              📥 Input data
            </text>
            <text
              x="157"
              y="88"
              textAnchor="middle"
              fill="#00D4FF"
              fontSize="6"
            >
              📊 Analitik
            </text>
            <text
              x="157"
              y="98"
              textAnchor="middle"
              fill="#00D4FF"
              fontSize="6"
            >
              📈 Tren
            </text>
            <text
              x="157"
              y="108"
              textAnchor="middle"
              fill="#00D4FF"
              fontSize="6"
            >
              🔔 Alert
            </text>
          </svg>
        ),
      },
      {
        id: "10.2",
        title: "Evaluasi Mingguan & Update Menu",
        description:
          "Evaluasi mingguan melibatkan tim gizi, SPPG, dan Yayasan untuk menganalisis performa. Siklus menu diperbarui berdasarkan temuan untuk meningkatkan penerimaan dan efisiensi program.",
        points: [
          "Rapat evaluasi mingguan",
          "Analisis acceptance rate",
          "Update menu cycle berikutnya",
          "Kembali ke Tahap 1 (Planning)",
        ],
        icon: "🔁",
        color: "#EC4899",
        visual: (
          <svg viewBox="0 0 200 160" className="w-full h-full" fill="none">
            <circle
              cx="100"
              cy="80"
              r="50"
              stroke="#EC4899"
              strokeWidth="1.5"
              fill="none"
              strokeDasharray="5,3"
              opacity="0.4"
            />
            <circle
              cx="100"
              cy="80"
              r="35"
              stroke="#EC4899"
              strokeWidth="1.5"
              fill="#EC489908"
            />
            <text
              x="100"
              y="77"
              textAnchor="middle"
              fill="#EC4899"
              fontSize="8"
              fontFamily="monospace"
            >
              EVALUASI
            </text>
            <text
              x="100"
              y="87"
              textAnchor="middle"
              fill="#EC4899"
              fontSize="8"
              fontFamily="monospace"
            >
              MINGGUAN
            </text>
            <circle
              cx="100"
              cy="30"
              r="15"
              fill="#00FF8815"
              stroke="#00FF88"
              strokeWidth="2"
            />
            <text
              x="100"
              y="27"
              textAnchor="middle"
              fill="#00FF88"
              fontSize="6"
            >
              GIZI
            </text>
            <text
              x="100"
              y="37"
              textAnchor="middle"
              fill="#00FF88"
              fontSize="6"
            >
              TEAM
            </text>
            <circle
              cx="155"
              cy="105"
              r="15"
              fill="#FFB80015"
              stroke="#FFB800"
              strokeWidth="2"
            />
            <text
              x="155"
              y="102"
              textAnchor="middle"
              fill="#FFB800"
              fontSize="6"
            >
              SPPG
            </text>
            <text
              x="155"
              y="112"
              textAnchor="middle"
              fill="#FFB800"
              fontSize="6"
            >
              TEAM
            </text>
            <circle
              cx="45"
              cy="105"
              r="15"
              fill="#00D4FF15"
              stroke="#00D4FF"
              strokeWidth="2"
            />
            <text
              x="45"
              y="102"
              textAnchor="middle"
              fill="#00D4FF"
              fontSize="6"
            >
              YAYASAN
            </text>
            <text
              x="45"
              y="112"
              textAnchor="middle"
              fill="#00D4FF"
              fontSize="6"
            >
              REVIEW
            </text>
            <path d="M100 45 L100 45" stroke="#EC4899" strokeWidth="2" />
            <path
              d="M105 44 L152 93"
              stroke="#EC4899"
              strokeWidth="1"
              opacity="0.5"
            />
            <path
              d="M95 44 L48 93"
              stroke="#EC4899"
              strokeWidth="1"
              opacity="0.5"
            />
            <path
              d="M100 130 L100 155"
              stroke="#EC4899"
              strokeWidth="2"
              strokeDasharray="4,2"
            />
            <text
              x="100"
              y="153"
              textAnchor="middle"
              fill="#EC4899"
              fontSize="7"
            >
              → UPDATE MENU → Planning
            </text>
          </svg>
        ),
      },
    ],
  },
];

export const connector_colors = [
  "#00D4FF",
  "#00FF88",
  "#FFB800",
  "#FF6B35",
  "#A855F7",
  "#F43F5E",
  "#3B82F6",
  "#10B981",
  "#F97316",
  "#06B6D4",
  "#EC4899",
];
