/* ==========================================================================
   M-AI HMS — Odoo 18 backoffice UI
   Vanilla JS. No build step. Data is illustrative.
   ========================================================================== */
(() => {
  'use strict';

  const BOOT = window.MAI_HMS_BOOT || {};
  const ROOM_TYPES = BOOT.roomTypes || [];
  const RESERVATION_SOURCES = BOOT.reservationSources || [];
  const TICKET_CATEGORIES = BOOT.ticketCategories || [];
  const TICKET_PRIORITIES = BOOT.ticketPriorities || [];

  /* ------------------------------------------------------------------------
     Static reference data
     ------------------------------------------------------------------------ */
  const TODAY = BOOT.todayLabel || 'Jumat, 18 Desember 2026';
  const TODAY_SHORT = BOOT.todayShort || '18 Des 2026';

  const NAV = [
    { label: 'Ikhtisar', items: [
      { route: 'command', label: 'Pusat Kendali', icon: 'layout-dashboard' }
    ]},
    { label: 'Operasional Tamu', items: [
      { route: 'frontdesk', label: 'Resepsionis', icon: 'concierge-bell' },
      { route: 'reservations', label: 'Reservasi', icon: 'calendar-days' },
      { route: 'housekeeping', label: 'Tata Graha', icon: 'sparkles' },
      { route: 'helpdesk', label: 'Pusat Bantuan', icon: 'headphones' }
    ]},
    { label: 'Pendapatan', items: [
      { route: 'booking', label: 'Situs Web & Pemesanan', icon: 'globe-2' },
      { route: 'loyalty', label: 'Keanggotaan', icon: 'crown' }
    ]},
    { label: 'Kantor Belakang', items: [
      { route: 'finance', label: 'Akuntansi & Keuangan', icon: 'landmark' },
      { route: 'inventory', label: 'Inventaris', icon: 'package-open' },
      { route: 'people', label: 'SDM (HRD)', icon: 'users-round' }
    ]},
    { label: 'Wawasan', items: [
      { route: 'reports', label: 'Laporan', icon: 'chart-no-axes-combined' }
    ]}
  ];

  const META = {
    command: { label: 'Pusat Kendali', title: 'Pusat Kendali', sub: 'Satu tampilan langsung atas perjalanan tamu, pendapatan, dan layanan di seluruh properti.' },
    frontdesk: { label: 'Resepsionis', title: 'Resepsionis', sub: 'Kedatangan, keberangkatan, dan Papan Kamar, siap menyambut tamu berikutnya.' },
    reservations: { label: 'Reservasi', title: 'Reservasi', sub: 'Setiap pemesanan, setiap kanal, satu kalender dan satu catatan tamu.' },
    housekeeping: { label: 'Tata Graha', title: 'Tata Graha', sub: 'Kesiapan kamar, beban kerja petugas, dan mutu inspeksi secara langsung.' },
    helpdesk: { label: 'Pusat Bantuan', title: 'Pusat Bantuan Tamu', sub: 'Permintaan, kendala, dan janji SLA di semua kanal — dari kode QR hingga WhatsApp.' },
    booking: { label: 'Situs Web & Pemesanan', title: 'Situs Web & Pemesanan', sub: 'Permintaan langsung, corong pemesanan, dan rencana tarif untuk sagararesort.com.' },
    loyalty: { label: 'Keanggotaan', title: 'Keanggotaan & Loyalitas', sub: 'Kenali tamu yang kembali, tumbuhkan nilai seumur hidup, dan jaga program tetap menguntungkan.' },
    finance: { label: 'Akuntansi & Keuangan', title: 'Akuntansi & Keuangan', sub: 'Pendapatan harian, piutang, utang, dan tutup buku yang rapi — semuanya dalam satu buku besar.' },
    inventory: { label: 'Inventaris', title: 'Inventaris & Pengadaan', sub: 'Target stok, pembelian, dan pemakaian di F&B, tata graha, teknik, dan spa.' },
    people: { label: 'SDM (HRD)', title: 'SDM & HRD', sub: 'Jadwal, kehadiran, rekrutmen, dan kesiapan penggajian untuk 286 rekan kerja.' },
    reports: { label: 'Laporan', title: 'Laporan & Wawasan', sub: 'Terjadwal, terkendali, dan siap untuk arahan pagi atau paket direksi.' }
  };

  const USER_ACCESS = BOOT.user || {};
  const ALLOWED_ROUTES = new Set(
    Array.isArray(USER_ACCESS.allowedRoutes) ? USER_ACCESS.allowedRoutes : Object.keys(META)
  );
  const LANDING_ROUTE = META[USER_ACCESS.landingRoute] ? USER_ACCESS.landingRoute : 'command';
  function canAccessRoute(route) { return ALLOWED_ROUTES.has(route); }

  const APPS = [
    { label: 'Pusat Kendali', sub: 'M-AI HMS', icon: 'layout-dashboard', route: 'command', color: '#6A455F' },
    { label: 'Resepsionis', sub: 'M-AI HMS PMS', icon: 'concierge-bell', route: 'frontdesk', color: '#1F5555' },
    { label: 'Reservasi', sub: 'M-AI HMS PMS', icon: 'calendar-days', route: 'reservations', color: '#3B5F7A' },
    { label: 'Tata Graha', sub: 'M-AI HMS Operasional', icon: 'sparkles', route: 'housekeeping', color: '#3C7765' },
    { label: 'Pusat Bantuan', sub: 'Layanan tamu', icon: 'headphones', route: 'helpdesk', color: '#8A5B2E' },
    { label: 'Situs Web', sub: 'Mesin Pemesanan', icon: 'globe-2', route: 'booking', color: '#2A6D6B' },
    { label: 'Loyalitas', sub: 'Keanggotaan', icon: 'crown', route: 'loyalty', color: '#9A7836' },
    { label: 'Akuntansi', sub: 'Odoo', icon: 'landmark', route: 'finance', color: '#5B4373' },
    { label: 'Keuangan', sub: 'Anggaran · Proyeksi', icon: 'chart-pie', route: 'finance', color: '#4A3561' },
    { label: 'Inventaris', sub: 'Odoo', icon: 'package-open', route: 'inventory', color: '#6B4A3B' },
    { label: 'Pembelian', sub: 'Odoo', icon: 'shopping-cart', route: 'inventory', color: '#7A5B3A' },
    { label: 'Karyawan', sub: 'HRD', icon: 'users-round', route: 'people', color: '#2E6C74' },
    { label: 'Kasir', sub: 'F&B · Spa', icon: 'utensils', route: 'frontdesk', color: '#985E2D' },
    { label: 'CRM', sub: 'Tamu · Agen', icon: 'contact-round', route: 'reservations', color: '#76506D' },
    { label: 'Laporan', sub: 'Wawasan', icon: 'chart-no-axes-combined', route: 'reports', color: '#465D70' }
  ];

  const ROOM_TYPE_BEDS = {
    'Deluxe King': { icon: 'bed-double', label: 'Tempat tidur King', short: 'Deluxe King' },
    'Deluxe Twin': { icon: 'bed-double', label: 'Tempat tidur twin', short: 'Deluxe Twin' },
    'Garden Suite': { icon: 'trees', label: 'Suite taman', short: 'Garden Suite' },
    'Ocean Suite': { icon: 'waves', label: 'Suite laut', short: 'Ocean Suite' },
    'Pool Villa': { icon: 'waves', label: 'Vila kolam', short: 'Pool Villa' }
  };

  /* Reservations: [id, guest, country, roomType, room, checkIn, checkOut, nights, status, source, total, paid, tier, avatarClass, adults, children] */
  const RAW_RES = [
    ['RSV-2418', 'Sofia Lindqvist', 'Swedia', 'Deluxe King', '214', '18 Des', '21 Des', 3, 'arriving', 'Direct', 7350000, 2205000, 'Ocean Circle', 'teal', 2, 0],
    ['RSV-2417', 'Hiroshi Tanaka', 'Jepang', 'Ocean Suite', '408', '18 Des', '22 Des', 4, 'inhouse', 'Website', 12400000, 12400000, 'Sagara Reserve', 'gold', 2, 0],
    ['RSV-2416', 'Claire Dubois', 'Prancis', 'Garden Suite', '322', '18 Des', '20 Des', 2, 'arriving', 'Direct', 5200000, 1560000, 'Island Club', 'rose', 2, 1],
    ['RSV-2415', 'Daniel Okafor', 'Nigeria', 'Deluxe Twin', '402', '16 Des', '19 Des', 3, 'dueout', 'Expedia', 4980000, 3740000, 'Island Club', 'slate', 1, 0],
    ['RSV-2414', 'Mei Lin', 'Singapura', 'Deluxe King', '216', '18 Des', '21 Des', 3, 'arriving', 'Website', 7350000, 0, 'Ocean Circle', 'teal', 2, 0],
    ['RSV-2413', 'Oliver Bennett', 'Inggris Raya', 'Pool Villa', '501', '17 Des', '22 Des', 5, 'inhouse', 'Direct', 21500000, 18100000, 'Sagara Reserve', 'gold', 2, 2],
    ['RSV-2412', 'Priya Nair', 'India', 'Deluxe Twin', '228', '18 Des', '20 Des', 2, 'arriving', 'Booking.com', 3680000, 0, 'Island Club', 'rose', 2, 0],
    ['RSV-2411', 'Lucas Silva', 'Brasil', 'Ocean Suite', '410', '15 Des', '19 Des', 4, 'dueout', 'Direct', 12400000, 10300000, 'Ocean Circle', 'teal', 2, 0],
    ['RSV-2410', 'James Chen', 'Amerika Serikat', 'Deluxe King', '205', '18 Des', '20 Des', 2, 'cancelled', 'Website', 4900000, 0, 'Island Club', 'slate', 1, 0],
    ['RSV-2409', 'Fatima Al-Zahra', 'Uni Emirat Arab', 'Pool Villa', '505', '19 Des', '23 Des', 4, 'confirmed', 'Direct', 18200000, 5460000, 'Sagara Reserve', 'gold', 2, 1],
    ['RSV-2408', 'Rizky Pratama', 'Indonesia', 'Deluxe Twin', '221', '18 Des', '19 Des', 1, 'arriving', 'Front desk', 1840000, 0, 'Island Club', 'plum', 1, 0],
    ['RSV-2407', 'Emma Wilson', 'Australia', 'Garden Suite', '331', '17 Des', '20 Des', 3, 'inhouse', 'Booking.com', 6900000, 6900000, 'Island Club', 'rose', 2, 0],
    ['RSV-2406', 'Nguyen Minh', 'Vietnam', 'Deluxe King', '202', '18 Des', '22 Des', 4, 'arriving', 'Website', 9800000, 4900000, 'Island Club', 'teal', 1, 0],
    ['RSV-2405', 'Isabella Rossi', 'Italia', 'Ocean Suite', '412', '20 Des', '25 Des', 5, 'confirmed', 'Direct', 15500000, 4650000, 'Ocean Circle', 'rose', 2, 0],
    ['RSV-2406', 'Aisha Rahman', 'Malaysia', 'Deluxe King', '206', '18 Des', '20 Des', 2, 'arriving', 'Website', 4900000, 0, 'Island Club', 'teal', 2, 0],
    ['RSV-2403', 'Tom Becker', 'Jerman', 'Deluxe Twin', '226', '18 Des', '21 Des', 3, 'arriving', 'Expedia', 5520000, 0, 'Island Club', 'slate', 2, 0],
    ['RSV-2402', 'Grace Kim', 'Korea Selatan', 'Garden Suite', '325', '18 Des', '20 Des', 2, 'arriving', 'Direct', 5200000, 0, 'Ocean Circle', 'teal', 1, 0],
    ['RSV-2401', 'Pedro Alves', 'Portugal', 'Ocean Suite', '411', '18 Des', '22 Des', 4, 'arriving', 'Booking.com', 12400000, 0, 'Island Club', 'slate', 2, 0],
    ['RSV-2400', 'Nia Putri', 'Indonesia', 'Deluxe King', '211', '18 Des', '19 Des', 1, 'arriving', 'Front desk', 2450000, 0, 'Island Club', 'plum', 1, 0],
    ['RSV-2399', 'Anna Kowalski', 'Polandia', 'Deluxe King', '204', '15 Des', '18 Des', 3, 'dueout', 'Expedia', 7350000, 7350000, 'Island Club', 'rose', 2, 0],
    ['RSV-2398', 'Mohammed Ali', 'Mesir', 'Deluxe Twin', '225', '15 Des', '18 Des', 3, 'dueout', 'Direct', 5520000, 4420000, 'Island Club', 'slate', 1, 0],
    ['RSV-2397', 'Sophie Martin', 'Belgia', 'Garden Suite', '330', '16 Des', '18 Des', 2, 'dueout', 'Booking.com', 5200000, 5200000, 'Island Club', 'rose', 2, 0],
    ['RSV-2396', 'Kwame Mensah', 'Ghana', 'Ocean Suite', '414', '14 Des', '18 Des', 4, 'dueout', 'Direct', 12400000, 9200000, 'Ocean Circle', 'teal', 2, 1],
    ['RSV-2395', 'Hannah Weber', 'Austria', 'Deluxe King', '212', '18 Des', '20 Des', 2, 'arriving', 'Website', 4900000, 0, 'Island Club', 'rose', 2, 0]
  ];
  // One duplicate id above is intentional? Keep ids unique for clean prototype data.
  RAW_RES[14][0] = 'RSV-2404';

  const STATUS_LABEL = { arriving: 'Tiba', inhouse: 'Menginap', dueout: 'Akan Check-out', cancelled: 'Dibatalkan', confirmed: 'Dikonfirmasi', checkedout: 'Sudah Check-out' };
  const STATUS_CLASS = { arriving: 'arriving', inhouse: 'inhouse', dueout: 'dueout', cancelled: 'cancelled', confirmed: 'confirmed', checkedout: 'checked' };
  const PRIORITY_LABEL = { high: 'Tinggi', medium: 'Sedang', low: 'Rendah' };
  const BOOKING_STATUS_LABEL = { Confirmed: 'Dikonfirmasi', 'Checked in': 'Sudah check-in' };
  const SOURCE_LABEL = { Direct: 'Langsung', Website: 'Situs Web', 'Front desk': 'Resepsionis', 'Booking.com': 'Booking.com', Expedia: 'Expedia' };
  const FIN_STATUS_LABEL = { Posted: 'Diposting', Overdue: 'Lewat jatuh tempo', Paid: 'Lunas', Due: 'Belum lunas' };
  const PO_STATUS_LABEL = { 'In transit': 'Dalam perjalanan', Received: 'Diterima', Approved: 'Disetujui', Draft: 'Draf' };
  const STAGE_LABEL = { Screening: 'Seleksi', Interview: 'Wawancara', Offer: 'Penawaran' };
  const TIER_SHORT = { 'Island Club': 'Island Club', 'Ocean Circle': 'Ocean Circle', 'Sagara Reserve': 'Sagara Reserve' };
  const TIER_CHIP = { 'Island Club': 'neutral', 'Ocean Circle': 'arriving', 'Sagara Reserve': 'vip' };

  function initials(name) {
    return name.split(/\s+/).filter(Boolean).slice(0, 2).map(part => part[0].toUpperCase()).join('');
  }

  const RESERVATIONS = RAW_RES.map((r, i) => ({
    id: r[0], guest: r[1], country: r[2], roomType: r[3], room: r[4], checkIn: r[5], checkOut: r[6], nights: r[7],
    status: r[8], source: r[9], total: r[10], paid: r[11], balance: r[10] - r[11], tier: r[12],
    avatar: r[13], adults: r[14], children: r[15], initials: initials(r[1]), email: r[1].toLowerCase().replace(/[^a-z]+/g, '.') + '@example.com',
    vip: r[12] === 'Sagara Reserve', index: i
  }));


  if (BOOT.reservations) {
    RESERVATIONS.length = 0;
    RESERVATIONS.push(...BOOT.reservations);
  }

  // Floor-by-floor room type distribution: 49 King, 44 Twin, 12 Garden, 10 Ocean, 5 Villa = 120 rooms.
  const FLOOR_TYPES = {
    1: ['Deluxe King','Deluxe King','Deluxe King','Deluxe Twin','Deluxe Twin','Deluxe King','Deluxe King','Deluxe Twin','Deluxe Twin','Deluxe King','Deluxe King','Deluxe Twin','Deluxe Twin','Deluxe King','Deluxe King','Deluxe Twin','Deluxe Twin','Deluxe King','Deluxe King','Deluxe Twin','Deluxe Twin','Garden Suite','Garden Suite','Garden Suite'],
    2: ['Deluxe King','Deluxe King','Deluxe King','Deluxe Twin','Deluxe Twin','Deluxe King','Deluxe King','Deluxe Twin','Deluxe Twin','Deluxe King','Deluxe King','Deluxe Twin','Deluxe Twin','Deluxe King','Deluxe King','Deluxe Twin','Deluxe Twin','Deluxe King','Deluxe King','Deluxe Twin','Deluxe Twin','Garden Suite','Garden Suite','Ocean Suite'],
    3: ['Deluxe King','Deluxe King','Deluxe King','Deluxe Twin','Deluxe Twin','Deluxe King','Deluxe King','Deluxe Twin','Deluxe Twin','Deluxe King','Deluxe King','Deluxe Twin','Deluxe Twin','Deluxe King','Deluxe King','Deluxe Twin','Deluxe Twin','Deluxe King','Deluxe King','Deluxe Twin','Deluxe Twin','Garden Suite','Garden Suite','Ocean Suite'],
    4: ['Deluxe King','Deluxe King','Deluxe Twin','Deluxe Twin','Deluxe King','Deluxe King','Deluxe Twin','Deluxe Twin','Deluxe King','Deluxe King','Deluxe Twin','Deluxe Twin','Deluxe King','Deluxe King','Deluxe Twin','Deluxe Twin','Deluxe King','Garden Suite','Garden Suite','Garden Suite','Ocean Suite','Ocean Suite','Ocean Suite','Pool Villa'],
    5: ['Deluxe King','Deluxe King','Deluxe Twin','Deluxe Twin','Deluxe King','Deluxe King','Deluxe Twin','Deluxe Twin','Deluxe King','Deluxe King','Deluxe Twin','Deluxe Twin','Deluxe King','Garden Suite','Garden Suite','Ocean Suite','Ocean Suite','Ocean Suite','Ocean Suite','Ocean Suite','Pool Villa','Pool Villa','Pool Villa','Pool Villa']
  };
  // Normalise counts: each floor 24, total 120. (The arrays are the source of truth; UI copy may vary slightly.)
  const RACK_GUESTS = ['Lindqvist','Tanaka','Dubois','Okafor','Lin','Bennett','Nair','Silva','Chen','Al-Zahra','Pratama','Wilson','Minh','Rossi','Rahman','Becker','Kim','Alves','Putri','Kowalski','Ali','Martin','Mensah','Weber','Laurent','Novak','Garcia','Hughes','Park','Singh','Fischer','Moreau','Costa','Sato','Ivanova','Haddad','Lim','Bauer','Reyes','Osei','Jensen','Patel','Muller','Silva','Cruz','Tan','Walsh','Khan','Ferreira','Andersen','Nakamura','Mensah','Lopez','Bianchi','Weber','Kowalski','Hughes','Sato','Park','Costa'];
  const STATUS_OVERRIDE = { 104: 'clean', 207: 'clean', 311: 'clean', 503: 'clean', 115: 'dirty', 218: 'dirty', 304: 'dirty', 410: 'dirty', 507: 'dirty', 305: 'ooo', 412: 'ooo', 118: 'ooo' };
  const OOO_REASON = { 305: 'Perawatan AC', 412: 'Kebocoran kamar mandi', 118: 'Kerusakan akibat air' };
  const CHECKOUTS = ['18 Des','19 Des','20 Des','21 Des','22 Des'];

  const ROOMS = [];
  Object.keys(FLOOR_TYPES).forEach(floorKey => {
    const floor = Number(floorKey);
    FLOOR_TYPES[floorKey].forEach((roomType, idx) => {
      const number = `${floor}${String(idx + 1).padStart(2, '0')}`;
      const n = Number(number);
      const status = STATUS_OVERRIDE[n] || 'occupied';
      const guestIdx = (floor * 31 + idx * 7) % RACK_GUESTS.length;
      ROOMS.push({
        number, floor, roomType, status, reason: OOO_REASON[n] || '',
        guest: status === 'occupied' ? RACK_GUESTS[guestIdx] : '',
        checkout: CHECKOUTS[(floor + idx) % CHECKOUTS.length],
        floorNo: idx + 1
      });
    });
  });
  const RACK_COUNTS = { occupied: ROOMS.filter(r => r.status === 'occupied').length, clean: ROOMS.filter(r => r.status === 'clean').length, dirty: ROOMS.filter(r => r.status === 'dirty').length, ooo: ROOMS.filter(r => r.status === 'ooo').length };
  if (BOOT.rooms) {
    ROOMS.length = 0;
    ROOMS.push(...BOOT.rooms);
    RACK_COUNTS.occupied = ROOMS.filter(r => r.status === 'occupied').length;
    RACK_COUNTS.clean = ROOMS.filter(r => r.status === 'clean').length;
    RACK_COUNTS.dirty = ROOMS.filter(r => r.status === 'dirty').length;
    RACK_COUNTS.ooo = ROOMS.filter(r => r.status === 'ooo').length;
  }

  /* Helpdesk tickets */
  const TICKETS = [
    { id: 'TK-1042', title: 'AC tidak dingin', guest: 'Daniel Okafor', room: '402', category: 'Pemeliharaan', priority: 'high', status: 'open', assignee: 'Rudi Kartawa', assigneeRole: 'Teknik', mine: false, sla: 'sisa 18 mnt', slaState: 'warn', time: '8 mnt lalu', icon: 'wind', messages: [
      { from: 'guest', text: 'Selamat siang, AC di kamar 402 menyala tetapi kamar tetap hangat. Kami menginap cukup lama dan berharap ada yang memeriksanya.', time: '13:32' },
      { from: 'guest', text: 'Sepertinya kecepatan kipas tidak berubah saat saya mengatur panel.', time: '13:34' },
      { from: 'agent', text: 'Terima kasih atas laporannya, Pak Okafor. Tim teknik kami sedang menuju ke sana dan saya akan memberi kabar dalam 15 menit.', time: '13:36', mine: false }
    ]},
    { id: 'TK-1041', title: 'Tempat tidur dan bantal ekstra untuk anak', guest: 'Sofia Lindqvist', room: '214', category: 'Tata Graha', priority: 'medium', status: 'open', assignee: 'Ayu Wulandari', assigneeRole: 'Kantor Depan', mine: true, sla: 'sisa 42 mnt', slaState: 'ok', time: '19 mnt lalu', icon: 'bed-double', messages: [
      { from: 'guest', text: 'Halo, kami bepergian dengan anak berusia 6 tahun. Bolehkah kami mendapat tempat tidur ekstra dan bantal yang lebih lembut di kamar 214?', time: '13:19' },
      { from: 'agent', text: "Tentu — tempat tidur dan bantal ekstra sedang disiapkan. Saya akan segera mengabari begitu petugas tata graha menuju kamar Anda.", time: '13:22', mine: true }
    ]},
    { id: 'TK-1040', title: 'Pesanan Layanan Kamar tertunda', guest: 'Hiroshi Tanaka', room: '408', category: 'F&B', priority: 'high', status: 'open', assignee: 'Dewi Anggraeni', assigneeRole: 'Layanan Kamar', mine: false, sla: 'Terlambat 6 mnt', slaState: 'late', time: '31 mnt lalu', icon: 'utensils', messages: [
      { from: 'guest', text: 'Kami memesan club sandwich dan hidangan buah 35 menit lalu. Boleh dibantu cek?', time: '13:06' },
      { from: 'agent', text: 'Saya sedang mengonfirmasi ke dapur dan akan segera memberi perkiraan waktu.', time: '13:09', mine: true },
      { from: 'system', text: 'Respons pertama SLA terpenuhi · 3 mnt. Target penyelesaian: 20 mnt. Terlambat 6 mnt.', time: '13:29' }
    ]},
    { id: 'TK-1039', title: 'Konfirmasi transfer bandara', guest: 'Claire Dubois', room: '322', category: 'Layanan Tamu', priority: 'low', status: 'open', assignee: 'Belum ditugaskan', assigneeRole: '', mine: false, sla: 'sisa 1 j 12 mnt', slaState: 'ok', time: '46 mnt lalu', icon: 'car-front', messages: [
      { from: 'guest', text: 'Halo, kami mendarat pukul 21.40 besok. Bisakah Anda memastikan pengemudi menunggu di area kedatangan dengan membawa nama kami?', time: '12:50' }
    ]},
    { id: 'TK-1038', title: 'Wi-Fi terputus di Pool Villa 2', guest: 'Oliver Bennett', room: '501', category: 'IT', priority: 'medium', status: 'open', assignee: 'Piket IT', assigneeRole: 'IT', mine: false, sla: 'sisa 55 mnt', slaState: 'ok', time: '1 j lalu', icon: 'wifi', messages: [
      { from: 'guest', text: 'Wi-Fi terus terputus setiap beberapa menit di ruang tamu. Di area kolam berjalan normal.', time: '12:39' },
      { from: 'agent', text: 'Terima kasih atas rinciannya. Boleh coba lupakan jaringan lalu sambungkan kembali? Kami juga sedang memeriksa titik akses.', time: '12:46', mine: true }
    ]},
    { id: 'TK-1037', title: 'Pertanyaan tagihan — minibar', guest: 'Priya Nair', room: '228', category: 'Keuangan', priority: 'low', status: 'waiting', assignee: 'Putu Suardana', assigneeRole: 'Keuangan', mine: false, sla: 'sisa 2 j 05 mnt', slaState: 'ok', time: '1 j lalu', icon: 'receipt-text', messages: [
      { from: 'guest', text: 'Saya melihat dua tagihan air minum minibar di aplikasi. Kemarin kami hanya mengambil satu botol.', time: '12:24' },
      { from: 'agent', text: 'Saya sudah meminta tim minibar memeriksa. Folio akan saya koreksi bila perlu dan saya konfirmasi di sini.', time: '12:31', mine: false }
    ]},
    { id: 'TK-1036', title: 'Permintaan check-out terlambat', guest: 'James Chen', room: '205', category: 'Kantor Depan', priority: 'low', status: 'resolved', assignee: 'Ayu Wulandari', assigneeRole: 'Kantor Depan', mine: true, sla: 'Terpenuhi', slaState: 'ok', time: '2 j lalu', icon: 'clock-3', messages: [
      { from: 'guest', text: 'Bisakah kami tetap menggunakan kamar sampai pukul 14.00 hari Minggu? Penerbangan kami sore hari.', time: '11:43' },
      { from: 'agent', text: 'Kami sudah mengonfirmasi check-out terlambat pukul 14.00 tanpa biaya. Reservasi Anda sudah diperbarui. Selamat menikmati sisa menginap Anda.', time: '11:58', mine: true }
    ]},
    { id: 'TK-1035', title: 'Pemesanan spa — pijat pasangan', guest: 'Emma Wilson', room: '331', category: 'Spa', priority: 'low', status: 'open', assignee: 'Meja Spa', assigneeRole: 'Spa', mine: false, sla: 'sisa 1 j 35 mnt', slaState: 'ok', time: '2 j lalu', icon: 'flower-2', messages: [
      { from: 'guest', text: 'Apakah tersedia pijat pasangan besok sekitar pukul 16.00?', time: '11:20' }
    ]}
  ];
  if (BOOT.tickets) {
    TICKETS.length = 0;
    TICKETS.push(...BOOT.tickets);
  }

  /* Housekeeping */
  const HK_TASKS = [
    { room: '305', type: 'Pembersihan pasca-check-out', floor: 3, priority: 'high', attendant: 'Ketut Sari', due: '12:30', state: 'progress', notes: 'Kedatangan VIP pukul 15.00', guest: 'Al-Zahra' },
    { room: '412', type: 'Penyegaran kamar menginap', floor: 4, priority: 'medium', attendant: 'Komang Dewi', due: '13:45', state: 'progress', notes: 'Diminta bantal ekstra', guest: 'Rossi' },
    { room: '218', type: 'Pembersihan pasca-check-out', floor: 2, priority: 'medium', attendant: 'Ketut Sari', due: '14:00', state: 'todo', notes: '', guest: '' },
    { room: '304', type: 'Penyegaran kamar menginap', floor: 3, priority: 'low', attendant: 'Wayan Lestari', due: '14:15', state: 'todo', notes: 'Persiapan kamar malam setelah pukul 18.00', guest: 'Mensah' },
    { room: '410', type: 'Pembersihan pasca-check-out', floor: 4, priority: 'high', attendant: 'Komang Dewi', due: '12:15', state: 'inspect', notes: 'Perlu inspeksi', guest: '' },
    { room: '507', type: 'Persiapan kedatangan VIP', floor: 5, priority: 'high', attendant: 'Wayan Lestari', due: '13:30', state: 'inspect', notes: 'Pool Villa 2 · persiapan sampanye', guest: 'Bennett' },
    { room: '104', type: 'Pembersihan menyeluruh', floor: 1, priority: 'low', attendant: 'Nengah Artini', due: '11:50', state: 'ready', notes: 'Siap — diperiksa oleh Putu', guest: '' },
    { room: '207', type: 'Penyegaran kamar menginap', floor: 2, priority: 'low', attendant: 'Nengah Artini', due: '11:35', state: 'ready', notes: 'Siap — diperiksa oleh Putu', guest: '' },
    { room: '311', type: 'Pembersihan pasca-check-out', floor: 3, priority: 'medium', attendant: 'Nengah Artini', due: '11:20', state: 'ready', notes: 'Siap — diperiksa oleh Putu', guest: '' }
  ];
  const HK_STAFF = [
    { name: 'Ketut Sari', role: 'Petugas senior', initials: 'KS', avatar: 'teal', done: 14, total: 18, active: true },
    { name: 'Komang Dewi', role: 'Petugas', initials: 'KD', avatar: 'rose', done: 12, total: 16, active: true },
    { name: 'Wayan Lestari', role: 'Petugas', initials: 'WL', avatar: 'slate', done: 11, total: 15, active: true },
    { name: 'Nengah Artini', role: 'Petugas', initials: 'NA', avatar: 'gold', done: 9, total: 14, active: false }
  ];

  if (BOOT.hkTasks) {
    HK_TASKS.length = 0;
    HK_TASKS.push(...BOOT.hkTasks);
  }
  if (BOOT.hkStaff) {
    HK_STAFF.length = 0;
    HK_STAFF.push(...BOOT.hkStaff);
  }

  /* Inventory */
  const STOCK_ITEMS = [
    { name: 'Handuk mandi — 70×140 cm', code: 'HK-LIN-014', category: 'Tata Graha', onHand: '320', unit: 'buah', par: 500, n: 320, status: 'low' },
    { name: 'Biji kopi Arabika 1 kg', code: 'FB-BEV-022', category: 'F&B', onHand: '46', unit: 'kg', par: 60, n: 46, status: 'low' },
    { name: 'Coca-Cola 330 ml', code: 'FB-MIN-003', category: 'F&B', onHand: '288', unit: 'kaleng', par: 240, n: 288, status: 'ok' },
    { name: 'Sampo 50 ml (dus 250)', code: 'HK-AMN-008', category: 'Tata Graha', onHand: '18', unit: 'dus', par: 24, n: 18, status: 'low' },
    { name: 'Dada ayam — segar', code: 'FB-PRO-011', category: 'F&B', onHand: '64', unit: 'kg', par: 80, n: 64, status: 'low' },
    { name: 'Lampu LED 9 W putih hangat', code: 'ENG-ELC-017', category: 'Teknik', onHand: '92', unit: 'buah', par: 80, n: 92, status: 'ok' },
    { name: 'Klorin kolam 5 kg', code: 'ENG-POL-004', category: 'Teknik', onHand: '14', unit: 'ember', par: 20, n: 14, status: 'low' }
  ];
  const PO_ITEMS = [
    { id: 'PO-2026-0842', vendor: 'PT Sumber Makmur', category: 'F&B', total: 128400000, progress: 72, status: 'In transit', eta: '20 Des' },
    { id: 'PO-2026-0841', vendor: 'Bali Laundry Services', category: 'Linen', total: 42800000, progress: 100, status: 'Received', eta: '17 Des' },
    { id: 'PO-2026-0840', vendor: 'PT Aroma Amenities', category: 'Tata Graha', total: 58200000, progress: 40, status: 'Approved', eta: '22 Des' },
    { id: 'PO-2026-0839', vendor: 'Bali Electrical Supply', category: 'Teknik', total: 16400000, progress: 0, status: 'Draft', eta: '—' }
  ];

  if (BOOT.inventoryItems) {
    STOCK_ITEMS.length = 0;
    STOCK_ITEMS.push(...BOOT.inventoryItems);
  }
  if (BOOT.inventoryPurchases) {
    PO_ITEMS.length = 0;
    PO_ITEMS.push(...BOOT.inventoryPurchases);
  }
  const INVENTORY_USAGE = [
    { label: 'F&B', value: 42, display: '42%', color: 'teal' },
    { label: 'Tata Graha', value: 28, display: '28%', color: '' },
    { label: 'Teknik', value: 16, display: '16%', color: 'gold' },
    { label: 'Spa', value: 14, display: '14%', color: 'gold' }
  ];
  if (BOOT.inventoryUsage) {
    INVENTORY_USAGE.length = 0;
    INVENTORY_USAGE.push(...BOOT.inventoryUsage);
  }

  /* People */
  const PEOPLE = [
    { name: 'Ketut Sari', role: 'Pengawas Tata Graha', dept: 'Tata Graha', initials: 'KS', avatar: 'teal', check: '07:52', state: 'Tepat waktu', stateClass: 'inhouse' },
    { name: 'Made Aditya', role: 'Agen Kantor Depan', dept: 'Kantor Depan', initials: 'MA', avatar: 'slate', check: '07:48', state: 'Tepat waktu', stateClass: 'inhouse' },
    { name: 'Ni Luh Putu', role: 'Terapis Spa', dept: 'Spa', initials: 'NP', avatar: 'rose', check: '—', state: 'Cuti tahunan', stateClass: 'dueout' },
    { name: 'Wayan Gede', role: 'Teknisi Teknik', dept: 'Teknik', initials: 'WG', avatar: 'gold', check: '08:03', state: 'Terlambat 3 mnt', stateClass: 'dueout' },
    { name: 'Putu Ayu', role: 'Kapten F&B', dept: 'F&B', initials: 'PA', avatar: 'teal', check: '06:58', state: 'Tepat waktu', stateClass: 'inhouse' },
    { name: 'Kadek Dwi', role: 'Staf Pengadaan', dept: 'Keuangan & Administrasi', initials: 'KD', avatar: 'slate', check: '07:55', state: 'Tepat waktu', stateClass: 'inhouse' }
  ];
  const LEAVE_TODAY = [
    { name: 'Ni Luh Putu', initials: 'NP', avatar: 'rose', dept: 'Spa', type: 'Cuti tahunan', dates: '18–19 Des' },
    { name: 'I Made Surya', initials: 'MS', avatar: 'teal', dept: 'F&B', type: 'Cuti sakit', dates: '18 Des' },
    { name: 'Ni Komang Ayu', initials: 'KA', avatar: 'gold', dept: 'Tata Graha', type: 'Cuti tahunan', dates: '18–20 Des' },
    { name: 'I Wayan Eka', initials: 'WE', avatar: 'slate', dept: 'Teknik', type: 'Cuti tanpa bayar', dates: '18 Des' }
  ];
  const OPEN_ROLES = [
    { role: 'Petugas Tata Graha', dept: 'Tata Graha', openings: 3, stage: 'Screening', days: 12 },
    { role: 'Agen Kantor Depan', dept: 'Kantor Depan', openings: 1, stage: 'Interview', days: 21 },
    { role: 'Terapis Spa', dept: 'Spa', openings: 1, stage: 'Offer', days: 28 },
    { role: 'Asisten Koki Kepala', dept: 'F&B', openings: 1, stage: 'Interview', days: 16 },
    { role: 'Analis Keuangan', dept: 'Keuangan', openings: 1, stage: 'Screening', days: 9 }
  ];

  if (BOOT.hrAttendance) {
    PEOPLE.length = 0;
    PEOPLE.push(...BOOT.hrAttendance);
  }
  if (BOOT.hrLeaves) {
    LEAVE_TODAY.length = 0;
    LEAVE_TODAY.push(...BOOT.hrLeaves);
  }
  if (BOOT.hrOpenRoles) {
    OPEN_ROLES.length = 0;
    OPEN_ROLES.push(...BOOT.hrOpenRoles);
  }
  const HR_PAYROLL_ITEMS = [
    { name: 'Data karyawan dan kontrak dikunci', state: 'done', when: 'Selesai' },
    { name: 'Kehadiran dan lembur diimpor', state: 'done', when: 'Selesai' },
    { name: '3 rekening bank menunggu konfirmasi', state: 'open', when: 'Batas hari ini' },
    { name: 'Persetujuan akhir · SDM & Keuangan', state: 'open', when: '21 Des' }
  ];
  if (BOOT.hrPayrollItems) {
    HR_PAYROLL_ITEMS.length = 0;
    HR_PAYROLL_ITEMS.push(...BOOT.hrPayrollItems);
  }

  /* Finance */
  const INVOICES = [
    { id: 'INV/2026/1892', customer: 'PT Bali Retreats', date: '12 Des', due: '27 Des', amount: 84500000, status: 'Posted', aging: 'Lancar', initials: 'BR', avatar: 'slate' },
    { id: 'INV/2026/1891', customer: 'Booking.com B.V.', date: '10 Des', due: '24 Des', amount: 146200000, status: 'Posted', aging: 'Lancar', initials: 'B.', avatar: 'teal' },
    { id: 'INV/2026/1890', customer: 'PT Nusantara Travel', date: '05 Des', due: '13 Des', amount: 58400000, status: 'Overdue', aging: '1–30 hari', initials: 'NT', avatar: 'rose' },
    { id: 'INV/2026/1889', customer: 'Sagara Spa Members', date: '03 Des', due: '18 Des', amount: 22150000, status: 'Posted', aging: 'Lancar', initials: 'SS', avatar: 'gold' },
    { id: 'INV/2026/1888', customer: 'Expedia Lodging Partner', date: '28 Nov', due: '16 Des', amount: 73900000, status: 'Overdue', aging: '1–30 hari', initials: 'EL', avatar: 'plum' }
  ];
  const BILLS = [
    { id: 'BILL/2026/0452', vendor: 'PT Sumber Makmur', category: 'Makanan & minuman', date: '14 Des', due: '28 Des', amount: 96400000, status: 'Due' },
    { id: 'BILL/2026/0451', vendor: 'Bali Laundry Services', category: 'Cuci & linen', date: '12 Des', due: '26 Des', amount: 38200000, status: 'Due' },
    { id: 'BILL/2026/0450', vendor: 'PLN — listrik', category: 'Utilitas', date: '08 Des', due: '20 Des', amount: 142800000, status: 'Due' },
    { id: 'BILL/2026/0449', vendor: 'PT Aroma Amenities', category: 'Perlengkapan Tata Graha', date: '05 Des', due: '17 Des', amount: 64300000, status: 'Overdue' },
    { id: 'BILL/2026/0448', vendor: 'Mitra Payroll Services', category: 'Honorarium profesional', date: '01 Des', due: '10 Des', amount: 24000000, status: 'Paid' }
  ];
  const PNL_ROWS = [
    { section: true, label: 'Pendapatan' },
    { label: 'Kamar', actual: 12840000000, budget: 13020000000 },
    { label: 'Makanan & minuman', actual: 4210000000, budget: 4080000000 },
    { label: 'Spa', actual: 920000000, budget: 880000000 },
    { label: 'Departemen operasional lain', actual: 450000000, budget: 420000000 },
    { label: 'Total pendapatan', actual: 18420000000, budget: 18400000000, total: true },
    { section: true, label: 'Beban departemen' },
    { label: 'Beban kamar', actual: -2410000000, budget: -2380000000 },
    { label: 'Beban F&B', actual: -2790000000, budget: -2700000000 },
    { label: 'Beban spa', actual: -520000000, budget: -540000000 },
    { label: 'Beban lain', actual: -590000000, budget: -560000000 },
    { label: 'Laba operasi bruto', actual: 12110000000, budget: 12110000000, total: true },
    { label: 'Beban tak terdistribusi', actual: -6840000000, budget: -6720000000 },
    { label: 'EBITDA', actual: 5270000000, budget: 5390000000, total: true }
  ];
  const CLOSE_ITEMS = [
    { name: 'Audit malam dan penjurnalan pendapatan', state: 'done', when: 'Selesai 23.42' },
    { name: 'Rekonsiliasi bank — BCA & Mandiri', state: 'done', when: 'Selesai 09.10' },
    { name: 'Pencocokan laporan OTA', state: 'done', when: 'Selesai 10.05' },
    { name: 'Stock opname — outlet F&B', state: 'open', when: 'Batas 16.00' },
    { name: 'Akrual gaji dan provisi', state: 'open', when: 'Batas 17.00' },
    { name: 'Penyusutan dan beban dibayar di muka', state: 'open', when: 'Batas 18.00' }
  ];
  const BUDGET_ROWS = [
    { label: 'Total pendapatan', actual: 18420000000, budget: 18400000000 },
    { label: 'Pendapatan kamar', actual: 12840000000, budget: 13020000000 },
    { label: 'Pendapatan F&B', actual: 4210000000, budget: 4080000000 },
    { label: 'Biaya gaji', actual: 4680000000, budget: 4620000000 },
    { label: 'Utilitas', actual: 1080000000, budget: 1120000000 },
    { label: 'Penjualan & pemasaran', actual: 520000000, budget: 480000000 }
  ];
  const AGING = [
    { label: 'Lancar', amount: 312000000, max: 312000000, color: 'green' },
    { label: '1–30 hari', amount: 198000000, max: 312000000, color: '' },
    { label: '31–60 hari', amount: 96000000, max: 312000000, color: 'gold' },
    { label: '61–90 hari', amount: 48000000, max: 312000000, color: 'gold' },
    { label: '90+ hari', amount: 30000000, max: 312000000, color: 'red' }
  ];

  if (BOOT.invoices) {
    INVOICES.length = 0;
    INVOICES.push(...BOOT.invoices);
  }
  if (BOOT.bills) {
    BILLS.length = 0;
    BILLS.push(...BOOT.bills);
  }
  if (BOOT.pnlRows) {
    PNL_ROWS.length = 0;
    PNL_ROWS.push(...BOOT.pnlRows);
  }
  if (BOOT.closeItems) {
    CLOSE_ITEMS.length = 0;
    CLOSE_ITEMS.push(...BOOT.closeItems);
  }
  if (BOOT.budgetRows) {
    BUDGET_ROWS.length = 0;
    BUDGET_ROWS.push(...BOOT.budgetRows);
  }
  if (BOOT.aging) {
    AGING.length = 0;
    AGING.push(...BOOT.aging);
  }

  /* Members */
  const MEMBERS = [
    { name: 'Sofia Lindqvist', initials: 'SL', avatar: 'teal', tier: 'Ocean Circle', nights: 24, points: 18420, last: 'Des 2026', value: 148000000 },
    { name: 'Hiroshi Tanaka', initials: 'HT', avatar: 'gold', tier: 'Sagara Reserve', nights: 61, points: 74900, last: 'Des 2026', value: 412000000 },
    { name: 'Claire Dubois', initials: 'CD', avatar: 'rose', tier: 'Island Club', nights: 8, points: 4210, last: 'Agu 2026', value: 32000000 },
    { name: 'Oliver Bennett', initials: 'OB', avatar: 'gold', tier: 'Sagara Reserve', nights: 46, points: 52300, last: 'Okt 2026', value: 356000000 },
    { name: 'Priya Nair', initials: 'PN', avatar: 'teal', tier: 'Ocean Circle', nights: 19, points: 12860, last: 'Sep 2026', value: 96000000 },
    { name: 'Mei Lin', initials: 'ML', avatar: 'teal', tier: 'Ocean Circle', nights: 15, points: 10420, last: 'Feb 2026', value: 81000000 }
  ];
  if (BOOT.members) {
    MEMBERS.length = 0;
    MEMBERS.push(...BOOT.members);
  }

  const CAMPAIGNS = [
    { name: 'Menginap & Bersantap Festif', desc: 'Tarif anggota + 15% F&B · berakhir 20 Des', icon: 'gift', stat: '148 menginap', trend: '+22%' },
    { name: 'Pekan peningkatan Ocean Circle', desc: 'Ditargetkan untuk 2.180 anggota', icon: 'arrow-up-right', stat: '44% dibuka', trend: '+8 poin' },
    { name: 'Undang teman', desc: 'Beri 5.000 poin, dapat 5.000 poin', icon: 'share-2', stat: '38 berhasil', trend: '+12' }
  ];

  if (BOOT.loyaltyCampaigns) {
    CAMPAIGNS.length = 0;
    CAMPAIGNS.push(...BOOT.loyaltyCampaigns);
  }

  /* Direct booking */
  const DIRECT_BOOKINGS = [
    { guest: 'Fatima Al-Zahra', id: 'BK-88241', roomType: 'Pool Villa', dates: '19–23 Des', nights: 4, total: 18200000, status: 'Confirmed' },
    { guest: 'Nguyen Minh', id: 'BK-88238', roomType: 'Deluxe King', dates: '18–22 Des', nights: 4, total: 9800000, status: 'Confirmed' },
    { guest: 'Mei Lin', id: 'BK-88231', roomType: 'Deluxe King', dates: '18–21 Des', nights: 3, total: 7350000, status: 'Checked in' },
    { guest: 'Isabella Rossi', id: 'BK-88226', roomType: 'Ocean Suite', dates: '20–25 Des', nights: 5, total: 15500000, status: 'Confirmed' },
    { guest: 'Hannah Weber', id: 'BK-88219', roomType: 'Deluxe King', dates: '18–20 Des', nights: 2, total: 4900000, status: 'Confirmed' },
    { guest: 'Sofia Lindqvist', id: 'BK-88212', roomType: 'Deluxe King', dates: '18–21 Des', nights: 3, total: 7350000, status: 'Confirmed' },
    { guest: 'Daniel Okafor', id: 'BK-88205', roomType: 'Deluxe Twin', dates: '16–19 Des', nights: 3, total: 4980000, status: 'Checked in' },
    { guest: 'Emma Wilson', id: 'BK-88198', roomType: 'Garden Suite', dates: '17–20 Des', nights: 3, total: 6900000, status: 'Checked in' }
  ];
  const CHANNELS = [
    { name: 'Langsung — situs web & aplikasi', sub: 'Tarif terbaik, tanpa komisi', value: 42, icon: 'globe-2' },
    { name: 'Booking.com', sub: 'Komisi 15%', value: 21, icon: 'building-2' },
    { name: 'Expedia', sub: 'Komisi 18%', value: 14, icon: 'plane' },
    { name: 'Agoda', sub: 'Komisi 16%', value: 11, icon: 'map-pin' },
    { name: 'Grosir & GDS', sub: 'Tarif neto', value: 8, icon: 'network' },
    { name: 'Langsung datang', sub: 'Resepsionis', value: 4, icon: 'footprints' }
  ];
  const RATE_PLANS = [
    { name: 'Sagara Direct — Fleksibel Terbaik', desc: 'Pembatalan gratis 48 jam · sarapan opsional', price: 2450000, tag: 'Paling populer' },
    { name: 'Termasuk Sarapan', desc: 'Sarapan harian untuk dua orang · fleksibel', price: 2735000, tag: '' },
    { name: 'Ocean Escape — 3 malam', desc: 'Hemat 15% · tidak dapat dikembalikan', price: 2082500, tag: 'Hemat 15%' }
  ];

  if (BOOT.directBookings) {
    DIRECT_BOOKINGS.length = 0;
    DIRECT_BOOKINGS.push(...BOOT.directBookings);
  }
  if (BOOT.webChannels) {
    CHANNELS.length = 0;
    CHANNELS.push(...BOOT.webChannels);
  }
  if (BOOT.ratePlans) {
    RATE_PLANS.length = 0;
    RATE_PLANS.push(...BOOT.ratePlans);
  }

  /* ------------------------------------------------------------------------
     State
     ------------------------------------------------------------------------ */
  const state = {
    route: getRoute(),
    dashRange: '7d',
    resFilter: 'all',
    resSearch: '',
    resPage: 1,
    fdTab: 'arriving',
    roomFloor: 2,
    selectedTicket: (BOOT.tickets && BOOT.tickets[0] && BOOT.tickets[0].id) || 'TK-1042',
    ticketFilter: 'all',
    ticketSearch: '',
    financeTab: 'overview',
    drawer: null,       // { type: 'reservation', id } | { type: 'room', number }
    modal: null,        // { type: 'checkin', id } | { type: 'checkout', id, room } | { type: 'new' } | { type: 'room-note' }
    popover: null,      // 'notifications' | 'profile' | 'new'
    launcher: false,
    palette: false,
    paletteQuery: '',
    selectedRoom: null,
    checkInRoom: null,
    toastTimer: null
  };

  /* ------------------------------------------------------------------------
     Small helpers
     ------------------------------------------------------------------------ */
  function requestedRoute() {
    const hash = (window.location.hash || '').replace(/^#\/?/, '');
    return hash.split('?')[0];
  }
  function getRoute() {
    const route = requestedRoute();
    return META[route] ? route : LANDING_ROUTE;
  }
  const numberID = new Intl.NumberFormat('id-ID', { maximumFractionDigits: 2 });
  function fmt(n) { return new Intl.NumberFormat('id-ID').format(n); }
  function rupiah(n) { return 'Rp ' + new Intl.NumberFormat('id-ID').format(n); }
  function rupiahShort(n) {
    const abs = Math.abs(n);
    const sign = n < 0 ? '−' : '';
    if (abs >= 1e9) return `${sign}Rp ${numberID.format(abs / 1e9)} M`;
    if (abs >= 1e6) return `${sign}Rp ${numberID.format(abs / 1e6)} jt`;
    if (abs >= 1e3) return `${sign}Rp ${numberID.format(abs / 1e3)} rb`;
    return `${sign}Rp ${new Intl.NumberFormat('id-ID').format(abs)}`;
  }
  function rupiahKpi(n) {
    const text = rupiahShort(n || 0);
    return text.startsWith('Rp ') ? '<span class="currency">Rp</span>' + text.slice(3) : text;
  }
  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  }
  function personCell(name, meta, initialsText, avatar = 'plum') {
    return `<div class="person"><span class="avatar sm ${avatar}">${escapeHtml(initialsText)}</span><div class="person-copy"><strong>${escapeHtml(name)}</strong>${meta ? `<small>${escapeHtml(meta)}</small>` : ''}</div></div>`;
  }
  function statusChip(status) {
    return `<span class="chip ${STATUS_CLASS[status] || 'neutral'}">${STATUS_LABEL[status] || status}</span>`;
  }
  function tierChip(tier) {
    if (!tier) return '';
    return `<span class="chip ${TIER_CHIP[tier] || 'neutral'}">${tier}</span>`;
  }
  function priorityDot(priority) { return `<span class="priority-dot ${priority}"></span>`; }
  function delta(value, suffix = ' vs last Jum', up = true) {
    return `<span class="kpi-delta ${up ? 'up' : 'down'}"><i data-lucide="arrow-${up ? 'up' : 'down'}-right"></i>${value}</span><span class="kpi-note">${suffix}</span>`;
  }

  function sparkline(values, color = '#714B67') {
    const w = 100, h = 32, pad = 3;
    const min = Math.min(...values), max = Math.max(...values);
    const range = max - min || 1;
    const pts = values.map((v, i) => ({ x: pad + (i * (w - pad * 2)) / (values.length - 1), y: h - pad - ((v - min) / range) * (h - pad * 2) }));
    const line = pts.map((p, i) => `${i ? 'L' : 'M'}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
    const area = `${line} L${(w - pad).toFixed(1)},${h} L${pad},${h} Z`;
    return `<svg class="spark" viewBox="0 0 ${w} ${h}" aria-hidden="true"><path class="spark-fill" d="${area}" fill="${color}"/><path d="${line}" stroke="${color}"/></svg>`;
  }

  function smoothPath(points) {
    let d = '';
    for (let i = 0; i < points.length; i++) {
      const p0 = points[i - 1] || points[i];
      const p1 = points[i];
      const p2 = points[i + 1] || points[i];
      const p3 = points[i + 2] || points[i + 1] || points[i];
      if (i === 0) { d += `M${p1.x.toFixed(1)},${p1.y.toFixed(1)}`; continue; }
      const cp1x = p1.x + (p2.x - p0.x) / 6, cp1y = p1.y + (p2.y - p0.y) / 6;
      const cp2x = p2.x - (p3.x - p1.x) / 6, cp2y = p2.y - (p3.y - p1.y) / 6;
      d += ` C${cp1x.toFixed(1)},${cp1y.toFixed(1)} ${cp2x.toFixed(1)},${cp2y.toFixed(1)} ${p2.x.toFixed(1)},${p2.y.toFixed(1)}`;
    }
    return d;
  }

  function revenueChart(dataset) {
    const W = 720, H = 246, pad = { l: 46, r: 16, t: 16, b: 34 };
    const max = 300;
    const x = i => pad.l + (i * (W - pad.l - pad.r)) / (dataset.labels.length - 1);
    const y = v => pad.t + ((max - v) / max) * (H - pad.t - pad.b);
    const roomPoints = dataset.room.map((v, i) => ({ x: x(i), y: y(v) }));
    const fbPoints = dataset.fb.map((v, i) => ({ x: x(i), y: y(v) }));
    const roomPath = smoothPath(roomPoints);
    const fbPath = smoothPath(fbPoints);
    const areaPath = `${roomPath} L${x(dataset.labels.length - 1).toFixed(1)},${H - pad.b} L${x(0).toFixed(1)},${H - pad.b} Z`;
    const grids = [0, 100, 200, 300].map(v => `<line class="chart-grid" x1="${pad.l}" y1="${y(v).toFixed(1)}" x2="${W - pad.r}" y2="${y(v).toFixed(1)}"/><text class="chart-tip" x="${pad.l - 9}" y="${(y(v) + 3.5).toFixed(1)}" text-anchor="end">${v === 0 ? 'Rp 0' : v + ' jt'}</text>`).join('');
    const xLabels = dataset.labels.map((label, i) => `<text class="chart-label" x="${x(i).toFixed(1)}" y="${H - 11}" text-anchor="middle">${label}</text>`).join('');
    const points = roomPoints.map((p, i) => `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${i === roomPoints.length - 1 ? 4 : 2.6}" fill="#FFFEFC" stroke="#714B67" stroke-width="2"/><circle cx="${fbPoints[i].x.toFixed(1)}" cy="${fbPoints[i].y.toFixed(1)}" r="2.4" fill="#FFFEFC" stroke="#C8A15D" stroke-width="1.8"/>`).join('');
    const last = roomPoints[roomPoints.length - 1];
    const lastFb = fbPoints[fbPoints.length - 1];
    return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Tren pendapatan kamar dan F&amp;B">
      <defs>
        <linearGradient id="revFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#714B67" stop-opacity=".26"/><stop offset="1" stop-color="#714B67" stop-opacity="0"/></linearGradient>
        <linearGradient id="fbFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C8A15D" stop-opacity=".14"/><stop offset="1" stop-color="#C8A15D" stop-opacity="0"/></linearGradient>
      </defs>
      ${grids}
      <path d="${areaPath}" fill="url(#revFill)"/>
      <path d="${fbPath} L${x(dataset.labels.length - 1).toFixed(1)},${H - pad.b} L${x(0).toFixed(1)},${H - pad.b} Z" fill="url(#fbFill)"/>
      <path d="${roomPath}" fill="none" stroke="#714B67" stroke-width="2.6" stroke-linecap="round"/>
      <path d="${fbPath}" fill="none" stroke="#C8A15D" stroke-width="2.1" stroke-linecap="round"/>
      ${points}
      <circle cx="${last.x.toFixed(1)}" cy="${last.y.toFixed(1)}" r="7" fill="#714B67" opacity=".14"/>
      <circle cx="${lastFb.x.toFixed(1)}" cy="${lastFb.y.toFixed(1)}" r="6" fill="#C8A15D" opacity=".15"/>
      ${xLabels}
    </svg>`;
  }

  function donutChart(segments, total, centerValue, centerLabel) {
    const r = 54, circ = 2 * Math.PI * r;
    let offset = 0;
    const arcs = segments.map(seg => {
      const dash = (seg.value / total) * circ;
      const arc = `<circle cx="70" cy="70" r="${r}" fill="none" stroke="${seg.color}" stroke-width="16" stroke-dasharray="${dash.toFixed(2)} ${(circ - dash).toFixed(2)}" stroke-dashoffset="${(-offset).toFixed(2)}" stroke-linecap="butt"/>`;
      offset += dash;
      return arc;
    }).join('');
    return `<div class="donut"><svg viewBox="0 0 140 140" aria-hidden="true"><circle cx="70" cy="70" r="${r}" fill="none" stroke="#F0EAE4" stroke-width="16"/>${arcs}</svg><div class="donut-center"><strong>${centerValue}</strong><span>${centerLabel}</span></div></div>`;
  }

  function barList(items, maxValue) {
    const max = maxValue || Math.max(...items.map(i => i.value), 1);
    return `<div class="bar-list">${items.map(item => `<div class="bar-row"><span class="bar-label">${escapeHtml(item.label)}</span><span class="bar-track"><span class="bar-fill ${item.color || ''}" style="width:${Math.max(2, Math.round((item.value / max) * 100))}%"></span></span><span class="bar-value">${item.display || (item.value + (item.suffix || '%'))}</span></div>`).join('')}</div>`;
  }

  /* ------------------------------------------------------------------------
     Additional report data
     ------------------------------------------------------------------------ */
  const REVENUE_DATA = {
    '7d': {
      labels: ['Jum 12', 'Sab 13', 'Min 14', 'Sen 15', 'Sel 16', 'Rab 17', 'Kam 18'],
      room: [231, 246, 258, 219, 236, 251, 265],
      fb: [68, 74, 81, 62, 70, 78, 84]
    },
    '30d': {
      labels: ['19 Nov', '24 Nov', '29 Nov', '4 Des', '9 Des', '14 Des', '18 Des'],
      room: [214, 227, 239, 233, 246, 256, 265],
      fb: [62, 67, 71, 73, 78, 81, 84]
    }
  };
  const ETAS = ['14:10', '14:30', '15:00', '17:45', '18:20', '19:05'];
  const ROOM_OPTIONS = {
    'Deluxe King': [['211', 'Siap'], ['212', 'Siap'], ['214', 'Siap'], ['216', 'Diperiksa']],
    'Deluxe Twin': [['221', 'Siap'], ['223', 'Siap'], ['226', 'Siap'], ['228', 'Diperiksa']],
    'Garden Suite': [['322', 'Siap'], ['325', 'Siap'], ['330', 'Siap'], ['331', 'Diperiksa']],
    'Ocean Suite': [['408', 'Siap'], ['410', 'Siap'], ['411', 'Siap'], ['414', 'Diperiksa']],
    'Pool Villa': [['501', 'Siap'], ['502', 'Siap'], ['503', 'Siap'], ['505', 'Diperiksa']]
  };
  const RES_FILTERS = [
    { key: 'all', label: 'Semua' },
    { key: 'arriving', label: 'Kedatangan' },
    { key: 'inhouse', label: 'Menginap' },
    { key: 'dueout', label: 'Keberangkatan' },
    { key: 'confirmed', label: 'Dikonfirmasi' },
    { key: 'cancelled', label: 'Dibatalkan' }
  ];
  const REPORT_CARDS = [
    { name: 'Laporan Pendapatan Harian', desc: 'Pendapatan kamar, F&B, spa, dan lainnya dengan rekonsiliasi audit malam dan pencocokan buku besar.', icon: 'receipt-text', tone: 'teal', schedule: 'Harian · 06.00', tag: 'Terjadwal' },
    { name: 'Laba Rugi Departemen USALI', desc: 'Laba per departemen operasional, beban tak terdistribusi, dan jembatan GOP bulan ini.', icon: 'landmark', tone: '', schedule: 'Bulanan · tgl 1', tag: 'Terjadwal' },
    { name: 'Tingkat Hunian & Laju Pemesanan', desc: 'Tingkat hunian terpesan dibanding tahun lalu dan anggaran, dengan pesanan masuk menurut tanggal menginap.', icon: 'chart-no-axes-combined', tone: 'gold', schedule: 'Harian · 07.00', tag: 'Terjadwal' },
    { name: 'Rekonsiliasi OTA', desc: 'Pencocokan laporan, selisih komisi, dan reservasi belum cocok per kanal.', icon: 'globe-2', tone: 'teal', schedule: 'Mingguan · Sen', tag: 'Terjadwal' },
    { name: 'Kontribusi Loyalitas', desc: 'Pendapatan anggota, perpindahan tingkat, kewajiban poin, dan hasil kampanye.', icon: 'crown', tone: 'gold', schedule: 'Bulanan · tgl 3', tag: 'Terjadwal' },
    { name: 'Selisih Stok', desc: 'Kuantitas tercatat dibanding hasil hitung, item bernilai tinggi, dan pemakaian outlet.', icon: 'package-open', tone: '', schedule: 'Mingguan · Jum', tag: 'Terjadwal' },
    { name: 'Produktivitas Tenaga Kerja', desc: 'Jam dan biaya per kamar terisi menurut departemen, lembur, dan kekurangan cakupan.', icon: 'users-round', tone: 'teal', schedule: 'Mingguan · Sen', tag: 'Terjadwal' },
    { name: 'Kepuasan Tamu', desc: 'CSAT Pusat Bantuan, waktu respons, dan keluhan berulang per kamar atau outlet.', icon: 'smile-plus', tone: 'gold', schedule: 'Mingguan · Sen', tag: 'Terjadwal' },
    { name: 'Paket Direksi', desc: 'Ringkasan eksekutif dengan KPI, laporan keuangan, belanja modal, dan proyeksi bergulir.', icon: 'briefcase-business', tone: '', schedule: 'Bulanan · tgl 5', tag: 'Terjadwal' }
  ];

  if (BOOT.reportDefinitions) {
    REPORT_CARDS.length = 0;
    REPORT_CARDS.push(...BOOT.reportDefinitions);
  }

  /* ------------------------------------------------------------------------
     Chrome, navigation and toasts
     ------------------------------------------------------------------------ */
  function createIcons() {
    if (window.lucide && typeof window.lucide.createIcons === 'function') window.lucide.createIcons();
  }

  function toast(message, type = '') {
    const root = document.getElementById('toast-root');
    if (!root) return;
    const el = document.createElement('div');
    el.className = `toast ${type}`;
    const icon = type === 'success' ? 'check-circle-2' : type === 'error' ? 'triangle-alert' : 'info';
    el.innerHTML = `<i data-lucide="${icon}"></i><span>${escapeHtml(message)}</span>`;
    root.appendChild(el);
    createIcons();
    window.setTimeout(() => { el.style.opacity = '0'; el.style.transform = 'translateY(6px)'; el.style.transition = 'all .22s'; }, 2800);
    window.setTimeout(() => el.remove(), 3150);
  }

  async function maiAction(path, params = {}) {
    let response;
    try {
      response = await window.fetch(path, {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ jsonrpc: '2.0', method: 'call', params: params || {}, id: Date.now() })
      });
    } catch (error) {
      throw new Error('Tidak dapat menghubungi server Odoo.');
    }
    let payload;
    try { payload = await response.json(); } catch (error) { throw new Error('Respons server tidak valid.'); }
    if (payload && payload.error) {
      const detail = payload.error.data && (payload.error.data.message || payload.error.data.debug);
      throw new Error(detail || payload.error.message || 'Permintaan gagal.');
    }
    if (!response.ok) throw new Error('Permintaan gagal (HTTP ' + response.status + ').');
    return payload.result;
  }

  function reportActionError(error) {
    const message = (error && error.message ? error.message : 'Permintaan gagal.') || 'Permintaan gagal.';
    toast(message, 'error');
  }

  function reloadWithToast(message, type = 'success') {
    try { window.sessionStorage.setItem('mai_hms_pending_toast', JSON.stringify({ message, type })); } catch (error) {}
    window.location.reload();
  }

  function currentUserName() {
    return (BOOT.user && BOOT.user.name) || 'Staf';
  }

  function currentUserInitials() {
    return (BOOT.user && BOOT.user.initials) || initials(currentUserName());
  }

  function currentUserRoleLabel() {
    return (BOOT.user && BOOT.user.roleLabel) || 'Staf';
  }

  function renderNav() {
    const nav = document.getElementById('nav');
    if (!nav) return;
    nav.innerHTML = NAV.map(group => {
      const items = group.items.filter(item => canAccessRoute(item.route));
      if (!items.length) return '';
      return `
      <div class="nav-group">
        <div class="nav-label">${group.label}</div>
        ${items.map(item => `
          <a class="nav-item ${state.route === item.route ? 'active' : ''}" href="#/${item.route}" aria-current="${state.route === item.route ? 'page' : 'false'}">
            <i data-lucide="${item.icon}"></i><span>${item.label}</span>
          </a>`).join('')}
      </div>`;
    }).join('');
    createIcons();
  }

  function updateChrome() {
    const meta = META[state.route];
    const crumb = document.getElementById('crumb-current');
    if (crumb) crumb.textContent = meta.label;
    const avatar = document.getElementById('topbar-avatar');
    const name = document.getElementById('topbar-user-name');
    const role = document.getElementById('topbar-user-role');
    if (avatar) avatar.textContent = currentUserInitials();
    if (name) name.textContent = currentUserName();
    if (role) role.textContent = currentUserRoleLabel();
    document.title = `${meta.label} · M-AI HMS — Odoo 18`;
  }

  function closeSidebar() { document.body.classList.remove('sidebar-open'); }

  function refreshView() {
    if (state.route === 'frontdesk') {
      state.selectedTicket = state.selectedTicket || 'TK-1042';
    }
    renderNav();
    updateChrome();
    const view = document.getElementById('view');
    view.innerHTML = VIEW_RENDERERS[state.route] ? VIEW_RENDERERS[state.route]() : `<div class="empty-state"><strong>Layar ini sedang disiapkan.</strong></div>`;
    createIcons();
  }

  function closeOverlays() {
    state.drawer = null;
    state.modal = null;
    state.popover = null;
    state.launcher = false;
    state.palette = false;
    state.selectedRoom = null;
    state.checkInRoom = null;
  }

  function navigate(route) {
    closeOverlays();
    closeSidebar();
    if (!canAccessRoute(route)) route = LANDING_ROUTE;
    if (getRoute() === route) {
      refreshView();
      renderOverlays();
    } else {
      window.location.hash = `#/${route}`;
    }
  }

  function openDrawer(type, id) {
    closeOverlays();
    state.drawer = { type, id };
    renderOverlays();
  }
  function openModal(modal) {
    closeOverlays();
    state.modal = modal;
    renderOverlays();
  }
  function openPopover(name) {
    closeOverlays();
    state.popover = name;
    renderOverlays();
  }

  /* ------------------------------------------------------------------------
     Shared view pieces
     ------------------------------------------------------------------------ */
  function pageHead(extraActions = '') {
    const meta = META[state.route];
    return `
      <div class="page-head">
        <div>
          <div class="eyebrow">Sagara Nusantara · ${TODAY}</div>
          <h1>${meta.title}</h1>
          <p class="page-sub">${meta.sub}</p>
        </div>
        <div class="head-actions">
          <span class="date-chip"><i data-lucide="calendar-days"></i>${TODAY_SHORT}</span>
          ${extraActions}
        </div>
      </div>`;
  }

  function kpi(label, icon, iconTone, value, deltaHtml = '', spark = null) {
    return `
      <div class="kpi-card">
        <div class="kpi-top">
          <span class="kpi-label"><span class="kpi-icon ${iconTone || ''}"><i data-lucide="${icon}"></i></span>${label}</span>
          <button class="kpi-more" type="button" data-action="kpi-info" aria-label="Lebih lanjut tentang ${escapeHtml(label)}"><i data-lucide="more-horizontal"></i></button>
        </div>
        <div class="kpi-value">${value}</div>
        <div class="kpi-bottom"><div class="kpi-bottom-copy">${deltaHtml}</div>${spark || ''}</div>
      </div>`;
  }

  function kpiDelta(value, note, up = true) {
    return `<span class="kpi-delta ${up ? 'up' : 'down'}"><i data-lucide="arrow-${up ? 'up' : 'down'}-right"></i>${value}</span><span class="kpi-note">${note}</span>`;
  }

  function briefHead(icon, title, sub) {
    return `<div class="card-head"><div><div class="card-title"><i data-lucide="${icon}"></i>${title}</div><div class="card-sub">${sub}</div></div>`;
  }

  /* ------------------------------------------------------------------------
     Command Centre
     ------------------------------------------------------------------------ */
  function viewCommand() {
    const dataset = REVENUE_DATA[state.dashRange];
    const waitingArrivals = RESERVATIONS.filter(r => r.status === 'arriving');
    const openTickets = TICKETS.filter(t => t.status !== 'resolved').sort((a, b) => (a.slaState === 'late' ? -1 : 1) - (b.slaState === 'late' ? -1 : 1));
    const ooo = RACK_COUNTS.ooo;
    const total = ROOMS.length;
    const occupancyPct = total ? Math.round(RACK_COUNTS.occupied / total * 100) : 0;
    const dueoutCount = RESERVATIONS.filter(r => r.status === 'dueout').length;
    const arrivalCount = RESERVATIONS.filter(r => r.status === 'arriving').length;
    const inHouseGuests = RESERVATIONS
      .filter(r => ['inhouse', 'dueout'].includes(r.status))
      .reduce((sum, r) => sum + (r.adults || 0) + (r.children || 0), 0);
    const activeRooms = RESERVATIONS.filter(r => ['arriving', 'inhouse', 'dueout'].includes(r.status));
    const adr = activeRooms.length
      ? activeRooms.reduce((sum, r) => sum + (r.nights ? r.total / r.nights : 0), 0) / activeRooms.length
      : 0;
    const revpar = adr * (total ? RACK_COUNTS.occupied / total : 0);
    const directRevenue = activeRooms.filter(r => r.source === 'Direct' || r.source === 'Website').reduce((sum, r) => sum + r.total, 0);
    const activeRevenue = activeRooms.reduce((sum, r) => sum + r.total, 0);
    const directShare = activeRevenue ? Math.round(directRevenue / activeRevenue * 100) : 0;
    const adrLabel = '<span class="currency">Rp</span>' + (adr / 1e6).toFixed(2).replace('.', ',') + ' jt';
    const revparLabel = '<span class="currency">Rp</span>' + (revpar / 1e6).toFixed(2).replace('.', ',') + ' jt';

    return `
      <div class="page-head">
        <div>
          <div class="eyebrow">${TODAY} · ${BOOT.nowTimeLabel || '13:40 WITA'}</div>
          <h1>Selamat siang, Ayu.</h1>
          <p class="page-sub">Berikut kondisi Sagara Nusantara hari ini — dan hal-hal yang perlu dibantu sebelum malam.</p>
        </div>
        <div class="head-actions">
          <span class="date-chip"><i data-lucide="calendar-days"></i>${TODAY_SHORT}</span>
          <button class="btn btn-ghost" type="button" data-action="download-brief"><i data-lucide="download"></i>Ringkasan harian</button>
          <button class="btn btn-primary" type="button" data-action="new-reservation"><i data-lucide="plus"></i>Reservasi baru</button>
        </div>
      </div>

      <div class="brief-banner">
        <span class="brief-icon"><i data-lucide="sun"></i></span>
        <div class="brief-copy">
          <strong>Malam ini diperkirakan terisi ${Math.round(RACK_COUNTS.occupied / total * 100)}%.</strong>
          <span>${waitingArrivals.length} kedatangan masih menunggu check-in, ${dueoutCount} keberangkatan akan check-out, dan ${ooo} kamar dalam perbaikan.</span>
        </div>
        <div class="brief-meta">
          <span><span class="v">${waitingArrivals.length}</span> kedatangan menunggu</span>
          <span><span class="v">${ooo}</span> kamar dalam perbaikan</span>
          <a class="btn btn-sm" href="#/frontdesk">Buka resepsionis <i data-lucide="arrow-right"></i></a>
        </div>
      </div>

      <div class="stat-grid" style="margin-top:18px">
        ${kpi('Tingkat hunian hari ini', 'bed-double', '', `${occupancyPct}<span class="unit">%</span>`, kpiDelta('4,2 poin', 'dibanding Jumat lalu'), sparkline([72, 77, 80, 78, 84, 87, 90], '#714B67'))}
        ${kpi('ADR', 'badge-dollar-sign', 'teal', adrLabel, kpiDelta('6,1%', 'dibanding Jumat lalu'), sparkline([2.18, 2.21, 2.28, 2.25, 2.36, 2.41, 2.45], '#2E7D78'))}
        ${kpi('RevPAR', 'chart-line', 'gold', revparLabel, kpiDelta('8,8%', 'dibanding Jumat lalu'), sparkline([1.85, 1.9, 1.96, 1.99, 2.08, 2.14, 2.21], '#C8A15D'))}
        ${kpi('Porsi pendapatan langsung', 'compass', 'green', `${directShare}<span class="unit">%</span>`, kpiDelta('3,8 poin', 'dibanding Jumat lalu'), sparkline([31, 34, 33, 36, 38, 40, 42], '#2E7D78'))}
      </div>

      <div class="grid-12">
        <section class="card col-8">
          <div class="card-head">
            <div>
              <div class="card-title"><i data-lucide="trending-up"></i>Kinerja pendapatan</div>
              <div class="card-sub">Pendapatan kamar &amp; F&amp;B · jutaan Rp · ${state.dashRange === '7d' ? '7 hari terakhir' : '30 hari terakhir'}</div>
            </div>
            <div class="segmented" role="group" aria-label="Rentang grafik pendapatan">
              <button type="button" data-action="dash-range" data-range="7d" class="${state.dashRange === '7d' ? 'active' : ''}">7 hari</button>
              <button type="button" data-action="dash-range" data-range="30d" class="${state.dashRange === '30d' ? 'active' : ''}">30 hari</button>
            </div>
          </div>
          <div class="card-body">
            <div class="chart-wrap">${revenueChart(dataset)}</div>
            <div class="chart-legend" style="margin-top:8px">
              <span class="legend-item"><span class="legend-dot" style="background:#714B67"></span>Pendapatan kamar</span>
              <span class="legend-item"><span class="legend-dot" style="background:#C8A15D"></span>Pendapatan F&amp;B</span>
              <span style="margin-left:auto">Hari ini: <strong style="color:var(--ink)">Rp 265 jt</strong> kamar · <strong style="color:var(--ink)">Rp 84 jt</strong> F&amp;B</span>
            </div>
          </div>
        </section>

        <section class="card col-4">
          <div class="card-head">
            <div>
              <div class="card-title"><i data-lucide="chart-pie"></i>Tingkat hunian &amp; status kamar</div>
              <div class="card-sub">${RACK_COUNTS.occupied} dari ${total} kamar terisi saat ini</div>
            </div>
            <a class="btn btn-quiet btn-sm" href="#/frontdesk">Papan Kamar <i data-lucide="arrow-up-right"></i></a>
          </div>
          <div class="card-body">
            <div class="donut-wrap">
              ${donutChart([
                { value: RACK_COUNTS.occupied, color: '#714B67' },
                { value: RACK_COUNTS.clean, color: '#2E7D78' },
                { value: RACK_COUNTS.dirty, color: '#C8A15D' },
                { value: RACK_COUNTS.ooo, color: '#B33E38' }
              ], total, `${occupancyPct}%`, 'Terisi')}
              <div class="ring-legend">
                <div class="row"><span class="dot" style="background:#714B67"></span>Terisi <span class="n">${RACK_COUNTS.occupied}</span></div>
                <div class="row"><span class="dot" style="background:#2E7D78"></span>Siap &amp; kosong <span class="n">${RACK_COUNTS.clean}</span></div>
                <div class="row"><span class="dot" style="background:#C8A15D"></span>Kotor &amp; kosong <span class="n">${RACK_COUNTS.dirty}</span></div>
                <div class="row"><span class="dot" style="background:#B33E38"></span>Dalam perbaikan <span class="n">${RACK_COUNTS.ooo}</span></div>
              </div>
            </div>
            <div class="mini-metrics" style="margin-top:18px">
              <div class="mini-metric"><div class="v">${inHouseGuests}</div><div class="l">Tamu menginap</div></div>
              <div class="mini-metric"><div class="v">${arrivalCount}</div><div class="l">Kedatangan hari ini</div></div>
              <div class="mini-metric"><div class="v">${dueoutCount}</div><div class="l">Keberangkatan hari ini</div></div>
            </div>
          </div>
        </section>
      </div>

      <div class="grid-12">
        <section class="card col-5">
          <div class="card-head">
            <div>
              <div class="card-title"><i data-lucide="concierge-bell"></i>Kedatangan yang belum check-in</div>
              <div class="card-sub">${waitingArrivals.length} dari ${arrivalCount} kedatangan yang diharapkan</div>
            </div>
            <a class="btn btn-quiet btn-sm" href="#/frontdesk">Buka antrean <i data-lucide="arrow-right"></i></a>
          </div>
          <div class="dash-list" style="margin-top:8px">
            ${waitingArrivals.slice(0, 5).map((r, i) => `
              <div class="item">
                <span class="avatar sm ${r.avatar}">${r.initials}</span>
                <div class="meta">
                  <div class="item-name">${r.guest} ${r.vip ? '<span class="chip vip no-dot" style="margin-left:4px;padding:1px 5px;font-size:9px">VIP</span>' : ''}</div>
                  <div class="item-sub">${r.roomType} · ${r.nights} malam · kamar ${r.room}</div>
                </div>
                <div style="text-align:right"><div class="item-value">${ETAS[i] || '19:30'}</div><div class="item-sub">ETA</div></div>
              </div>`).join('')}
          </div>
          <div class="card-foot"><span>Puncak kedatangan <strong style="color:var(--ink)">14:00–16:00</strong></span><span class="chip arriving">${RACK_COUNTS.clean} kamar siap sekarang</span></div>
        </section>

        <section class="card col-4">
          <div class="card-head">
            <div>
              <div class="card-title"><i data-lucide="headphones"></i>Ringkasan Pusat Bantuan</div>
              <div class="card-sub">${openTickets.length} permintaan terbuka · respons pertama 96%</div>
            </div>
            <a class="btn btn-quiet btn-sm" href="#/helpdesk">Semua tiket <i data-lucide="arrow-right"></i></a>
          </div>
          <div style="margin-top:8px">
            ${openTickets.slice(0, 4).map(t => `
              <div class="sla-item">
                <span class="sla-rail ${t.priority}"></span>
                <div class="sla-copy">
                  <div class="sla-top"><span class="item-name">${t.title}</span><span class="sla-timer ${t.slaState === 'late' ? 'late' : t.slaState === 'ok' ? 'ok' : ''}">${t.sla}</span></div>
                  <div class="item-sub">${t.guest} · Kamar ${t.room} · ${t.category}</div>
                </div>
              </div>`).join('')}
          </div>
          <div class="card-foot"><span>CSAT hari ini <strong style="color:var(--ink)">4,8 / 5</strong></span><span class="chip inhouse">Semua tim terisi</span></div>
        </section>

        <section class="card col-3">
          <div class="card-head">
            <div>
              <div class="card-title"><i data-lucide="pie-chart"></i>Sumber pemesanan</div>
              <div class="card-sub">Malam kamar · hari ini</div>
            </div>
          </div>
          <div class="card-body">
            ${barList([
              { label: 'Langsung', value: 42, color: 'teal' },
              { label: 'Booking.com', value: 21, color: '' },
              { label: 'Expedia', value: 14, color: 'gold' },
              { label: 'Grosir', value: 8, color: 'gold' }
            ], 42)}
            <div style="margin-top:16px;padding-top:13px;border-top:1px solid var(--line-soft);display:flex;align-items:center;justify-content:space-between;gap:8px">
              <div><div class="item-sub">Pendapatan langsung hari ini</div><div class="item-value" style="font-size:14px;margin-top:2px">Rp 111,2 jt</div></div>
              <a class="btn btn-ghost btn-sm" href="#/booking">Situs Web <i data-lucide="arrow-up-right"></i></a>
            </div>
          </div>
        </section>
      </div>`;
  }

  /* ------------------------------------------------------------------------
     Reservations
     ------------------------------------------------------------------------ */
  function filteredReservations() {
    const query = state.resSearch.trim().toLowerCase();
    return RESERVATIONS.filter(r => {
      if (state.resFilter !== 'all' && r.status !== state.resFilter) return false;
      if (!query) return true;
      return [r.id, r.guest, r.room, r.roomType, r.source, r.country].some(value => String(value).toLowerCase().includes(query));
    });
  }

  function pageButtons(current, pages) {
    let out = '';
    for (let i = 1; i <= pages; i++) out += `<button type="button" data-action="res-page" data-page="${i}" class="${i === current ? 'active' : ''}" aria-label="Halaman ${i}">${i}</button>`;
    return out;
  }

  function reservationRegion() {
    const all = filteredReservations();
    const pageSize = 8;
    const pages = Math.max(1, Math.ceil(all.length / pageSize));
    if (state.resPage > pages) state.resPage = pages;
    if (state.resPage < 1) state.resPage = 1;
    const start = (state.resPage - 1) * pageSize;
    const rows = all.slice(start, start + pageSize);
    if (!rows.length) {
      return `<div class="empty-state"><i data-lucide="search-x"></i><strong>Tidak ada reservasi yang cocok</strong><span class="small">Coba nama tamu, nomor reservasi, kamar, atau kanal.</span></div>`;
    }
    return `
      <div class="table-wrap">
        <table class="data">
          <thead>
            <tr>
              <th>Tamu</th>
              <th>Reservasi</th>
              <th>Menginap</th>
              <th>Kamar</th>
              <th>Sumber</th>
              <th class="num">Saldo</th>
              <th>Status</th>
              <th aria-label="Buka"></th>
            </tr>
          </thead>
          <tbody>
            ${rows.map(r => `
              <tr class="clickable" data-action="open-reservation" data-id="${r.id}" tabindex="0">
                <td>
                  <div class="person">
                    <span class="avatar sm ${r.avatar}">${r.initials}</span>
                    <div class="person-copy"><strong>${escapeHtml(r.guest)} ${r.vip ? '<span class="chip vip no-dot" style="margin-left:4px;padding:0 5px;font-size:8.5px;vertical-align:1px">VIP</span>' : ''}</strong><small>${escapeHtml(r.country)}</small></div>
                  </div>
                </td>
                <td><strong class="strong">${r.id}</strong><span class="sub">${r.nights} malam · ${r.adults + r.children} tamu</span></td>
                <td>${r.checkIn} – ${r.checkOut}<span class="sub">2026</span></td>
                <td><strong class="strong">${r.room}</strong><span class="sub">${r.roomType}</span></td>
                <td>${escapeHtml(SOURCE_LABEL[r.source] || r.source)}</td>
                <td class="num">${r.status === 'cancelled' ? '<span class="muted">—</span>' : r.balance === 0 ? '<span style="color:var(--green);font-weight:600">Lunas</span>' : rupiahShort(r.balance)}</td>
                <td>${statusChip(r.status)}</td>
                <td><span class="row-arrow"><i data-lucide="chevron-right"></i></span></td>
              </tr>`).join('')}
          </tbody>
        </table>
      </div>
      <div class="pagination">
        <span>Menampilkan ${start + 1}–${Math.min(start + pageSize, all.length)} dari ${all.length} reservasi${state.resFilter !== 'all' || state.resSearch ? ' (difilter)' : ''}</span>
        <div class="pager">
          <button type="button" data-action="res-page" data-page="${state.resPage - 1}" ${state.resPage === 1 ? 'disabled' : ''} aria-label="Halaman sebelumnya"><i data-lucide="chevron-left" style="width:13px;height:13px"></i></button>
          ${pageButtons(state.resPage, pages)}
          <button type="button" data-action="res-page" data-page="${state.resPage + 1}" ${state.resPage === pages ? 'disabled' : ''} aria-label="Halaman berikutnya"><i data-lucide="chevron-right" style="width:13px;height:13px"></i></button>
        </div>
      </div>`;
  }

  function viewReservations() {
    const counts = RESERVATIONS.reduce((acc, r) => { acc.all++; acc[r.status] = (acc[r.status] || 0) + 1; return acc; }, { all: 0 });
    return `
      ${pageHead(`
        <button class="btn btn-ghost" type="button" data-action="export-reservations"><i data-lucide="download"></i>Ekspor</button>
        <button class="btn btn-primary" type="button" data-action="new-reservation"><i data-lucide="plus"></i>Reservasi baru</button>
      `)}
      <div class="tabs" role="tablist" aria-label="Status reservasi">
        ${RES_FILTERS.map(f => `<button class="tab ${state.resFilter === f.key ? 'active' : ''}" type="button" role="tab" aria-selected="${state.resFilter === f.key}" data-action="res-filter" data-filter="${f.key}">${f.label}<span class="count">${counts[f.key] || 0}</span></button>`).join('')}
      </div>
      <div class="toolbar">
        <label class="search-input">
          <i data-lucide="search"></i>
          <input id="res-search" type="search" placeholder="Cari tamu, reservasi, kamar, atau kanal" value="${escapeHtml(state.resSearch)}" autocomplete="off" aria-label="Cari reservasi">
        </label>
        <span class="spacer"></span>
        <select class="select" aria-label="Rentang tanggal menginap">
          <option>Semua tanggal menginap</option>
          <option>Kedatangan hari ini</option>
          <option>7 hari ke depan</option>
          <option>30 hari ke depan</option>
        </select>
        <button class="btn btn-ghost" type="button" data-action="advanced-filters"><i data-lucide="sliders-horizontal"></i>Filter</button>
      </div>
      <section class="card" id="reservation-region">${reservationRegion()}</section>
      <p class="tiny muted" style="margin-top:12px">Tampilan daftar Odoo 18 · ${RESERVATIONS.length} catatan · data dari Odoo</p>`;
  }

  function updateReservationRegion() {
    const region = document.getElementById('reservation-region');
    if (!region) return;
    region.innerHTML = reservationRegion();
    createIcons();
  }

  /* ------------------------------------------------------------------------
     Front Desk
     ------------------------------------------------------------------------ */
  const QUEUE_TABS = [
    { key: 'arriving', label: 'Kedatangan' },
    { key: 'dueout', label: 'Keberangkatan' },
    { key: 'inhouse', label: 'Menginap' }
  ];

  function queueTime(r, index) {
    if (state.fdTab === 'arriving') return `ETA ${ETAS[index] || '19:30'}`;
    if (state.fdTab === 'dueout') return 'Akan check-out 12.00';
    return `Berangkat ${r.checkOut}`;
  }

  function viewFrontdesk() {
    const counts = { arriving: 0, dueout: 0, inhouse: 0 };
    RESERVATIONS.forEach(r => { if (counts[r.status] !== undefined) counts[r.status]++; });
    const items = RESERVATIONS.filter(r => r.status === state.fdTab);
    const floorRooms = ROOMS.filter(r => r.floor === state.roomFloor);
    const floorOccupied = floorRooms.filter(r => r.status === 'occupied').length;
    const totalRooms = ROOMS.length;

    return `
      ${pageHead(`
        <button class="btn btn-ghost" type="button" data-action="toast" data-message="PDF papan kamar masuk antrean — periksa folder Unduhan."><i data-lucide="printer"></i>Cetak papan kamar</button>
        <button class="btn btn-primary" type="button" data-action="new-reservation"><i data-lucide="user-plus"></i>Check-in langsung datang</button>
      `)}

      <div class="frontdesk-grid">
        <section class="card queue-card">
          <div class="card-head">
            <div>
              <div class="card-title"><i data-lucide="concierge-bell"></i>Antrean hari ini</div>
              <div class="card-sub">Tampilan langsung · ${TODAY}</div>
            </div>
            <span class="chip arriving no-dot">${counts.arriving + counts.dueout} pergerakan</span>
          </div>
          <div style="padding: 12px 16px 0">
            <div class="segmented" style="width:100%;justify-content:space-between" role="tablist" aria-label="Antrean resepsionis">
              ${QUEUE_TABS.map(tab => `<button type="button" role="tab" aria-selected="${state.fdTab === tab.key}" data-action="fd-tab" data-tab="${tab.key}" class="${state.fdTab === tab.key ? 'active' : ''}" style="flex:1">${tab.label} <span style="opacity:.65;font-weight:500">${counts[tab.key]}</span></button>`).join('')}
            </div>
          </div>
          <div class="queue-body" style="margin-top:10px">
            ${items.length ? items.map((r, i) => {
              const action = r.status === 'arriving'
                ? `<button class="btn btn-primary btn-sm" type="button" data-action="checkin" data-id="${r.id}"><i data-lucide="log-in"></i>Check-in</button>`
                : r.status === 'dueout'
                  ? `<button class="btn btn-gold btn-sm" type="button" data-action="checkout" data-id="${r.id}"><i data-lucide="log-out"></i>Check-out</button>`
                  : `<button class="btn btn-ghost btn-sm" type="button" data-action="open-reservation" data-id="${r.id}"><i data-lucide="eye"></i>Buka menginap</button>`;
              const tierLabel = r.tier === 'Sagara Reserve' ? 'RESERVE' : r.tier === 'Ocean Circle' ? 'OCEAN' : 'ISLAND';
              return `
              <div class="queue-item">
                <span class="queue-flag ${r.vip ? 'vip' : ''}"></span>
                <div class="queue-main">
                  <div class="queue-line">
                    <span class="queue-name">${escapeHtml(r.guest)} <span class="tier">${tierLabel}</span></span>
                    <span class="queue-time">${queueTime(r, i)}</span>
                  </div>
                  <div class="queue-meta">Kamar ${r.room} · ${r.roomType} · ${r.nights} malam</div>
                  <div class="queue-actions">
                    ${action}
                    ${r.status !== 'inhouse' ? `<button class="btn btn-ghost btn-sm" type="button" data-action="open-reservation" data-id="${r.id}">Rincian</button>` : ''}
                  </div>
                </div>
              </div>`;
            }).join('') : `<div class="empty-state"><i data-lucide="coffee"></i><strong>Antrean ini sudah beres</strong><span class="small">Tidak ada yang menunggu di tab ini saat ini.</span></div>`}
          </div>
          <div class="card-foot"><span>Shift resepsionis <strong style="color:var(--ink)">${escapeHtml(currentUserName())} · pagi</strong></span><span class="chip low">Sesuai jalur</span></div>
        </section>

        <section class="card room-rack-card">
          <div class="rack-head">
            <div>
              <div class="card-title"><i data-lucide="grid-3x3"></i>Papan Kamar</div>
              <div class="card-sub">Lantai ${state.roomFloor} · ${floorOccupied} terisi dari ${floorRooms.length} kamar · klik kamar untuk bertindak</div>
            </div>
            <div class="rack-legend">
              <span><span class="rack-dot" style="background:#714B67"></span>Terisi</span>
              <span><span class="rack-dot" style="background:#2E7D78"></span>Siap</span>
              <span><span class="rack-dot" style="background:#C8A15D"></span>Kotor</span>
              <span><span class="rack-dot" style="background:#B33E38"></span>Perbaikan</span>
            </div>
          </div>
          <div class="floor-tabs" role="tablist" aria-label="Lantai">
            ${[1,2,3,4,5].map(floor => {
              const fr = ROOMS.filter(r => r.floor === floor);
              return `<button type="button" role="tab" aria-selected="${state.roomFloor === floor}" class="floor-tab ${state.roomFloor === floor ? 'active' : ''}" data-action="floor" data-floor="${floor}">Lantai ${floor}<small>${fr.filter(r => r.status === 'occupied').length}/${fr.length}</small></button>`;
            }).join('')}
          </div>
          <div class="room-grid">
            ${floorRooms.map(room => {
              const typeInfo = ROOM_TYPE_BEDS[room.roomType] || { icon: 'bed' };
              const stateCopy = room.status === 'occupied' ? `Berangkat ${room.checkout}` : room.status === 'clean' ? 'Siap dijual' : room.status === 'dirty' ? 'Menunggu dibersihkan' : room.reason;
              const guestCopy = room.status === 'occupied' ? room.guest : room.status === 'clean' ? 'Kosong' : room.status === 'dirty' ? 'Kosong' : 'Dalam perbaikan';
              return `
              <button class="room-tile ${room.status}" type="button" data-action="room" data-room="${room.number}" aria-label="Kamar ${room.number}, ${room.status === 'occupied' ? 'terisi' : room.status === 'clean' ? 'siap' : room.status === 'dirty' ? 'kotor' : 'dalam perbaikan'}, ${guestCopy}">
                <span class="room-top"><span class="room-no">${room.number}</span><span class="room-type-icon"><i data-lucide="${typeInfo.icon}"></i></span></span>
                <span class="room-guest">${escapeHtml(guestCopy)}</span>
                <span class="room-state">${escapeHtml(stateCopy)}</span>
              </button>`;
            }).join('')}
          </div>
          <div class="card-foot">
            <span>Tata Graha sedang menyiapkan <strong style="color:var(--ink)">5 kamar</strong> sebelum gelombang kedatangan pukul 15.00.</span>
            <a class="text-link" href="#/housekeeping">Buka papan Tata Graha <i data-lucide="arrow-right"></i></a>
          </div>
        </section>
      </div>

      <p class="tiny muted" style="margin-top:14px">Tampilan daftar Odoo 18 tersedia bagi tim resepsionis yang lebih suka tabel. Papan Kamar adalah aksi klien kustom M-AI HMS.</p>`;
  }

  /* ------------------------------------------------------------------------
     Housekeeping
     ------------------------------------------------------------------------ */
  function attendant(name) {
    return HK_STAFF.find(s => s.name === name) || { initials: initials(name), avatar: 'plum' };
  }

  function viewHousekeeping() {
    const columns = [
      { key: 'todo', label: 'Perlu dibersihkan' },
      { key: 'progress', label: 'Sedang dikerjakan' },
      { key: 'inspect', label: 'Menunggu inspeksi' },
      { key: 'ready', label: 'Siap' }
    ];
    const totalRooms = ROOMS.length;
    const readyRooms = RACK_COUNTS.clean;
    const activeStaff = HK_STAFF.filter(staff => staff.active).length;
    const inProgress = HK_TASKS.filter(task => task.state === 'progress').length;
    const waitingInspection = HK_TASKS.filter(task => task.state === 'inspect').length;
    const cleanDurations = HK_TASKS.filter(task => task.durationMinutes > 0).map(task => task.durationMinutes);
    const avgClean = cleanDurations.length ? Math.round(cleanDurations.reduce((a, b) => a + b, 0) / cleanDurations.length) : 0;
    const quality = BOOT.hkQuality || { total: 0, passed: 0, repass: 0, averageMinutes: 0, passRate: 0 };
    const linen = BOOT.hkLinen || [];
    const lowLinen = linen.filter(item => item.value < 70).length;
    return `
      ${pageHead(`
        <button class="btn btn-ghost" type="button" data-action="toast" data-message="Lembar kerja lantai dikirim ke printer tata graha."><i data-lucide="printer"></i>Cetak lembar kerja</button>
        <button class="btn btn-primary" type="button" data-action="toast" data-message="Penugasan tugas dibuka untuk shift sore."><i data-lucide="user-plus"></i>Bagikan tugas</button>
      `)}
      <div class="stat-grid">
        ${kpi('Kamar siap', 'sparkles', 'green', `${readyRooms}<span class="unit">/${totalRooms}</span>`, kpiDelta('7 lebih banyak', 'dibanding waktu ini kemarin'))}
        ${kpi('Sedang dikerjakan', 'sparkles', 'gold', `${inProgress}`, `<span class="kpi-note">Di ${activeStaff} petugas yang bertugas</span>`)}
        ${kpi('Menunggu inspeksi', 'clipboard-check', '', `${waitingInspection}`, `<span class="kpi-note">${waitingInspection} tugas menunggu pemeriksaan</span>`)}
        ${kpi('Rata-rata waktu bersih', 'timer', 'teal', `${avgClean}<span class="unit">mnt</span>`, kpiDelta('6 mnt', 'lebih cepat dari target', true))}
      </div>

      <div class="grid-12">
        <section class="card col-8">
          <div class="card-head">
            <div>
              <div class="card-title"><i data-lucide="kanban-square"></i>Papan kamar prioritas</div>
              <div class="card-sub">Kamar paling berdampak untuk jendela kedatangan berikutnya · diperbarui 13.39</div>
            </div>
            <div class="segmented" aria-label="Tampilan Tata Graha">
              <button class="active" type="button">Papan</button>
              <button type="button" data-action="toast" data-message="Tampilan daftar tersedia di modul Odoo lengkap.">Daftar</button>
            </div>
          </div>
          <div class="card-body">
            <div class="hk-board">
              ${columns.map(col => {
                const tasks = HK_TASKS.filter(t => t.state === col.key);
                return `
                <div class="hk-col">
                  <div class="hk-col-head"><span>${col.label}</span><span class="count">${tasks.length}</span></div>
                  ${tasks.map(t => {
                    const staff = attendant(t.attendant);
                    return `
                    <div class="hk-task">
                      <div class="hk-task-top"><span class="hk-room">${t.room} <span style="font-size:9px;color:var(--muted);font-weight:500;letter-spacing:.02em">Lt${t.floor}</span></span><span style="display:inline-flex;align-items:center;gap:6px;font-size:10px;color:var(--muted)">${priorityDot(t.priority)}${t.due}</span></div>
                      <div class="meta">${t.type}</div>
                      ${t.notes ? `<div class="meta" style="margin-top:5px;color:var(--ink-2)"><i data-lucide="sticky-note" style="width:11px;height:11px"></i>${escapeHtml(t.notes)}</div>` : ''}
                      <div class="hk-assignee"><span class="avatar sm ${staff.avatar}" style="width:22px;height:22px;font-size:8px">${staff.initials}</span>${t.attendant}<span class="spacer"></span>${t.state === 'ready' ? '<span class="chip inhouse" style="padding:1px 5px;font-size:9px">Selesai</span>' : `<button type="button" class="btn btn-quiet btn-sm" data-action="hk-advance" data-id="${t.id}" aria-label="Majukan tugas kamar ${t.room}"><i data-lucide="chevron-right"></i></button>`}</div>
                    </div>`;
                  }).join('')}
                </div>`;
              }).join('')}
            </div>
          </div>
          <div class="card-foot"><span><strong style="color:var(--ink)">${readyRooms} dari ${totalRooms}</strong> kamar siap dijual</span><span class="chip low">Sesuai target 96% pada pukul 15.00</span></div>
        </section>

        <div class="col-4 stack">
          <section class="card">
            <div class="card-head">
              <div>
                <div class="card-title"><i data-lucide="users-round"></i>Petugas yang bertugas</div>
                <div class="card-sub">Kamar selesai / ditugaskan</div>
              </div>
            </div>
            <div class="card-body" style="padding-bottom:10px">
              ${HK_STAFF.map(s => `
                <div class="staff-row">
                  <span class="avatar sm ${s.avatar}">${s.initials}</span>
                  <div class="meta">
                    <div class="item-name">${s.name}</div>
                    <div class="item-sub">${s.role} · <span style="color:${s.active ? 'var(--green)' : 'var(--muted)'}">${s.active ? 'Bertugas' : 'Istirahat'}</span></div>
                    <div class="bar-track" style="height:5px;margin-top:7px"><div class="bar-fill green" style="width:${Math.round((s.done / s.total) * 100)}%"></div></div>
                  </div>
                  <div style="text-align:right"><div class="item-value">${s.done}/${s.total}</div><div class="item-sub">kamar</div></div>
                </div>`).join('')}
            </div>
          </section>

          <section class="card">
            <div class="card-head">
              <div>
                <div class="card-title"><i data-lucide="layers"></i>Target stok linen &amp; amenitas</div>
                <div class="card-sub">Gudang lantai · tingkat isi hari ini</div>
              </div>
            </div>
            <div class="card-body">
              ${barList(linen, 100)}
              <div class="notice" style="margin-top:16px"><i data-lucide="triangle-alert"></i><div><strong style="font-weight:600">${lowLinen} item di bawah target.</strong> Permintaan pembelian sudah siap untuk handuk mandi dan sprei.</div></div>
            </div>
            <div class="card-foot"><span>Diisi ulang pukul 06.30 dan 14.00</span>${canAccessRoute('inventory') ? '<a class="text-link" href="#/inventory">Inventaris <i data-lucide="arrow-right"></i></a>' : ''}</div>
          </section>
        </div>
      </div>

      <div class="grid-12">
        <section class="card col-12">
          <div class="card-head">
            <div>
              <div class="card-title"><i data-lucide="clipboard-list"></i>Mutu &amp; inspeksi</div>
              <div class="card-sub">Hasil inspeksi hari ini dan kendala berulang</div>
            </div>
            <span class="chip inhouse">Tingkat lulus ${String(quality.passRate).replace('.', ',')}%</span>
          </div>
          <div class="card-body" style="display:grid;grid-template-columns:repeat(4,1fr);gap:14px">
            ${[
              { v: String(quality.total), l: 'Inspeksi selesai' },
              { v: String(quality.passed), l: 'Lulus pada percobaan pertama' },
              { v: String(quality.repass), l: 'Diminta pembersihan ulang' },
              { v: String(quality.averageMinutes).replace('.', ',') + 'm', l: 'Rata-rata waktu inspeksi' }
            ].map(item => `<div class="health-item"><div class="top"><span>${item.l}</span><i data-lucide="check-circle-2" style="width:13px;height:13px;color:var(--green)"></i></div><div class="v">${item.v}</div></div>`).join('')}
          </div>
        </section>
      </div>`;
  }

  /* ------------------------------------------------------------------------
     Helpdesk
     ------------------------------------------------------------------------ */
  function ticketCounts() {
    return {
      all: TICKETS.length,
      open: TICKETS.filter(t => t.status !== 'resolved').length,
      mine: TICKETS.filter(t => t.mine).length,
      risk: TICKETS.filter(t => t.status !== 'resolved' && t.slaState !== 'ok').length,
      resolved: TICKETS.filter(t => t.status === 'resolved').length
    };
  }

  function filteredTickets() {
    const query = state.ticketSearch.trim().toLowerCase();
    return TICKETS.filter(t => {
      if (state.ticketFilter === 'open' && t.status === 'resolved') return false;
      if (state.ticketFilter === 'mine' && !t.mine) return false;
      if (state.ticketFilter === 'risk' && (t.status === 'resolved' || t.slaState === 'ok')) return false;
      if (state.ticketFilter === 'resolved' && t.status !== 'resolved') return false;
      if (!query) return true;
      return [t.id, t.title, t.guest, t.room, t.category].some(value => String(value).toLowerCase().includes(query));
    });
  }

  const TICKET_TABS = [
    { key: 'all', label: 'Semua' },
    { key: 'open', label: 'Terbuka' },
    { key: 'mine', label: 'Milik saya' },
    { key: 'risk', label: 'SLA berisiko' },
    { key: 'resolved', label: 'Selesai' }
  ];

  function ticketList() {
    const list = filteredTickets();
    if (!list.length) return `<div class="empty-state"><i data-lucide="search-x"></i><strong>Tiket tidak ditemukan</strong><span class="small">Coba kata kunci atau filter lain.</span></div>`;
    return list.map(t => `
      <button class="ticket-item ${state.selectedTicket === t.id ? 'active' : ''}" type="button" data-action="ticket" data-id="${t.id}">
        <span class="ticket-icon ${t.priority}"><i data-lucide="${t.icon}"></i></span>
        <span class="ticket-body">
          <span class="ticket-title">${escapeHtml(t.title)}</span>
          <span class="ticket-sub"><span>${escapeHtml(t.guest)}</span><span class="sep"></span><span>Kamar ${t.room}</span><span class="sep"></span><span>${t.category}</span></span>
        </span>
        <span style="text-align:right;display:flex;flex-direction:column;align-items:flex-end;gap:6px">
          <span class="ticket-time">${t.time}</span>
          ${t.status === 'resolved' ? '<span class="chip resolved no-dot" style="padding:1px 5px;font-size:9px">Selesai</span>' : `<span class="chip ${t.slaState === 'late' ? 'high' : t.slaState === 'warn' ? 'dueout' : 'low'} no-dot" style="padding:1px 5px;font-size:9px">${t.sla}</span>`}
        </span>
      </button>`).join('');
  }

  function messageRow(t, m, i) {
    if (m.from === 'system') return `<div class="notice info" style="font-size:10.5px;padding:8px 10px"><i data-lucide="activity"></i><div>${escapeHtml(m.text)}</div></div>`;
    const guestInitials = initials(t.guest);
    const isMine = m.from === 'agent' && m.mine;
    const who = m.from === 'guest' ? t.guest : isMine ? currentUserName() : t.assignee;
    const avatar = m.from === 'guest' ? ' <span class="avatar sm plum">' + guestInitials + '</span>' : isMine ? `<span class="avatar sm teal">${escapeHtml(currentUserInitials())}</span>` : `<span class="avatar sm slate">${initials(who)}</span>`;
    const cls = isMine ? 'mine' : '';
    return `<div class="msg ${cls}">
      ${avatar}
      <div>
        <div class="bubble">${escapeHtml(m.text)}</div>
        <div class="meta">${who} · ${m.time}</div>
      </div>
    </div>`;
  }

  function ticketDetail() {
    const t = TICKETS.find(x => x.id === state.selectedTicket) || TICKETS[0];
    const resolved = t.status === 'resolved';
    const slaClass = t.slaState === 'late' ? 'late' : t.slaState === 'ok' ? 'ok' : '';
    return `
      <div class="ticket-head">
        <div class="ticket-head-top">
          <div>
            <h2>${escapeHtml(t.title)}</h2>
            <div class="meta-row"><span class="strong">#${t.id}</span><span>·</span><span>Dibuka ${t.time}</span><span>·</span><span>${t.category}</span></div>
          </div>
          <div style="display:flex;flex-direction:column;align-items:flex-end;gap:6px">
            <span class="chip ${t.priority === 'high' ? 'high' : t.priority === 'medium' ? 'dueout' : 'low'}">Prioritas ${PRIORITY_LABEL[t.priority] || t.priority}</span>
            ${resolved ? '<span class="chip resolved">Selesai</span>' : t.status === 'waiting' ? '<span class="chip dueout">Menunggu tim</span>' : '<span class="chip calm">Terbuka</span>'}
          </div>
        </div>
        <div class="ticket-props">
          <div class="prop"><div class="l">Tamu</div><div class="v">${escapeHtml(t.guest)}</div></div>
          <div class="prop"><div class="l">Kamar</div><div class="v">${t.room}</div></div>
          <div class="prop"><div class="l">Petugas</div><div class="v">${escapeHtml(t.assignee)}${t.assigneeRole ? `<span class="muted" style="font-weight:400">· ${t.assigneeRole}</span>` : ''}</div></div>
          <div class="prop"><div class="l">SLA</div><div class="v"><span class="sla-timer ${slaClass}" style="font-size:11.5px">${t.sla}</span></div></div>
        </div>
        <div style="display:flex;gap:7px;flex-wrap:wrap;margin-top:14px">
          ${!resolved && !t.mine ? `<button class="btn btn-ghost btn-sm" type="button" data-action="ticket-assign"><i data-lucide="user-check"></i>Tugaskan ke saya</button>` : ''}
          ${!resolved ? `<button class="btn btn-ghost btn-sm" type="button" data-action="ticket-resolve"><i data-lucide="check"></i>Tandai selesai</button>` : ''}
          <button class="btn btn-quiet btn-sm" type="button" data-action="toast" data-message="Profil reservasi untuk ${escapeHtml(t.guest)} dibuka di versi lengkap."><i data-lucide="external-link"></i>Lihat masa tinggal tamu</button>
          <button class="btn btn-quiet btn-sm" type="button" data-action="toast" data-message="Tiket dieskalasi ke manajer bertugas."><i data-lucide="flag"></i>Eskalasi</button>
        </div>
      </div>
      <div class="ticket-feed">
        ${t.messages.map((m, i) => messageRow(t, m, i)).join('')}
      </div>
      <div class="ticket-compose">
        <div class="compose-box">
          <textarea id="ticket-reply" rows="1" placeholder="${resolved ? 'Tiket ini sudah selesai. Buka kembali untuk membalas…' : 'Balas ' + escapeHtml(t.guest) + '…'}" ${resolved ? 'disabled' : ''} aria-label="Balas"></textarea>
          <div class="compose-tools">
            <button type="button" data-action="toast" data-message="Pemilih lampiran dibuka di versi lengkap." aria-label="Lampirkan berkas"><i data-lucide="paperclip"></i></button>
            <button type="button" data-action="toast" data-message="Balasan cepat tersedia dari basis pengetahuan." aria-label="Balasan cepat"><i data-lucide="zap"></i></button>
            <button type="button" data-action="toast" data-message="Catatan internal tidak terlihat oleh tamu." aria-label="Catatan internal"><i data-lucide="lock"></i></button>
          </div>
        </div>
        <button class="btn btn-primary" type="button" data-action="send-reply" ${resolved ? 'disabled' : ''}><i data-lucide="send"></i>Kirim</button>
      </div>`;
  }

  function viewHelpdesk() {
    const counts = ticketCounts();
    const risk = counts.risk;
    return `
      ${pageHead(`
        <button class="btn btn-ghost" type="button" data-action="toast" data-message="Kebijakan SLA dikelola di pengaturan Odoo Helpdesk."><i data-lucide="settings-2"></i>Kebijakan SLA</button>
        <button class="btn btn-primary" type="button" data-action="new-ticket"><i data-lucide="plus"></i>Tiket baru</button>
      `)}
      <div class="stat-grid">
        ${kpi('Permintaan terbuka', 'headphones', 'gold', String(counts.open), `<span class="kpi-note">${TICKETS.filter(t => t.status === 'open' && t.priority === 'high').length} prioritas tinggi</span>`)}
        ${kpi('Respons pertama dalam SLA', 'timer-reset', 'green', '96<span class="unit">%</span>', kpiDelta('2,1 poin', 'dibanding pekan lalu'))}
        ${kpi('SLA berisiko', 'triangle-alert', '', String(risk), `<span class="kpi-note">${risk ? 'Perlu dibalas sekarang' : 'Tidak ada pelanggaran terbuka'}</span>`)}
        ${kpi('Kepuasan tamu', 'smile-plus', 'teal', '4,8<span class="unit">/5</span>', `<span class="kpi-note">112 tanggapan bulan ini</span>`)}
      </div>

      <div class="grid-12" style="align-items:start">
        <section class="card ticket-list-card col-4">
          <div class="card-head" style="padding-bottom:12px">
            <div>
              <div class="card-title"><i data-lucide="inbox"></i>Tiket</div>
              <div class="card-sub">Semua kanal · hubungan tamu</div>
            </div>
            <span class="chip neutral no-dot">${counts.all} tampil</span>
          </div>
          <div class="ticket-filters" style="padding-top:0">
            <label class="search-input" style="min-width:0;box-shadow:none">
              <i data-lucide="search"></i>
              <input id="ticket-search" type="search" placeholder="Cari tiket, tamu, atau kamar" value="${escapeHtml(state.ticketSearch)}" aria-label="Cari tiket">
            </label>
            <div class="ticket-tabs" role="tablist" aria-label="Filter tiket">
              ${TICKET_TABS.map(tab => `<button class="ticket-tab ${state.ticketFilter === tab.key ? 'active' : ''}" type="button" role="tab" aria-selected="${state.ticketFilter === tab.key}" data-action="ticket-filter" data-filter="${tab.key}">${tab.label}${tab.key === 'risk' ? ` (${counts.risk})` : ''}</button>`).join('')}
            </div>
          </div>
          <div class="ticket-scroll" id="ticket-list">${ticketList()}</div>
        </section>

        <section class="card ticket-detail col-8" id="ticket-detail">
          ${ticketDetail()}
        </section>
      </div>
      <p class="tiny muted" style="margin-top:14px">Tiket masuk dari aplikasi tamu, chat situs web, kode QR kamar, WhatsApp, dan telepon. Data prototipe bersifat ilustratif.</p>`;
  }

  function updateTicketList() {
    const list = document.getElementById('ticket-list');
    if (!list) return;
    list.innerHTML = ticketList();
    createIcons();
  }
  function updateTicketDetail() {
    const detail = document.getElementById('ticket-detail');
    if (!detail) return;
    detail.innerHTML = ticketDetail();
    createIcons();
  }

  /* ------------------------------------------------------------------------
     Website & Booking
     ------------------------------------------------------------------------ */
  function viewBooking() {
    const funnel = (BOOT.webFunnel && BOOT.webFunnel.length ? BOOT.webFunnel : [
      { label: 'Sesi', value: 28400, conv: '100%' },
      { label: 'Halaman kamar dilihat', value: 21900, conv: '77%' },
      { label: 'Tarif dicek', value: 9860, conv: '45%' },
      { label: 'Check-out dimulai', value: 1360, conv: '14%' },
      { label: 'Pemesanan dibayar', value: 880, conv: '65%' }
    ]);
    const web = BOOT.webMetric || {
      sessions: 0, conversionRate: 0, directRevenue: 0, directAdr: 0,
      mobileShare: 0, avgWaitDays: 0, returningShare: 0,
      directChannelShare: 0, directChannelDelta: 0
    };
    const base = funnel.length ? funnel[0].value : 1;
    const bookingStatusClass = status => status === 'Confirmed' ? 'confirmed' : status === 'Checked in' ? 'inhouse' : 'neutral';
    return `
      ${pageHead(`
        <button class="btn btn-ghost" type="button" data-action="toast" data-message="Pembuat rencana tarif dibuka di modul lengkap."><i data-lucide="sliders-horizontal"></i>Rencana tarif</button>
        <a class="btn btn-primary" href="/mai-hms/site" target="_blank" rel="noopener"><i data-lucide="external-link"></i>Buka situs web</a>
      `)}
      <div class="stat-grid">
        ${kpi('Sesi situs web · 30 hari', 'mouse-pointer-2', '', fmt(web.sessions || 0), kpiDelta('18%', 'dibanding 30 hari sebelumnya'), sparkline([18, 20, 19, 23, 24, 26, 28], '#714B67'))}
        ${kpi('Konversi pemesanan', 'filter', 'teal', `${String(web.conversionRate || 0).replace('.', ',')}<span class="unit">%</span>`, kpiDelta('0,4 poin', 'dibanding 30 hari sebelumnya'), sparkline([2.2, 2.3, 2.5, 2.6, 2.8, 2.9, 3.1], '#2E7D78'))}
        ${kpi('Pendapatan langsung · 30 hari', 'badge-dollar-sign', 'gold', rupiahShort(web.directRevenue || 0), kpiDelta('22%', 'dibanding 30 hari sebelumnya'), sparkline([0.9, 0.98, 1.05, 1.12, 1.2, 1.33, 1.42], '#C8A15D'))}
        ${kpi('ADR langsung', 'gem', 'green', rupiahShort(web.directAdr || 0), kpiDelta('4,3%', 'dibanding semua kanal'), sparkline([2.27, 2.32, 2.36, 2.41, 2.48, 2.53, 2.58], '#2E7D78'))}
      </div>

      <div class="grid-12">
        <section class="card col-5">
          <div class="card-head">
            <div>
              <div class="card-title"><i data-lucide="monitor-smartphone"></i>Pratinjau situs web tamu</div>
              <div class="card-sub">sagararesort.com · alur pemesanan</div>
            </div>
            <span class="chip inhouse">Langsung</span>
          </div>
          <div class="card-body">
            <div class="site-preview">
              <div class="site-preview-bg"></div>
              <div>
                <div class="site-nav"><span class="brand">sagara</span><span>Kamar</span><span>Penawaran</span><span>Restoran</span><span class="book-pill">Pesan</span></div>
                <div class="site-hero">
                  <div class="eyebrow">Seminyak · Bali</div>
                  <h3>Tempat laut menjadi penanda waktu.</h3>
                  <p>Resor tenang dengan 120 kamar, taman, dan udara asin — tak jauh dari pantai senja Seminyak.</p>
                </div>
              </div>
              <div class="site-booking">
                <div class="sb-field"><div class="l">Check-in</div><div class="v">${TODAY_SHORT}</div></div>
                <div class="sb-field"><div class="l">Check-out</div><div class="v">${BOOT.defaultCheckoutShort || '21 Des 2026'}</div></div>
                <div class="sb-field"><div class="l">Tamu</div><div class="v">2 dewasa</div></div>
                <button class="btn btn-gold" type="button" data-action="toast" data-message="Ini membuka alur pemesanan lengkap di prototipe situs web.">Cek tarif <i data-lucide="arrow-right"></i></button>
              </div>
            </div>
            <div class="chart-legend" style="margin-top:14px;justify-content:space-between">
              <span class="legend-item"><i data-lucide="shield-check" style="width:14px;height:14px;color:var(--green)"></i>Jaminan tarif terbaik</span>
              <span class="legend-item"><i data-lucide="credit-card" style="width:14px;height:14px;color:var(--muted)"></i>Pembayaran aman</span>
              <span class="legend-item"><i data-lucide="heart" style="width:14px;height:14px;color:var(--gold-600)"></i>Tarif anggota</span>
            </div>
          </div>
        </section>

        <section class="card col-7">
          <div class="card-head">
            <div>
              <div class="card-title"><i data-lucide="filter"></i>Corong pemesanan langsung</div>
              <div class="card-sub">30 hari terakhir · situs web dan aplikasi</div>
            </div>
            <div class="segmented"><button class="active" type="button">30 hari</button><button type="button" data-action="toast" data-message="Tampilan harian tersedia di versi analitik lengkap.">Harian</button></div>
          </div>
          <div class="card-body">
            <div class="mini-metrics" style="margin-bottom:18px">
              <div class="mini-metric"><div class="v">${web.mobileShare}%</div><div class="l">Porsi seluler</div></div>
              <div class="mini-metric"><div class="v">${web.avgWaitDays} hari</div><div class="l">Rata-rata waktu tunggu</div></div>
              <div class="mini-metric"><div class="v">${web.returningShare}%</div><div class="l">Tamu kembali</div></div>
            </div>
            <div class="funnel">
              ${funnel.map(step => `
                <div class="funnel-step">
                  <span class="lbl">${step.label}</span>
                  <span class="bar-track"><span class="bar-fill teal" style="width:${Math.max(4, Math.round(step.value / base * 100))}%"></span></span>
                  <span class="val">${fmt(step.value)}<small>${step.conv} konversi langkah</small></span>
                </div>`).join('')}
            </div>
            <div class="notice success" style="margin-top:18px"><i data-lucide="trending-up"></i><div><strong style="font-weight:600">Langsung adalah kanal terbesar.</strong> ${web.directChannelShare}% malam kamar bulan ini, naik ${String(web.directChannelDelta).replace('.', ',')} poin dari bulan lalu.</div></div>
          </div>
        </section>
      </div>

      <div class="grid-12">
        <section class="card col-8">
          <div class="card-head">
            <div>
              <div class="card-title"><i data-lucide="calendar-check"></i>Pemesanan langsung terbaru</div>
              <div class="card-sub">Dibayar di sagararesort.com atau aplikasi tamu</div>
            </div>
            <button class="btn btn-quiet btn-sm" type="button" data-action="toast" data-message="Semua pemesanan langsung dibuka di daftar pemesanan lengkap.">Lihat semua <i data-lucide="arrow-right"></i></button>
          </div>
          <div class="table-wrap" style="margin-top:8px">
            <table class="data">
              <thead><tr><th>Tamu</th><th>Pemesanan</th><th>Kamar</th><th>Menginap</th><th class="num">Total</th><th>Status</th><th></th></tr></thead>
              <tbody>
                ${DIRECT_BOOKINGS.map(b => `
                  <tr>
                    <td><div class="person"><span class="avatar sm rose">${initials(b.guest)}</span><div class="person-copy"><strong>${b.guest}</strong></div></div></td>
                    <td><strong class="strong">${b.id}</strong><span class="sub">Langsung</span></td>
                    <td>${b.roomType}<span class="sub">${b.nights} malam</span></td>
                    <td>${b.dates}<span class="sub">Des 2026</span></td>
                    <td class="num">${rupiahShort(b.total)}</td>
                    <td><span class="chip ${bookingStatusClass(b.status)}">${BOOKING_STATUS_LABEL[b.status] || b.status}</span></td>
                    <td><span class="row-arrow"><i data-lucide="chevron-right"></i></span></td>
                  </tr>`).join('')}
              </tbody>
            </table>
          </div>
          <div class="card-foot"><span>Diperbarui 13.38 · penanggung jawab: Reservasi</span><span class="chip inhouse">Konversi sesuai jalur</span></div>
        </section>

        <div class="col-4 stack">
          <section class="card">
            <div class="card-head">
              <div>
                <div class="card-title"><i data-lucide="share-2"></i>Bauran kanal</div>
                <div class="card-sub">Malam kamar · bulan ini</div>
              </div>
            </div>
            <div class="card-body" style="display:flex;flex-direction:column;gap:13px">
              ${CHANNELS.map(c => `
                <div class="channel-row">
                  <span class="channel-logo"><i data-lucide="${c.icon}" style="width:14px;height:14px"></i></span>
                  <div class="meta">
                    <div class="name">${c.name}</div>
                    <div class="sub">${c.sub}</div>
                    <div class="bar-track" style="height:4px;margin-top:6px"><div class="bar-fill ${c.name.startsWith('Langsung') ? 'teal' : ''}" style="width:${c.value * 2.2}%"></div></div>
                  </div>
                  <span class="val">${c.value}%</span>
                </div>`).join('')}
            </div>
          </section>

          <section class="card">
            <div class="card-head">
              <div>
                <div class="card-title"><i data-lucide="tags"></i>Rencana tarif aktif</div>
                <div class="card-sub">Deluxe King · malam ini</div>
              </div>
            </div>
            <div class="card-body">
              <div class="rate-card">
                ${RATE_PLANS.map(plan => `
                  <div class="rate-row">
                    <span class="rate-icon"><i data-lucide="${plan.tag.includes('Hemat') ? 'percent' : plan.name.includes('Sarapan') ? 'coffee' : 'sparkles'}"></i></span>
                    <div class="meta"><div class="name">${plan.name}</div><div class="sub">${plan.desc}</div></div>
                    <div class="price">${rupiah(plan.price)}<small>per malam</small></div>
                  </div>`).join('')}
              </div>
            </div>
            <div class="card-foot"><span>Tarif termasuk pajak &amp; layanan</span><button class="btn btn-quiet btn-sm" type="button" data-action="toast" data-message="Kalender tarif dibuka di versi lengkap.">Kalender tarif <i data-lucide="arrow-right"></i></button></div>
          </section>
        </div>
      </div>`;
  }

  /* ------------------------------------------------------------------------
     Memberships & Loyalty
     ------------------------------------------------------------------------ */
  function viewLoyalty() {
    const tiers = (BOOT.loyaltyTiers && BOOT.loyaltyTiers.length ? BOOT.loyaltyTiers : [
      { key: 'island', label: 'Tingkat 01', name: 'Island Club', count: 0, earn: 'Dapatkan 10 poin / Rp 1.000', benefits: 'Tarif anggota · minuman selamat datang · check-out terlambat 12.00', icon: 'shell' },
      { key: 'ocean', label: 'Tingkat 02', name: 'Ocean Circle', count: 0, earn: 'Dapatkan 12 poin / Rp 1.000', benefits: 'Semua manfaat Island · check-out 14.00 · naik kelas kamar', icon: 'waves' },
      { key: 'reserve', label: 'Tingkat 03', name: 'Sagara Reserve', count: 0, earn: 'Dapatkan 15 poin / Rp 1.000', benefits: 'Semua manfaat Circle · transfer bandara · check-out 16.00', icon: 'crown' }
    ]);
    const loyalty = BOOT.loyaltyMetrics || { members: 0, active90: 0, pointsLiability: 0, memberRevenueShare: 0 };
    return `
      ${pageHead(`
        <button class="btn btn-ghost" type="button" data-action="toast" data-message="Tautan pendaftaran anggota disalin ke papan klip."><i data-lucide="user-plus"></i>Daftarkan anggota</button>
        <button class="btn btn-primary" type="button" data-action="toast" data-message="Pembuat kampanye dibuka di modul lengkap."><i data-lucide="megaphone"></i>Kampanye baru</button>
      `)}
      <div class="stat-grid">
        ${kpi('Anggota', 'users-round', '', fmt(loyalty.members || 0), kpiDelta('6,4%', 'dibanding bulan lalu'), sparkline([8.2, 8.8, 9.3, 10.1, 10.9, 11.7, 12.5], '#714B67'))}
        ${kpi('Anggota aktif · 90 hari', 'activity', 'teal', fmt(loyalty.active90 || 0), kpiDelta('9,2%', 'dibanding bulan lalu'), sparkline([3.6, 3.9, 4.1, 4.4, 4.7, 5.0, 5.2], '#2E7D78'))}
        ${kpi('Kewajiban poin', 'coins', 'gold', rupiahShort(loyalty.pointsLiability || 0), `<span class="kpi-note">Tingkat penukaran 61% · telah diprovisikan</span>`)}
        ${kpi('Porsi pendapatan anggota', 'heart-handshake', 'green', `${loyalty.memberRevenueShare || 0}<span class="unit">%</span>`, kpiDelta('2,6 poin', 'dibanding bulan lalu'), sparkline([31, 32, 33, 34, 35, 37, 38], '#2E7D78'))}
      </div>

      <div class="tier-grid" style="margin-top:18px">
        ${tiers.map(t => `
          <div class="tier-card ${t.key}">
            <div class="tier-top">
              <div><div class="label">${t.label}</div><div class="tier-name">${t.name}</div></div>
              <span class="tier-icon"><i data-lucide="${t.icon}"></i></span>
            </div>
            <div class="tier-bottom">
              <div><div class="tier-count">${fmt(t.count || 0)}</div><div class="tier-count-label">Anggota</div></div>
              <div class="tier-members">${t.earn}<br>${t.benefits}</div>
            </div>
          </div>`).join('')}
      </div>

      <div class="grid-12">
        <section class="card col-8">
          <div class="card-head">
            <div>
              <div class="card-title"><i data-lucide="star"></i>Anggota teratas</div>
              <div class="card-sub">Diurutkan berdasarkan nilai seumur hidup · 12 bulan terakhir</div>
            </div>
            <div class="segmented" aria-label="Filter anggota"><button class="active" type="button">Nilai seumur hidup</button><button type="button" data-action="toast" data-message="Pengurutan daftar anggota tersedia di modul lengkap.">Menginap terbaru</button></div>
          </div>
          <div class="table-wrap" style="margin-top:8px">
            <table class="data member-table">
              <thead><tr><th>Anggota</th><th>Tingkat</th><th class="num">Malam</th><th class="num">Poin</th><th>Menginap terakhir</th><th class="num">Nilai seumur hidup</th></tr></thead>
              <tbody>
                ${MEMBERS.map(m => `
                  <tr>
                    <td><div class="person"><span class="avatar sm ${m.avatar}">${m.initials}</span><div class="person-copy"><strong>${m.name}</strong><small>Anggota sejak 2023</small></div></div></td>
                    <td><span class="chip ${TIER_CHIP[m.tier] || 'neutral'}">${m.tier}</span></td>
                    <td class="num">${m.nights}</td>
                    <td class="num"><span class="member-points">${fmt(m.points)}</span></td>
                    <td>${m.last}</td>
                    <td class="num">${rupiahShort(m.value)}</td>
                  </tr>`).join('')}
              </tbody>
            </table>
          </div>
          <div class="card-foot"><span>Poin diperoleh dari pengeluaran yang memenuhi syarat dan kedaluwarsa setelah 24 bulan</span><button class="btn btn-quiet btn-sm" type="button" data-action="toast" data-message="Buku besar anggota lengkap dibuka di modul Loyalitas.">Buku besar anggota <i data-lucide="arrow-right"></i></button></div>
        </section>

        <div class="col-4 stack">
          <section class="card">
            <div class="card-head">
              <div>
                <div class="card-title"><i data-lucide="megaphone"></i>Kampanye aktif</div>
                <div class="card-sub">Berjalan terus dan musiman</div>
              </div>
            </div>
            <div class="card-body" style="padding-top:6px">
              ${CAMPAIGNS.map(c => `
                <div class="campaign">
                  <span class="campaign-icon"><i data-lucide="${c.icon}"></i></span>
                  <div class="meta">
                    <div class="name">${c.name}</div>
                    <div class="sub">${c.desc}</div>
                  </div>
                  <div style="text-align:right;white-space:nowrap"><div class="item-value">${c.stat}</div><div class="item-sub" style="color:var(--green);font-weight:600">${c.trend}</div></div>
                </div>`).join('')}
            </div>
            <div class="card-foot"><span>Pengiriman berikutnya: Pengingat liburan · 19 Des</span><span class="chip inhouse">${CAMPAIGNS.length} aktif</span></div>
          </section>

          <section class="card">
            <div class="card-head">
              <div>
                <div class="card-title"><i data-lucide="target"></i>Kesehatan program</div>
                <div class="card-sub">Desember vs target</div>
              </div>
            </div>
            <div class="card-body">
              ${barList([
                { label: 'Tarif anggota', value: 86, display: '86%', color: 'green' },
                { label: 'Pemanfaatan', value: 61, display: '61%', color: 'teal' },
                { label: 'Menginap berulang', value: 48, display: '48%', color: 'gold' }
              ], 100)}
              <div class="notice success" style="margin-top:16px"><i data-lucide="check-circle-2"></i><div><strong style="font-weight:600">Sesuai jalur.</strong> Pendapatan anggota di atas rencana sebesar Rp 214 jt bulan ini.</div></div>
            </div>
          </section>
        </div>
      </div>`;
  }

  /* ------------------------------------------------------------------------
     Accounting & Finance
     ------------------------------------------------------------------------ */
  const FIN_TABS = [
    { key: 'overview', label: 'Ikhtisar' },
    { key: 'receivables', label: 'Piutang' },
    { key: 'payables', label: 'Utang' },
    { key: 'budget', label: 'Anggaran' }
  ];

  function financeStatusClass(status) {
    return status === 'Paid' || status === 'Posted' ? 'inhouse' : status === 'Overdue' ? 'high' : status === 'Due' ? 'dueout' : 'neutral';
  }

  function pnlRows() {
    return PNL_ROWS.map(row => {
      if (row.section) return `<tr class="section"><td colspan="3">${row.label}</td></tr>`;
      return `<tr class="${row.total ? 'total' : ''}"><td>${row.label}</td><td class="num ${row.actual < 0 ? 'neg' : ''}">${rupiahShort(row.actual)}</td><td class="num">${rupiahShort(row.budget)}</td></tr>`;
    }).join('');
  }

  function invoiceTable(compact = false) {
    return `
      <div class="table-wrap">
        <table class="data ${compact ? 'compact' : ''}">
          <thead><tr><th>Pelanggan</th><th>Faktur</th><th>Jatuh tempo</th><th class="num">Jumlah</th><th>Status</th></tr></thead>
          <tbody>
            ${INVOICES.map(inv => `
              <tr>
                <td><div class="person"><span class="avatar sm ${inv.avatar}">${inv.initials}</span><div class="person-copy"><strong>${inv.customer}</strong><small>${inv.aging}</small></div></div></td>
                <td><strong class="strong">${inv.id}</strong><span class="sub">${inv.date}</span></td>
                <td>${inv.due}<span class="sub">${inv.status === 'Overdue' ? 'Lewat jatuh tempo' : 'Tempo 15 hari'}</span></td>
                <td class="num">${rupiahShort(inv.amount)}</td>
                <td><span class="chip ${financeStatusClass(inv.status)}">${FIN_STATUS_LABEL[inv.status] || inv.status}</span></td>
              </tr>`).join('')}
          </tbody>
        </table>
      </div>`;
  }

  function billTable() {
    return `
      <div class="table-wrap">
        <table class="data">
          <thead><tr><th>Pemasok</th><th>Tagihan</th><th>Jatuh tempo</th><th class="num">Jumlah</th><th>Status</th></tr></thead>
          <tbody>
            ${BILLS.map(bill => `
              <tr>
                <td><div class="person"><span class="avatar sm slate">${initials(bill.vendor.replace(/—.*/, '').replace('PT ', ''))}</span><div class="person-copy"><strong>${bill.vendor}</strong><small>${bill.category}</small></div></div></td>
                <td><strong class="strong">${bill.id}</strong><span class="sub">${bill.date}</span></td>
                <td>${bill.due}<span class="sub">${bill.status === 'Paid' ? 'Lunas' : 'Tempo 14 hari'}</span></td>
                <td class="num">${rupiahShort(bill.amount)}</td>
                <td><span class="chip ${financeStatusClass(bill.status)}">${FIN_STATUS_LABEL[bill.status] || bill.status}</span></td>
              </tr>`).join('')}
          </tbody>
        </table>
      </div>`;
  }

  function closingCard() {
    const done = CLOSE_ITEMS.filter(i => i.state === 'done').length;
    const remaining = CLOSE_ITEMS.length - done;
    const pct = Math.round(done / CLOSE_ITEMS.length * 100);
    return `
      <section class="card col-4">
        <div class="card-head">
          <div>
            <div class="card-title"><i data-lucide="calendar-check-2"></i>Tutup buku bulanan</div>
            <div class="card-sub">Desember 2026 · target hari ke-3</div>
          </div>
          <span class="chip dueout no-dot">${pct}%</span>
        </div>
        <div class="card-body">
          <div class="hk-progress">
            <div class="bar-track"><div class="bar-fill ${pct >= 80 ? 'green' : 'gold'}" style="width:${pct}%"></div></div>
            <span class="small muted">${done} dari ${CLOSE_ITEMS.length} selesai</span>
          </div>
          <div class="checklist" style="margin-top:16px">
            ${CLOSE_ITEMS.map(item => `
              <div class="check-item ${item.state === 'done' ? 'done' : ''}">
                <span class="box"><i data-lucide="check"></i></span>
                <span>${item.name}</span>
                <span class="spacer"></span>
                <span class="state">${item.when}</span>
              </div>`).join('')}
          </div>
          <div class="notice" style="margin-top:15px"><i data-lucide="clock-3"></i><div>Tersisa ${remaining} tugas. Keuangan membutuhkan stock opname dan akrual gaji paling lambat pukul 16.00 agar tutup buku tetap di hari ke-3.</div></div>
        </div>
        <div class="card-foot"><span>Penanggung jawab <strong style="color:var(--ink)">Putu Suardana</strong></span><button class="btn btn-quiet btn-sm" type="button" data-action="toast" data-message="Daftar periksa tutup buku dibuka di modul Akuntansi lengkap.">Buka daftar periksa <i data-lucide="arrow-right"></i></button></div>
      </section>`;
  }

  function financeOverview() {
    const overdueInvoices = INVOICES.filter(inv => inv.status === 'Overdue').length;
    return `
      <div class="grid-12" style="margin-top:0">
        <section class="card col-8">
          <div class="card-head">
            <div>
              <div class="card-title"><i data-lucide="landmark"></i>Laba rugi · bulan berjalan</div>
              <div class="card-sub">1–18 Desember 2026 · Rp · basis akrual</div>
            </div>
            <span class="chip inhouse">Sesuai rencana</span>
          </div>
          <div class="table-wrap" style="margin-top:8px">
            <table class="data pnl-table compact">
              <thead><tr><th>Pos</th><th class="num">Realisasi bulan berjalan</th><th class="num">Anggaran</th></tr></thead>
              <tbody>${pnlRows()}</tbody>
            </table>
          </div>
          <div class="card-foot"><span>Disiapkan oleh Akuntansi · diposting hingga 17 Des</span><span class="chip inhouse">Margin GOP 65,7%</span></div>
        </section>
        ${closingCard()}
      </div>

      <div class="grid-12">
        <section class="card col-7">
          <div class="card-head">
            <div><div class="card-title"><i data-lucide="chart-column"></i>Pendapatan vs anggaran</div><div class="card-sub">Bulan berjalan · Rp</div></div>
            <span class="chip low">99,9% dari anggaran</span>
          </div>
          <div class="card-body">
            ${barList([
              { label: 'Kamar', value: 12840, display: 'Rp 12,84 M', color: 'teal' },
              { label: 'F&B', value: 4210, display: 'Rp 4,21 M', color: '' },
              { label: 'Spa', value: 920, display: 'Rp 0,92 M', color: 'gold' },
              { label: 'Lainnya', value: 450, display: 'Rp 0,45 M', color: 'gold' }
            ], 13020)}
            <div class="mini-metrics" style="margin-top:18px">
              <div class="mini-metric"><div class="v">Rp 18,42 M</div><div class="l">Pendapatan bulan berjalan</div></div>
              <div class="mini-metric"><div class="v">+2,4%</div><div class="l">dibanding bulan lalu</div></div>
              <div class="mini-metric"><div class="v">Rp 5,27 M</div><div class="l">EBITDA bulan berjalan</div></div>
            </div>
          </div>
        </section>
        <section class="card col-5">
          <div class="card-head">
            <div><div class="card-title"><i data-lucide="receipt-text"></i>Faktur terbaru</div><div class="card-sub">Piutang terbaru yang diposting dan masih terbuka</div></div>
            <button class="btn btn-quiet btn-sm" type="button" data-action="finance-tab" data-tab="receivables">Semua faktur <i data-lucide="arrow-right"></i></button>
          </div>
          <div class="table-wrap" style="margin-top:8px">
            <table class="data compact">
              <thead><tr><th>Pelanggan</th><th class="num">Jumlah</th><th>Status</th></tr></thead>
              <tbody>
                ${INVOICES.slice(0, 4).map(inv => `<tr><td><strong class="strong">${inv.customer}</strong><span class="sub">${inv.id}</span></td><td class="num">${rupiahShort(inv.amount)}</td><td><span class="chip ${financeStatusClass(inv.status)}">${FIN_STATUS_LABEL[inv.status] || inv.status}</span></td></tr>`).join('')}
              </tbody>
            </table>
          </div>
          <div class="card-foot"><span>${Math.min(4, INVOICES.length)} dari ${INVOICES.length} faktur ditampilkan</span><span class="chip high">${overdueInvoices} lewat jatuh tempo</span></div>
        </section>
      </div>`;
  }

  function financeReceivables() {
    const finance = BOOT.financeMetric || { receivablesTotal: 0, receivablesCount: 0, receivablesOver90: 0 };
    return `
      <div class="grid-12" style="margin-top:0">
        <section class="card col-8">
          <div class="card-head">
            <div><div class="card-title"><i data-lucide="receipt-text"></i>Piutang usaha</div><div class="card-sub">Faktur terbuka · ${rupiahShort(finance.receivablesTotal)} belum tertagih</div></div>
            <div class="segmented"><button class="active" type="button">Semua</button><button type="button" data-action="toast" data-message="Filter lewat jatuh tempo tersedia di modul lengkap.">Lewat jatuh tempo</button></div>
          </div>
          <div style="margin-top:8px">${invoiceTable()}</div>
          <div class="card-foot"><span>${INVOICES.length} faktur tampil · ${finance.receivablesCount} terbuka di semua mata uang</span><button class="btn btn-quiet btn-sm" type="button" data-action="toast" data-message="Proses penagihan disiapkan untuk 3 akun lewat jatuh tempo.">Mulai proses penagihan <i data-lucide="arrow-right"></i></button></div>
        </section>
        <div class="col-4 stack">
          <section class="card">
            <div class="card-head"><div><div class="card-title"><i data-lucide="hourglass"></i>Umur piutang</div><div class="card-sub">Saldo belum tertagih menurut umur</div></div></div>
            <div class="card-body">
              ${AGING.map(a => `<div class="aging-row"><span>${a.label}</span><span class="bar-track"><span class="bar-fill ${a.color}" style="width:${Math.max(4, Math.round(a.amount / a.max * 100))}%"></span></span><span class="amount">${rupiahShort(a.amount)}</span></div>`).join('')}
              <div class="notice" style="margin-top:14px"><i data-lucide="triangle-alert"></i><div>Rp 30 jt berumur lebih dari 90 hari. <strong style="font-weight:600">Satu akun agen perjalanan</strong> memerlukan rencana pembayaran.</div></div>
            </div>
          </section>
          <section class="card">
            <div class="card-head"><div><div class="card-title"><i data-lucide="shield-check"></i>Pemantauan kredit</div><div class="card-sub">Batas korporat dan agen</div></div></div>
            <div class="card-body">
              ${barList([
                { label: 'Bali Retreats', value: 72, display: '72%', color: 'gold' },
                { label: 'Nusantara Travel', value: 94, display: '94%', color: 'red' },
                { label: 'Korporat langsung', value: 41, display: '41%', color: 'green' }
              ], 100)}
            </div>
          </section>
        </div>
      </div>`;
  }

  function financePayables() {
    const finance = BOOT.financeMetric || { payablesDue7d: 0, payablesDue8To30d: 0, payablesOverdue: 0, cashBalance: 0 };
    const overdueBills = BILLS.filter(bill => bill.status === 'Overdue').length;
    return `
      <div class="grid-12" style="margin-top:0">
        <section class="card col-8">
          <div class="card-head">
            <div><div class="card-title"><i data-lucide="hand-coins"></i>Utang usaha</div><div class="card-sub">Tagihan pemasok · jatuh tempo dalam 30 hari</div></div>
            <button class="btn btn-quiet btn-sm" type="button" data-action="toast" data-message="Usulan pembayaran disiapkan untuk 4 tagihan.">Usulan pembayaran <i data-lucide="arrow-right"></i></button>
          </div>
          <div style="margin-top:8px">${billTable()}</div>
          <div class="card-foot"><span>${BILLS.length} tagihan tampil · rata-rata termin pemasok 21 hari</span><span class="chip dueout">${overdueBills} lewat jatuh tempo</span></div>
        </section>
        <div class="col-4 stack">
          <section class="card">
            <div class="card-head"><div><div class="card-title"><i data-lucide="calendar-clock"></i>Kebutuhan kas</div><div class="card-sub">Pengeluaran terjadwal</div></div></div>
            <div class="card-body">
              <div class="health-grid">
                <div class="health-item"><div class="top"><span>Jatuh tempo dalam 7 hari</span><i data-lucide="arrow-up-right" style="width:12px;height:12px;color:var(--muted)"></i></div><div class="v">${rupiahShort(finance.payablesDue7d)}</div></div>
                <div class="health-item"><div class="top"><span>Jatuh tempo 8–30 hari</span><i data-lucide="calendar" style="width:12px;height:12px;color:var(--muted)"></i></div><div class="v">${rupiahShort(finance.payablesDue8To30d)}</div></div>
                <div class="health-item"><div class="top"><span>Lewat jatuh tempo</span><i data-lucide="triangle-alert" style="width:12px;height:12px;color:var(--red)"></i></div><div class="v" style="color:var(--red)">${rupiahShort(finance.payablesOverdue)}</div></div>
                <div class="health-item"><div class="top"><span>Saldo bank</span><i data-lucide="landmark" style="width:12px;height:12px;color:var(--muted)"></i></div><div class="v">${rupiahShort(finance.cashBalance)}</div></div>
              </div>
              <div class="notice success" style="margin-top:14px"><i data-lucide="check-circle-2"></i><div>Penutupan kas sehat. Proses pembayaran pada 22 Des mencakup semua tagihan yang jatuh tempo dalam 7 hari ke depan.</div></div>
            </div>
          </section>
          <section class="card">
            <div class="card-head"><div><div class="card-title"><i data-lucide="file-check-2"></i>Kontrol</div><div class="card-sub">Sebelum pelepasan pembayaran</div></div></div>
            <div class="card-body">
              <div class="checklist">
                <div class="check-item done"><span class="box"><i data-lucide="check"></i></span><span>Pencocokan tiga arah pada penerimaan</span><span class="spacer"></span><span class="state">Selesai</span></div>
                <div class="check-item done"><span class="box"><i data-lucide="check"></i></span><span>Pemeriksaan pajak pemotongan</span><span class="spacer"></span><span class="state">Selesai</span></div>
                <div class="check-item"><span class="box"><i data-lucide="check"></i></span><span>Persetujuan akhir oleh pengendali</span><span class="spacer"></span><span class="state">Batas 17.00</span></div>
              </div>
            </div>
          </section>
        </div>
      </div>`;
  }

  function financeBudget() {
    return `
      <div class="grid-12" style="margin-top:0">
        <section class="card col-8">
          <div class="card-head">
            <div><div class="card-title"><i data-lucide="chart-no-axes-combined"></i>Anggaran vs realisasi</div><div class="card-sub">Desember 2026 · tampilan manajemen</div></div>
            <button class="btn btn-quiet btn-sm" type="button" data-action="toast" data-message="Model proyeksi bergulir dibuka.">Proyeksi bergulir <i data-lucide="arrow-right"></i></button>
          </div>
          <div class="table-wrap" style="margin-top:8px">
            <table class="data">
              <thead><tr><th>Pos</th><th class="num">Anggaran</th><th class="num">Realisasi</th><th class="num">Selisih</th><th class="num">Capaian</th></tr></thead>
              <tbody>
                ${BUDGET_ROWS.map(b => {
                  const variance = b.actual - b.budget;
                  const pct = Math.round((b.actual / b.budget) * 100);
                  return `<tr><td><strong class="strong">${b.label}</strong></td><td class="num">${rupiahShort(b.budget)}</td><td class="num">${rupiahShort(b.actual)}</td><td class="num" style="color:${variance >= 0 ? 'var(--green)' : 'var(--red)'}">${variance >= 0 ? '+' : ''}${rupiahShort(variance).replace('−', '-')}</td><td class="num"><span class="strong">${pct}%</span></td></tr>`;
                }).join('')}
              </tbody>
            </table>
          </div>
          <div class="card-foot"><span>Anggaran dikelola Keuangan · disetujui 28 Nov 2026</span><span class="chip inhouse">Sesuai rencana</span></div>
        </section>
        <div class="col-4 stack">
          <section class="card">
            <div class="card-head"><div><div class="card-title"><i data-lucide="line-chart"></i>Proyeksi setahun penuh</div><div class="card-sub">Proyeksi terbaru vs anggaran</div></div></div>
            <div class="card-body">
              <div class="kpi-value" style="margin-top:0;font-size:25px"><span class="currency">Rp</span>241,6 M</div>
              <div class="kpi-note" style="margin-top:4px">Proyeksi pendapatan · 98,6% dari anggaran</div>
              <div class="bar-track" style="margin-top:14px"><div class="bar-fill teal" style="width:98.6%"></div></div>
              <div class="progress-meta"><span>Anggaran Rp 245 M</span><span>+Rp 4,8 M selisih</span></div>
              <div class="notice" style="margin-top:16px"><i data-lucide="lightbulb"></i><div>Bauran langsung dan F&amp;B di atas target. Melemahnya kamar di kuartal I menjadi celah utama yang harus ditutup.</div></div>
            </div>
          </section>
          <section class="card">
            <div class="card-head"><div><div class="card-title"><i data-lucide="layers"></i>Pos biaya</div><div class="card-sub">Pemanfaatan anggaran bulanan</div></div></div>
            <div class="card-body">
              ${barList([
                { label: 'Gaji', value: 101, display: '101%', color: 'red' },
                { label: 'Utilitas', value: 96, display: '96%', color: 'green' },
                { label: 'Pemasaran', value: 108, display: '108%', color: 'gold' },
                { label: 'Perbaikan', value: 84, display: '84%', color: 'teal' }
              ], 110)}
            </div>
          </section>
        </div>
      </div>`;
  }

  function viewFinance() {
    const finance = BOOT.financeMetric || {
      cashBalance: 0, cashAccounts: 0, receivablesTotal: 0, receivablesCount: 0,
      receivablesOver90: 0, payablesDueTotal: 0, payablesDue7d: 0,
      payablesDue8To30d: 0, payablesOverdue: 0
    };
    const revenueRow = PNL_ROWS.find(row => row.label === 'Total pendapatan') || {};
    const revenue = revenueRow.actual || 0;
    const content = state.financeTab === 'receivables' ? financeReceivables() : state.financeTab === 'payables' ? financePayables() : state.financeTab === 'budget' ? financeBudget() : financeOverview();
    return `
      ${pageHead(`
        <button class="btn btn-ghost" type="button" data-action="toast" data-message="Draf faktur dibuat — selesaikan di Akuntansi."><i data-lucide="file-plus"></i>Faktur baru</button>
        <button class="btn btn-primary" type="button" data-action="toast" data-message="Paket keuangan diekspor ke Excel."><i data-lucide="download"></i>Ekspor paket</button>
      `)}
      <div class="tabs" role="tablist" aria-label="Tampilan keuangan">
        ${FIN_TABS.map(t => `<button class="tab ${state.financeTab === t.key ? 'active' : ''}" type="button" role="tab" aria-selected="${state.financeTab === t.key}" data-action="finance-tab" data-tab="${t.key}">${t.label}</button>`).join('')}
      </div>
      <div class="stat-grid">
        ${kpi('Kas & bank', 'landmark', 'teal', rupiahKpi(finance.cashBalance), `<span class="kpi-note">Di ${finance.cashAccounts} akun · direkonsiliasi hingga 17 Des</span>`, sparkline([4.1, 4.32, 4.28, 4.5, 4.66, 4.74, 4.82], '#2E7D78'))}
        ${kpi('Piutang', 'receipt-text', 'gold', rupiahKpi(finance.receivablesTotal), `<span class="kpi-note">${finance.receivablesCount} faktur terbuka · ${rupiahShort(finance.receivablesOver90)} lebih dari 90 hari</span>`)}
        ${kpi('Utang jatuh tempo', 'hand-coins', '', rupiahKpi(finance.payablesDueTotal), `<span class="kpi-note">${rupiahShort(finance.payablesDue7d)} jatuh tempo dalam 7 hari</span>`)}
        ${kpi('Pendapatan · bulan berjalan', 'badge-dollar-sign', 'green', rupiahKpi(revenue), kpiDelta('0,1%', 'di atas anggaran', true), sparkline([11.2, 13.1, 14.8, 16.0, 17.2, 18.0, 18.4], '#2E7D78'))}
      </div>
      ${content}`;
  }

  /* ------------------------------------------------------------------------
     Inventory & Procurement
     ------------------------------------------------------------------------ */
  function stockStatusClass(status) { return status === 'ok' ? 'inhouse' : 'high'; }
  function poStatusClass(status) { return status === 'Received' ? 'inhouse' : status === 'In transit' ? 'arriving' : status === 'Approved' ? 'dueout' : 'draft'; }

  function viewInventory() {
    const inventory = BOOT.inventoryMetric || { stockValue: 0, variancePercent: 0 };
    const lowItems = STOCK_ITEMS.filter(i => i.status === 'low');
    const totalPurchase = PO_ITEMS.reduce((sum, po) => sum + po.total, 0);
    const usageMax = Math.max(...INVENTORY_USAGE.map(item => item.value), 1);
    return `
      ${pageHead(`
        <button class="btn btn-ghost" type="button" data-action="toast" data-message="Lembar stock opname dibuka untuk gudang utama."><i data-lucide="clipboard-check"></i>Stock opname</button>
        <button class="btn btn-primary" type="button" data-action="toast" data-message="Draf pesanan pembelian dibuat."><i data-lucide="plus"></i>Pesanan pembelian baru</button>
      `)}
      <div class="stat-grid">
        ${kpi('Stok tersedia', 'package-open', 'teal', rupiahKpi(inventory.stockValue), `<span class="kpi-note">Gudang utama, outlet, dan gudang lantai</span>`, sparkline([1.71, 1.76, 1.79, 1.82, 1.8, 1.83, 1.84], '#2E7D78'))}
        ${kpi('Item stok rendah', 'triangle-alert', 'gold', String(lowItems.length), `<span class="kpi-note">Di bawah target · disarankan diisi ulang</span>`)}
        ${kpi('Pesanan pembelian terbuka', 'truck', '', String(PO_ITEMS.length), `<span class="kpi-note">Komitmen ${rupiahShort(totalPurchase)}</span>`)}
        ${kpi('Selisih stok', 'scan-line', 'green', `${String(inventory.variancePercent || 0).replace('.', ',')}<span class="unit">%</span>`, kpiDelta('0,4 poin', 'lebih baik dari bulan lalu', true))}
      </div>

      <div class="grid-12">
        <section class="card col-8">
          <div class="card-head">
            <div><div class="card-title"><i data-lucide="package-search"></i>Pantauan stok</div><div class="card-sub">Item sering dipakai · tersedia vs target stok</div></div>
            <button class="btn btn-quiet btn-sm" type="button" data-action="toast" data-message="Buku stok dibuka di Odoo Inventaris.">Semua item <i data-lucide="arrow-right"></i></button>
          </div>
          <div class="table-wrap" style="margin-top:8px">
            <table class="data">
              <thead><tr><th>Item</th><th class="num">Tersedia</th><th class="num">Target</th><th>Cakupan</th><th>Status</th><th></th></tr></thead>
              <tbody>
                ${STOCK_ITEMS.map(item => {
                  const coverage = Math.min(100, Math.round(item.n / item.par * 100));
                  return `<tr>
                    <td><div class="stock-cell"><span class="stock-thumb"><i data-lucide="package"></i></span><div class="stock-mini"><strong>${item.name}</strong><small>${item.code} · ${item.category}</small></div></div></td>
                    <td class="num"><strong class="strong">${item.onHand}</strong><span class="sub">${item.unit}</span></td>
                    <td class="num">${item.par}<span class="sub">${item.unit}</span></td>
                    <td><div class="stock-level"><div class="bar-track"><div class="bar-fill ${coverage < 75 ? 'red' : coverage < 95 ? 'gold' : 'green'}" style="width:${coverage}%"></div></div><div class="item-sub" style="margin-top:4px">${coverage}% dari target</div></div></td>
                    <td><span class="chip ${stockStatusClass(item.status)}">${item.status === 'low' ? 'Stok rendah' : 'Sehat'}</span></td>
                    <td>${item.status === 'low' ? `<button class="btn btn-ghost btn-sm" type="button" data-action="reorder" data-id="${item.id}" data-item="${escapeHtml(item.name)}">Pesan ulang</button>` : '<span class="muted">—</span>'}</td>
                  </tr>`;
                }).join('')}
              </tbody>
            </table>
          </div>
          <div class="card-foot"><span>Dihitung 17 Des · siklus berikutnya 24 Des</span><span class="chip low">Tim gudang bertugas</span></div>
        </section>

        <div class="col-4 stack">
          <section class="card">
            <div class="card-head">
              <div><div class="card-title"><i data-lucide="shopping-basket"></i>Saran pemesanan ulang</div><div class="card-sub">${lowItems.length} item di bawah target</div></div>
              <button class="btn btn-quiet btn-sm" type="button" data-action="toast" data-message="Draf permintaan dibuat untuk semua item yang disarankan.">Buat permintaan</button>
            </div>
            <div class="card-body" style="padding-top:6px">
              ${lowItems.map(item => `<div class="leave-row"><span class="stock-thumb"><i data-lucide="package"></i></span><div class="meta"><div class="item-name">${item.name}</div><div class="item-sub">Pesan ${item.par - item.n} ${item.unit} untuk mencapai target</div></div><span class="chip high" style="padding:1px 6px;font-size:9px">${item.par - item.n} ${item.unit}</span></div>`).join('')}
            </div>
          </section>
          <section class="card">
            <div class="card-head"><div><div class="card-title"><i data-lucide="chart-pie"></i>Pemakaian per outlet</div><div class="card-sub">Harga pokok · bulan berjalan</div></div></div>
            <div class="card-body">
              ${barList(INVENTORY_USAGE, usageMax)}
            </div>
          </section>
        </div>
      </div>

      <div class="grid-12">
        <section class="card col-12">
          <div class="card-head">
            <div><div class="card-title"><i data-lucide="truck"></i>Pesanan pembelian berjalan</div><div class="card-sub">Komitmen terbuka di seluruh pemasok</div></div>
            <span class="chip arriving no-dot">${PO_ITEMS.length} PO terbuka</span>
          </div>
          <div class="table-wrap" style="margin-top:8px">
            <table class="data">
              <thead><tr><th>Pesanan pembelian</th><th>Pemasok</th><th class="num">Total</th><th>Progres penerimaan</th><th>Status</th><th>ETA</th></tr></thead>
              <tbody>
                ${PO_ITEMS.map(po => `<tr>
                  <td><strong class="strong">${po.id}</strong><span class="sub">${po.category}</span></td>
                  <td>${po.vendor}</td>
                  <td class="num">${rupiahShort(po.total)}</td>
                  <td><div class="po-progress"><div class="bar-track"><div class="bar-fill ${po.progress === 100 ? 'green' : 'teal'}" style="width:${po.progress}%"></div></div><span class="pct">${po.progress}%</span></div></td>
                  <td><span class="chip ${poStatusClass(po.status)}">${PO_STATUS_LABEL[po.status] || po.status}</span></td>
                  <td>${po.eta}<span class="sub">2026</span></td>
                </tr>`).join('')}
              </tbody>
            </table>
          </div>
          <div class="card-foot"><span>Penerimaan dicocokkan tiga arah dengan tagihan pemasok</span>${canAccessRoute('finance') ? '<a class="text-link" href="#/finance">Buka utang usaha <i data-lucide="arrow-right"></i></a>' : ''}</div>
        </section>
      </div>`;
  }

  /* ------------------------------------------------------------------------
     People & HRD
     ------------------------------------------------------------------------ */
  function viewPeople() {
    let depts = [
      { label: 'Tata Graha', value: 86 },
      { label: 'F&B', value: 74 },
      { label: 'Kantor Depan', value: 48 },
      { label: 'Spa', value: 22 },
      { label: 'Keuangan & Administrasi', value: 22 },
      { label: 'Teknik', value: 18 },
      { label: 'Penjualan & Pemasaran', value: 16 }
    ];
    let shifts = [
      { name: 'Pagi', time: '07:00–15:00', count: 132, pct: 88, avatars: ['KS','MA','PA','KD'], more: '+128 orang lagi bertugas' },
      { name: 'Siang', time: '15:00–23:00', count: 104, pct: 92, avatars: ['NP','WG','RA','DP'], more: '+100 orang lagi bertugas' },
      { name: 'Malam', time: '23:00–07:00', count: 28, pct: 100, avatars: ['SS','IW','IA','DA'], more: '+24 orang lagi bertugas' },
      { name: 'Cuti', time: 'Seharian', count: 22, pct: 100, avatars: ['NP','MS','KA','WE'], more: '4 jenis cuti' }
    ];
    if (BOOT.hrDepartments && BOOT.hrDepartments.length) depts = BOOT.hrDepartments;
    if (BOOT.hrShifts && BOOT.hrShifts.length) shifts = BOOT.hrShifts;
    const hr = BOOT.hrMetrics || {
      totalEmployees: 0, presentToday: 0, leaveToday: 0, absentToday: 0,
      openPositions: 0, openDepartments: 0, pendingPayrollItems: 0,
      payrollReadiness: 0, shiftCoverage: 0, frontLineCount: 0
    };
    const attendanceRate = hr.totalEmployees ? Math.round(hr.presentToday / hr.totalEmployees * 1000) / 10 : 0;
    const shiftCoverage = hr.shiftCoverage || 0;
    const payrollItems = HR_PAYROLL_ITEMS;
    const stageClass = stage => stage === 'Offer' ? 'inhouse' : stage === 'Interview' ? 'arriving' : 'dueout';
    return `
      ${pageHead(`
        <button class="btn btn-ghost" type="button" data-action="toast" data-message="Pipeline rekrutmen dibuka di Odoo Rekrutmen."><i data-lucide="briefcase-business"></i>Lowongan terbuka</button>
        <button class="btn btn-primary" type="button" data-action="toast" data-message="Proses penggajian dibuka untuk ditinjau."><i data-lucide="wallet-cards"></i>Jalankan penggajian</button>
      `)}
      <div class="stat-grid">
        ${kpi('Jumlah karyawan', 'users-round', '', fmt(hr.totalEmployees), `<span class="kpi-note">+6 dibanding bulan lalu · ${hr.frontLineCount} lini depan</span>`, sparkline([272, 276, 277, 279, 281, 284, 286], '#714B67'))}
        ${kpi('Hadir hari ini', 'user-check', 'green', `${fmt(hr.presentToday)}<span class="unit">/${fmt(hr.totalEmployees)}</span>`, kpiDelta(`${String(attendanceRate).replace('.', ',')}%`, 'kehadiran', true), sparkline([88, 90, 91, 89, 93, 92, 92], '#2E7D78'))}
        ${kpi('Lowongan terbuka', 'briefcase-business', 'gold', fmt(hr.openPositions), `<span class="kpi-note">Di ${hr.openDepartments} departemen</span>`)}
        ${kpi('Kesiapan penggajian', 'wallet-cards', 'teal', `${hr.payrollReadiness}<span class="unit">%</span>`, `<span class="kpi-note">Tanggal gaji 25 Des · ${hr.pendingPayrollItems} item perlu dikonfirmasi</span>`)}
      </div>

      <div class="grid-12">
        <section class="card col-8">
          <div class="card-head">
            <div><div class="card-title"><i data-lucide="user-check"></i>Kehadiran hari ini</div><div class="card-sub">Absen masuk dari kiosk dan aplikasi staf</div></div>
            <span class="chip inhouse">${fmt(hr.presentToday)} hadir</span>
          </div>
          <div class="table-wrap" style="margin-top:8px">
            <table class="data">
              <thead><tr><th>Karyawan</th><th>Departemen</th><th>Absen masuk</th><th>Status</th></tr></thead>
              <tbody>
                ${PEOPLE.map(p => `<tr>
                  <td><div class="person"><span class="avatar sm ${p.avatar}">${p.initials}</span><div class="person-copy"><strong>${p.name}</strong><small>${p.role}</small></div></div></td>
                  <td>${p.dept}</td>
                  <td>${p.check}<span class="sub">${p.check === '—' ? 'Tidak dijadwalkan' : 'WITA'}</span></td>
                  <td><span class="chip ${p.stateClass}">${p.state}</span></td>
                </tr>`).join('')}
              </tbody>
            </table>
          </div>
          <div class="card-foot"><span>Tim: ${fmt(hr.presentToday)} hadir · ${fmt(hr.leaveToday)} cuti · ${fmt(hr.absentToday)} absen</span><button class="btn btn-quiet btn-sm" type="button" data-action="toast" data-message="Daftar kehadiran dibuka di Odoo Kehadiran.">Daftar lengkap <i data-lucide="arrow-right"></i></button></div>
        </section>

        <section class="card col-4">
          <div class="card-head">
            <div><div class="card-title"><i data-lucide="palmtree"></i>Cuti hari ini</div><div class="card-sub">${fmt(hr.leaveToday)} rekan kerja · disetujui</div></div>
            <button class="btn btn-quiet btn-sm" type="button" data-action="toast" data-message="Kalender cuti dibuka.">Kalender <i data-lucide="calendar-days"></i></button>
          </div>
          <div class="card-body" style="padding-top:6px">
            ${LEAVE_TODAY.map(l => `<div class="leave-row"><span class="avatar sm ${l.avatar}">${l.initials}</span><div class="meta"><div class="item-name">${l.name}</div><div class="item-sub">${l.dept} · ${l.type}</div></div><span class="dates">${l.dates}</span></div>`).join('')}
            <div class="notice" style="margin-top:12px"><i data-lucide="info"></i><div>Kebutuhan Tata Graha sudah terpenuhi. Dua shift siang berjalan dengan kekurangan satu petugas.</div></div>
          </div>
        </section>
      </div>

      <div class="grid-12">
        <section class="card col-7">
          <div class="card-head">
            <div><div class="card-title"><i data-lucide="clock-3"></i>Cakupan shift</div><div class="card-sub">Jadwal hari ini · lini depan dan pendukung</div></div>
            <span class="chip inhouse">Semua shift tercakup</span>
          </div>
          <div class="card-body">
            <div class="shift-strip">
              ${shifts.map(s => `<div class="shift-card"><div class="top"><span>${s.name}</span><span>${s.pct}%</span></div><div class="time">${s.time}</div><div class="role">${s.count} staf dijadwalkan</div><div class="avatars">${s.avatars.map((a, i) => `<span class="avatar sm ${['teal','rose','gold','slate'][i % 4]}">${a}</span>`).join('')}</div><div class="more">${s.more}</div></div>`).join('')}
            </div>
            <div class="progress-meta" style="margin-top:14px"><span>Tingkat keterisian shift</span><span><strong style="color:var(--ink)">${String(shiftCoverage).replace('.', ',')}%</strong> dari kebutuhan cakupan</span></div>
            <div class="bar-track" style="margin-top:7px"><div class="bar-fill green" style="width:${shiftCoverage}%"></div></div>
          </div>
        </section>

        <section class="card col-5">
          <div class="card-head">
            <div><div class="card-title"><i data-lucide="wallet-cards"></i>Proses penggajian · Desember</div><div class="card-sub">Batas 25 Des · ${fmt(hr.totalEmployees)} rekan kerja</div></div>
            <span class="chip inhouse">${hr.payrollReadiness}% siap</span>
          </div>
          <div class="card-body">
            <div class="hk-progress"><div class="bar-track"><div class="bar-fill teal" style="width:${hr.payrollReadiness}%"></div></div><span class="small muted">Hampir siap</span></div>
            <div class="checklist" style="margin-top:16px">
              ${payrollItems.map(item => `
                <div class="check-item ${item.state === 'done' ? 'done' : ''}">
                  <span class="box"><i data-lucide="check"></i></span>
                  <span>${item.name}</span>
                  <span class="spacer"></span>
                  <span class="state">${item.when}</span>
                </div>`).join('')}
            </div>
            <div class="notice" style="margin-top:14px"><i data-lucide="shield-check"></i><div>Penggajian dihitung dalam simulasi dan direkonsiliasi dengan November sebelum dirilis.</div></div>
          </div>
          <div class="card-foot"><span>Penanggung jawab <strong style="color:var(--ink)">SDM &amp; Keuangan</strong></span><button class="btn btn-quiet btn-sm" type="button" data-action="toast" data-message="Lembar tinjauan penggajian dibuka.">Tinjau proses <i data-lucide="arrow-right"></i></button></div>
        </section>
      </div>

      <div class="grid-12">
        <section class="card col-7">
          <div class="card-head">
            <div><div class="card-title"><i data-lucide="briefcase-business"></i>Lowongan terbuka</div><div class="card-sub">Pipeline rekrutmen · ${fmt(hr.openPositions)} lowongan</div></div>
            <button class="btn btn-quiet btn-sm" type="button" data-action="toast" data-message="Formulir lowongan baru dibuka di Odoo Rekrutmen.">Pasang lowongan <i data-lucide="plus"></i></button>
          </div>
          <div class="table-wrap" style="margin-top:8px">
            <table class="data compact">
              <thead><tr><th>Posisi</th><th>Departemen</th><th class="num">Lowongan</th><th>Tahap</th><th class="num">Hari terbuka</th></tr></thead>
              <tbody>
                ${OPEN_ROLES.map(role => `<tr><td><strong class="strong">${role.role}</strong></td><td>${role.dept}</td><td class="num">${role.openings}</td><td><span class="chip ${stageClass(role.stage)}">${STAGE_LABEL[role.stage] || role.stage}</span></td><td class="num">${role.days}</td></tr>`).join('')}
              </tbody>
            </table>
          </div>
          <div class="card-foot"><span>2 tawaran terkirim · 4 kandidat dalam wawancara</span><button class="btn btn-quiet btn-sm" type="button" data-action="toast" data-message="Pipeline kandidat dibuka.">Pipeline <i data-lucide="arrow-right"></i></button></div>
        </section>
        <section class="card col-5">
          <div class="card-head"><div><div class="card-title"><i data-lucide="building-2"></i>Jumlah karyawan per departemen</div><div class="card-sub">Karyawan aktif · total ${fmt(hr.totalEmployees)}</div></div></div>
          <div class="card-body">
            <div class="headcount-chart">
              ${depts.map(d => `<div class="hc-row"><span>${d.label}</span><span class="bar-track"><span class="bar-fill ${d.value > 70 ? 'teal' : ''}" style="width:${Math.round(d.value / 86 * 100)}%"></span></span><span class="v">${d.value}</span></div>`).join('')}
            </div>
            <div class="notice success" style="margin-top:16px"><i data-lucide="trending-up"></i><div>Jumlah karyawan Tata Graha sesuai rencana setelah tiga karyawan baru bulan ini.</div></div>
          </div>
        </section>
      </div>`;
  }

  /* ------------------------------------------------------------------------
     Reports
     ------------------------------------------------------------------------ */
  function columnChart(labels, values, opts = {}) {
    const W = 720, H = 242, pad = { l: 42, r: 14, t: 18, b: 36 };
    const max = opts.max || 100;
    const suffix = opts.suffix || '%';
    const x = i => pad.l + pad.r + (i * (W - pad.l - pad.r * 2)) / (labels.length - 1) + 0 - pad.r; // keep labels aligned to bar centres below
    const plotW = W - pad.l - pad.r;
    const slot = plotW / labels.length;
    const barW = Math.min(46, slot * 0.52);
    const cx = i => pad.l + slot * i + slot / 2;
    const y = v => pad.t + ((max - v) / max) * (H - pad.t - pad.b);
    const gridVals = [0, max * .25, max * .5, max * .75, max];
    const grids = gridVals.map(v => `<line class="chart-grid" x1="${pad.l}" y1="${y(v).toFixed(1)}" x2="${W - pad.r}" y2="${y(v).toFixed(1)}"/><text class="chart-tip" x="${pad.l - 9}" y="${(y(v) + 3.5).toFixed(1)}" text-anchor="end">${Math.round(v)}${suffix}</text>`).join('');
    const bars = values.map((v, i) => {
      const top = y(v);
      const h = Math.max(2, H - pad.b - top);
      return `<rect x="${(cx(i) - barW / 2).toFixed(1)}" y="${top.toFixed(1)}" width="${barW.toFixed(1)}" height="${h.toFixed(1)}" rx="6" fill="${v >= 92 ? '#1F5555' : v >= 86 ? '#4C8B85' : '#C8A15D'}" opacity="${v >= 92 ? '1' : '0.85'}"/><text class="chart-label" x="${cx(i).toFixed(1)}" y="${(top - 8).toFixed(1)}" text-anchor="middle" style="font-weight:600;fill:#443644">${v}${suffix}</text>`;
    }).join('');
    const xLabels = labels.map((label, i) => `<text class="chart-label" x="${cx(i).toFixed(1)}" y="${H - 12}" text-anchor="middle">${label}</text>`).join('');
    return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="${opts.aria || 'Grafik kolom'}">${grids}${bars}${xLabels}</svg>`;
  }

  function viewReports() {
    const report = BOOT.reportMetric || {
      scheduledCount: 0, exportsMonth: 0, freshnessMinutes: 0, lastRefresh: '',
      heatmapAverage: 0, almostFullDays: 0, avgAdr: 0
    };
    const forecastRows = (BOOT.reportForecast && BOOT.reportForecast.length ? BOOT.reportForecast : [
      { label: 'Sab 19', dateLabel: '19 Des', value: 96 },
      { label: 'Min 20', dateLabel: '20 Des', value: 94 },
      { label: 'Sen 21', dateLabel: '21 Des', value: 88 },
      { label: 'Sel 22', dateLabel: '22 Des', value: 82 },
      { label: 'Rab 23', dateLabel: '23 Des', value: 86 },
      { label: 'Kam 24', dateLabel: '24 Des', value: 91 },
      { label: 'Jum 25', dateLabel: '25 Des', value: 97 }
    ]);
    const forecastLabels = forecastRows.map(row => row.label);
    const forecastValues = forecastRows.map(row => row.value);
    const peak = forecastRows.reduce((best, row) => row.value > best.value ? row : best, forecastRows[0] || { value: 0, dateLabel: '' });
    const heat = (BOOT.reportHeatmap && BOOT.reportHeatmap.length ? BOOT.reportHeatmap : [3, 4, 4, 5, 4, 5, 5, 2, 3, 3, 4, 4, 5, 4, 2, 2, 3, 3, 4, 4, 3]);
    const paceRows = (BOOT.reportPace && BOOT.reportPace.length ? BOOT.reportPace : [
      { label: 'Tingkat hunian', note: '% kamar terjual', actual: '90,0%', budget: '86,0%', variance: '+4,0 poin', status: 'above' },
      { label: 'ADR', note: 'Pendapatan kamar ÷ kamar terjual', actual: 'Rp 2,45 jt', budget: 'Rp 2,38 jt', variance: '+2,9%', status: 'above' },
      { label: 'RevPAR', note: 'Pendapatan kamar ÷ kamar tersedia', actual: 'Rp 2,21 jt', budget: 'Rp 2,05 jt', variance: '+7,9%', status: 'above' },
      { label: 'Porsi langsung', note: 'Porsi pendapatan kamar langsung', actual: '42,0%', budget: '45,0%', variance: '−3,0 poin', status: 'below' }
    ]);
    const aboveCount = paceRows.filter(row => row.status === 'above').length;
    const reportChannels = CHANNELS.map((channel, index) => ({
      label: channel.name.startsWith('Langsung —') ? 'Langsung' : channel.name.replace(' & GDS', ''),
      value: channel.value,
      color: index === 0 ? 'teal' : (index === 2 || index === 4 ? 'gold' : '')
    }));
    const reportSourceMax = Math.max(...reportChannels.map(channel => channel.value), 1);
    return `
      ${pageHead(`
        <button class="btn btn-ghost" type="button" data-action="toast" data-message="Penjadwal laporan dibuka."><i data-lucide="calendar-clock"></i>Jadwalkan laporan</button>
        <button class="btn btn-primary" type="button" data-action="export-reports"><i data-lucide="download"></i>Ekspor semua</button>
      `)}
      <div class="stat-grid">
        ${kpi('Laporan terjadwal', 'calendar-clock', '', fmt(report.scheduledCount), `<span class="kpi-note">Di keuangan, operasional, dan layanan tamu</span>`)}
        ${kpi('Ekspor bulan ini', 'file-down', 'teal', fmt(report.exportsMonth), kpiDelta('18%', 'dibanding bulan lalu'), sparkline([90, 98, 105, 114, 126, 138, 146], '#2E7D78'))}
        ${kpi('Kesegaran data', 'refresh-cw', 'green', `${report.freshnessMinutes}<span class="unit">mnt</span>`, `<span class="kpi-note">Dasbor operasional diperbarui setiap ${report.freshnessMinutes} menit</span>`)}
        ${kpi('Penyegaran terakhir', 'clock-3', 'gold', report.lastRefresh, `<span class="kpi-note">Semua sumber data sehat</span>`)}
      </div>

      <div class="grid-12">
        <section class="card col-8">
          <div class="card-head">
            <div><div class="card-title"><i data-lucide="chart-column"></i>Proyeksi tingkat hunian · 7 hari ke depan</div><div class="card-sub">Yang sudah terpesan · % dari 120 kamar · dari ketersediaan PMS</div></div>
            <span class="chip inhouse">Puncak ${peak.value}% pada ${peak.dateLabel}</span>
          </div>
          <div class="card-body">
            <div class="chart-wrap">${columnChart(forecastLabels, forecastValues, { max: 100, aria: 'Proyeksi tingkat hunian tujuh hari ke depan' })}</div>
            <div class="chart-legend"><span class="legend-item"><span class="legend-dot" style="background:#1F5555"></span>≥ 92%</span><span class="legend-item"><span class="legend-dot" style="background:#4C8B85"></span>86–91%</span><span class="legend-item"><span class="legend-dot" style="background:#C8A15D"></span>Di bawah 86%</span><span style="margin-left:auto">Pekan Natal cepat terisi</span></div>
          </div>
        </section>

        <section class="card col-4">
          <div class="card-head"><div><div class="card-title"><i data-lucide="pie-chart"></i>Bauran sumber · bulan berjalan</div><div class="card-sub">Porsi malam kamar</div></div></div>
          <div class="card-body">
            ${barList(reportChannels, reportSourceMax)}
            <div class="notice success" style="margin-top:16px"><i data-lucide="check-circle-2"></i><div>Langsung unggul 3,8 poin dari bulan lalu dan menjadi kanal berbiaya terendah setelah tamu datang langsung.</div></div>
          </div>
        </section>
      </div>

      <div class="grid-12">
        <section class="card col-5">
          <div class="card-head">
            <div><div class="card-title"><i data-lucide="calendar-range"></i>Peta panas tingkat hunian</div><div class="card-sub">21 hari ke depan · menurut tanggal kedatangan</div></div>
            <span class="chip arriving no-dot">Bergulir</span>
          </div>
          <div class="card-body">
            <div class="heatmap">
              ${['Sen','Sel','Rab','Kam','Jum','Sab','Min'].map(d => `<div class="heat-label">${d}</div>`).join('')}
              ${heat.map(level => `<div class="heat-cell l${level}" title="Level hunian ${level}"></div>`).join('')}
            </div>
            <div class="chart-legend" style="margin-top:12px;justify-content:space-between">
              <span>Rendah</span>
              <span style="display:inline-flex;gap:4px;align-items:center">${[0,1,2,3,4,5].map(i => `<span style="width:13px;height:8px;border-radius:2px;display:inline-block;background:${['#F0EBE5','#E8DEE5','#D6C2D2','#B793AE','#8B627F','#5B3754'][i]}"></span>`).join('')}</span>
              <span>Penuh</span>
            </div>
            <div class="mini-metrics" style="margin-top:16px">
              <div class="mini-metric"><div class="v">${String(report.heatmapAverage).replace('.', ',')}%</div><div class="l">Rata-rata hunian 21 hari</div></div>
              <div class="mini-metric"><div class="v">${report.almostFullDays}</div><div class="l">Tanggal hampir penuh</div></div>
              <div class="mini-metric"><div class="v">${rupiahShort(report.avgAdr)}</div><div class="l">Rata-rata ADR terpesan</div></div>
            </div>
          </div>
        </section>

        <section class="card col-7">
          <div class="card-head">
            <div><div class="card-title"><i data-lucide="gauge"></i>Laju terhadap anggaran</div><div class="card-sub">Metrik utama hari ini terhadap anggaran Desember</div></div>
            <span class="chip inhouse">${aboveCount} dari ${paceRows.length} di atas</span>
          </div>
          <div class="table-wrap" style="margin-top:8px">
            <table class="data compact">
              <thead><tr><th>Metrik</th><th class="num">Hari ini</th><th class="num">Anggaran</th><th class="num">Selisih</th><th>Status</th></tr></thead>
              <tbody>
                ${paceRows.map(row => `<tr><td><strong class="strong">${row.label}</strong><span class="sub">${row.note}</span></td><td class="num">${row.actual}</td><td class="num">${row.budget}</td><td class="num" style="color:${row.status === 'above' ? 'var(--green)' : 'var(--red)'}">${row.variance}</td><td><span class="chip ${row.status === 'above' ? 'inhouse' : 'dueout'}">${row.status === 'above' ? 'Di atas' : 'Di bawah'}</span></td></tr>`).join('')}
              </tbody>
            </table>
          </div>
          <div class="card-foot"><span>Sumber: Laporan M-AI HMS · diperbarui ${report.lastRefresh} WITA</span><button class="btn btn-quiet btn-sm" type="button" data-action="toast" data-message="Komentar selisih ditambahkan ke arahan pagi.">Tambah komentar <i data-lucide="arrow-right"></i></button></div>
        </section>
      </div>

      <section class="card" style="margin-top:18px">
        <div class="card-head">
          <div><div class="card-title"><i data-lucide="library-big"></i>Pustaka laporan</div><div class="card-sub">Definisi terkelola dengan penanggung jawab, jadwal, dan silsilah data</div></div>
          <button class="btn btn-quiet btn-sm" type="button" data-action="toast" data-message="Filter katalog laporan dibuka.">Semua laporan <i data-lucide="arrow-right"></i></button>
        </div>
        <div class="card-body">
          <div class="report-grid">
            ${REPORT_CARDS.map(report => `<button class="report-card" type="button" data-action="open-report" data-report="${escapeHtml(report.name)}"><span class="report-icon ${report.tone}"><i data-lucide="${report.icon}"></i></span><span class="report-name">${report.name}</span><span class="report-desc">${report.desc}</span><span class="report-meta"><span>${report.schedule}</span><span class="chip ${report.tag === 'Terjadwal' ? 'inhouse' : 'neutral'} no-dot" style="padding:1px 6px;font-size:9px">${report.tag}</span></span></button>`).join('')}
          </div>
        </div>
      </section>`;
  }

  /* ------------------------------------------------------------------------
     View registry
     ------------------------------------------------------------------------ */
  const VIEW_RENDERERS = {
    command: viewCommand,
    frontdesk: viewFrontdesk,
    reservations: viewReservations,
    housekeeping: viewHousekeeping,
    helpdesk: viewHelpdesk,
    booking: viewBooking,
    loyalty: viewLoyalty,
    finance: viewFinance,
    inventory: viewInventory,
    people: viewPeople,
    reports: viewReports
  };

  /* ------------------------------------------------------------------------
     Overlay: reservation drawer
     ------------------------------------------------------------------------ */
  const STAY_PROGRESS = {
    arriving: { label: 'Kedatangan hari ini', time: 'ETA 14:10 · kamar siap', step: 4 },
    inhouse: { label: 'Sudah check-in', time: 'Hari ini · 13:10', step: 4 },
    dueout: { label: 'Akan check-out hari ini', time: 'Paling lambat 12:00 · lunasi folio', step: 4 },
    confirmed: { label: 'Kedatangan dijadwalkan', time: '18 Des · 15:00', step: 4 },
    checkedout: { label: 'Sudah check-out', time: 'Hari ini · 11:42', step: 4 },
    cancelled: { label: 'Dibatalkan', time: '17 Des · 16:42', step: 4 }
  };

  function reservationTimeline(r) {
    const progress = STAY_PROGRESS[r.status] || STAY_PROGRESS.confirmed;
    const step4 = progress.step;
    const items = [
      { title: 'Reservasi dibuat', time: '12 Nov · 09:14', state: 'done' },
      { title: 'Dikonfirmasi oleh ' + (r.source === 'Direct' || r.source === 'Website' ? 'situs web' : r.source === 'Front desk' ? 'resepsionis' : r.source), time: '12 Nov · 09:16', state: 'done' },
      { title: 'Pesan pra-kedatangan terkirim', time: '17 Des · 10:20', state: 'done' },
      { title: progress.label, time: progress.time, state: step4 === 4 ? 'current' : 'done' }
    ];
    return items.map(item => `<div class="timeline-item ${item.state}"><div class="title">${item.title}</div><div class="time">${item.time}</div></div>`).join('');
  }

  function reservationDrawer(r) {
    const action = r.status === 'arriving'
      ? `<button class="btn btn-primary" type="button" data-action="checkin" data-id="${r.id}"><i data-lucide="log-in"></i>Check-in</button>`
      : r.status === 'dueout'
        ? `<button class="btn btn-gold" type="button" data-action="checkout" data-id="${r.id}"><i data-lucide="log-out"></i>Check-out</button>`
        : `<button class="btn btn-primary" type="button" data-action="toast" data-message="Pesan tamu dibuka di versi lengkap."><i data-lucide="message-square"></i>Kirim pesan ke tamu</button>`;
    return `
      <div class="scrim" data-action="close-overlay"></div>
      <aside class="drawer" role="dialog" aria-modal="true" aria-label="Reservasi ${r.id}">
        <div class="drawer-head">
          <div>
            <div class="eyebrow" style="margin-bottom:6px">Reservasi · ${r.id}</div>
            <h2>${escapeHtml(r.guest)}</h2>
            <div class="sub">${r.country} · ${r.adults} dewasa${r.children ? ` · ${r.children} anak` : ''} · ${SOURCE_LABEL[r.source] || r.source}</div>
          </div>
          <button class="drawer-close" type="button" data-action="close-overlay" aria-label="Tutup"><i data-lucide="x"></i></button>
        </div>
        <div class="drawer-body">
          <div class="guest-hero">
            <span class="avatar lg ${r.avatar}">${r.initials}</span>
            <div class="meta">
              <h3>${escapeHtml(r.guest)} ${r.vip ? '<span class="chip vip no-dot" style="padding:1px 6px;font-size:9px;vertical-align:2px">VIP</span>' : ''}</h3>
              <div class="sub">Anggota ${r.tier} · ${r.email}</div>
            </div>
            ${statusChip(r.status)}
          </div>

          <div class="info-grid">
            <div class="info-item"><div class="l">Kamar</div><div class="v">${r.room} · ${r.roomType}<small>${rupiah(Math.round(r.total / r.nights))} per malam</small></div></div>
            <div class="info-item"><div class="l">Menginap</div><div class="v">${r.checkIn} – ${r.checkOut}<small>${r.nights} malam · 2026</small></div></div>
            <div class="info-item"><div class="l">Kanal</div><div class="v">${SOURCE_LABEL[r.source] || r.source}<small>${r.source === 'Direct' || r.source === 'Website' ? 'Tanpa komisi' : 'Berlaku komisi'}</small></div></div>
            <div class="info-item"><div class="l">Nilai reservasi</div><div class="v">${rupiah(r.total)}<small>${r.nights} malam · kamar dan paket</small></div></div>
          </div>

          <div>
            <div class="drawer-section-title">Ringkasan folio</div>
            <div class="drawer-amounts">
              <div class="amount-row"><span>Total reservasi</span><strong>${rupiah(r.total)}</strong></div>
              <div class="amount-row"><span>Dibayar / deposit diterima</span><strong>${rupiah(r.paid)}</strong></div>
              <div class="amount-row total"><span>Saldo</span><strong>${rupiah(r.balance)}</strong></div>
            </div>
          </div>

          <div>
            <div class="drawer-section-title">Perjalanan tamu</div>
            <div class="timeline">${reservationTimeline(r)}</div>
          </div>

          <div class="notice ${r.status === 'cancelled' ? 'danger' : r.vip ? '' : 'info'}">
            <i data-lucide="${r.status === 'cancelled' ? 'ban' : r.vip ? 'star' : 'info'}"></i>
            <div>${r.status === 'cancelled' ? 'Reservasi ini dibatalkan. Kebijakan pembatalan telah ditinjau dan tidak ada saldo yang harus dibayar.' : r.vip ? 'Anggota Reserve: siapkan sambutan, opsi check-out terlambat 16.00, dan sapaan pribadi dari manajer bertugas.' : 'Preferensi dan catatan pra-kedatangan tertaut dari profil tamu. Satu permintaan tempat tidur ekstra masih tertunda untuk menginap ini.'}</div>
          </div>
        </div>
        <div class="drawer-foot">
          <button class="btn btn-ghost" type="button" data-action="toast" data-message="Folio dibuka di pratinjau Akuntansi."><i data-lucide="receipt-text"></i>Buka folio</button>
          ${action}
        </div>
      </aside>`;
  }

  /* ------------------------------------------------------------------------
     Overlay: modals
     ------------------------------------------------------------------------ */
  function checkinModal(r) {
    const hasLiveOptions = Array.isArray(r.roomOptions);
    const options = (hasLiveOptions
      ? r.roomOptions.map(option => ({ id: option.id || '', number: option.number, label: option.label }))
      : (ROOM_OPTIONS[r.roomType] || [[r.room, 'Siap']]).map(([number, label]) => ({ id: '', number, label }))).slice();
    if (!hasLiveOptions && r.room && !options.some(o => o.number === r.room)) options.unshift({ id: '', number: r.room, label: 'Siap' });
    const selected = state.modal.room || r.room;
    return `
      <div class="modal-head">
        <div>
          <div class="eyebrow" style="margin-bottom:6px">Resepsionis · check-in</div>
          <h2>Selamat datang, ${escapeHtml(r.guest.split(' ')[0])}.</h2>
          <div class="sub">${r.id} · ${r.roomType} · ${r.nights} malam · ${r.checkIn} – ${r.checkOut}</div>
        </div>
        <button class="drawer-close" type="button" data-action="close-overlay" aria-label="Tutup"><i data-lucide="x"></i></button>
      </div>
      <div class="modal-body">
        <div class="wizard-steps">
          <span class="wizard-step"><span class="n"><i data-lucide="check" style="width:10px;height:10px"></i></span>Tamu terverifikasi</span>
          <span class="line"></span>
          <span class="wizard-step active"><span class="n">2</span>Tetapkan kamar</span>
          <span class="line"></span>
          <span class="wizard-step"><span class="n">3</span>Deposit &amp; kunci</span>
        </div>

        <div class="notice success"><i data-lucide="shield-check"></i><div><strong style="font-weight:600">Identitas dan reservasi terkonfirmasi.</strong> ${escapeHtml(r.guest)}, ${r.country}, ${r.adults} dewasa${r.children ? `, ${r.children} anak` : ''}. ${r.vip ? 'Anggota Reserve — terapkan sambutan VIP.' : ''}</div></div>

        <div>
          <div class="drawer-section-title" style="margin-bottom:9px">Tetapkan kamar <span style="font-weight:400;letter-spacing:0;text-transform:none;color:var(--muted)">· ${r.roomType}</span></div>
          <div class="room-pick-grid">
            ${options.map(option => `<button type="button" class="room-pick ${selected === option.number ? 'selected' : ''}" data-action="pick-room" data-room="${option.number}" data-room-id="${option.id}">${option.number}<small>${option.label}</small></button>`).join('')}
          </div>
        </div>

        <div class="drawer-amounts">
          <div class="amount-row"><span>Biaya kamar · ${r.nights} malam</span><strong>${rupiah(r.total)}</strong></div>
          <div class="amount-row"><span>Deposit sudah diterima</span><strong>${rupiah(r.paid)}</strong></div>
          <div class="amount-row total"><span>Saldo setelah check-in</span><strong>${rupiah(r.total - r.paid)}</strong></div>
        </div>

        <div class="deposit-row"><input type="checkbox" id="checkin-id-verified" checked> <label for="checkin-id-verified">Paspor / KTP telah dilihat dan registrasi tamu ditandatangani</label></div>
        <div class="deposit-row"><input type="checkbox" id="checkin-key" checked> <label for="checkin-key">Kode kartu kunci dan selesaikan pengarahan sambutan</label></div>
      </div>
      <div class="modal-foot">
        <button class="btn btn-ghost" type="button" data-action="close-overlay">Batal</button>
        <button class="btn btn-primary" type="button" data-action="complete-checkin"><i data-lucide="check"></i>Selesaikan check-in</button>
      </div>`;
  }

  function checkoutModal(r) {
    return `
      <div class="modal-head">
        <div>
          <div class="eyebrow" style="margin-bottom:6px">Resepsionis · check-out</div>
          <h2>Selamat jalan, ${escapeHtml(r.guest.split(' ')[0])}.</h2>
          <div class="sub">${r.id} · Kamar ${r.room} · ${r.nights} malam · berangkat hari ini</div>
        </div>
        <button class="drawer-close" type="button" data-action="close-overlay" aria-label="Tutup"><i data-lucide="x"></i></button>
      </div>
      <div class="modal-body">
        <div class="notice ${r.balance > 0 ? '' : 'success'}"><i data-lucide="${r.balance > 0 ? 'credit-card' : 'check-circle-2'}"></i><div>${r.balance > 0 ? `<strong style="font-weight:600">Saldo terutang ${rupiah(r.balance)}.</strong> Terima pembayaran dan tutup folio sebelum melepas kamar.` : '<strong style="font-weight:600">Folio sudah lunas.</strong> Tidak ada saldo tersisa — lepas kamar setelah cek minibar singkat.'}</div></div>
        <div class="drawer-amounts">
          <div class="amount-row"><span>Total reservasi</span><strong>${rupiah(r.total)}</strong></div>
          <div class="amount-row"><span>Dibayar hingga kini</span><strong>${rupiah(r.paid)}</strong></div>
          <div class="amount-row total"><span>Saldo yang harus dilunasi</span><strong>${rupiah(r.balance)}</strong></div>
        </div>
        <div class="form-grid">
          <div class="field"><label>Metode pembayaran</label><select id="checkout-method"><option>Visa ·•• 4821</option><option>Tunai — Rp</option><option>QRIS</option><option>Buku besar korporat → akun korporat</option></select></div>
          <div class="field"><label>Tindakan folio</label><select id="checkout-action"><option>Kirim faktur lewat email ke tamu</option><option>Cetak faktur</option><option>Email dan cetak</option></select></div>
        </div>
        <div class="deposit-row"><input type="checkbox" id="checkout-minibar" checked> <label for="checkout-minibar">Minibar diperiksa dan kartu kunci dikembalikan</label></div>
        <div class="deposit-row"><input type="checkbox" id="checkout-feedback" checked> <label for="checkout-feedback">Kirim permintaan ulasan menginap dalam 2 jam</label></div>
      </div>
      <div class="modal-foot">
        <button class="btn btn-ghost" type="button" data-action="close-overlay">Batal</button>
        <button class="btn btn-gold" type="button" data-action="complete-checkout"><i data-lucide="log-out"></i>Lunasi &amp; check-out</button>
      </div>`;
  }

  function roomModal(room) {
    const label = room.status === 'occupied' ? 'Terisi' : room.status === 'clean' ? 'Kosong · siap' : room.status === 'dirty' ? 'Kosong · kotor' : 'Dalam perbaikan';
    const sub = room.status === 'occupied' ? `${room.guest} · berangkat ${room.checkout}` : room.status === 'clean' ? 'Sudah diperiksa dan siap dijual' : room.status === 'dirty' ? 'Tata Graha belum merilis kamar' : room.reason;
    return `
      <div class="modal-head">
        <div>
          <div class="eyebrow" style="margin-bottom:6px">Papan Kamar · lantai ${room.floor}</div>
          <h2>Kamar ${room.number}</h2>
          <div class="sub">${room.roomType} · ${label}</div>
        </div>
        <button class="drawer-close" type="button" data-action="close-overlay" aria-label="Tutup"><i data-lucide="x"></i></button>
      </div>
      <div class="modal-body">
        <div class="info-grid">
          <div class="info-item"><div class="l">Tipe kamar</div><div class="v">${room.roomType}<small>${(ROOM_TYPE_BEDS[room.roomType] || {}).label || ''}</small></div></div>
          <div class="info-item"><div class="l">Status saat ini</div><div class="v">${label}<small>${sub}</small></div></div>
          <div class="info-item"><div class="l">Tamu</div><div class="v">${room.status === 'occupied' ? escapeHtml(room.guest) : '—'}<small>${room.status === 'occupied' ? 'Keberangkatan ' + room.checkout : 'Tidak ada tamu di kamar'}</small></div></div>
          <div class="info-item"><div class="l">Tata Graha</div><div class="v">${room.status === 'dirty' ? 'Menunggu dibersihkan' : room.status === 'clean' ? 'Dirilis Tata Graha' : room.status === 'ooo' ? 'Diblokir teknik' : 'Layanan kamar menginap'}<small>Lantai ${room.floor} · ${room.roomType}</small></div></div>
        </div>
        ${room.status === 'ooo' ? `<div class="notice danger"><i data-lucide="wrench"></i><div>Dalam perbaikan: <strong style="font-weight:600">${room.reason}</strong>. Tiket teknik tertaut dan kamar diblokir dari penjualan.</div></div>` : ''}
        ${room.status === 'dirty' ? `<div class="notice"><i data-lucide="sparkles"></i><div>Kamar kotor. Menandai siap hanya boleh dilakukan setelah daftar periksa inspeksi selesai.</div></div>` : ''}
        ${room.status === 'occupied' ? `<div class="notice info"><i data-lucide="concierge-bell"></i><div>Kamar terisi. Periksa folio atau buka menginap tamu untuk permintaan layanan.</div></div>` : ''}
      </div>
      <div class="modal-foot">
        <button class="btn btn-ghost" type="button" data-action="toast" data-message="Alur tiket pemeliharaan dibuka di versi lengkap."><i data-lucide="wrench"></i>Laporkan kendala</button>
        ${room.status === 'dirty' ? `<button class="btn btn-primary" type="button" data-action="complete-room-clean" data-room="${room.number}"><i data-lucide="check"></i>Tandai bersih</button>` : room.status === 'ooo' ? `<button class="btn btn-primary" type="button" data-action="complete-room-clean" data-room="${room.number}"><i data-lucide="check"></i>Rilis kamar</button>` : `<button class="btn btn-primary" type="button" data-action="toast" data-message="Folio kamar ${room.number} dibuka di pratinjau."><i data-lucide="receipt-text"></i>Buka folio</button>`}
      </div>`;
  }

  function newReservationModal() {
    const guestOptions = MEMBERS
      .filter(member => member.partnerId)
      .sort((a, b) => (a.name || '').localeCompare(b.name || ''))
      .map(member => `<option value="${member.partnerId}">${escapeHtml(member.name)}</option>`)
      .join('');
    const roomTypeOptions = [...ROOM_TYPES]
      .sort((a, b) => (a.name || '').localeCompare(b.name || ''))
      .map(roomType => `<option value="${roomType.id}">${escapeHtml(roomType.name)}</option>`)
      .join('');
    const sourceOptions = RESERVATION_SOURCES
      .map(source => `<option value="${source.id}">${escapeHtml(source.name)}</option>`)
      .join('');
    return `
      <div class="modal-head">
        <div>
          <div class="eyebrow" style="margin-bottom:6px">Reservasi · pemesanan baru</div>
          <h2>Buat reservasi</h2>
          <div class="sub">Ketersediaan dan tarif diperiksa ulang saat Anda menyimpan.</div>
        </div>
        <button class="drawer-close" type="button" data-action="close-overlay" aria-label="Tutup"><i data-lucide="x"></i></button>
      </div>
      <div class="modal-body">
        <div class="form-grid">
          <div class="field"><label for="nr-guest">Tamu</label><select id="nr-guest"><option value="">Pilih tamu…</option>${guestOptions}<option value="__new__">+ Tamu baru…</option></select></div>
          <div class="field" id="nr-guest-new-wrap" style="display:none"><label for="nr-guest-new">Nama tamu baru</label><input id="nr-guest-new" placeholder="mis. Maya Kusuma" autocomplete="off"></div>
          <div class="field" id="nr-contact-wrap" style="display:none"><label for="nr-email">Email atau telepon</label><input id="nr-email" placeholder="tamu@email.com" autocomplete="off"></div>
          <div class="field"><label for="nr-type">Tipe kamar</label><select id="nr-type">${roomTypeOptions}</select></div>
          <div class="field"><label for="nr-source">Kanal</label><select id="nr-source">${sourceOptions}</select></div>
          <div class="field"><label for="nr-in">Check-in</label><input id="nr-in" type="date" value="${BOOT.todayIso || '2026-12-18'}"></div>
          <div class="field"><label for="nr-out">Check-out</label><input id="nr-out" type="date" value="${BOOT.defaultCheckoutIso || '2026-12-21'}"></div>
          <div class="field"><label for="nr-adults">Dewasa</label><select id="nr-adults"><option>1</option><option selected>2</option><option>3</option><option>4</option></select></div>
          <div class="field"><label for="nr-children">Anak</label><select id="nr-children"><option selected>0</option><option>1</option><option>2</option><option>3</option></select></div>
        </div>
        <div class="field"><label for="nr-notes">Catatan untuk tim</label><textarea id="nr-notes" placeholder="Preferensi, perayaan, waktu kedatangan, atau instruksi tagihan…"></textarea></div>
        <div class="notice info"><i data-lucide="info"></i><div>Tarif termasuk pajak dan layanan. Aturan deposit dan pembatalan mengikuti rencana tarif yang dipilih.</div></div>
      </div>
      <div class="modal-foot">
        <button class="btn btn-ghost" type="button" data-action="close-overlay">Batal</button>
        <button class="btn btn-primary" type="button" data-action="submit-reservation"><i data-lucide="calendar-plus"></i>Buat reservasi</button>
      </div>`;
  }

  function newTicketModal() {
    const guestOptions = MEMBERS
      .filter(member => member.numericId)
      .sort((a, b) => (a.name || '').localeCompare(b.name || ''))
      .map(member => `<option value="${member.numericId}">${escapeHtml(member.name)}</option>`)
      .join('');
    const roomOptions = [...ROOMS]
      .filter(room => room.id)
      .sort((a, b) => Number(a.number) - Number(b.number))
      .map(room => {
        const type = room.roomType ? ` · ${room.roomType}` : '';
        return `<option value="${room.id}">${escapeHtml(room.number)}${escapeHtml(type)}</option>`;
      }).join('');
    const categoryOptions = TICKET_CATEGORIES
      .map(category => `<option value="${category.id}">${escapeHtml(category.name)}</option>`)
      .join('');
    const priorityOptions = TICKET_PRIORITIES
      .map(priority => `<option value="${priority.id}" ${priority.code === 'medium' ? 'selected' : ''}>${escapeHtml(priority.name)}</option>`)
      .join('');
    return `
      <div class="modal-head">
        <div>
          <div class="eyebrow" style="margin-bottom:6px">Pusat Bantuan · permintaan baru</div>
          <h2>Buat tiket</h2>
          <div class="sub">Catat permintaan tamu atau internal. Permintaan masuk ke antrean yang tepat dengan jam SLA.</div>
        </div>
        <button class="drawer-close" type="button" data-action="close-overlay" aria-label="Tutup"><i data-lucide="x"></i></button>
      </div>
      <div class="modal-body">
        <div class="form-grid">
          <div class="field"><label for="nt-guest">Tamu atau pemohon</label><select id="nt-guest"><option value="">Pilih tamu atau pemohon…</option>${guestOptions}<option value="__new__">+ Tamu/pemohon baru…</option></select></div>
          <div class="field" id="nt-guest-new-wrap" style="display:none"><label for="nt-guest-new">Nama tamu/pemohon baru</label><input id="nt-guest-new" placeholder="Nama lengkap" autocomplete="off"></div>
          <div class="field"><label for="nt-room">Kamar</label><select id="nt-room"><option value="">Tidak terkait kamar</option>${roomOptions}</select></div>
          <div class="field"><label for="nt-category">Kategori</label><select id="nt-category">${categoryOptions}</select></div>
          <div class="field"><label for="nt-priority">Prioritas</label><select id="nt-priority">${priorityOptions}</select></div>
        </div>
        <div class="field"><label for="nt-title">Subjek</label><input id="nt-title" placeholder="Ringkasan singkat permintaan" autocomplete="off"></div>
        <div class="field"><label for="nt-desc">Rincian</label><textarea id="nt-desc" placeholder="Apa yang terjadi, apa yang dibutuhkan tamu, dan kapan diperlukan…"></textarea></div>
        <div class="notice"><i data-lucide="timer"></i><div>SLA ditetapkan dari kategori dan prioritas. Pembaruan untuk tamu terlihat di aplikasi tamu.</div></div>
      </div>
      <div class="modal-foot">
        <button class="btn btn-ghost" type="button" data-action="close-overlay">Batal</button>
        <button class="btn btn-primary" type="button" data-action="submit-ticket"><i data-lucide="plus"></i>Buat tiket</button>
      </div>`;
  }

  /* ------------------------------------------------------------------------
     Overlay: popovers, launcher, command palette
     ------------------------------------------------------------------------ */
  function notificationsPopover() {
    const items = [
      { icon: 'star', title: 'Kedatangan VIP pukul 15:00', sub: 'Fatima Al-Zahra · Pool Villa 505 · Anggota Reserve', time: '5 mnt' },
      { icon: 'triangle-alert', title: 'SLA berisiko · AC tidak dingin', sub: 'Kamar 402 · sisa 18 menit untuk batas respons', time: '8 mnt' },
      { icon: 'badge-check', title: 'Pembayaran diterima · Rp 146,2 jt', sub: 'Booking.com B.V. · INV/2026/1891 tercocokkan', time: '22 mnt' },
      { icon: 'package', title: 'Handuk mandi di bawah target', sub: '320 dari 500 buah tersedia · gudang lantai tata graha', time: '41 mnt' }
    ];
    return `<div class="popover" role="dialog" aria-label="Notifikasi">
      <div class="popover-head"><strong>Notifikasi</strong><span class="chip high no-dot">4 baru</span></div>
      <div class="popover-list">
        ${items.map(i => `<button class="popover-item" type="button" data-action="toast" data-message="${escapeHtml(i.title)}"><span class="icon-wrap"><i data-lucide="${i.icon}"></i></span><span class="meta"><span class="title">${i.title}</span><span class="sub">${i.sub}</span></span><span class="time">${i.time}</span></button>`).join('')}
      </div>
      <div class="popover-foot"><button class="btn btn-quiet btn-sm" type="button" data-action="toast" data-message="Semua notifikasi ditandai sudah dibaca.">Tandai semua sudah dibaca</button></div>
    </div>`;
  }

  function newPopover() {
    const actions = [];
    if (canAccessRoute('reservations')) actions.push('<button type="button" data-action="new-reservation"><i data-lucide="calendar-plus"></i>Reservasi</button>');
    if (canAccessRoute('helpdesk')) actions.push('<button type="button" data-action="new-ticket"><i data-lucide="headphones"></i>Tiket Pusat Bantuan</button>');
    if (canAccessRoute('finance')) actions.push('<button type="button" data-action="toast" data-message="Draf faktur dibuat — lanjutkan di Akuntansi."><i data-lucide="file-plus"></i>Faktur</button>');
    if (canAccessRoute('inventory')) actions.push('<button type="button" data-action="toast" data-message="Draf permintaan pembelian dibuat."><i data-lucide="shopping-cart"></i>Pesanan pembelian</button>');
    if (canAccessRoute('loyalty')) actions.push('<button type="button" data-action="toast" data-message="Formulir pendaftaran anggota dibuka."><i data-lucide="user-plus"></i>Anggota loyalitas</button>');
    if (canAccessRoute('people')) actions.push('<div class="sep"></div><button type="button" data-action="toast" data-message="Formulir data karyawan dibuka di Odoo HR."><i data-lucide="users-round"></i>Karyawan</button>');
    return `<div class="popover" role="menu" aria-label="Buat baru">
      <div class="popover-head"><strong>Buat baru</strong><span class="tiny muted">Aksi cepat</span></div>
      <div class="popover-menu">
        ${actions.join('')}
      </div>
      <div class="popover-foot" style="color:var(--muted);font-size:10px">Formulir terbuka dengan nilai bawaan yang wajar untuk hari ini.</div>
    </div>`;
  }

  function profilePopover() {
    const propertyName = (BOOT.property && BOOT.property.name) || 'Sagara Nusantara';
    const roleLabel = currentUserRoleLabel();
    return `<div class="popover" role="dialog" aria-label="Profil">
      <div class="popover-item profile-card">
        <span class="avatar lg">${escapeHtml(currentUserInitials())}</span>
        <span class="meta"><span class="title">${escapeHtml(currentUserName())}</span><span class="sub">${escapeHtml(roleLabel)}<br>${escapeHtml(propertyName)}</span></span>
        <span class="chip purple no-dot">${escapeHtml(roleLabel)}</span>
      </div>
      <div class="popover-menu">
        <button type="button" data-action="toast" data-message="Preferensi profil dibuka."><i data-lucide="user-round"></i>Profil saya</button>
        <button type="button" data-action="toast" data-message="Preferensi notifikasi dibuka."><i data-lucide="bell"></i>Preferensi notifikasi</button>
        <button type="button" data-action="toast" data-message="Pengalih properti tersedia untuk grup multi-properti."><i data-lucide="building-2"></i>Ganti properti</button>
        <button type="button" data-action="toast" data-message="Pintasan keyboard: ⌘K cari, Esc tutup, N baru."><i data-lucide="keyboard"></i>Pintasan keyboard</button>
        <div class="sep"></div>
        <button type="button" data-action="about"><i data-lucide="info"></i>Tentang M-AI HMS</button>
        <button type="button" data-action="toast" data-message="Pusat bantuan dibuka."><i data-lucide="circle-help"></i>Pusat bantuan</button>
        <button type="button" data-action="sign-out"><i data-lucide="log-out"></i>Keluar</button>
      </div>
    </div>`;
  }

  function aboutModal() {
    return `
      <div class="modal-head">
        <div>
          <div class="eyebrow" style="margin-bottom:6px">Tentang aplikasi</div>
          <h2>M-AI HMS</h2>
          <div class="sub">Sistem Manajemen Hotel · versi 1.0.0 · Odoo 18</div>
        </div>
        <button class="drawer-close" type="button" data-action="close-overlay" aria-label="Tutup"><i data-lucide="x"></i></button>
      </div>
      <div class="modal-body">
        <div class="about-brand">
          <span class="about-logo">M<span>·</span>AI</span>
          <div><strong>M-AI HMS</strong><span>Layanan Terkelola Serba Ada untuk Hotel</span></div>
        </div>
        <div class="info-grid">
          <div class="info-item"><div class="l">Pemilik</div><div class="v">M-AI Solution</div></div>
          <div class="info-item"><div class="l">Versi</div><div class="v">1.0.0</div></div>
          <div class="info-item"><div class="l">Platform</div><div class="v">Odoo 18</div></div>
          <div class="info-item"><div class="l">Aplikasi seluler</div><div class="v">M-AI HMS Staf &amp; Tamu</div></div>
          <div class="info-item"><div class="l">Bahasa</div><div class="v">Bahasa Indonesia</div></div>
          <div class="info-item"><div class="l">Mata uang</div><div class="v">Rupiah (Rp)</div></div>
        </div>
        <div>
          <div class="drawer-section-title">Cakupan platform</div>
          <div class="about-tags">
            <span class="about-tag">Resepsionis</span><span class="about-tag">Reservasi</span><span class="about-tag">Tata Graha</span>
            <span class="about-tag">Pusat Bantuan</span><span class="about-tag">Situs Web &amp; Pemesanan</span><span class="about-tag">Keanggotaan</span>
            <span class="about-tag">Akuntansi &amp; Keuangan</span><span class="about-tag">Inventaris</span><span class="about-tag">SDM (HRD)</span><span class="about-tag">Laporan</span>
          </div>
        </div>
        <div class="notice success">
          <i data-lucide="shield-check"></i>
          <div><strong style="font-weight:600">Pemilik: M-AI Solution.</strong> M-AI HMS dikembangkan dan dikelola oleh M-AI Solution. Prototipe ini memakai data contoh untuk keperluan presentasi.</div>
        </div>
      </div>
      <div class="modal-foot">
        
        <button class="btn btn-primary" type="button" data-action="close-overlay">Tutup</button>
      </div>`;
  }

  function launcherMarkup() {
    const apps = APPS.filter(app => canAccessRoute(app.route));
    return `<div class="launcher" data-action="close-overlay" role="dialog" aria-label="Semua aplikasi Odoo">
      <div class="launcher-panel">
        <div class="launcher-head">
          <span class="brand-mark" style="width:32px;height:32px" aria-hidden="true"><svg viewBox="0 0 44 44"><rect width="44" height="44" rx="13" fill="#1F5555"/><circle cx="22" cy="16" r="7" fill="#E6C88A"/><path d="M4 27.5c4.5-4.8 9.5-4.8 14 0s9.5 4.8 14 0 7-3.2 8-2.1" fill="none" stroke="#F6EFE3" stroke-width="2.2" stroke-linecap="round"/></svg></span>
          <strong>Aplikasi Odoo <span style="color:var(--muted);font-weight:400">· ruang kerja M-AI HMS</span></strong>
          <span class="sub">${apps.length} aplikasi · Odoo 18</span>
          <button class="drawer-close" type="button" data-action="close-overlay" aria-label="Tutup aplikasi"><i data-lucide="x"></i></button>
        </div>
        <div class="launcher-grid">
          ${apps.map(app => `<button class="launcher-app" type="button" data-action="go" data-route="${app.route}"><span class="app-icon" style="background:${app.color}"><i data-lucide="${app.icon}"></i></span><span class="app-name">${app.label}<small>${app.sub}</small></span></button>`).join('')}
        </div>
      </div>
    </div>`;
  }

  function paletteResults() {
    const query = state.paletteQuery.trim().toLowerCase();
    const pages = [];
    NAV.forEach(group => group.items.forEach(item => {
      if (!canAccessRoute(item.route)) return;
      if (!query || item.label.toLowerCase().includes(query) || group.label.toLowerCase().includes(query) || item.route.includes(query)) pages.push({ ...item, group: group.label });
    }));
    const res = canAccessRoute('reservations') ? RESERVATIONS.filter(r => {
      if (!query) return r.status === 'arriving';
      return [r.id, r.guest, r.room, r.roomType].some(value => String(value).toLowerCase().includes(query));
    }).slice(0, 6) : [];
    return { pages, res };
  }

  function paletteListMarkup() {
    const results = paletteResults();
    if (!results.pages.length && !results.res.length) {
      return `<div class="palette-empty"><i data-lucide="search-x" style="width:26px;height:26px;color:var(--plum-200)"></i><br>Tidak ada halaman atau catatan yang cocok dengan “${escapeHtml(state.paletteQuery)}”.</div>`;
    }
    let index = 0;
    const item = (content) => {
      const active = index === 0 ? ' active' : '';
      index++;
      return content.replace('class="palette-item', `class="palette-item${active}`);
    };
    return `${results.pages.length ? `<div class="palette-group">Halaman</div>${results.pages.map(p => item(`<button class="palette-item" type="button" data-action="palette-route" data-route="${p.route}"><span class="p-icon"><i data-lucide="${p.icon}"></i></span><span class="p-meta"><span class="p-title">${p.label}</span><span class="p-sub">${p.group}</span></span><span class="p-kbd">↵</span></button>`)).join('')}` : ''}
      ${results.res.length ? `<div class="palette-group">Reservasi</div>${results.res.map(r => item(`<button class="palette-item" type="button" data-action="palette-reservation" data-id="${r.id}"><span class="p-icon"><i data-lucide="calendar-days"></i></span><span class="p-meta"><span class="p-title">${r.guest}</span><span class="p-sub">${r.id} · Kamar ${r.room} · ${STATUS_LABEL[r.status]}</span></span><span class="p-kbd">${r.checkIn}</span></button>`)).join('')}` : ''}`;
  }

  function paletteMarkup() {
    return `<div class="palette-wrap" data-action="close-overlay" role="dialog" aria-label="Cari">
      <div class="palette">
        <div class="palette-search">
          <i data-lucide="search"></i>
          <input id="palette-input" type="text" placeholder="Cari halaman, tamu, reservasi…" value="${escapeHtml(state.paletteQuery)}" autocomplete="off" spellcheck="false" aria-label="Cari halaman, tamu, dan reservasi">
          <span class="esc">esc</span>
        </div>
        <div class="palette-list" id="palette-list">${paletteListMarkup()}</div>
        <div class="palette-foot"><span><kbd>↑</kbd> <kbd>↓</kbd> navigasi</span><span><kbd>↵</kbd> buka</span><span style="margin-left:auto">M-AI HMS · Odoo 18</span></div>
      </div>
    </div>`;
  }

  function renderOverlays() {
    const root = document.getElementById('overlay-root');
    const hasAnything = Boolean(state.drawer || state.modal || state.popover || state.launcher || state.palette);
    let html = '';

    if (state.drawer) {
      const r = RESERVATIONS.find(x => x.id === state.drawer.id);
      if (r) html += reservationDrawer(r);
    }
    if (state.modal) {
      const m = state.modal;
      const r = m.id ? RESERVATIONS.find(x => x.id === m.id) : null;
      const room = m.number ? ROOMS.find(x => x.number === m.number) : null;
      const content = m.type === 'checkin' && r ? checkinModal(r)
        : m.type === 'checkout' && r ? checkoutModal(r)
        : m.type === 'room' && room ? roomModal(room)
        : m.type === 'new' ? newReservationModal()
        : m.type === 'new-ticket' ? newTicketModal()
        : m.type === 'about' ? aboutModal()
        : '';
      if (content) html += `<div class="scrim" data-action="close-overlay"></div><div class="modal-wrap"><div class="modal-card" role="dialog" aria-modal="true">${content}</div></div>`;
    }
    if (state.popover) {
      const content = state.popover === 'notifications' ? notificationsPopover() : state.popover === 'new' ? newPopover() : profilePopover();
      html += `<div class="scrim" data-action="close-overlay" style="background:rgba(23,13,22,.05);backdrop-filter:none;z-index:78"></div>${content}`;
    }
    if (state.launcher) html += launcherMarkup();
    if (state.palette) html += paletteMarkup();

    root.innerHTML = html;
    document.body.classList.toggle('no-scroll', hasAnything);
    createIcons();
    if (state.palette) {
      window.requestAnimationFrame(() => {
        const input = document.getElementById('palette-input');
        if (input) { input.focus(); input.setSelectionRange(input.value.length, input.value.length); }
      });
    }
  }

  function updatePaletteList() {
    const list = document.getElementById('palette-list');
    if (list) { list.innerHTML = paletteListMarkup(); state.paletteIndex = 0; createIcons(); }
  }

  function openPalette() {
    closeOverlays();
    state.palette = true;
    state.paletteQuery = '';
    state.paletteIndex = 0;
    renderOverlays();
  }

  function openLauncher() {
    closeOverlays();
    state.launcher = true;
    renderOverlays();
  }

  /* ------------------------------------------------------------------------
     Actions
     ------------------------------------------------------------------------ */
  function sendTicketReply() {
    const area = document.getElementById('ticket-reply');
    if (!area) return;
    const text = area.value.trim();
    if (!text) { area.focus(); return; }
    const t = TICKETS.find(x => x.id === state.selectedTicket);
    if (!t) return;
    if (!t.numericId) { reportActionError(new Error('Tiket belum memiliki ID Odoo.')); return; }
    maiAction(`/mai-hms/api/tickets/${t.numericId}/messages`, { message: text })
      .then(() => {
        t.messages.push({ from: 'agent', text, time: 'sekarang', mine: true });
        if (t.status === 'waiting') t.status = 'open';
        refreshView();
        createIcons();
        toast('Balasan dikirim ke ' + t.guest + '.', 'success');
      })
      .catch(reportActionError);
  }

  function handleAction(action, el, event) {
    const id = el.dataset.id;
    const route = el.dataset.route;

    switch (action) {
      case 'close-overlay': {
        // Ignore clicks inside a launcher or palette panel; only the backdrop closes them.
        const isBackdrop = el.classList.contains('launcher') || el.classList.contains('palette-wrap');
        if (isBackdrop && event.target !== el) return;
        closeOverlays();
        renderOverlays();
        return;
      }
      case 'toast': {
        toast(el.dataset.message  || 'Selesai.', 'success');
        if (state.popover) { closeOverlays(); renderOverlays(); }
        return;
      }
      case 'kpi-info': {
        toast('Detail dan definisi metrik tersedia di lapisan pelaporan.', 'info');
        return;
      }
      case 'about': {
        openModal({ type: 'about' });
        return;
      }
      case 'menu': {
        document.body.classList.toggle('sidebar-open');
        return;
      }
      case 'search':
        openPalette();
        return;
      case 'apps':
        openLauncher();
        return;
      case 'notifications':
        if (state.popover === 'notifications') { closeOverlays(); renderOverlays(); } else openPopover('notifications');
        return;
      case 'profile':
        if (state.popover === 'profile') { closeOverlays(); renderOverlays(); } else openPopover('profile');
        return;
      case 'new':
        if (state.popover === 'new') { closeOverlays(); renderOverlays(); } else openPopover('new');
        return;
      case 'property':
        toast('Pengalih properti: Sagara Nusantara adalah properti percontohan. Properti lain menyusul dalam penggelaran.', 'info');
        return;
      case 'sign-out':
        window.location.href = '/web/session/logout?redirect=/web/login';
        return;
      case 'dash-range':
        state.dashRange = el.dataset.range;
        refreshView();
        return;
      case 'new-reservation':
        openModal({ type: 'new' });
        return;
      case 'new-ticket':
        openModal({ type: 'new-ticket' });
        return;
      case 'download-brief':
        toast('Ringkasan harian diunduh — 18 Des 2026.pdf', 'success');
        return;
      case 'res-filter':
        state.resFilter = el.dataset.filter;
        state.resPage = 1;
        refreshView();
        return;
      case 'res-page': {
        const page = Number(el.dataset.page);
        if (!Number.isFinite(page)) return;
        state.resPage = page;
        updateReservationRegion();
        return;
      }
      case 'open-reservation':
        if (id) openDrawer('reservation', id);
        return;
      case 'export-reservations':
        toast('Ekspor reservasi masuk antrean — 24 baris, CSV.', 'success');
        return;
      case 'advanced-filters':
        toast('Filter lanjutan dibuka di tampilan daftar lengkap.', 'info');
        return;
      case 'fd-tab':
        state.fdTab = el.dataset.tab;
        refreshView();
        return;
      case 'floor':
        state.roomFloor = Number(el.dataset.floor);
        refreshView();
        return;
      case 'checkin': {
        const r = RESERVATIONS.find(x => x.id === id);
        if (r) openModal({ type: 'checkin', id: r.id, room: r.room });
        return;
      }
      case 'checkout': {
        const r = RESERVATIONS.find(x => x.id === id);
        if (r) openModal({ type: 'checkout', id: r.id });
        return;
      }
      case 'pick-room': {
        if (!state.modal || state.modal.type !== 'checkin') return;
        state.modal.room = el.dataset.room;
        state.modal.roomId = el.dataset.roomId || '';
        const grid = el.closest('.room-pick-grid');
        if (grid) grid.querySelectorAll('.room-pick').forEach(btn => btn.classList.toggle('selected', btn.dataset.room === state.modal.room));
        return;
      }
      case 'complete-checkin': {
        if (!state.modal || state.modal.type !== 'checkin') return;
        const r = RESERVATIONS.find(x => x.id === state.modal.id);
        if (!r) return;
        if (!r.numericId) { reportActionError(new Error('Reservasi belum memiliki ID Odoo.')); return; }
        const chosen = state.modal.room || r.room;
        const chosenId = state.modal.roomId || r.roomId || null;
        maiAction(`/mai-hms/api/reservations/${r.numericId}/checkin`, { room_id: chosenId, room_number: chosen || null })
          .then(result => {
            closeOverlays();
            reloadWithToast(`${r.guest} sudah check-in di Kamar ${result.room}. Kartu kunci siap.`, 'success');
          })
          .catch(reportActionError);
        return;
      }
      case 'complete-checkout': {
        if (!state.modal || state.modal.type !== 'checkout') return;
        const r = RESERVATIONS.find(x => x.id === state.modal.id);
        if (!r) return;
        if (!r.numericId) { reportActionError(new Error('Reservasi belum memiliki ID Odoo.')); return; }
        maiAction(`/mai-hms/api/reservations/${r.numericId}/checkout`)
          .then(() => {
            closeOverlays();
            reloadWithToast(`${r.guest} sudah check-out. Folio dilunasi dan kamar dilepas.`, 'success');
          })
          .catch(reportActionError);
        return;
      }
      case 'room': {
        const number = el.dataset.room;
        if (number) openModal({ type: 'room', number });
        return;
      }
      case 'complete-room-clean': {
        const number = el.dataset.room;
        const room = ROOMS.find(x => x.number === number);
        if (!room) return;
        if (!room.id) { reportActionError(new Error('Kamar belum memiliki ID Odoo.')); return; }
        maiAction(`/mai-hms/api/rooms/${room.id}/clean`)
          .then(() => {
            closeOverlays();
            reloadWithToast('Kamar ' + number + ' dirilis sebagai siap dijual.', 'success');
          })
          .catch(reportActionError);
        return;
      }
      case 'hk-advance': {
        if (!id) return;
        maiAction(`/mai-hms/api/housekeeping-tasks/${id}/advance`)
          .then(result => {
            reloadWithToast(`Tugas kamar ${result.room} dipindahkan ke ${result.stateLabel}.`, 'success');
          })
          .catch(reportActionError);
        return;
      }
      case 'submit-reservation': {
        const guestSelect = document.getElementById('nr-guest');
        let partnerId = guestSelect?.value || '';
        let guestName = '';
        let contact = '';
        if (partnerId === '__new__') {
          partnerId = '';
          guestName = (document.getElementById('nr-guest-new')?.value || '').trim();
          contact = (document.getElementById('nr-email')?.value || '').trim();
          if (!guestName) {
            document.getElementById('nr-guest-new')?.focus();
            toast('Tambahkan nama tamu baru sebelum menyimpan.', 'info');
            return;
          }
        } else if (!partnerId) {
          guestSelect?.focus();
          toast('Pilih tamu dari master data atau buat tamu baru.', 'info');
          return;
        }
        const roomTypeId = document.getElementById('nr-type')?.value || '';
        const sourceId = document.getElementById('nr-source')?.value || '';
        if (!roomTypeId || !sourceId) {
          toast('Pilih tipe kamar dan kanal dari master data.', 'info');
          return;
        }
        const payload = {
          room_type_id: roomTypeId,
          source_id: sourceId,
          arrival: document.getElementById('nr-in')?.value || '',
          departure: document.getElementById('nr-out')?.value || '',
          adults: document.getElementById('nr-adults')?.value || 2,
          children: document.getElementById('nr-children')?.value || 0,
          notes: document.getElementById('nr-notes')?.value || ''
        };
        if (partnerId) {
          payload.partner_id = partnerId;
        } else {
          payload.guest_name = guestName;
          payload.contact = contact;
        }
        maiAction('/mai-hms/api/reservations', payload)
          .then(result => {
            closeOverlays();
            reloadWithToast(`Reservasi ${result.name} untuk ${result.guest} dibuat.`, 'success');
          })
          .catch(reportActionError);
        return;
      }
      case 'submit-ticket': {
        const guestSelect = document.getElementById('nt-guest');
        let guestId = guestSelect?.value || '';
        let guestName = '';
        if (guestId === '__new__') {
          guestId = '';
          guestName = (document.getElementById('nt-guest-new')?.value || '').trim();
          if (!guestName) {
            document.getElementById('nt-guest-new')?.focus();
            toast('Tambahkan nama tamu atau pemohon baru.', 'info');
            return;
          }
        } else if (!guestId) {
          guestSelect?.focus();
          toast('Pilih tamu atau pemohon dari master data.', 'info');
          return;
        }
        const title = (document.getElementById('nt-title')?.value || '').trim();
        if (!title) { document.getElementById('nt-title')?.focus(); toast('Tambahkan subjek sebelum membuat tiket.', 'info'); return; }
        const payload = {
          room_id: document.getElementById('nt-room')?.value || null,
          category_id: document.getElementById('nt-category')?.value || null,
          priority_id: document.getElementById('nt-priority')?.value || null,
          title,
          description: document.getElementById('nt-desc')?.value || ''
        };
        if (guestId) {
          payload.guest_id = guestId;
        } else {
          payload.guest_name = guestName;
        }
        maiAction('/mai-hms/api/tickets', payload)
          .then(result => {
            closeOverlays();
            reloadWithToast(`Tiket ${result.name} untuk ${result.guest} dibuat.`, 'success');
          })
          .catch(reportActionError);
        return;
      }
      case 'ticket': {
        state.selectedTicket = id;
        refreshView();
        return;
      }
      case 'ticket-filter':
        state.ticketFilter = el.dataset.filter;
        {
          const list = filteredTickets();
          if (!list.some(t => t.id === state.selectedTicket) && list.length) state.selectedTicket = list[0].id;
        }
        refreshView();
        return;
      case 'ticket-assign': {
        const t = TICKETS.find(x => x.id === state.selectedTicket);
        if (!t) return;
        if (!t.numericId) { reportActionError(new Error('Tiket belum memiliki ID Odoo.')); return; }
        maiAction(`/mai-hms/api/tickets/${t.numericId}/assign`)
          .then(result => {
            t.assignee = result.assignee || currentUserName();
            t.assigneeRole = 'Staf';
            t.mine = true;
            t.messages.push({ from: 'system', text: `${t.assignee} ditugaskan sebagai penanggung jawab permintaan ini.`, time: 'sekarang' });
            refreshView();
            toast('Ditugaskan kepada Anda.', 'success');
          })
          .catch(reportActionError);
        return;
      }
      case 'ticket-resolve': {
        const t = TICKETS.find(x => x.id === state.selectedTicket);
        if (!t) return;
        if (!t.numericId) { reportActionError(new Error('Tiket belum memiliki ID Odoo.')); return; }
        maiAction(`/mai-hms/api/tickets/${t.numericId}/resolve`)
          .then(() => {
            t.status = 'resolved';
            t.sla = 'Terpenuhi';
            t.slaState = 'ok';
            t.messages.push({ from: 'system', text: `Permintaan diselesaikan oleh ${currentUserName()}.`, time: 'sekarang' });
            refreshView();
            toast('Tiket ditandai selesai.', 'success');
          })
          .catch(reportActionError);
        return;
      }
      case 'send-reply':
        sendTicketReply();
        return;
      case 'finance-tab':
        state.financeTab = el.dataset.tab;
        refreshView();
        return;
      case 'reorder': {
        if (!id) return;
        maiAction(`/mai-hms/api/inventory-items/${id}/reorder`)
          .then(result => {
            reloadWithToast(`Draf ${result.name} dibuat untuk ${result.item}.`, 'success');
          })
          .catch(reportActionError);
        return;
      }
      case 'export-reports':
        window.location.href = '/mai-hms/api/reports/export';
        toast('Paket laporan M-AI HMS diekspor sebagai CSV.', 'success');
        return;
      case 'open-report':
        toast('Membuka ' + (el.dataset.report || 'laporan') + '…', 'success');
        return;
      case 'go':
        if (route) navigate(route);
        return;
      case 'palette-route':
        navigate(route);
        return;
      case 'palette-reservation': {
        closeOverlays();
        navigate('reservations');
        window.setTimeout(() => openDrawer('reservation', id), 40);
        return;
      }
      default:
        return;
    }
  }

  /* ------------------------------------------------------------------------
     Event wiring
     ------------------------------------------------------------------------ */
  document.addEventListener('click', event => {
    const scrim = event.target.closest('#sidebar-scrim');
    if (scrim) { closeSidebar(); return; }
    const el = event.target.closest('[data-action]');
    if (!el) return;
    handleAction(el.dataset.action, el, event);
  });

  document.addEventListener('change', event => {
    const target = event.target;
    if (target.id === 'nt-guest') {
      const isNew = target.value === '__new__';
      const wrap = document.getElementById('nt-guest-new-wrap');
      if (wrap) wrap.style.display = isNew ? '' : 'none';
      if (isNew) document.getElementById('nt-guest-new')?.focus();
    } else if (target.id === 'nr-guest') {
      const isNew = target.value === '__new__';
      const nameWrap = document.getElementById('nr-guest-new-wrap');
      const contactWrap = document.getElementById('nr-contact-wrap');
      if (nameWrap) nameWrap.style.display = isNew ? '' : 'none';
      if (contactWrap) contactWrap.style.display = isNew ? '' : 'none';
      if (isNew) document.getElementById('nr-guest-new')?.focus();
    }
  });

  document.addEventListener('input', event => {
    const target = event.target;
    if (target.id === 'res-search') {
      state.resSearch = target.value;
      state.resPage = 1;
      updateReservationRegion();
    } else if (target.id === 'ticket-search') {
      state.ticketSearch = target.value;
      updateTicketList();
    } else if (target.id === 'palette-input') {
      state.paletteQuery = target.value;
      state.paletteIndex = 0;
      updatePaletteList();
    }
  });

  document.addEventListener('keydown', event => {
    const key = event.key;
    const target = event.target;

    if ((event.metaKey || event.ctrlKey) && String(key).toLowerCase() === 'k') {
      event.preventDefault();
      if (state.palette) { closeOverlays(); renderOverlays(); } else openPalette();
      return;
    }

    if (key === 'Escape') {
      if (document.body.classList.contains('sidebar-open')) { closeSidebar(); return; }
      if (state.drawer || state.modal || state.popover || state.launcher || state.palette) {
        closeOverlays();
        renderOverlays();
      }
      return;
    }

    if (state.palette && target && target.id === 'palette-input') {
      const items = Array.from(document.querySelectorAll('#palette-list .palette-item'));
      if (!items.length) return;
      if (key === 'ArrowDown' || key === 'ArrowUp') {
        event.preventDefault();
        state.paletteIndex = Math.max(0, Math.min(items.length - 1, (state.paletteIndex || 0) + (key === 'ArrowDown' ? 1 : -1)));
        items.forEach((item, index) => item.classList.toggle('active', index === state.paletteIndex));
        items[state.paletteIndex].scrollIntoView({ block: 'nearest' });
        return;
      }
      if (key === 'Enter') {
        event.preventDefault();
        const active = items[state.paletteIndex || 0];
        if (active) active.click();
        return;
      }
    }

    if (target && target.id === 'ticket-reply' && (event.metaKey || event.ctrlKey) && key === 'Enter') {
      event.preventDefault();
      sendTicketReply();
      return;
    }

    if ((key === 'Enter' || key === ' ') && target && target.matches('tr[data-action="open-reservation"]')) {
      event.preventDefault();
      target.click();
    }
  });

  window.addEventListener('hashchange', () => {
    const requested = requestedRoute();
    if (!requested || !META[requested] || !canAccessRoute(requested)) {
      window.history.replaceState(null, '', `#/${LANDING_ROUTE}`);
      state.route = LANDING_ROUTE;
    } else {
      state.route = requested;
    }
    closeOverlays();
    closeSidebar();
    refreshView();
    renderOverlays();
    window.scrollTo({ top: 0, behavior: 'auto' });
  });

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */
  {
    const requested = requestedRoute();
    if (!requested || !META[requested] || !canAccessRoute(requested)) {
      // Landing sesuai role, tanpa menambah history.
      window.history.replaceState(null, '', `#/${LANDING_ROUTE}`);
    }
  }
  state.route = getRoute();
  refreshView();
  renderOverlays();
  try {
    const pendingToast = JSON.parse(window.sessionStorage.getItem('mai_hms_pending_toast') || 'null');
    if (pendingToast) {
      window.sessionStorage.removeItem('mai_hms_pending_toast');
      toast(pendingToast.message, pendingToast.type || 'success');
    }
  } catch (error) {}
})();
