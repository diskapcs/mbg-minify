/**
 * MBG Flow System - Entry Point
 *
 * Aplikasi ini menerapkan Atomic Design Pattern:
 *
 * ATOMIC DESIGN STRUCTURE:
 * =======================
 *
 * ✓ Atoms (komponen dasar):
 *   - Badge: status badge dengan warna custom
 *   - Button: tombol dengan berbagai variant
 *   - Text: Title, Subtitle, Label, Heading
 *   - Icon: wrapper untuk icon dan SVG
 *
 * ✓ Molecules (kombinasi atoms):
 *   - FlowCard: kartu flow dengan hover effect
 *   - FlowConnector: connector antar flow
 *   - FlowTab: tab untuk sub-flow
 *   - KeyPointItem: item list key points
 *   - VisualBox: container untuk visual
 *
 * ✓ Organisms (komponen kompleks):
 *   - Header: header aplikasi dengan title & subtitle
 *   - FlowList: daftar flow cards dengan animation
 *   - FlowModal: modal detail flow dengan tabs
 *   - Legend: legend cycle loop
 *
 * ✓ Templates:
 *   - MainLayout: layout utama dengan background & effects
 *
 * ✓ Pages:
 *   - MBGFlowPage: halaman utama yang menggabungkan semua
 *
 * ICONS:
 * ======
 * Menggunakan lucide-react untuk icons seperti:
 * - Activity, ChevronRight, ChevronDown, ChevronLeft
 * - X (close), RotateCw (cycle)
 *
 * DATA:
 * =====
 * Data flow berada di src/data/flowsData.js
 */

import MBGFlowPage from "./components/pages/MBGFlowPage";

export default function MBGFlow() {
  return <MBGFlowPage />;
}
