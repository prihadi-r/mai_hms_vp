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
  const PAYMENT_METHODS = BOOT.paymentMethods || [];
  const FINANCE_PARTNERS = BOOT.financePartners || [];
  const INVENTORY_SUPPLIERS = BOOT.inventorySuppliers || BOOT.financeSuppliers || [];
  const PAYMENT_METHODS_OUT = BOOT.paymentMethodsOutbound || [];
  const FINANCE_SUPPLIERS = BOOT.financeSuppliers || [];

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

  const POS_NAV_GROUP = {
    label: 'Kasir (POS)',
    items: (BOOT.posSummary || []).filter(row => row && row.id).map(row => {
      const name = row.name || 'POS';
      const label = name === 'Hotel Restaurant' ? 'POS Hotel Restaurant'
        : name === 'Small Mart' ? 'POS Small Mart'
        : `POS ${name}`;
      return {
        route: `pos-${row.id}`, label,
        icon: name === 'Small Mart' ? 'store' : name === 'Spa' ? 'sparkles' : 'utensils',
        href: `/pos/ui?config_id=${row.id}`, external: true,
      };
    }),
  };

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

  const STATUS_LABEL = { arriving: 'Tiba', inhouse: 'Menginap', dueout: 'Akan Check-out', cancelled: 'Dibatalkan', confirmed: 'Dikonfirmasi', checkedout: 'Sudah Check-out', noshow: 'No-show' };
  const STATUS_CLASS = { arriving: 'arriving', inhouse: 'inhouse', dueout: 'dueout', cancelled: 'cancelled', confirmed: 'confirmed', checkedout: 'checked', noshow: 'cancelled' };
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
    ticketInternal: false,
    loyaltySort: 'value',
    financeTab: 'overview',
    financeOverdue: false,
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
  function paymentMethodOptions(methods = PAYMENT_METHODS) {
    if (!methods.length) return '<option value="">Belum ada metode pembayaran</option>';
    return methods.map(m => `<option value="${m.id}">${escapeHtml(m.label || m.name || '')}</option>`).join('');
  }
  function financePartnerOptions(partners) {
    if (!partners.length) return '<option value="">Belum ada partner</option>';
    return partners.map(partner => `<option value="${partner.id}">${escapeHtml(partner.name)}</option>`).join('');
  }

  function isoPlusDays(iso, days) {
    const date = new Date((iso || '2026-12-18') + 'T00:00:00Z');
    date.setUTCDate(date.getUTCDate() + days);
    return date.toISOString().slice(0, 10);
  }

  function personCell(name, meta, initialsText, avatar = 'plum') {
    return `<div class="person"><span class="avatar sm ${avatar}">${escapeHtml(initialsText)}</span><div class="person-copy"><strong>${escapeHtml(name)}</strong>${meta ? `<small>${escapeHtml(meta)}</small>` : ''}</div></div>`;
  }
  function contactName(name, partnerId, cls = '') {
    if (!name || name === 'Belum ditugaskan' || name === '—') return escapeHtml(name || '');
    const idAttr = partnerId !== undefined && partnerId !== null && partnerId !== '' ? ` data-contact-id="${escapeHtml(String(partnerId))}"` : '';
    return `<span class="link-name ${cls}" role="button" tabindex="0" data-action="open-contact"${idAttr} data-contact-name="${escapeHtml(name)}" title="Buka kontak">${escapeHtml(name)}</span>`;
  }

  function productName(name, productId, cls = '') {
    if (!name) return '';
    const idAttr = productId !== undefined && productId !== null && productId !== '' ? ` data-product-id="${escapeHtml(String(productId))}"` : '';
    return `<span class="link-name ${cls}" role="button" tabindex="0" data-action="open-product"${idAttr} data-product-name="${escapeHtml(name)}" title="Buka produk">${escapeHtml(name)}</span>`;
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
    return `<div class="bar-list">${items.map(item => `<div class="bar-row"><span class="bar-label">${item.productId ? productName(item.label, item.productId) : item.itemId ? productName(item.label, item.itemId) : escapeHtml(item.label)}</span><span class="bar-track"><span class="bar-fill ${item.color || ''}" style="width:${Math.max(2, Math.round((item.value / max) * 100))}%"></span></span><span class="bar-value">${item.display || (item.value + (item.suffix || '%'))}</span></div>`).join('')}</div>`;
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
    const groups = [...NAV];
    if (USER_ACCESS.hasPosAccess && POS_NAV_GROUP.items.length) groups.push(POS_NAV_GROUP);
    nav.innerHTML = groups.map(group => {
      const items = group.items.filter(item => item.external || canAccessRoute(item.route));
      if (!items.length) return '';
      return `
      <div class="nav-group">
        <div class="nav-label">${group.label}</div>
        ${items.map(item => item.external ? `
          <a class="nav-item" href="${escapeHtml(item.href)}" target="_blank" rel="noopener">
            <i data-lucide="${item.icon}"></i><span>${item.label}</span>
          </a>` : `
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
    const dash = (BOOT.dashboard && BOOT.dashboard[state.dashRange]) || null;
    const dataset = dash || REVENUE_DATA[state.dashRange];
    const rangeLabel = dash ? dash.rangeLabel : (state.dashRange === '7d' ? '7 hari terakhir' : '30 hari terakhir');
    const lastRoomPoint = dataset.room[dataset.room.length - 1] || 0;
    const lastFbPoint = dataset.fb[dataset.fb.length - 1] || 0;
    const waitingArrivals = RESERVATIONS.filter(r => r.status === 'arriving');
    const openTickets = TICKETS.filter(t => t.status !== 'resolved').sort((a, b) => (a.slaState === 'late' ? -1 : 1) - (b.slaState === 'late' ? -1 : 1));
    const ooo = RACK_COUNTS.ooo;
    const total = ROOMS.length;
    const occupancyPct = dash ? dash.occupancyPct : (total ? Math.round(RACK_COUNTS.occupied / total * 100) : 0);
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
    const directShare = dash ? dash.directShare : (activeRevenue ? Math.round(directRevenue / activeRevenue * 100) : 0);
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
        ${kpi('Tingkat hunian', 'bed-double', '', `${Math.min(occupancyPct, 100)}<span class="unit">%</span>`, `<span class="kpi-note">${rangeLabel} · data dasar reservasi</span>`)}
        ${kpi('ADR', 'badge-dollar-sign', 'teal', adrLabel, `<span class="kpi-note">${rangeLabel} · data dasar reservasi</span>`)}
        ${kpi('RevPAR', 'chart-line', 'gold', revparLabel, `<span class="kpi-note">${rangeLabel} · data dasar reservasi</span>`)}
        ${kpi('Porsi pendapatan langsung', 'compass', 'green', `${directShare}<span class="unit">%</span>`, `<span class="kpi-note">${rangeLabel} · data dasar reservasi</span>`)}
      </div>

      <div class="grid-12">
        <section class="card col-8">
          <div class="card-head">
            <div>
              <div class="card-title"><i data-lucide="trending-up"></i>Kinerja pendapatan</div>
              <div class="card-sub">Pendapatan kamar &amp; F&amp;B · jutaan Rp · ${rangeLabel}</div>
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
              <span style="margin-left:auto">Periode terakhir: <strong style="color:var(--ink)">Rp ${lastRoomPoint} jt</strong> kamar · <strong style="color:var(--ink)">Rp ${lastFbPoint} jt</strong> F&amp;B</span>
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
                  <div class="item-name">${contactName(r.guest, r.partnerId)} ${r.vip ? '<span class="chip vip no-dot" style="margin-left:4px;padding:1px 5px;font-size:9px">VIP</span>' : ''}</div>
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
                  <div class="sla-top"><button type="button" class="item-name link-name ticket-title-link" data-action="open-ticket" data-id="${t.id}" title="Buka detail tiket">${escapeHtml(t.title)}</button><span class="sla-timer ${t.slaState === 'late' ? 'late' : t.slaState === 'ok' ? 'ok' : ''}">${t.sla}</span></div>
                  <div class="item-sub">${contactName(t.guest, t.guestPartnerId)} · Kamar ${t.room} · ${t.category}</div>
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
                    <div class="person-copy"><strong>${contactName(r.guest, r.partnerId)} ${r.vip ? '<span class="chip vip no-dot" style="margin-left:4px;padding:0 5px;font-size:8.5px;vertical-align:1px">VIP</span>' : ''}</strong><small>${escapeHtml(r.country)}</small></div>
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
        <button class="btn btn-ghost" type="button" data-action="open-reservation-groups"><i data-lucide="users"></i>Grup &amp; rooming</button>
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
        <button class="btn btn-ghost" type="button" data-action="print-room-board"><i data-lucide="printer"></i>Cetak papan kamar</button>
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
                    <span class="queue-name">${contactName(r.guest, r.partnerId)} <span class="tier">${tierLabel}</span></span>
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
                <span class="room-guest">${room.status === 'occupied' && room.partnerId ? contactName(room.guest, room.partnerId) : escapeHtml(guestCopy)}</span>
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
        <button class="btn btn-ghost" type="button" data-action="print-hk-worksheet"><i data-lucide="printer"></i>Cetak lembar kerja</button>
        <button class="btn btn-primary" type="button" data-action="open-hk-assign"><i data-lucide="user-plus"></i>Bagikan tugas</button>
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
              <button type="button" data-action="open-hk-list">Daftar</button>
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
                      <div class="hk-assignee"><span class="avatar sm ${staff.avatar}" style="width:22px;height:22px;font-size:8px">${staff.initials}</span>${t.attendantPartnerId ? contactName(t.attendant, t.attendantPartnerId) : escapeHtml(t.attendant)}<span class="spacer"></span>${t.state === 'ready' ? '<span class="chip inhouse" style="padding:1px 5px;font-size:9px">Selesai</span>' : ''}</div>
                      <div class="hk-move-controls">
                        <button type="button" class="btn btn-quiet btn-sm" data-action="hk-backward" data-id="${t.id}" ${t.state === 'todo' ? 'disabled' : ''} aria-label="Mundurkan tugas kamar ${t.room}"><i data-lucide="chevron-left"></i>Mundur</button>
                        <button type="button" class="btn btn-quiet btn-sm" data-action="hk-advance" data-id="${t.id}" ${t.state === 'ready' ? 'disabled' : ''} aria-label="Majukan tugas kamar ${t.room}">Maju<i data-lucide="chevron-right"></i></button>
                      </div>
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
                    <div class="item-name">${contactName(s.name, s.partnerId)}</div>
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
              <button class="btn btn-quiet btn-sm" type="button" data-action="open-hk-linen">Catat pemakaian</button>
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
            <div style="display:flex;gap:8px;align-items:center"><span class="chip inhouse">Tingkat lulus ${String(quality.passRate).replace('.', ',')}%</span><button class="btn btn-quiet btn-sm" type="button" data-action="open-hk-inspect">Tambah inspeksi</button></div>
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
          <span class="ticket-title ticket-title-link" role="button" tabindex="0" data-action="ticket" data-id="${t.id}" title="Buka detail tiket">${escapeHtml(t.title)}</span>
          <span class="ticket-sub"><span>${contactName(t.guest, t.guestPartnerId)}</span><span class="sep"></span><span>Kamar ${t.room}</span><span class="sep"></span><span>${t.category}</span></span>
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
    return `<div class="msg ${cls}${m.internal ? ' internal' : ''}">
      ${avatar}
      <div>
        <div class="bubble">${escapeHtml(m.text)}</div>
        <div class="meta">${who} · ${m.time}${m.internal ? ' · Catatan internal' : ''}</div>
      </div>
    </div>`;
  }

  function ticketQuickRepliesModal() {
    const replies = BOOT.ticketQuickReplies || [];
    return `
      <div class="modal-head">
        <div><div class="eyebrow" style="margin-bottom:6px">Pusat Bantuan · balasan cepat</div><h2>Balasan cepat</h2><div class="sub">Pilih template untuk mengisi kotak balasan.</div></div>
        <button class="drawer-close" type="button" data-action="close-overlay" aria-label="Tutup"><i data-lucide="x"></i></button>
      </div>
      <div class="modal-body">
        ${replies.map((reply, index) => `<div class="notice info" style="margin-top:8px;cursor:pointer" data-action="apply-quick-reply" data-reply-index="${index}"><i data-lucide="zap"></i><div><strong>${escapeHtml(reply.name)}</strong><br>${escapeHtml(reply.text)}</div></div>`).join('') || '<div class="notice info"><i data-lucide="info"></i><div>Belum ada balasan cepat.</div></div>'}
      </div>
      <div class="modal-foot"><button class="btn btn-primary" type="button" data-action="close-overlay">Tutup</button></div>`;
  }

  function ticketSlaModal() {
    const policy = BOOT.ticketSlaPolicy || [];
    return `
      <div class="modal-head">
        <div><div class="eyebrow" style="margin-bottom:6px">Pusat Bantuan · SLA</div><h2>Kebijakan SLA</h2><div class="sub">Batas respons pertama berdasarkan prioritas tiket.</div></div>
        <button class="drawer-close" type="button" data-action="close-overlay" aria-label="Tutup"><i data-lucide="x"></i></button>
      </div>
      <div class="modal-body">
        <div class="table-wrap"><table class="data compact"><thead><tr><th>Prioritas</th><th class="num">Batas respons</th></tr></thead><tbody>
          ${policy.map(row => `<tr><td><strong class="strong">${escapeHtml(row.name)}</strong></td><td class="num">${row.hours} jam</td></tr>`).join('')}
        </tbody></table></div>
      </div>
      <div class="modal-foot"><button class="btn btn-primary" type="button" data-action="close-overlay">Tutup</button></div>`;
  }

  function ticketCsatModal(ticket) {
    return `
      <div class="modal-head">
        <div><div class="eyebrow" style="margin-bottom:6px">Pusat Bantuan · CSAT</div><h2>Catat kepuasan tamu</h2><div class="sub">${escapeHtml(ticket.id)} · ${contactName(ticket.guest, ticket.guestPartnerId)}</div></div>
        <button class="drawer-close" type="button" data-action="close-overlay" aria-label="Tutup"><i data-lucide="x"></i></button>
      </div>
      <div class="modal-body">
        <div class="field"><label for="csat-rating">Rating (1–5)</label><select id="csat-rating"><option value="5">5 — Sangat puas</option><option value="4">4 — Puas</option><option value="3">3 — Cukup</option><option value="2">2 — Kurang</option><option value="1">1 — Sangat kurang</option></select></div>
        <div class="field"><label for="csat-comment">Komentar</label><textarea id="csat-comment" placeholder="Catatan umpan balik tamu…"></textarea></div>
        <input id="csat-ticket-id" type="hidden" value="${ticket.numericId || ''}">
      </div>
      <div class="modal-foot">
        <button class="btn btn-ghost" type="button" data-action="close-overlay">Batal</button>
        <button class="btn btn-primary" type="button" data-action="submit-ticket-csat"><i data-lucide="smile-plus"></i>Simpan CSAT</button>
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
          <div class="prop"><div class="l">Tamu</div><div class="v">${contactName(t.guest, t.guestPartnerId)}</div></div>
          <div class="prop"><div class="l">Kamar</div><div class="v">${t.room}</div></div>
          <div class="prop"><div class="l">Petugas</div><div class="v">${contactName(t.assignee, t.assigneePartnerId)}${t.assigneeRole ? `<span class="muted" style="font-weight:400">· ${t.assigneeRole}</span>` : ''}</div></div>
          <div class="prop"><div class="l">SLA</div><div class="v"><span class="sla-timer ${slaClass}" style="font-size:11.5px">${t.sla}</span></div></div>
        </div>
        ${(t.attachments || []).length ? `<div style="margin-top:12px"><div class="drawer-section-title" style="margin-top:0">Lampiran</div><div style="display:flex;flex-wrap:wrap;gap:6px">${t.attachments.map(file => `<a class="btn btn-ghost btn-sm" href="${file.url}" target="_blank" rel="noopener"><i data-lucide="paperclip"></i>${escapeHtml(file.name)}</a>`).join('')}</div></div>` : ''}
        <div style="display:flex;gap:7px;flex-wrap:wrap;margin-top:14px">
          ${!resolved && !t.mine ? `<button class="btn btn-ghost btn-sm" type="button" data-action="ticket-assign"><i data-lucide="user-check"></i>Tugaskan ke saya</button>` : ''}
          ${!resolved ? `<button class="btn btn-ghost btn-sm" type="button" data-action="ticket-resolve"><i data-lucide="check"></i>Tandai selesai</button>` : ''}
          ${t.reservationId ? `<button class="btn btn-quiet btn-sm" type="button" data-action="open-ticket-stay" data-reservation-id="${t.reservationId}"><i data-lucide="external-link"></i>Lihat masa tinggal tamu</button>` : ''}
          <button class="btn btn-quiet btn-sm" type="button" data-action="ticket-escalate" data-id="${t.numericId}"><i data-lucide="flag"></i>Eskalasi</button>
          ${resolved ? (t.csatRating ? `<span class="chip inhouse"><i data-lucide="smile-plus"></i>CSAT ${t.csatRating}/5</span>` : `<button class="btn btn-quiet btn-sm" type="button" data-action="open-ticket-csat" data-id="${t.numericId}"><i data-lucide="smile-plus"></i>Catat CSAT</button>`) : ''}
        </div>
      </div>
      <div class="ticket-feed">
        ${t.messages.map((m, i) => messageRow(t, m, i)).join('')}
      </div>
      <div class="ticket-compose">
        <div class="compose-box">
          <textarea id="ticket-reply" rows="1" placeholder="${resolved ? 'Tiket ini sudah selesai. Buka kembali untuk membalas…' : state.ticketInternal ? 'Tulis catatan internal (tidak terlihat tamu)…' : 'Balas ' + escapeHtml(t.guest) + '…'}" ${resolved ? 'disabled' : ''} aria-label="${state.ticketInternal ? 'Catatan internal' : 'Balas'}"></textarea>
          <div class="compose-tools">
            <button type="button" data-action="ticket-attach" data-id="${t.numericId || ''}" aria-label="Lampirkan berkas"><i data-lucide="paperclip"></i></button>
            <button type="button" data-action="open-ticket-quick-replies" aria-label="Balasan cepat"><i data-lucide="zap"></i></button>
            <button type="button" data-action="toggle-ticket-internal" aria-label="Catatan internal" class="${state.ticketInternal ? 'active' : ''}"><i data-lucide="lock"></i></button>
          </div>
          <input id="ticket-attachment-file" type="file" data-ticket-id="${t.numericId || ''}" aria-label="Unggah lampiran tiket" style="display:none">
        </div>
        <button class="btn btn-primary" type="button" data-action="send-reply" ${resolved ? 'disabled' : ''}><i data-lucide="send"></i>Kirim</button>
      </div>`;
  }

  function viewHelpdesk() {
    const counts = ticketCounts();
    const risk = counts.risk;
    return `
      ${pageHead(`
        <button class="btn btn-ghost" type="button" data-action="open-ticket-sla"><i data-lucide="settings-2"></i>Kebijakan SLA</button>
        <button class="btn btn-primary" type="button" data-action="new-ticket"><i data-lucide="plus"></i>Tiket baru</button>
      `)}
      <div class="stat-grid">
        ${kpi('Permintaan terbuka', 'headphones', 'gold', String(counts.open), `<span class="kpi-note">${TICKETS.filter(t => t.status === 'open' && t.priority === 'high').length} prioritas tinggi</span>`)}
        ${kpi('Respons pertama dalam SLA', 'timer-reset', 'green', '96<span class="unit">%</span>', kpiDelta('2,1 poin', 'dibanding pekan lalu'))}
        ${kpi('SLA berisiko', 'triangle-alert', '', String(risk), `<span class="kpi-note">${risk ? 'Perlu dibalas sekarang' : 'Tidak ada pelanggaran terbuka'}</span>`)}
        ${kpi('Kepuasan tamu', 'smile-plus', 'teal', `${BOOT.ticketCsatAverage ? String(BOOT.ticketCsatAverage).replace('.', ',') : '—'}<span class="unit">/5</span>`, `<span class="kpi-note">${BOOT.ticketCsatCount || 0} tanggapan tercatat</span>`)}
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
  function bookingRatePlansModal(data) {
    const plans = (data && data.plans) || [];
    return `
      <div class="modal-head">
        <div><div class="eyebrow" style="margin-bottom:6px">Situs web · rencana tarif</div><h2>Rencana tarif &amp; pricelist</h2><div class="sub">${plans.length} rencana tarif tertaut ke product.pricelist</div></div>
        <button class="drawer-close" type="button" data-action="close-overlay" aria-label="Tutup"><i data-lucide="x"></i></button>
      </div>
      <div class="modal-body">
        ${plans.length ? `<div class="table-wrap"><table class="data compact"><thead><tr><th>Rencana tarif</th><th>Tipe kamar</th><th class="num">Diskon</th><th>Pricelist base</th></tr></thead><tbody>
          ${plans.map(plan => `<tr><td><strong class="strong">${escapeHtml(plan.name)}</strong><span class="sub">${escapeHtml(plan.code)}</span></td><td>${escapeHtml(plan.roomType)}</td><td class="num">${Number(plan.discount || 0)}%</td><td>${escapeHtml(plan.pricelist || '—')}</td></tr>`).join('')}
        </tbody></table></div>` : '<div class="notice info"><i data-lucide="info"></i><div>Belum ada rencana tarif.</div></div>'}
      </div>
      <div class="modal-foot">
        <button class="btn btn-ghost" type="button" data-action="open-booking-rate-plan-create"><i data-lucide="plus"></i>Buat rencana</button>
        <button class="btn btn-primary" type="button" data-action="close-overlay">Tutup</button>
      </div>`;
  }

  function bookingRatePlanCreateModal() {
    const rooms = BOOT.roomTypes || [];
    return `
      <div class="modal-head">
        <div><div class="eyebrow" style="margin-bottom:6px">Situs web · rencana tarif</div><h2>Buat rencana tarif</h2><div class="sub">Rencana baru otomatis membuat product.pricelist base.</div></div>
        <button class="drawer-close" type="button" data-action="close-overlay" aria-label="Tutup"><i data-lucide="x"></i></button>
      </div>
      <div class="modal-body">
        <div class="form-grid">
          <div class="field"><label for="brp-name">Nama</label><input id="brp-name" placeholder="mis. Promo Akhir Tahun" autocomplete="off"></div>
          <div class="field"><label for="brp-code">Kode</label><input id="brp-code" placeholder="promo-akhir-tahun" autocomplete="off"></div>
          <div class="field"><label for="brp-discount">Diskon (%)</label><input id="brp-discount" type="number" min="0" max="100" step="1" value="10"></div>
          <div class="field"><label for="brp-room">Tipe kamar</label><select id="brp-room"><option value="">Semua tipe kamar</option>${rooms.map(room => `<option value="${room.id}">${escapeHtml(room.name)}</option>`).join('')}</select></div>
        </div>
      </div>
      <div class="modal-foot">
        <button class="btn btn-ghost" type="button" data-action="close-overlay">Batal</button>
        <button class="btn btn-primary" type="button" data-action="submit-booking-rate-plan"><i data-lucide="sliders-horizontal"></i>Simpan rencana</button>
      </div>`;
  }

  function bookingCalendarModal(data) {
    const columns = (data && data.columns) || [];
    const days = (data && data.days) || [];
    return `
      <div class="modal-head">
        <div><div class="eyebrow" style="margin-bottom:6px">Situs web · kalender tarif</div><h2>Kalender tarif 7 hari</h2><div class="sub">${escapeHtml(data.ratePlan || '')} · tarif per malam dan kamar tersedia</div></div>
        <button class="drawer-close" type="button" data-action="close-overlay" aria-label="Tutup"><i data-lucide="x"></i></button>
      </div>
      <div class="modal-body">
        <div class="table-wrap"><table class="data compact"><thead><tr><th>Tanggal</th>${columns.map(column => `<th class="num">${escapeHtml(column.name)}</th>`).join('')}</tr></thead><tbody>
          ${days.map(day => `<tr><td><strong class="strong">${escapeHtml(day.label)}</strong><span class="sub">${escapeHtml(day.date)}</span></td>${day.cells.map(cell => `<td class="num">${rupiahShort(cell.rate)}<span class="sub">${cell.available} tersedia</span></td>`).join('')}</tr>`).join('')}
        </tbody></table></div>
      </div>
      <div class="modal-foot"><button class="btn btn-primary" type="button" data-action="close-overlay">Tutup</button></div>`;
  }

  function bookingDailyModal(data) {
    const rows = (data && data.rows) || [];
    return `
      <div class="modal-head">
        <div><div class="eyebrow" style="margin-bottom:6px">Situs web · analitik harian</div><h2>Pemesanan langsung harian</h2><div class="sub">${rows.length} hari dengan pemesanan · sumber web dan aplikasi</div></div>
        <button class="drawer-close" type="button" data-action="close-overlay" aria-label="Tutup"><i data-lucide="x"></i></button>
      </div>
      <div class="modal-body">
        ${rows.length ? `<div class="table-wrap"><table class="data compact"><thead><tr><th>Tanggal</th><th class="num">Pemesanan</th><th class="num">Malam</th><th class="num">Pendapatan</th><th class="num">ADR</th></tr></thead><tbody>
          ${rows.map(row => `<tr><td>${escapeHtml(row.date)}</td><td class="num">${row.count}</td><td class="num">${row.nights}</td><td class="num">${rupiahShort(row.revenue)}</td><td class="num">${rupiahShort(row.adr)}</td></tr>`).join('')}
        </tbody></table></div>` : '<div class="notice info"><i data-lucide="info"></i><div>Belum ada pemesanan langsung dalam 30 hari.</div></div>'}
      </div>
      <div class="modal-foot"><button class="btn btn-primary" type="button" data-action="close-overlay">Tutup</button></div>`;
  }

  function spaAppointmentsModal(data) {
    const rows = (data && data.appointments) || [];
    return `
      <div class="modal-head">
        <div><div class="eyebrow" style="margin-bottom:6px">Spa · appointment</div><h2>Jadwal appointment spa</h2><div class="sub">${rows.length} appointment · alur booking custom CE</div></div>
        <button class="drawer-close" type="button" data-action="close-overlay" aria-label="Tutup"><i data-lucide="x"></i></button>
      </div>
      <div class="modal-body">
        ${rows.length ? `<div class="table-wrap"><table class="data compact"><thead><tr><th>Waktu</th><th>Tamu</th><th>Layanan</th><th>Terapis</th><th>Status</th></tr></thead><tbody>
          ${rows.map(row => `<tr><td><strong class="strong">${escapeHtml(row.startLabel)}</strong><span class="sub">${row.duration} menit · sampai ${escapeHtml(row.endLabel)}</span></td><td>${contactName(row.guest, row.partnerId)}</td><td>${productName(row.service, row.productId)}</td><td>${row.therapist ? contactName(row.therapist) : '—'}</td><td><span class="chip ${row.statusCode === 'cancelled' ? 'dueout' : row.statusCode === 'completed' ? 'confirmed' : 'inhouse'}">${escapeHtml(row.status)}</span></td></tr>`).join('')}
        </tbody></table></div>` : '<div class="notice info"><i data-lucide="info"></i><div>Belum ada appointment spa.</div></div>'}
      </div>
      <div class="modal-foot">
        <button class="btn btn-ghost" type="button" data-action="open-spa-booking"><i data-lucide="plus"></i>Booking spa</button>
        <button class="btn btn-primary" type="button" data-action="close-overlay">Tutup</button>
      </div>`;
  }

  function spaBookingModal(data) {
    const members = BOOT.members || [];
    const services = (data && data.services) || [];
    const therapists = (data && data.therapists) || [];
    return `
      <div class="modal-head">
        <div><div class="eyebrow" style="margin-bottom:6px">Spa · booking</div><h2>Booking appointment spa</h2><div class="sub">Validasi bentrok terapis dan durasi layanan.</div></div>
        <button class="drawer-close" type="button" data-action="close-overlay" aria-label="Tutup"><i data-lucide="x"></i></button>
      </div>
      <div class="modal-body">
        <div class="form-grid">
          <div class="field"><label for="spa-member">Anggota tamu</label><select id="spa-member">${members.map(m => `<option value="${m.numericId}">${escapeHtml(m.name)}</option>`).join('')}</select></div>
          <div class="field"><label for="spa-service">Layanan</label><select id="spa-service">${services.map(s => `<option value="${s.id}">${escapeHtml(s.name)}</option>`).join('')}</select></div>
          <div class="field"><label for="spa-therapist">Terapis</label><select id="spa-therapist"><option value="">Tanpa terapis</option>${therapists.map(t => `<option value="${t.id}">${escapeHtml(t.name)}</option>`).join('')}</select></div>
          <div class="field"><label for="spa-start">Mulai</label><input id="spa-start" type="datetime-local" value="${BOOT.todayIso || ''}T10:00"></div>
          <div class="field"><label for="spa-duration">Durasi (menit)</label><input id="spa-duration" type="number" min="15" step="15" value="60"></div>
          <div class="field"><label for="spa-notes">Catatan</label><input id="spa-notes" placeholder="Permintaan khusus…"></div>
        </div>
      </div>
      <div class="modal-foot">
        <button class="btn btn-ghost" type="button" data-action="close-overlay">Batal</button>
        <button class="btn btn-primary" type="button" data-action="submit-spa-booking"><i data-lucide="flower-2"></i>Simpan appointment</button>
      </div>`;
  }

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
        <button class="btn btn-ghost" type="button" data-action="open-spa-appointments"><i data-lucide="flower-2"></i>Spa</button>
        <button class="btn btn-ghost" type="button" data-action="open-booking-rate-plans"><i data-lucide="sliders-horizontal"></i>Rencana tarif</button>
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
                <a class="btn btn-gold" href="/mai-hms/book" target="_blank" rel="noopener">Cek tarif <i data-lucide="arrow-right"></i></a>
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
            <div class="segmented"><button class="active" type="button">30 hari</button><button type="button" data-action="open-booking-daily">Harian</button></div>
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
            <button class="btn btn-quiet btn-sm" type="button" data-action="go" data-route="reservations">Lihat semua <i data-lucide="arrow-right"></i></button>
          </div>
          <div class="table-wrap" style="margin-top:8px">
            <table class="data">
              <thead><tr><th>Tamu</th><th>Pemesanan</th><th>Kamar</th><th>Menginap</th><th class="num">Total</th><th>Status</th><th></th></tr></thead>
              <tbody>
                ${DIRECT_BOOKINGS.map(b => `
                  <tr>
                    <td><div class="person"><span class="avatar sm rose">${initials(b.guest)}</span><div class="person-copy"><strong>${contactName(b.guest, b.partnerId)}</strong></div></div></td>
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
            <div class="card-foot"><span>Tarif termasuk pajak &amp; layanan</span><button class="btn btn-quiet btn-sm" type="button" data-action="open-booking-calendar">Kalender tarif <i data-lucide="arrow-right"></i></button></div>
          </section>
        </div>
      </div>`;
  }

  /* ------------------------------------------------------------------------
     Memberships & Loyalty
     ------------------------------------------------------------------------ */
  function loyaltyMemberModal() {
    const tiers = BOOT.loyaltyTiers || [];
    return `
      <div class="modal-head">
        <div><div class="eyebrow" style="margin-bottom:6px">Keanggotaan · pendaftaran</div><h2>Daftarkan anggota</h2><div class="sub">Membuat kontak, anggota, dan kartu loyalitas base.</div></div>
        <button class="drawer-close" type="button" data-action="close-overlay" aria-label="Tutup"><i data-lucide="x"></i></button>
      </div>
      <div class="modal-body">
        <div class="form-grid">
          <div class="field"><label for="lm-name">Nama</label><input id="lm-name" placeholder="Nama tamu" autocomplete="off"></div>
          <div class="field"><label for="lm-email">Email</label><input id="lm-email" type="email" placeholder="tamu@example.com" autocomplete="off"></div>
          <div class="field"><label for="lm-phone">Telepon</label><input id="lm-phone" placeholder="+62…" autocomplete="off"></div>
          <div class="field"><label for="lm-tier">Tingkat</label><select id="lm-tier">${tiers.map(tier => `<option value="${tier.id}">${escapeHtml(tier.name)}</option>`).join('')}</select></div>
        </div>
      </div>
      <div class="modal-foot">
        <button class="btn btn-ghost" type="button" data-action="close-overlay">Batal</button>
        <button class="btn btn-primary" type="button" data-action="submit-loyalty-member"><i data-lucide="user-plus"></i>Daftarkan</button>
      </div>`;
  }

  function loyaltyLedgerModal(data) {
    const rows = (data && data.rows) || [];
    return `
      <div class="modal-head">
        <div><div class="eyebrow" style="margin-bottom:6px">Keanggotaan · loyalitas base</div><h2>Buku besar anggota</h2><div class="sub">${rows.length} mutasi poin dari loyalty.history</div></div>
        <button class="drawer-close" type="button" data-action="close-overlay" aria-label="Tutup"><i data-lucide="x"></i></button>
      </div>
      <div class="modal-body">
        ${rows.length ? `<div class="table-wrap"><table class="data compact"><thead><tr><th>Tanggal</th><th>Anggota</th><th>Keterangan</th><th class="num">Masuk</th><th class="num">Keluar</th></tr></thead><tbody>
          ${rows.map(row => `<tr><td>${escapeHtml(row.date)}</td><td><strong class="strong">${escapeHtml(row.member)}</strong><span class="sub">${escapeHtml(row.card)}</span></td><td>${escapeHtml(row.description)}</td><td class="num">${row.issued ? '+' + fmt(row.issued) : '—'}</td><td class="num">${row.used ? '−' + fmt(row.used) : '—'}</td></tr>`).join('')}
        </tbody></table></div>` : '<div class="notice info"><i data-lucide="info"></i><div>Belum ada mutasi poin base.</div></div>'}
      </div>
      <div class="modal-foot"><button class="btn btn-primary" type="button" data-action="close-overlay">Tutup</button></div>`;
  }

  function loyaltyCampaignModal() {
    return `
      <div class="modal-head">
        <div><div class="eyebrow" style="margin-bottom:6px">Keanggotaan · kampanye</div><h2>Kampanye baru</h2><div class="sub">Kampanye tersimpan sebagai mai.loyalty.campaign.</div></div>
        <button class="drawer-close" type="button" data-action="close-overlay" aria-label="Tutup"><i data-lucide="x"></i></button>
      </div>
      <div class="modal-body">
        <div class="field"><label for="lc-name">Nama kampanye</label><input id="lc-name" placeholder="mis. Liburan akhir tahun" autocomplete="off"></div>
        <div class="field"><label for="lc-desc">Deskripsi</label><textarea id="lc-desc" placeholder="Ruang lingkup dan mekanisme kampanye…"></textarea></div>
        <div class="field"><label for="lc-icon">Ikon</label><select id="lc-icon"><option value="gift">Gift</option><option value="megaphone">Megaphone</option><option value="star">Star</option><option value="heart">Heart</option></select></div>
      </div>
      <div class="modal-foot">
        <button class="btn btn-ghost" type="button" data-action="close-overlay">Batal</button>
        <button class="btn btn-primary" type="button" data-action="submit-loyalty-campaign"><i data-lucide="megaphone"></i>Simpan kampanye</button>
      </div>`;
  }

  function loyaltyVouchersModal(data) {
    const vouchers = (data && data.vouchers) || [];
    const members = BOOT.members || [];
    return `
      <div class="modal-head">
        <div><div class="eyebrow" style="margin-bottom:6px">Keanggotaan · voucher</div><h2>Voucher &amp; pemakaian</h2><div class="sub">${vouchers.length} voucher · pencegahan klaim ganda per anggota</div></div>
        <button class="drawer-close" type="button" data-action="close-overlay" aria-label="Tutup"><i data-lucide="x"></i></button>
      </div>
      <div class="modal-body">
        ${vouchers.length ? `<div class="table-wrap"><table class="data compact"><thead><tr><th>Voucher</th><th>Kampanye</th><th class="num">Potongan</th><th class="num">Terpakai</th><th>Status</th></tr></thead><tbody>
          ${vouchers.map(v => `<tr><td><strong class="strong">${escapeHtml(v.name)}</strong><span class="sub">${escapeHtml(v.code)}</span></td><td>${escapeHtml(v.campaign)}</td><td class="num">${rupiahShort(v.discount)}</td><td class="num">${v.used}/${v.maxUses}</td><td><span class="chip ${v.status === 'Aktif' ? 'inhouse' : 'dueout'}">${escapeHtml(v.status)}</span></td></tr>`).join('')}
        </tbody></table></div>` : '<div class="notice info"><i data-lucide="info"></i><div>Belum ada voucher.</div></div>'}
        <div class="drawer-section-title">Redeem voucher</div>
        <div class="form-grid">
          <div class="field"><label for="lv-code">Kode</label><input id="lv-code" placeholder="mis. AKHIRTAHUN" autocomplete="off"></div>
          <div class="field"><label for="lv-member">Anggota</label><select id="lv-member">${members.map(m => `<option value="${m.numericId}">${escapeHtml(m.name)} · ${escapeHtml(m.membershipNo || '')}</option>`).join('')}</select></div>
        </div>
      </div>
      <div class="modal-foot">
        <button class="btn btn-ghost" type="button" data-action="open-loyalty-voucher-create"><i data-lucide="plus"></i>Buat voucher</button>
        <button class="btn btn-ghost" type="button" data-action="close-overlay">Tutup</button>
        <button class="btn btn-primary" type="button" data-action="redeem-loyalty-voucher"><i data-lucide="ticket"></i>Redeem</button>
      </div>`;
  }

  function loyaltyVoucherCreateModal() {
    const campaigns = BOOT.loyaltyCampaigns || [];
    return `
      <div class="modal-head">
        <div><div class="eyebrow" style="margin-bottom:6px">Keanggotaan · voucher</div><h2>Buat voucher</h2><div class="sub">Kuota dan masa berlaku disimpan di voucher.</div></div>
        <button class="drawer-close" type="button" data-action="close-overlay" aria-label="Tutup"><i data-lucide="x"></i></button>
      </div>
      <div class="modal-body">
        <div class="form-grid">
          <div class="field"><label for="lvc-name">Nama voucher</label><input id="lvc-name" autocomplete="off"></div>
          <div class="field"><label for="lvc-code">Kode</label><input id="lvc-code" autocomplete="off" placeholder="AKHIRTAHUN"></div>
          <div class="field"><label for="lvc-campaign">Kampanye</label><select id="lvc-campaign"><option value="">— Tanpa kampanye —</option>${campaigns.map(c => `<option value="${c.id}">${escapeHtml(c.name)}</option>`).join('')}</select></div>
          <div class="field"><label for="lvc-discount">Potongan (Rp)</label><input id="lvc-discount" type="number" min="1" step="1000" value="100000"></div>
          <div class="field"><label for="lvc-max">Maksimal pemakaian</label><input id="lvc-max" type="number" min="1" step="1" value="10"></div>
          <div class="field"><label for="lvc-from">Berlaku dari</label><input id="lvc-from" type="date" value="${BOOT.todayIso || ''}"></div>
          <div class="field"><label for="lvc-to">Berlaku sampai</label><input id="lvc-to" type="date"></div>
        </div>
      </div>
      <div class="modal-foot">
        <button class="btn btn-ghost" type="button" data-action="close-overlay">Batal</button>
        <button class="btn btn-primary" type="button" data-action="submit-loyalty-voucher-create"><i data-lucide="ticket"></i>Simpan voucher</button>
      </div>`;
  }

  function viewLoyalty() {
    const tiers = (BOOT.loyaltyTiers && BOOT.loyaltyTiers.length ? BOOT.loyaltyTiers : [
      { key: 'island', label: 'Tingkat 01', name: 'Island Club', count: 0, earn: 'Dapatkan 10 poin / Rp 1.000', benefits: 'Tarif anggota · minuman selamat datang · check-out terlambat 12.00', icon: 'shell' },
      { key: 'ocean', label: 'Tingkat 02', name: 'Ocean Circle', count: 0, earn: 'Dapatkan 12 poin / Rp 1.000', benefits: 'Semua manfaat Island · check-out 14.00 · naik kelas kamar', icon: 'waves' },
      { key: 'reserve', label: 'Tingkat 03', name: 'Sagara Reserve', count: 0, earn: 'Dapatkan 15 poin / Rp 1.000', benefits: 'Semua manfaat Circle · transfer bandara · check-out 16.00', icon: 'crown' }
    ]);
    const loyalty = BOOT.loyaltyMetrics || { members: 0, active90: 0, pointsLiability: 0, memberRevenueShare: 0 };
    const members = [...MEMBERS].sort((a, b) => state.loyaltySort === 'recent' ? String(b.last || '').localeCompare(String(a.last || '')) : (b.value || 0) - (a.value || 0));
    return `
      ${pageHead(`
        <button class="btn btn-ghost" type="button" data-action="open-loyalty-member"><i data-lucide="user-plus"></i>Daftarkan anggota</button>
        <button class="btn btn-ghost" type="button" data-action="open-loyalty-vouchers"><i data-lucide="ticket"></i>Voucher</button>
        <button class="btn btn-primary" type="button" data-action="open-loyalty-campaign"><i data-lucide="megaphone"></i>Kampanye baru</button>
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
            <div class="segmented" aria-label="Filter anggota"><button class="${state.loyaltySort === 'value' ? 'active' : ''}" type="button" data-action="loyalty-sort" data-sort="value">Nilai seumur hidup</button><button class="${state.loyaltySort === 'recent' ? 'active' : ''}" type="button" data-action="loyalty-sort" data-sort="recent">Menginap terbaru</button></div>
          </div>
          <div class="table-wrap" style="margin-top:8px">
            <table class="data member-table">
              <thead><tr><th>Anggota</th><th>Tingkat</th><th class="num">Malam</th><th class="num">Poin</th><th>Menginap terakhir</th><th class="num">Nilai seumur hidup</th></tr></thead>
              <tbody>
                ${members.map(m => `
                  <tr>
                    <td><div class="person"><span class="avatar sm ${m.avatar}">${m.initials}</span><div class="person-copy"><strong>${contactName(m.name, m.partnerId)}</strong><small>Anggota sejak 2023</small></div></div></td>
                    <td><span class="chip ${TIER_CHIP[m.tier] || 'neutral'}">${m.tier}</span></td>
                    <td class="num">${m.nights}</td>
                    <td class="num"><span class="member-points">${fmt(m.points)}</span></td>
                    <td>${m.last}</td>
                    <td class="num">${rupiahShort(m.value)}</td>
                  </tr>`).join('')}
              </tbody>
            </table>
          </div>
          <div class="card-foot"><span>Poin diperoleh dari pengeluaran yang memenuhi syarat dan kedaluwarsa setelah 24 bulan</span><button class="btn btn-quiet btn-sm" type="button" data-action="open-loyalty-ledger">Buku besar anggota <i data-lucide="arrow-right"></i></button></div>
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

  function invoiceTable(compact = false, rows = INVOICES) {
    return `
      <div class="table-wrap">
        <table class="data ${compact ? 'compact' : ''}">
          <thead><tr><th>Pelanggan</th><th>Faktur</th><th>Jatuh tempo</th><th class="num">Jumlah</th><th>Status</th><th></th></tr></thead>
          <tbody>
            ${rows.map(inv => `
              <tr>
                <td><div class="person"><span class="avatar sm ${inv.avatar}">${inv.initials}</span><div class="person-copy"><strong>${contactName(inv.customer, inv.partnerId)}</strong><small>${inv.aging}</small></div></div></td>
                <td><strong class="strong">${inv.id}</strong><span class="sub">${inv.date}</span></td>
                <td>${inv.due}<span class="sub">${inv.status === 'Overdue' ? 'Lewat jatuh tempo' : 'Tempo 15 hari'}</span></td>
                <td class="num">${rupiahShort(inv.amount)}</td>
                <td><span class="chip ${financeStatusClass(inv.status)}">${FIN_STATUS_LABEL[inv.status] || inv.status}</span></td>
                <td>${inv.status === 'Paid' || !inv.residual ? '<span class="sub">Lunas</span>' : `<button class="btn btn-quiet btn-sm" type="button" data-action="open-finance-payment" data-kind="invoice" data-move-id="${inv.moveId}">Bayar</button>`}</td>
              </tr>`).join('')}
          </tbody>
        </table>
      </div>`;
  }

  function billTable() {
    return `
      <div class="table-wrap">
        <table class="data">
          <thead><tr><th>Pemasok</th><th>Tagihan</th><th>Jatuh tempo</th><th class="num">Jumlah</th><th>Status</th><th></th></tr></thead>
          <tbody>
            ${BILLS.map(bill => `
              <tr>
                <td><div class="person"><span class="avatar sm slate">${initials(bill.vendor.replace(/—.*/, '').replace('PT ', ''))}</span><div class="person-copy"><strong>${contactName(bill.vendor, bill.partnerId)}</strong><small>${bill.category}</small></div></div></td>
                <td><strong class="strong">${bill.id}</strong><span class="sub">${bill.date}</span></td>
                <td>${bill.due}<span class="sub">${bill.status === 'Paid' ? 'Lunas' : 'Tempo 14 hari'}</span></td>
                <td class="num">${rupiahShort(bill.amount)}</td>
                <td><span class="chip ${financeStatusClass(bill.status)}">${FIN_STATUS_LABEL[bill.status] || bill.status}</span></td>
                <td>${bill.status === 'Paid' || !bill.residual ? '<span class="sub">Lunas</span>' : `<button class="btn btn-quiet btn-sm" type="button" data-action="open-finance-payment" data-kind="bill" data-move-id="${bill.moveId}">Bayar</button>`}</td>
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
        <div class="card-foot"><span>Penanggung jawab <strong style="color:var(--ink)">${contactName('Putu Suardana')}</strong></span><button class="btn btn-quiet btn-sm" type="button" data-action="open-close-checklist">Buka daftar periksa <i data-lucide="arrow-right"></i></button></div>
      </section>`;
  }

  function financeOverview() {
    const overdueInvoices = INVOICES.filter(inv => inv.status === 'Overdue').length;
    const totalRevenue = (PNL_ROWS.find(row => row.label === 'Total pendapatan') || {}).actual || 0;
    const netProfit = (PNL_ROWS.find(row => row.label === 'Laba bersih') || {}).actual || 0;
    const netMargin = totalRevenue ? (netProfit / totalRevenue * 100) : 0;
    const marginLabel = `${netMargin.toFixed(1).replace('.', ',')}%`;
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
          <div class="card-foot"><span>Berdasarkan jurnal posted · ${TODAY_SHORT}</span><span class="chip ${netMargin >= 0 ? 'inhouse' : 'high'}">Margin bersih ${marginLabel}</span></div>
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
                ${INVOICES.slice(0, 4).map(inv => `<tr><td><strong class="strong">${contactName(inv.customer, inv.partnerId)}</strong><span class="sub">${inv.id}</span></td><td class="num">${rupiahShort(inv.amount)}</td><td><span class="chip ${financeStatusClass(inv.status)}">${FIN_STATUS_LABEL[inv.status] || inv.status}</span></td></tr>`).join('')}
              </tbody>
            </table>
          </div>
          <div class="card-foot"><span>${Math.min(4, INVOICES.length)} dari ${INVOICES.length} faktur ditampilkan</span><span class="chip high">${overdueInvoices} lewat jatuh tempo</span></div>
        </section>
      </div>`;
  }

  function financeReceivables() {
    const finance = BOOT.financeMetric || { receivablesTotal: 0, receivablesCount: 0, receivablesOver90: 0 };
    const over90 = (AGING.find(bucket => bucket.label === '90+ hari') || {}).amount || 0;
    const visibleInvoices = state.financeOverdue ? INVOICES.filter(inv => inv.status === 'Overdue') : INVOICES;
    return `
      <div class="grid-12" style="margin-top:0">
        <section class="card col-8">
          <div class="card-head">
            <div><div class="card-title"><i data-lucide="receipt-text"></i>Piutang usaha</div><div class="card-sub">Faktur terbuka · ${rupiahShort(finance.receivablesTotal)} belum tertagih</div></div>
            <div class="segmented"><button class="${state.financeOverdue ? "" : "active"}" type="button" data-action="finance-overdue-toggle" data-overdue="0">Semua</button><button class="${state.financeOverdue ? "active" : ""}" type="button" data-action="finance-overdue-toggle" data-overdue="1">Lewat jatuh tempo</button></div>
          </div>
          <div style="margin-top:8px">${invoiceTable(false, visibleInvoices)}</div>
          <div class="card-foot"><span>${visibleInvoices.length} faktur tampil · ${finance.receivablesCount} terbuka di semua mata uang</span><button class="btn btn-quiet btn-sm" type="button" data-action="start-dunning">Mulai proses penagihan <i data-lucide="arrow-right"></i></button></div>
        </section>
        <div class="col-4 stack">
          <section class="card">
            <div class="card-head"><div><div class="card-title"><i data-lucide="hourglass"></i>Umur piutang</div><div class="card-sub">Saldo belum tertagih menurut umur</div></div></div>
            <div class="card-body">
              ${AGING.map(a => `<div class="aging-row"><span>${a.label}</span><span class="bar-track"><span class="bar-fill ${a.color}" style="width:${Math.max(4, Math.round(a.amount / a.max * 100))}%"></span></span><span class="amount">${rupiahShort(a.amount)}</span></div>`).join('')}
              ${over90 > 0 ? `<div class="notice" style="margin-top:14px"><i data-lucide="triangle-alert"></i><div>${rupiahShort(over90)} berumur lebih dari 90 hari. <strong style="font-weight:600">Perlu rencana penagihan.</strong></div></div>` : `<div class="notice success" style="margin-top:14px"><i data-lucide="check-circle-2"></i><div>Tidak ada piutang berumur lebih dari 90 hari.</div></div>`}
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
            <button class="btn btn-quiet btn-sm" type="button" data-action="open-payment-proposal">Usulan pembayaran <i data-lucide="arrow-right"></i></button>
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

  function financeForecastModal() {
    const forecast = BOOT.financeForecast || { monthIncome: 0, monthExpense: 0, annualIncome: 0, annualExpense: 0, annualNet: 0, elapsedDays: 0, budgetRevenue: 0 };
    const rows = BOOT.budgetRows || [];
    return `
      <div class="modal-head">
        <div>
          <div class="eyebrow" style="margin-bottom:6px">Keuangan · anggaran</div>
          <h2>Proyeksi bergulir</h2>
          <div class="sub">Dari realisasi base sampai hari ke-${forecast.elapsedDays} bulan berjalan.</div>
        </div>
        <button class="drawer-close" type="button" data-action="close-overlay" aria-label="Tutup"><i data-lucide="x"></i></button>
      </div>
      <div class="modal-body">
        <div class="stat-grid" style="margin-top:0">
          ${kpi('Pendapatan bulan ini', 'trending-up', 'teal', rupiahKpi(forecast.monthIncome || 0))}
          ${kpi('Proyeksi setahun', 'chart-line', 'gold', rupiahKpi(forecast.annualIncome || 0))}
          ${kpi('Proyeksi beban setahun', 'receipt', 'rose', rupiahKpi(forecast.annualExpense || 0))}
          ${kpi('Proyeksi laba setahun', 'wallet', 'green', rupiahKpi(forecast.annualNet || 0))}
        </div>
        <div class="table-wrap" style="margin-top:14px"><table class="data compact"><thead><tr><th>Pos anggaran</th><th>Akun base</th><th>Analitik</th><th class="num">Anggaran</th><th class="num">Realisasi base</th></tr></thead><tbody>
          ${rows.map(row => `<tr><td><strong class="strong">${escapeHtml(row.label)}</strong></td><td>${escapeHtml(row.account || '—')}</td><td>${escapeHtml(row.analytic || '—')}</td><td class="num">${rupiahShort(row.budget)}</td><td class="num">${rupiahShort(row.actual)}</td></tr>`).join('')}
        </tbody></table></div>
      </div>
      <div class="modal-foot"><button class="btn btn-primary" type="button" data-action="close-overlay">Tutup</button></div>`;
  }

  function financeBudget() {
    const forecast = BOOT.financeForecast || { monthIncome: 0, monthExpense: 0, annualIncome: 0, annualExpense: 0, annualNet: 0, budgetRevenue: 0, elapsedDays: 0 };
    const expenseRows = BUDGET_ROWS.filter(row => !(row.label || '').toLowerCase().includes('pendapatan'));
    return `
      <div class="grid-12" style="margin-top:0">
        <section class="card col-8">
          <div class="card-head">
            <div><div class="card-title"><i data-lucide="chart-no-axes-combined"></i>Anggaran vs realisasi</div><div class="card-sub">Desember 2026 · tampilan manajemen</div></div>
            <button class="btn btn-quiet btn-sm" type="button" data-action="open-finance-forecast">Proyeksi bergulir <i data-lucide="arrow-right"></i></button>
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
              <div class="kpi-value" style="margin-top:0;font-size:25px">${rupiahKpi(forecast.annualIncome || 0)}</div>
              <div class="kpi-note" style="margin-top:4px">Proyeksi pendapatan · realisasi ${forecast.elapsedDays} hari</div>
              <div class="bar-track" style="margin-top:14px"><div class="bar-fill teal" style="width:${forecast.budgetRevenue ? Math.min(100, Math.round((forecast.annualIncome || 0) / forecast.budgetRevenue * 100)) : 0}%"></div></div>
              <div class="progress-meta"><span>Anggaran ${rupiahShort(forecast.budgetRevenue || 0)}</span><span>${rupiahShort((forecast.annualIncome || 0) - (forecast.budgetRevenue || 0))} selisih</span></div>
              <div class="notice" style="margin-top:16px"><i data-lucide="lightbulb"></i><div>Proyeksi dihitung dari realisasi akun base dan sisa hari berjalan.</div></div>
            </div>
          </section>
          <section class="card">
            <div class="card-head"><div><div class="card-title"><i data-lucide="layers"></i>Pos biaya</div><div class="card-sub">Pemanfaatan anggaran bulanan</div></div></div>
            <div class="card-body">
              ${barList(expenseRows.map(row => {
                const pct = row.budget ? Math.round((row.actual || 0) / row.budget * 100) : 0;
                return { label: row.label, value: pct, display: `${pct}%`, color: pct > 100 ? 'red' : pct >= 90 ? 'green' : 'gold' };
              }), 110)}
            </div>
          </section>
        </div>
      </div>`;
  }

  function bankFeedModal() {
    const journals = BOOT.bankJournals || [];
    return `
      <div class="modal-head">
        <div><div class="eyebrow" style="margin-bottom:6px">Keuangan · bank feed</div><h2>Impor mutasi bank</h2><div class="sub">CSV: tanggal, nominal, referensi. Pencocokan memakai invoice/tagihan base.</div></div>
        <button class="drawer-close" type="button" data-action="close-overlay" aria-label="Tutup"><i data-lucide="x"></i></button>
      </div>
      <div class="modal-body">
        <div class="field"><label for="bank-feed-journal">Jurnal bank</label><select id="bank-feed-journal">${journals.map(j => `<option value="${j.id}">${escapeHtml(j.name)} · ${escapeHtml(j.code)}</option>`).join('')}</select></div>
        <div class="field"><label for="bank-feed-csv">Mutasi CSV</label><textarea id="bank-feed-csv" rows="8" placeholder="2026-12-19,1500000,INV/2026/00013&#10;2026-12-19,-500000,Tagihan listrik"></textarea></div>
        <div class="notice info"><i data-lucide="info"></i><div>Baris positif dicocokkan ke invoice pelanggan, baris negatif ke tagihan vendor. Pencocokan exact mengisi partner pada statement line base.</div></div>
      </div>
      <div class="modal-foot">
        <button class="btn btn-ghost" type="button" data-action="close-overlay">Batal</button>
        <button class="btn btn-primary" type="button" data-action="submit-bank-feed"><i data-lucide="upload"></i>Impor mutasi</button>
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
        <button class="btn btn-ghost" type="button" data-action="new-invoice"><i data-lucide="file-plus"></i>Faktur baru</button>
        <button class="btn btn-ghost" type="button" data-action="new-bill"><i data-lucide="receipt"></i>Tagihan baru</button>
        <button class="btn btn-ghost" type="button" data-action="open-finance-journal"><i data-lucide="book-open"></i>Jurnal</button>
        <button class="btn btn-ghost" type="button" data-action="open-night-audit"><i data-lucide="moon"></i>Audit malam</button>
        <button class="btn btn-ghost" type="button" data-action="open-bank-feed"><i data-lucide="landmark"></i>Impor bank</button>
        <button class="btn btn-ghost" type="button" data-action="export-efaktur"><i data-lucide="file-badge"></i>e-Faktur</button>
        <button class="btn btn-primary" type="button" data-action="export-finance"><i data-lucide="download"></i>Ekspor paket</button>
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
        <button class="btn btn-ghost" type="button" data-action="open-stock-opname"><i data-lucide="clipboard-check"></i>Stock opname</button>
        <button class="btn btn-primary" type="button" data-action="new-purchase-order"><i data-lucide="plus"></i>Pesanan pembelian baru</button>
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
            <button class="btn btn-quiet btn-sm" type="button" data-action="open-stock-ledger"><i data-lucide="book-open"></i>Buku stok</button>
          </div>
          <div class="table-wrap" style="margin-top:8px">
            <table class="data">
              <thead><tr><th>Item</th><th class="num">Tersedia</th><th class="num">Target</th><th>Cakupan</th><th>Status</th><th></th></tr></thead>
              <tbody>
                ${STOCK_ITEMS.map(item => {
                  const coverage = Math.min(100, Math.round(item.n / item.par * 100));
                  return `<tr>
                    <td><div class="stock-cell"><span class="stock-thumb"><i data-lucide="package"></i></span><div class="stock-mini"><strong>${productName(item.name, item.id)}</strong><small>${item.code} · ${item.category}</small></div></div></td>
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
              <button class="btn btn-quiet btn-sm" type="button" data-action="reorder-all"><i data-lucide="shopping-cart"></i>Buat permintaan</button>
            </div>
            <div class="card-body" style="padding-top:6px">
              ${lowItems.map(item => `<div class="leave-row"><span class="stock-thumb"><i data-lucide="package"></i></span><div class="meta"><div class="item-name">${productName(item.name, item.id)}</div><div class="item-sub">Pesan ${item.par - item.n} ${item.unit} untuk mencapai target</div></div><span class="chip high" style="padding:1px 6px;font-size:9px">${item.par - item.n} ${item.unit}</span></div>`).join('')}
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
              <thead><tr><th>Pesanan pembelian</th><th>Pemasok</th><th class="num">Total</th><th>Progres penerimaan</th><th>Status</th><th>ETA</th><th>Aksi</th></tr></thead>
              <tbody>
                ${PO_ITEMS.map(po => `<tr>
                  <td><strong class="strong">${po.id}</strong><span class="sub">${po.category}</span></td>
                  <td>${contactName(po.vendor, po.partnerId)}</td>
                  <td class="num">${rupiahShort(po.total)}</td>
                  <td><div class="po-progress"><div class="bar-track"><div class="bar-fill ${po.progress === 100 ? 'green' : 'teal'}" style="width:${po.progress}%"></div></div><span class="pct">${po.progress}%</span></div></td>
                  <td><span class="chip ${poStatusClass(po.status)}">${PO_STATUS_LABEL[po.status] || po.status}</span></td>
                  <td>${po.eta}<span class="sub">2026</span></td>
                  <td>${po.pickingCount ? `<button class="btn btn-ghost btn-sm" type="button" data-action="receive-purchase-order" data-order-id="${po.orderId}"><i data-lucide="check"></i>Terima</button>` : (po.canConfirm ? `<button class="btn btn-ghost btn-sm" type="button" data-action="confirm-purchase-order" data-order-id="${po.orderId}"><i data-lucide="check-circle-2"></i>Konfirmasi</button>` : (po.canBill ? `<button class="btn btn-ghost btn-sm" type="button" data-action="bill-purchase-order" data-order-id="${po.orderId}"><i data-lucide="receipt"></i>Tagih</button>` : ''))}</td>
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
        <button class="btn btn-ghost" type="button" data-action="new-employee"><i data-lucide="user-plus"></i>Karyawan baru</button>
        <button class="btn btn-ghost" type="button" data-action="open-hr-jobs"><i data-lucide="briefcase-business"></i>Lowongan terbuka</button>
        <button class="btn btn-primary" type="button" data-action="open-hr-payroll"><i data-lucide="wallet-cards"></i>Jalankan penggajian</button>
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
                  <td><div class="person"><span class="avatar sm ${p.avatar}">${p.initials}</span><div class="person-copy"><strong>${contactName(p.name, p.partnerId)}</strong><small>${p.role}</small></div></div></td>
                  <td>${p.dept}</td>
                  <td>${p.check}<span class="sub">${p.check === '—' ? 'Tidak dijadwalkan' : 'WITA'}</span></td>
                  <td><span class="chip ${p.stateClass}">${p.state}</span></td>
                </tr>`).join('')}
              </tbody>
            </table>
          </div>
          <div class="card-foot"><span>Tim: ${fmt(hr.presentToday)} hadir · ${fmt(hr.leaveToday)} cuti · ${fmt(hr.absentToday)} absen</span><button class="btn btn-quiet btn-sm" type="button" data-action="open-hr-attendance">Daftar lengkap <i data-lucide="arrow-right"></i></button></div>
        </section>

        <section class="card col-4">
          <div class="card-head">
            <div><div class="card-title"><i data-lucide="palmtree"></i>Cuti hari ini</div><div class="card-sub">${fmt(hr.leaveToday)} rekan kerja · disetujui</div></div>
            <button class="btn btn-quiet btn-sm" type="button" data-action="open-hr-leaves">Kalender <i data-lucide="calendar-days"></i></button>
          </div>
          <div class="card-body" style="padding-top:6px">
            ${LEAVE_TODAY.map(l => `<div class="leave-row"><span class="avatar sm ${l.avatar}">${l.initials}</span><div class="meta"><div class="item-name">${contactName(l.name, l.partnerId)}</div><div class="item-sub">${l.dept} · ${l.type}</div></div><span class="dates">${l.dates}</span></div>`).join('')}
            <div class="notice" style="margin-top:12px"><i data-lucide="info"></i><div>Kebutuhan Tata Graha sudah terpenuhi. Dua shift siang berjalan dengan kekurangan satu petugas.</div></div>
          </div>
        </section>
      </div>

      <div class="grid-12">
        <section class="card col-7">
          <div class="card-head">
            <div><div class="card-title"><i data-lucide="clock-3"></i>Cakupan shift</div><div class="card-sub">Jadwal hari ini · lini depan dan pendukung</div></div>
            <div style="display:flex;gap:8px;align-items:center">
              <span class="chip inhouse">Semua shift tercakup</span>
              <button class="btn btn-quiet btn-sm" type="button" data-action="open-hr-roster">Roster</button>
              <button class="btn btn-quiet btn-sm" type="button" data-action="rotate-hr-roster">Rotasi</button>
            </div>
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
          <div class="card-foot"><span>Penanggung jawab <strong style="color:var(--ink)">SDM &amp; Keuangan</strong></span><button class="btn btn-quiet btn-sm" type="button" data-action="open-hr-payroll">Tinjau proses <i data-lucide="arrow-right"></i></button></div>
        </section>
      </div>

      <div class="grid-12">
        <section class="card col-7">
          <div class="card-head">
            <div><div class="card-title"><i data-lucide="briefcase-business"></i>Lowongan terbuka</div><div class="card-sub">Pipeline rekrutmen · ${fmt(hr.openPositions)} lowongan</div></div>
            <button class="btn btn-quiet btn-sm" type="button" data-action="new-job">Pasang lowongan <i data-lucide="plus"></i></button>
          </div>
          <div class="table-wrap" style="margin-top:8px">
            <table class="data compact">
              <thead><tr><th>Posisi</th><th>Departemen</th><th class="num">Lowongan</th><th>Tahap</th><th class="num">Hari terbuka</th></tr></thead>
              <tbody>
                ${OPEN_ROLES.map(role => `<tr><td><strong class="strong">${role.role}</strong></td><td>${role.dept}</td><td class="num">${role.openings}</td><td><span class="chip ${stageClass(role.stage)}">${STAGE_LABEL[role.stage] || role.stage}</span></td><td class="num">${role.days}</td></tr>`).join('')}
              </tbody>
            </table>
          </div>
          <div class="card-foot"><span>2 tawaran terkirim · 4 kandidat dalam wawancara</span><button class="btn btn-quiet btn-sm" type="button" data-action="open-hr-applicants">Pipeline <i data-lucide="arrow-right"></i></button></div>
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

  function reportScheduleModal() {
    return `
      <div class="modal-head">
        <div><div class="eyebrow" style="margin-bottom:6px">Laporan · penjadwalan</div><h2>Jadwalkan laporan</h2><div class="sub">Membuat aktivitas base mail.activity untuk laporan terpilih.</div></div>
        <button class="drawer-close" type="button" data-action="close-overlay" aria-label="Tutup"><i data-lucide="x"></i></button>
      </div>
      <div class="modal-body">
        <div class="field"><label for="rs-report">Laporan</label><select id="rs-report">${REPORT_CARDS.map(r => `<option value="${escapeHtml(r.name)}">${escapeHtml(r.name)}</option>`).join('')}</select></div>
        <div class="field"><label for="rs-frequency">Frekuensi</label><select id="rs-frequency"><option value="daily">Harian</option><option value="weekly" selected>Mingguan</option><option value="monthly">Bulanan</option></select></div>
        <div class="field"><label for="rs-note">Catatan</label><textarea id="rs-note" placeholder="Tujuan atau penerima laporan…"></textarea></div>
      </div>
      <div class="modal-foot">
        <button class="btn btn-ghost" type="button" data-action="close-overlay">Batal</button>
        <button class="btn btn-primary" type="button" data-action="submit-report-schedule"><i data-lucide="calendar-clock"></i>Jadwalkan</button>
      </div>`;
  }

  function reportCommentModal() {
    return `
      <div class="modal-head">
        <div><div class="eyebrow" style="margin-bottom:6px">Laporan · komentar</div><h2>Tambah komentar</h2><div class="sub">Komentar dan tindak lanjut disimpan sebagai mail.activity.</div></div>
        <button class="drawer-close" type="button" data-action="close-overlay" aria-label="Tutup"><i data-lucide="x"></i></button>
      </div>
      <div class="modal-body">
        <div class="field"><label for="rc-report">Laporan</label><select id="rc-report">${REPORT_CARDS.map(r => `<option value="${escapeHtml(r.name)}">${escapeHtml(r.name)}</option>`).join('')}</select></div>
        <div class="field"><label for="rc-comment">Komentar</label><textarea id="rc-comment" placeholder="Selisih, penyebab, dan tindak lanjut…"></textarea></div>
      </div>
      <div class="modal-foot">
        <button class="btn btn-ghost" type="button" data-action="close-overlay">Batal</button>
        <button class="btn btn-primary" type="button" data-action="submit-report-comment">Simpan komentar</button>
      </div>`;
  }

  function reportFilterModal() {
    return `
      <div class="modal-head">
        <div><div class="eyebrow" style="margin-bottom:6px">Laporan · katalog</div><h2>Semua laporan</h2><div class="sub">${REPORT_CARDS.length} definisi laporan aktif</div></div>
        <button class="drawer-close" type="button" data-action="close-overlay" aria-label="Tutup"><i data-lucide="x"></i></button>
      </div>
      <div class="modal-body">
        <div class="field"><label for="report-filter-input">Cari laporan</label><input id="report-filter-input" placeholder="Nama, deskripsi, atau jadwal…"></div>
        <div id="report-filter-list" class="report-grid">
          ${REPORT_CARDS.map(r => `<button class="report-card" type="button" data-action="open-report" data-report="${escapeHtml(r.name)}" data-report-item data-search="${escapeHtml(((r.name || '') + ' ' + (r.desc || '') + ' ' + (r.schedule || '')).toLowerCase())}"><span class="report-icon ${r.tone || ''}"><i data-lucide="${r.icon}"></i></span><span class="report-name">${escapeHtml(r.name)}</span><span class="report-desc">${escapeHtml(r.desc)}</span><span class="report-meta"><span>${escapeHtml(r.schedule)}</span></span></button>`).join('')}
        </div>
      </div>
      <div class="modal-foot"><button class="btn btn-primary" type="button" data-action="close-overlay">Tutup</button></div>`;
  }

  function reportDetailModal(reportName) {
    const report = REPORT_CARDS.find(r => r.name === reportName);
    if (!report) return '<div class="modal-body"><div class="notice info"><i data-lucide="info"></i><div>Laporan tidak ditemukan.</div></div></div>';
    return `
      <div class="modal-head">
        <div><div class="eyebrow" style="margin-bottom:6px">Laporan · ${escapeHtml(report.tag)}</div><h2>${escapeHtml(report.name)}</h2><div class="sub">${escapeHtml(report.schedule || '')}</div></div>
        <button class="drawer-close" type="button" data-action="close-overlay" aria-label="Tutup"><i data-lucide="x"></i></button>
      </div>
      <div class="modal-body">
        <div class="notice info"><i data-lucide="file-text"></i><div>${escapeHtml(report.desc)}</div></div>
        <div class="actions" style="display:flex;gap:10px;margin-top:14px">
          <button class="btn btn-ghost" type="button" data-action="open-report-schedule">Jadwalkan</button>
          <button class="btn btn-ghost" type="button" data-action="open-report-comment">Tambah komentar</button>
        </div>
      </div>
      <div class="modal-foot"><button class="btn btn-primary" type="button" data-action="close-overlay">Tutup</button></div>`;
  }

  function propertiesModal(data) {
    const properties = (data && data.properties) || [];
    return `
      <div class="modal-head">
        <div><div class="eyebrow" style="margin-bottom:6px">Properti · pengalih</div><h2>Pilih properti</h2><div class="sub">${properties.length} properti terdaftar</div></div>
        <button class="drawer-close" type="button" data-action="close-overlay" aria-label="Tutup"><i data-lucide="x"></i></button>
      </div>
      <div class="modal-body">
        <div class="table-wrap"><table class="data compact"><thead><tr><th>Properti</th><th>Kode</th><th>Kota</th><th></th></tr></thead><tbody>
          ${properties.map(p => `<tr><td><strong class="strong">${escapeHtml(p.name)}</strong></td><td>${escapeHtml(p.code || '')}</td><td>${escapeHtml(p.city || '')}</td><td class="num">${p.active ? '<span class="chip inhouse">Aktif</span>' : `<button class="btn btn-quiet btn-sm" type="button" data-action="select-property" data-property-id="${p.id}">Pakai</button>`}</td></tr>`).join('')}
        </tbody></table></div>
      </div>
      <div class="modal-foot"><button class="btn btn-primary" type="button" data-action="close-overlay">Tutup</button></div>`;
  }

  function consolidatedReportModal(data) {
    const rows = (data && data.properties) || [];
    const totals = (data && data.totals) || {};
    return `
      <div class="modal-head">
        <div><div class="eyebrow" style="margin-bottom:6px">Laporan · gabungan</div><h2>Semua properti</h2><div class="sub">${totals.properties || 0} properti · ${totals.rooms || 0} kamar</div></div>
        <button class="drawer-close" type="button" data-action="close-overlay" aria-label="Tutup"><i data-lucide="x"></i></button>
      </div>
      <div class="modal-body">
        <div class="table-wrap"><table class="data compact"><thead><tr><th>Properti</th><th>Kamar</th><th>Okupansi</th><th>ADR</th><th>RevPAR</th><th>Tiba</th><th>Pergi</th><th>In-house</th></tr></thead><tbody>
          ${rows.map(row => `<tr><td><strong class="strong">${escapeHtml(row.name)}</strong><br><span class="sub">${escapeHtml(row.code || '')}</span></td><td class="num">${row.rooms || 0}</td><td class="num">${row.occupancyPct || 0}%</td><td class="num">${fmt(row.adr || 0)}</td><td class="num">${fmt(row.revpar || 0)}</td><td class="num">${row.arrivalsToday || 0}</td><td class="num">${row.departuresToday || 0}</td><td class="num">${row.inHouse || 0}</td></tr>`).join('') || '<tr><td colspan="8">Belum ada properti.</td></tr>'}
        </tbody><tfoot><tr><th>Total</th><th class="num">${totals.rooms || 0}</th><th class="num">${totals.occupancyPct || 0}%</th><th></th><th></th><th class="num">${totals.arrivalsToday || 0}</th><th class="num">${totals.departuresToday || 0}</th><th class="num">${totals.inHouse || 0}</th></tr></tfoot></table></div>
      </div>
      <div class="modal-foot"><button class="btn btn-primary" type="button" data-action="close-overlay">Tutup</button></div>`;
  }

  function viewReports() {
    const posSummary = BOOT.posSummary || [];
    const report = BOOT.reportMetric || {
      scheduledCount: 0, exportsMonth: 0, freshnessMinutes: 0, lastRefresh: '',
      heatmapAverage: 0, almostFullDays: 0, avgAdr: 0
    };
    const forecastRows = BOOT.reportForecast || [];
    const forecastLabels = forecastRows.map(row => row.label);
    const forecastValues = forecastRows.map(row => row.value);
    const peak = forecastRows.reduce((best, row) => row.value > best.value ? row : best, forecastRows[0] || { value: 0, dateLabel: '' });
    const heat = BOOT.reportHeatmap || [];
    const paceRows = BOOT.reportPace || [];
    const aboveCount = paceRows.filter(row => row.status === 'above').length;
    const reportChannels = (BOOT.webChannels || []).map((channel, index) => ({
      label: channel.name.startsWith('Langsung —') ? 'Langsung' : channel.name.replace(' & GDS', ''),
      value: channel.value,
      color: index === 0 ? 'teal' : (index === 2 || index === 4 ? 'gold' : '')
    }));
    const reportSourceMax = Math.max(...reportChannels.map(channel => channel.value), 1);
    return `
      ${pageHead(`
        <button class="btn btn-ghost" type="button" data-action="open-consolidated-report"><i data-lucide="building-2"></i>Gabungan</button>
        <button class="btn btn-ghost" type="button" data-action="open-report-schedule"><i data-lucide="calendar-clock"></i>Jadwalkan laporan</button>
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
          <div class="card-foot"><span>Sumber: Laporan M-AI HMS · diperbarui ${report.lastRefresh} WITA</span><button class="btn btn-quiet btn-sm" type="button" data-action="open-report-comment">Tambah komentar <i data-lucide="arrow-right"></i></button></div>
        </section>
      </div>

      <section class="card" style="margin-top:18px">
        <div class="card-head">
          <div><div class="card-title"><i data-lucide="store"></i>Ringkasan outlet POS</div><div class="card-sub">Pesanan terbayar, sesi, dan pergerakan stok dari data base</div></div>
        </div>
        <div class="table-wrap" style="margin-top:8px">
          <table class="data compact">
            <thead><tr><th>Outlet</th><th class="num">Pesanan</th><th class="num">Pendapatan</th><th class="num">Sesi terbuka</th><th class="num">Total sesi</th><th class="num">Pergerakan stok</th></tr></thead>
            <tbody>
              ${posSummary.length ? posSummary.map(row => `<tr><td><strong class="strong">${escapeHtml(row.name)}</strong></td><td class="num">${row.orders}</td><td class="num">${rupiahShort(row.revenue)}</td><td class="num">${row.openSessions}</td><td class="num">${row.totalSessions}</td><td class="num">${row.stockMoves}<span class="sub">${row.stockQty} qty</span></td></tr>`).join('') : '<tr><td colspan="6" class="muted">Belum ada outlet POS.</td></tr>'}
            </tbody>
          </table>
        </div>
      </section>

      <section class="card" style="margin-top:18px">
        <div class="card-head">
          <div><div class="card-title"><i data-lucide="library-big"></i>Pustaka laporan</div><div class="card-sub">Definisi terkelola dengan penanggung jawab, jadwal, dan silsilah data</div></div>
          <button class="btn btn-quiet btn-sm" type="button" data-action="open-report-filter">Semua laporan <i data-lucide="arrow-right"></i></button>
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
    const canPay = r.balance > 0 && !['cancelled', 'checkedout'].includes(r.status);
    const canInvoice = !['cancelled'].includes(r.status);
    const canRefund = (r.paid || 0) > 0;
    const canConfirm = r.stateCode === 'draft';
    const canCancel = ['draft', 'confirmed'].includes(r.stateCode);
    const canNoShow = r.stateCode === 'confirmed' && r.status === 'arriving';
    const canModifyDates = ['confirmed', 'checked_in'].includes(r.stateCode);
    const canMoveRoom = ['confirmed', 'checked_in'].includes(r.stateCode);
    const canPrearrival = ['confirmed', 'checked_in'].includes(r.stateCode);
    const action = r.status === 'arriving'
      ? `<button class="btn btn-primary" type="button" data-action="checkin" data-id="${r.id}"><i data-lucide="log-in"></i>Check-in</button>`
      : r.status === 'dueout'
        ? `<button class="btn btn-gold" type="button" data-action="checkout" data-id="${r.id}"><i data-lucide="log-out"></i>Check-out</button>`
        : `<button class="btn btn-primary" type="button" data-action="open-guest-message" data-id="${r.id}"><i data-lucide="message-square"></i>Kirim pesan ke tamu</button>`;
    return `
      <div class="scrim" data-action="close-overlay"></div>
      <aside class="drawer" role="dialog" aria-modal="true" aria-label="Reservasi ${r.id}">
        <div class="drawer-head">
          <div>
            <div class="eyebrow" style="margin-bottom:6px">Reservasi · ${r.id}</div>
            <h2>${contactName(r.guest, r.partnerId)}</h2>
            <div class="sub">${r.country} · ${r.adults} dewasa${r.children ? ` · ${r.children} anak` : ''} · ${SOURCE_LABEL[r.source] || r.source}</div>
          </div>
          <button class="drawer-close" type="button" data-action="close-overlay" aria-label="Tutup"><i data-lucide="x"></i></button>
        </div>
        <div class="drawer-body">
          <div class="guest-hero">
            <span class="avatar lg ${r.avatar}">${r.initials}</span>
            <div class="meta">
              <h3>${contactName(r.guest, r.partnerId)} ${r.vip ? '<span class="chip vip no-dot" style="padding:1px 6px;font-size:9px;vertical-align:2px">VIP</span>' : ''}</h3>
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
          <button class="btn btn-ghost" type="button" data-action="open-folio" data-id="${r.id}"><i data-lucide="receipt-text"></i>Buka folio</button>
          <button class="btn btn-ghost" type="button" data-action="open-reservation-group" data-id="${r.id}"><i data-lucide="users"></i>Grup/rooming</button>
          ${canInvoice ? `<button class="btn btn-ghost" type="button" data-action="create-invoice" data-id="${r.id}"><i data-lucide="receipt-text"></i>Faktur</button>` : ''}
          ${canPay ? `<button class="btn btn-ghost" type="button" data-action="open-payment" data-id="${r.id}"><i data-lucide="wallet"></i>Terima pembayaran</button>` : ''}
          ${canRefund ? `<button class="btn btn-ghost" type="button" data-action="open-refund" data-id="${r.id}"><i data-lucide="undo-2"></i>Refund</button>` : ''}
          ${canConfirm ? `<button class="btn btn-ghost" type="button" data-action="confirm-reservation" data-id="${r.id}"><i data-lucide="check-circle-2"></i>Konfirmasi</button>` : ''}
          ${canModifyDates ? `<button class="btn btn-ghost" type="button" data-action="open-modify-dates" data-id="${r.id}"><i data-lucide="calendar-days"></i>Ubah tanggal</button>` : ''}
          ${canMoveRoom ? `<button class="btn btn-ghost" type="button" data-action="open-move-room" data-id="${r.id}"><i data-lucide="door-open"></i>Pindah kamar</button>` : ''}
          ${canPrearrival ? `<button class="btn btn-ghost" type="button" data-action="open-prearrival" data-id="${r.id}"><i data-lucide="clipboard-list"></i>Pre-arrival</button>` : ''}
          ${canNoShow ? `<button class="btn btn-ghost" type="button" data-action="noshow-reservation" data-id="${r.id}"><i data-lucide="ban"></i>No-show</button>` : ''}
          ${canCancel ? `<button class="btn btn-ghost" type="button" data-action="cancel-reservation" data-id="${r.id}"><i data-lucide="x"></i>Batalkan</button>` : ''}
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
          <div class="field"><label>Metode pembayaran</label><select id="checkout-method">${paymentMethodOptions()}</select></div>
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

  function paymentModal(r) {
    return `
      <div class="modal-head">
        <div>
          <div class="eyebrow" style="margin-bottom:6px">Resepsionis · pembayaran</div>
          <h2>Terima pembayaran</h2>
          <div class="sub">${r.id} · ${escapeHtml(r.guest)} · saldo ${rupiah(r.balance)}</div>
        </div>
        <button class="drawer-close" type="button" data-action="close-overlay" aria-label="Tutup"><i data-lucide="x"></i></button>
      </div>
      <div class="modal-body">
        <div class="notice info"><i data-lucide="info"></i><div>Pembayaran dicatat sebagai <strong style="font-weight:600">account.payment</strong> base Odoo. Nominal boleh sebagian dari saldo.</div></div>
        <div class="drawer-amounts">
          <div class="amount-row"><span>Total reservasi</span><strong>${rupiah(r.total)}</strong></div>
          <div class="amount-row"><span>Dibayar / deposit diterima</span><strong>${rupiah(r.paid)}</strong></div>
          <div class="amount-row total"><span>Saldo saat ini</span><strong>${rupiah(r.balance)}</strong></div>
        </div>
        <div class="form-grid">
          <div class="field"><label>Nominal (Rp)</label><input id="payment-amount" type="number" min="1" max="${r.balance}" step="1" value="${r.balance}"></div>
          <div class="field"><label>Metode pembayaran</label><select id="payment-method">${paymentMethodOptions()}</select></div>
        </div>
        <div class="field"><label>Catatan (opsional)</label><input id="payment-memo" type="text" placeholder="Deposit, pelunasan, transfer bank"></div>
      </div>
      <div class="modal-foot">
        <button class="btn btn-ghost" type="button" data-action="close-overlay">Batal</button>
        <button class="btn btn-gold" type="button" data-action="complete-payment"><i data-lucide="wallet"></i>Catat pembayaran</button>
      </div>`;
  }

  function newInvoiceModal() {
    const today = BOOT.todayIso || '2026-12-18';
    return `
      <div class="modal-head">
        <div>
          <div class="eyebrow" style="margin-bottom:6px">Akuntansi · faktur pelanggan</div>
          <h2>Faktur baru</h2>
          <div class="sub">Dokumen dibuat sebagai account.move dan langsung diposting.</div>
        </div>
        <button class="drawer-close" type="button" data-action="close-overlay" aria-label="Tutup"><i data-lucide="x"></i></button>
      </div>
      <div class="modal-body">
        <div class="form-grid">
          <div class="field"><label for="fi-partner">Pelanggan</label><select id="fi-partner">${financePartnerOptions(FINANCE_PARTNERS)}</select></div>
          <div class="field"><label for="fi-amount">Jumlah (Rp)</label><input id="fi-amount" type="number" min="1" step="1" value="1000000"></div>
          <div class="field"><label for="fi-date">Tanggal faktur</label><input id="fi-date" type="date" value="${today}"></div>
          <div class="field"><label for="fi-due">Jatuh tempo</label><input id="fi-due" type="date" value="${isoPlusDays(today, 14)}"></div>
        </div>
        <div class="field"><label for="fi-desc">Keterangan</label><input id="fi-desc" type="text" placeholder="Faktur layanan / resepsionis"></div>
      </div>
      <div class="modal-foot">
        <button class="btn btn-ghost" type="button" data-action="close-overlay">Batal</button>
        <button class="btn btn-primary" type="button" data-action="create-finance-invoice"><i data-lucide="check"></i>Buat &amp; posting</button>
      </div>`;
  }

  function newBillModal() {
    const today = BOOT.todayIso || '2026-12-18';
    return `
      <div class="modal-head">
        <div>
          <div class="eyebrow" style="margin-bottom:6px">Akuntansi · tagihan pemasok</div>
          <h2>Tagihan baru</h2>
          <div class="sub">Dokumen dibuat sebagai account.move vendor bill dan langsung diposting.</div>
        </div>
        <button class="drawer-close" type="button" data-action="close-overlay" aria-label="Tutup"><i data-lucide="x"></i></button>
      </div>
      <div class="modal-body">
        <div class="form-grid">
          <div class="field"><label for="bi-partner">Pemasok</label><select id="bi-partner">${financePartnerOptions(FINANCE_SUPPLIERS)}</select></div>
          <div class="field"><label for="bi-amount">Jumlah (Rp)</label><input id="bi-amount" type="number" min="1" step="1" value="500000"></div>
          <div class="field"><label for="bi-date">Tanggal tagihan</label><input id="bi-date" type="date" value="${today}"></div>
          <div class="field"><label for="bi-due">Jatuh tempo</label><input id="bi-due" type="date" value="${isoPlusDays(today, 14)}"></div>
        </div>
        <div class="field"><label for="bi-desc">Kategori / keterangan</label><input id="bi-desc" type="text" placeholder="Makanan &amp; minuman, utilitas, laundry"></div>
      </div>
      <div class="modal-foot">
        <button class="btn btn-ghost" type="button" data-action="close-overlay">Batal</button>
        <button class="btn btn-primary" type="button" data-action="create-finance-bill"><i data-lucide="check"></i>Buat &amp; posting</button>
      </div>`;
  }

  function financePaymentModal(item, kind) {
    const isInvoice = kind === 'invoice';
    const party = isInvoice ? item.customer : item.vendor;
    const docLabel = isInvoice ? 'faktur' : 'tagihan';
    const methods = isInvoice ? PAYMENT_METHODS : PAYMENT_METHODS_OUT;
    return `
      <div class="modal-head">
        <div>
          <div class="eyebrow" style="margin-bottom:6px">Akuntansi · pembayaran ${docLabel}</div>
          <h2>Registrasi pembayaran</h2>
          <div class="sub">${item.id} · ${escapeHtml(party)} · sisa ${rupiah(item.residual || 0)}</div>
        </div>
        <button class="drawer-close" type="button" data-action="close-overlay" aria-label="Tutup"><i data-lucide="x"></i></button>
      </div>
      <div class="modal-body">
        <div class="notice info"><i data-lucide="info"></i><div>Pembayaran dibuat sebagai <strong style="font-weight:600">account.payment</strong> base lalu direkonsiliasi ke ${docLabel} ini.</div></div>
        <div class="drawer-amounts">
          <div class="amount-row"><span>Total ${docLabel}</span><strong>${rupiah(item.amount)}</strong></div>
          <div class="amount-row total"><span>Sisa harus dibayar</span><strong>${rupiah(item.residual || 0)}</strong></div>
        </div>
        <div class="form-grid">
          <div class="field"><label for="fp-amount">Nominal (Rp)</label><input id="fp-amount" type="number" min="1" max="${item.residual || 0}" step="1" value="${item.residual || 0}"></div>
          <div class="field"><label for="fp-method">Metode pembayaran</label><select id="fp-method">${paymentMethodOptions(methods)}</select></div>
        </div>
      </div>
      <div class="modal-foot">
        <button class="btn btn-ghost" type="button" data-action="close-overlay">Batal</button>
        <button class="btn btn-gold" type="button" data-action="create-finance-payment"><i data-lucide="wallet"></i>Catat pembayaran</button>
      </div>`;
  }

  function folioModal(r, data) {
    const folio = data.folio || {};
    const lines = folio.lines || [];
    const payments = data.payments || [];
    const invoices = data.invoices || [];
    const guest = (data.reservation && data.reservation.guest) || r.guest;
    return `
      <div class="modal-head">
        <div>
          <div class="eyebrow" style="margin-bottom:6px">Resepsionis · folio</div>
          <h2>Folio menginap</h2>
          <div class="sub">${r.id} · ${escapeHtml(guest)} · ${escapeHtml(folio.state_name || '')}</div>
        </div>
        <button class="drawer-close" type="button" data-action="close-overlay" aria-label="Tutup"><i data-lucide="x"></i></button>
      </div>
      <div class="modal-body">
        <div class="drawer-amounts">
          <div class="amount-row"><span>Total tagihan</span><strong>${rupiah(folio.total_charges || 0)}</strong></div>
          <div class="amount-row"><span>Pembayaran diterima</span><strong>${rupiah(folio.total_payments || 0)}</strong></div>
          <div class="amount-row total"><span>Saldo folio</span><strong>${rupiah(folio.balance || 0)}</strong></div>
        </div>
        ${lines.length ? `<div class="table-wrap"><table class="data compact"><thead><tr><th>Tanggal</th><th>Keterangan</th><th>Jenis</th><th class="num">Jumlah</th></tr></thead><tbody>${lines.map(line => `<tr><td>${escapeHtml(line.date)}</td><td>${escapeHtml(line.description)}</td><td>${escapeHtml(line.type)}</td><td class="num">${rupiah(line.amount)}</td></tr>`).join('')}</tbody></table></div>` : '<div class="notice info"><i data-lucide="info"></i><div>Belum ada baris folio.</div></div>'}
        ${payments.length ? `<div class="drawer-section-title">Pembayaran base</div><div class="table-wrap"><table class="data compact"><thead><tr><th>Payment</th><th>Tanggal</th><th>Jurnal</th><th class="num">Jumlah</th><th>Status</th></tr></thead><tbody>${payments.map(payment => `<tr><td>${escapeHtml(payment.name)}</td><td>${escapeHtml(payment.date)}</td><td>${escapeHtml(payment.journal)}</td><td class="num">${rupiah(payment.amount)}</td><td>${escapeHtml(payment.state)}</td></tr>`).join('')}</tbody></table></div>` : ''}
        ${invoices.length ? `<div class="drawer-section-title">Faktur base</div><div class="table-wrap"><table class="data compact"><thead><tr><th>Faktur</th><th>Status</th><th class="num">Total</th><th class="num">Sisa</th></tr></thead><tbody>${invoices.map(invoice => `<tr><td>${escapeHtml(invoice.name)}</td><td>${escapeHtml(invoice.state)}</td><td class="num">${rupiah(invoice.total)}</td><td class="num">${rupiah(invoice.residual)}</td></tr>`).join('')}</tbody></table></div>` : ''}
      </div>
      <div class="modal-foot">
        <button class="btn btn-ghost" type="button" data-action="open-folio-charge" data-id="${r.id}"><i data-lucide="plus"></i>Tambah tagihan</button>
        <button class="btn btn-primary" type="button" data-action="close-overlay">Tutup</button>
      </div>`;
  }

  function guestMessageModal(r) {
    return `
      <div class="modal-head">
        <div><div class="eyebrow" style="margin-bottom:6px">Resepsionis · pesan tamu</div><h2>Kirim pesan ke tamu</h2><div class="sub">${escapeHtml(r.id)} · ${escapeHtml(r.guest)}</div></div>
        <button class="drawer-close" type="button" data-action="close-overlay" aria-label="Tutup"><i data-lucide="x"></i></button>
      </div>
      <div class="modal-body">
        <div class="field"><label for="gm-message">Pesan</label><textarea id="gm-message" placeholder="Tulis pesan untuk ${escapeHtml(r.guest)}…"></textarea></div>
        <input id="gm-reservation-id" type="hidden" value="${r.numericId || ''}">
        <div class="notice info" style="margin-top:12px"><i data-lucide="mail"></i><div>Pesan disimpan sebagai email keluar Odoo; pengiriman mengikuti konfigurasi mail server properti.</div></div>
      </div>
      <div class="modal-foot">
        <button class="btn btn-ghost" type="button" data-action="close-overlay">Batal</button>
        <button class="btn btn-primary" type="button" data-action="submit-guest-message"><i data-lucide="send"></i>Kirim pesan</button>
      </div>`;
  }

  function reservationGroupsModal(data) {
    const groups = (data && data.groups) || [];
    return `
      <div class="modal-head">
        <div>
          <div class="eyebrow" style="margin-bottom:6px">Resepsionis · group &amp; rooming</div>
          <h2>Grup reservasi</h2>
          <div class="sub">${groups.length} grup aktif · daftar tamu dan kamar per grup</div>
        </div>
        <button class="drawer-close" type="button" data-action="close-overlay" aria-label="Tutup"><i data-lucide="x"></i></button>
      </div>
      <div class="modal-body">
        ${groups.length ? `<div class="table-wrap"><table class="data compact"><thead><tr><th>Grup</th><th>Kontak</th><th>Tiba–pulang</th><th class="num">Kamar</th><th>Rooming</th></tr></thead><tbody>
          ${groups.map(group => `<tr><td><strong class="strong">${escapeHtml(group.name)}</strong></td><td>${escapeHtml(group.partner)}</td><td>${escapeHtml(group.arrival)}–${escapeHtml(group.departure)}</td><td class="num">${group.count}</td><td>${escapeHtml(group.rooming)}</td></tr>`).join('')}
        </tbody></table></div>` : '<div class="notice info"><i data-lucide="info"></i><div>Belum ada grup. Buka reservasi lalu pilih Grup/rooming untuk membuat grup.</div></div>'}
      </div>
      <div class="modal-foot"><button class="btn btn-primary" type="button" data-action="close-overlay">Tutup</button></div>`;
  }

  function reservationGroupAssignModal(data) {
    const groups = (data && data.groups) || [];
    const currentId = data && data.groupId ? String(data.groupId) : '0';
    return `
      <div class="modal-head">
        <div>
          <div class="eyebrow" style="margin-bottom:6px">Resepsionis · group &amp; rooming</div>
          <h2>Grup untuk ${escapeHtml((data && data.guest) || '')}</h2>
          <div class="sub">Gabungkan reservasi ke grup atau buat nama grup baru.</div>
        </div>
        <button class="drawer-close" type="button" data-action="close-overlay" aria-label="Tutup"><i data-lucide="x"></i></button>
      </div>
      <div class="modal-body">
        <div class="field"><label for="rg-group">Grup yang ada</label><select id="rg-group"><option value="0">— Tanpa grup —</option>${groups.map(group => `<option value="${group.id}" ${String(group.id) === currentId ? 'selected' : ''}>${escapeHtml(group.name)} · ${group.count} kamar</option>`).join('')}</select></div>
        <div class="field"><label for="rg-name">Atau nama grup baru</label><input id="rg-name" placeholder="mis. Wisata Bali 2026" autocomplete="off"></div>
        <input id="rg-reservation-id" type="hidden" value="${(data && data.reservationId) || ''}">
      </div>
      <div class="modal-foot">
        <button class="btn btn-ghost" type="button" data-action="close-overlay">Batal</button>
        <button class="btn btn-primary" type="button" data-action="submit-reservation-group"><i data-lucide="users"></i>Simpan grup</button>
      </div>`;
  }

  function folioChargeModal(r) {
    const products = BOOT.folioProducts || [];
    const first = products[0] || {};
    return `
      <div class="modal-head">
        <div>
          <div class="eyebrow" style="margin-bottom:6px">Resepsionis · folio</div>
          <h2>Tambah tagihan folio</h2>
          <div class="sub">${escapeHtml(r.id)} · ${escapeHtml(r.guest)}</div>
        </div>
        <button class="drawer-close" type="button" data-action="close-overlay" aria-label="Tutup"><i data-lucide="x"></i></button>
      </div>
      <div class="modal-body">
        <div class="form-grid">
          <div class="field"><label for="fc-product">Produk layanan</label><select id="fc-product">${products.map(product => `<option value="${product.id}" data-price="${product.price}">${escapeHtml(product.name)}</option>`).join('')}</select></div>
          <div class="field"><label for="fc-amount">Jumlah (Rp)</label><input id="fc-amount" type="number" min="1" step="1" value="${first.price || 0}"></div>
        </div>
        <div class="field"><label for="fc-description">Keterangan</label><input id="fc-description" value="${escapeHtml(first.name || 'Tagihan layanan')}" autocomplete="off"></div>
        <div class="notice info" style="margin-top:14px"><i data-lucide="info"></i><div>Baris manual tertaut produk dan dipertahankan saat folio disinkronkan ulang.</div></div>
      </div>
      <div class="modal-foot">
        <button class="btn btn-ghost" type="button" data-action="close-overlay">Batal</button>
        <button class="btn btn-primary" type="button" data-action="submit-folio-charge"><i data-lucide="receipt-text"></i>Posting tagihan</button>
      </div>`;
  }

  function stockOpnameModal() {
    return `
      <div class="modal-head">
        <div>
          <div class="eyebrow" style="margin-bottom:6px">Inventaris · hitung fisik</div>
          <h2>Stock opname</h2>
          <div class="sub">Masukkan jumlah fisik; stok sistem diperbarui lewat stock.quant base Odoo.</div>
        </div>
        <button class="drawer-close" type="button" data-action="close-overlay" aria-label="Tutup"><i data-lucide="x"></i></button>
      </div>
      <div class="modal-body">
        <div class="table-wrap">
          <table class="data compact">
            <thead><tr><th>Item</th><th>Satuan</th><th class="num">Stok sistem</th><th class="num">Hitung fisik</th></tr></thead>
            <tbody>
              ${STOCK_ITEMS.map(item => `<tr><td><strong class="strong">${productName(item.name, item.id)}</strong><span class="sub">${escapeHtml(item.code)}</span></td><td>${escapeHtml(item.unit)}</td><td class="num">${escapeHtml(item.onHand)}</td><td class="num"><input id="so-item-${item.id}" type="number" min="0" step="0.01" value="${item.n}" style="width:90px;text-align:right"></td></tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>
      <div class="modal-foot">
        <button class="btn btn-ghost" type="button" data-action="close-overlay">Batal</button>
        <button class="btn btn-primary" type="button" data-action="create-stock-opname"><i data-lucide="check"></i>Simpan hitung fisik</button>
      </div>`;
  }

  function closeChecklistModal() {
    const done = CLOSE_ITEMS.filter(item => item.state === 'done').length;
    return `
      <div class="modal-head">
        <div>
          <div class="eyebrow" style="margin-bottom:6px">Akuntansi · tutup buku</div>
          <h2>Daftar periksa tutup buku</h2>
          <div class="sub">${done}/${CLOSE_ITEMS.length} tugas selesai · Desember 2026</div>
        </div>
        <button class="drawer-close" type="button" data-action="close-overlay" aria-label="Tutup"><i data-lucide="x"></i></button>
      </div>
      <div class="modal-body">
        <div class="checklist">
          ${CLOSE_ITEMS.map(item => `<div class="check-item ${item.state === 'done' ? 'done' : ''}"><span class="box"><i data-lucide="check"></i></span><span>${escapeHtml(item.name)}</span><span class="spacer"></span><span class="state">${escapeHtml(item.when)}</span></div>`).join('')}
        </div>
        <div class="notice info" style="margin-top:14px"><i data-lucide="info"></i><div>Status di atas adalah daftar periksa kustom yang tersimpan; aktivitas akuntansi terkait memakai model base Odoo.</div></div>
      </div>
      <div class="modal-foot"><button class="btn btn-primary" type="button" data-action="close-overlay">Tutup</button></div>`;
  }

  function paymentProposalModal() {
    const bills = BILLS.filter(bill => (bill.residual || 0) > 0);
    const total = bills.reduce((sum, bill) => sum + (bill.residual || 0), 0);
    return `
      <div class="modal-head">
        <div>
          <div class="eyebrow" style="margin-bottom:6px">Akuntansi · usulan pembayaran</div>
          <h2>Tagihan yang perlu dibayar</h2>
          <div class="sub">${bills.length} tagihan · total sisa ${rupiah(total)}</div>
        </div>
        <button class="drawer-close" type="button" data-action="close-overlay" aria-label="Tutup"><i data-lucide="x"></i></button>
      </div>
      <div class="modal-body">
        ${bills.length ? `<div class="table-wrap"><table class="data compact"><thead><tr><th>Tagihan</th><th>Pemasok</th><th>Jatuh tempo</th><th class="num">Sisa</th><th>Status</th></tr></thead><tbody>${bills.map(bill => `<tr><td><strong class="strong">${escapeHtml(bill.id)}</strong><span class="sub">${escapeHtml(bill.category || '')}</span></td><td>${escapeHtml(bill.vendor)}</td><td>${escapeHtml(bill.due)}</td><td class="num">${rupiah(bill.residual || 0)}</td><td><span class="chip ${financeStatusClass(bill.status)}">${FIN_STATUS_LABEL[bill.status] || bill.status}</span></td></tr>`).join('')}</tbody></table></div>` : '<div class="notice success"><i data-lucide="check-circle-2"></i><div>Semua tagihan sudah lunas.</div></div>'}
      </div>
      <div class="modal-foot"><button class="btn btn-primary" type="button" data-action="close-overlay">Tutup</button></div>`;
  }

  function financeJournalModal(data) {
    const moves = (data && data.moves) || [];
    return `
      <div class="modal-head">
        <div>
          <div class="eyebrow" style="margin-bottom:6px">Akuntansi · buku besar</div>
          <h2>Jurnal terbaru</h2>
          <div class="sub">${moves.length} entri posted terakhir dari account.move</div>
        </div>
        <button class="drawer-close" type="button" data-action="close-overlay" aria-label="Tutup"><i data-lucide="x"></i></button>
      </div>
      <div class="modal-body">
        ${moves.length ? `<div class="table-wrap"><table class="data compact"><thead><tr><th>Nomor</th><th>Tanggal</th><th>Mitra</th><th>Jurnal</th><th class="num">Total</th></tr></thead><tbody>${moves.map(move => `<tr><td><strong class="strong">${escapeHtml(move.name)}</strong><span class="sub">${escapeHtml(move.move_type)}</span></td><td>${escapeHtml(move.date)}</td><td>${escapeHtml(move.partner)}</td><td>${escapeHtml(move.journal)}</td><td class="num">${rupiah(move.total || 0)}</td></tr>`).join('')}</tbody></table></div>` : '<div class="notice info"><i data-lucide="info"></i><div>Belum ada entri jurnal posted.</div></div>'}
      </div>
      <div class="modal-foot"><button class="btn btn-primary" type="button" data-action="close-overlay">Tutup</button></div>`;
  }

  function newPurchaseOrderModal() {
    const today = BOOT.todayIso || '2026-12-18';
    const first = STOCK_ITEMS[0] || {};
    const defaultQty = first ? Math.max((first.par || 0) - (first.n || 0), 1) : 1;
    return `
      <div class="modal-head">
        <div>
          <div class="eyebrow" style="margin-bottom:6px">Inventaris · pengadaan</div>
          <h2>Pesanan pembelian baru</h2>
          <div class="sub">PO dibuat dan dikonfirmasi di purchase.order base; penerimaan disiapkan otomatis.</div>
        </div>
        <button class="drawer-close" type="button" data-action="close-overlay" aria-label="Tutup"><i data-lucide="x"></i></button>
      </div>
      <div class="modal-body">
        <div class="form-grid">
          <div class="field"><label for="po-vendor">Pemasok</label><select id="po-vendor">${financePartnerOptions(INVENTORY_SUPPLIERS)}</select></div>
          <div class="field"><label for="po-item">Item</label><select id="po-item">${STOCK_ITEMS.map(item => `<option value="${item.id}">${escapeHtml(item.name)}</option>`).join('')}</select></div>
          <div class="field"><label for="po-qty">Jumlah</label><input id="po-qty" type="number" min="0.01" step="0.01" value="${defaultQty}"></div>
          <div class="field"><label for="po-price">Harga satuan (Rp)</label><input id="po-price" type="number" min="0" step="1" value="${first.unitCost || 0}"></div>
          <div class="field"><label for="po-date">Perkiraan tiba</label><input id="po-date" type="date" value="${isoPlusDays(today, 7)}"></div>
        </div>
      </div>
      <div class="modal-foot">
        <button class="btn btn-ghost" type="button" data-action="close-overlay">Batal</button>
        <button class="btn btn-primary" type="button" data-action="create-purchase-order"><i data-lucide="check"></i>Buat PO</button>
      </div>`;
  }

  function stockLedgerModal(data) {
    const moves = (data && data.moves) || [];
    return `
      <div class="modal-head">
        <div>
          <div class="eyebrow" style="margin-bottom:6px">Inventaris · buku stok</div>
          <h2>Mutasi stok terbaru</h2>
          <div class="sub">${moves.length} baris stock.move.line selesai</div>
        </div>
        <button class="drawer-close" type="button" data-action="close-overlay" aria-label="Tutup"><i data-lucide="x"></i></button>
      </div>
      <div class="modal-body">
        ${moves.length ? `<div class="table-wrap"><table class="data compact"><thead><tr><th>Tanggal</th><th>Referensi</th><th>Produk</th><th class="num">Jumlah</th><th>Dari</th><th>Ke</th></tr></thead><tbody>${moves.map(move => `<tr><td>${escapeHtml(move.date)}</td><td>${escapeHtml(move.reference)}</td><td>${productName(move.product, move.productId)}</td><td class="num">${escapeHtml(String(move.quantity))} ${escapeHtml(move.unit)}</td><td>${escapeHtml(move.from)}</td><td>${escapeHtml(move.to)}</td></tr>`).join('')}</tbody></table></div>` : '<div class="notice info"><i data-lucide="info"></i><div>Belum ada mutasi stok selesai.</div></div>'}
      </div>
      <div class="modal-foot">${BOOT.user && BOOT.user.hasStockAccess ? '<a class="btn btn-ghost btn-sm" target="_blank" rel="noopener" href="/web#model=stock.quant&view_type=list"><i data-lucide="external-link"></i>Buka di Odoo</a>' : ''}<button class="btn btn-primary" type="button" data-action="close-overlay">Tutup</button></div>`;
  }

  function hrAttendanceModal(data) {
    const rows = (data && data.rows) || [];
    return `
      <div class="modal-head">
        <div>
          <div class="eyebrow" style="margin-bottom:6px">SDM · kehadiran base</div>
          <h2>Daftar kehadiran</h2>
          <div class="sub">${rows.length} catatan hr.attendance terbaru</div>
        </div>
        <button class="drawer-close" type="button" data-action="close-overlay" aria-label="Tutup"><i data-lucide="x"></i></button>
      </div>
      <div class="modal-body">
        ${rows.length ? `<div class="table-wrap"><table class="data compact"><thead><tr><th>Tanggal</th><th>Karyawan</th><th>Departemen</th><th>Masuk</th><th>Keluar</th><th class="num">Jam kerja</th></tr></thead><tbody>${rows.map(row => `<tr><td>${escapeHtml(row.date)}</td><td><strong class="strong">${contactName(row.employee, row.partnerId)}</strong></td><td>${escapeHtml(row.dept)}</td><td>${escapeHtml(row.check_in)}</td><td>${escapeHtml(row.check_out)}</td><td class="num">${escapeHtml(String(row.worked_hours))}</td></tr>`).join('')}</tbody></table></div>` : '<div class="notice info"><i data-lucide="info"></i><div>Belum ada catatan kehadiran base.</div></div>'}
      </div>
      <div class="modal-foot">
        ${BOOT.user && BOOT.user.hasHrAccess ? '<a class="btn btn-ghost btn-sm" target="_blank" rel="noopener" href="/web#model=hr.attendance&view_type=list"><i data-lucide="external-link"></i>Buka di Odoo</a>' : ''}
        <button class="btn btn-primary" type="button" data-action="close-overlay">Tutup</button>
      </div>`;
  }

  function hrLeaveCalendarModal(data) {
    const leaves = (data && data.leaves) || [];
    const year = data.year;
    const month = data.month;
    const first = new Date(year, month - 1, 1);
    const daysInMonth = new Date(year, month, 0).getDate();
    const startOffset = (first.getDay() + 6) % 7;
    const cells = [];
    for (let i = 0; i < startOffset; i += 1) cells.push(null);
    for (let day = 1; day <= daysInMonth; day += 1) cells.push(day);
    while (cells.length % 7) cells.push(null);
    const monthLabel = first.toLocaleDateString('id-ID', { month: 'long', year: 'numeric' });
    const dayKey = day => `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    const dayLeaves = day => leaves.filter(leave => leave.start <= dayKey(day) && leave.end >= dayKey(day));
    const rows = [];
    for (let i = 0; i < cells.length; i += 7) rows.push(cells.slice(i, i + 7));
    return `
      <div class="modal-head">
        <div>
          <div class="eyebrow" style="margin-bottom:6px">SDM · kalender cuti base</div>
          <h2>Kalender cuti · ${escapeHtml(monthLabel)}</h2>
          <div class="sub">${leaves.length} cuti disetujui di bulan ini</div>
        </div>
        <button class="drawer-close" type="button" data-action="close-overlay" aria-label="Tutup"><i data-lucide="x"></i></button>
      </div>
      <div class="modal-body">
        <div class="table-wrap"><table class="data compact" style="table-layout:fixed"><thead><tr>${['Sen','Sel','Rab','Kam','Jum','Sab','Min'].map(day => `<th style="text-align:center">${day}</th>`).join('')}</tr></thead><tbody>
          ${rows.map(row => `<tr>${row.map(day => `<td style="vertical-align:top;min-height:64px;height:70px">${day ? `<strong>${day}</strong>${dayLeaves(day).map(leave => `<div style="margin-top:3px"><span class="chip dueout" style="font-size:9px;padding:1px 4px;display:inline-block;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${contactName(leave.employee, leave.partnerId)}</span></div>`).join('')}` : ''}</td>`).join('')}</tr>`).join('')}
        </tbody></table></div>
      </div>
      <div class="modal-foot">
        ${BOOT.user && BOOT.user.hasHrAccess ? '<a class="btn btn-ghost btn-sm" target="_blank" rel="noopener" href="/web#model=hr.leave&view_type=calendar"><i data-lucide="external-link"></i>Buka di Odoo</a>' : ''}
        <button class="btn btn-primary" type="button" data-action="close-overlay">Tutup</button>
      </div>`;
  }

  function newEmployeeModal() {
    const departments = BOOT.hrDepartments || [];
    return `
      <div class="modal-head">
        <div>
          <div class="eyebrow" style="margin-bottom:6px">SDM · karyawan baru</div>
          <h2>Tambah karyawan</h2>
          <div class="sub">Karyawan dibuat di hr.employee base dan tercatat di absensi hari ini.</div>
        </div>
        <button class="drawer-close" type="button" data-action="close-overlay" aria-label="Tutup"><i data-lucide="x"></i></button>
      </div>
      <div class="modal-body">
        <div class="form-grid">
          <div class="field"><label for="emp-name">Nama lengkap</label><input id="emp-name" placeholder="mis. Putu Darma" autocomplete="off"></div>
          <div class="field"><label for="emp-dept">Departemen</label><select id="emp-dept"><option value="">Pilih departemen…</option>${departments.map(dept => `<option value="${escapeHtml(dept.label)}">${escapeHtml(dept.label)}</option>`).join('')}</select></div>
          <div class="field"><label for="emp-role">Jabatan</label><input id="emp-role" placeholder="mis. Agen Kantor Depan" autocomplete="off"></div>
        </div>
        <div class="notice info" style="margin-top:14px"><i data-lucide="info"></i><div>Karyawan akan tersedia di Odoo HR; data kustom lama tetap ditautkan untuk tampilan operasional.</div></div>
      </div>
      <div class="modal-foot">
        <button class="btn btn-ghost" type="button" data-action="close-overlay">Batal</button>
        <button class="btn btn-primary" type="button" data-action="create-employee"><i data-lucide="check"></i>Simpan karyawan</button>
      </div>`;
  }

  function hrJobListModal(data) {
    const rows = (data && data.rows) || [];
    return `
      <div class="modal-head">
        <div>
          <div class="eyebrow" style="margin-bottom:6px">SDM · rekrutmen</div>
          <h2>Lowongan terbuka</h2>
          <div class="sub">${rows.length} lowongan dari hr.job base</div>
        </div>
        <button class="drawer-close" type="button" data-action="close-overlay" aria-label="Tutup"><i data-lucide="x"></i></button>
      </div>
      <div class="modal-body">
        ${rows.length ? `<div class="table-wrap"><table class="data compact"><thead><tr><th>Posisi</th><th>Departemen</th><th class="num">Lowongan</th><th>Tahap</th><th class="num">Kandidat</th></tr></thead><tbody>${rows.map(row => `<tr><td><strong class="strong">${escapeHtml(row.role)}</strong></td><td>${escapeHtml(row.dept)}</td><td class="num">${row.openings}</td><td>${escapeHtml(row.stage)}</td><td class="num">${row.applicants}</td></tr>`).join('')}</tbody></table></div>` : '<div class="notice info"><i data-lucide="info"></i><div>Belum ada lowongan base.</div></div>'}
      </div>
      <div class="modal-foot">
        ${BOOT.user && BOOT.user.hasHrAccess ? '<a class="btn btn-ghost btn-sm" target="_blank" rel="noopener" href="/web#model=hr.job&view_type=list"><i data-lucide="external-link"></i>Buka di Odoo</a>' : ''}
        <button class="btn btn-primary" type="button" data-action="close-overlay">Tutup</button>
      </div>`;
  }

  function newJobModal() {
    const departments = BOOT.hrDepartments || [];
    return `
      <div class="modal-head">
        <div>
          <div class="eyebrow" style="margin-bottom:6px">SDM · lowongan baru</div>
          <h2>Pasang lowongan</h2>
          <div class="sub">Lowongan dibuat di hr.job base dan ditautkan ke daftar lowongan operasional.</div>
        </div>
        <button class="drawer-close" type="button" data-action="close-overlay" aria-label="Tutup"><i data-lucide="x"></i></button>
      </div>
      <div class="modal-body">
        <div class="form-grid">
          <div class="field"><label for="job-role">Posisi</label><input id="job-role" placeholder="mis. Petugas Tata Graha" autocomplete="off"></div>
          <div class="field"><label for="job-dept">Departemen</label><select id="job-dept"><option value="">Pilih departemen…</option>${departments.map(dept => `<option value="${escapeHtml(dept.label)}">${escapeHtml(dept.label)}</option>`).join('')}</select></div>
          <div class="field"><label for="job-openings">Jumlah lowongan</label><input id="job-openings" type="number" min="1" step="1" value="1"></div>
        </div>
        <div class="notice info" style="margin-top:14px"><i data-lucide="info"></i><div>Lowongan akan tersedia di Odoo Rekrutmen dan dapat menerima kandidat.</div></div>
      </div>
      <div class="modal-foot">
        <button class="btn btn-ghost" type="button" data-action="close-overlay">Batal</button>
        <button class="btn btn-primary" type="button" data-action="create-job"><i data-lucide="check"></i>Pasang lowongan</button>
      </div>`;
  }

  function newApplicantModal() {
    const jobs = (BOOT.hrOpenRoles || []).filter(job => job.jobId);
    return `
      <div class="modal-head">
        <div>
          <div class="eyebrow" style="margin-bottom:6px">SDM · rekrutmen</div>
          <h2>Tambah kandidat</h2>
          <div class="sub">Kandidat dibuat di hr.candidate/hr.applicant base; wawancara menjadi mail.activity.</div>
        </div>
        <button class="drawer-close" type="button" data-action="close-overlay" aria-label="Tutup"><i data-lucide="x"></i></button>
      </div>
      <div class="modal-body">
        <div class="form-grid">
          <div class="field"><label for="app-name">Nama kandidat</label><input id="app-name" placeholder="mis. Ayu Permata" autocomplete="off"></div>
          <div class="field"><label for="app-email">Email</label><input id="app-email" type="email" placeholder="kandidat@email.com" autocomplete="off"></div>
          <div class="field"><label for="app-job">Posisi</label><select id="app-job">${jobs.map(job => `<option value="${job.jobId}">${escapeHtml(job.role)} · ${escapeHtml(job.dept || '')}</option>`).join('')}</select></div>
          <div class="field"><label for="app-interview">Tanggal wawancara (opsional)</label><input id="app-interview" type="date"></div>
        </div>
      </div>
      <div class="modal-foot">
        <button class="btn btn-ghost" type="button" data-action="close-overlay">Batal</button>
        <button class="btn btn-primary" type="button" data-action="create-applicant"><i data-lucide="check"></i>Simpan kandidat</button>
      </div>`;
  }

  function hrApplicantPipelineModal(data) {
    const rows = (data && data.rows) || [];
    return `
      <div class="modal-head">
        <div>
          <div class="eyebrow" style="margin-bottom:6px">SDM · rekrutmen</div>
          <h2>Pipeline kandidat</h2>
          <div class="sub">${rows.length} kandidat di hr.applicant base</div>
        </div>
        <button class="drawer-close" type="button" data-action="close-overlay" aria-label="Tutup"><i data-lucide="x"></i></button>
      </div>
      <div class="modal-body">
        ${rows.length ? `<div class="table-wrap"><table class="data compact"><thead><tr><th>Kandidat</th><th>Posisi</th><th>Tahap</th><th>Email</th><th>Aktivitas</th></tr></thead><tbody>${rows.map(row => `<tr><td><strong class="strong">${contactName(row.name)}</strong></td><td>${escapeHtml(row.job)}</td><td>${escapeHtml(row.stage)}</td><td>${escapeHtml(row.email)}</td><td>${row.activity ? `${escapeHtml(row.activity)}<span class="sub">${escapeHtml(row.activityDate)}</span>` : '—'}</td></tr>`).join('')}</tbody></table></div>` : '<div class="notice info"><i data-lucide="person-add"></i><div>Belum ada kandidat base.</div></div>'}
      </div>
      <div class="modal-foot">
        <button class="btn btn-ghost" type="button" data-action="new-applicant"><i data-lucide="user-plus"></i>Tambah kandidat</button>
        ${BOOT.user && BOOT.user.hasHrAccess ? '<a class="btn btn-ghost btn-sm" target="_blank" rel="noopener" href="/web#model=hr.applicant&view_type=kanban"><i data-lucide="external-link"></i>Buka di Odoo</a>' : ''}
        <button class="btn btn-primary" type="button" data-action="close-overlay">Tutup</button>
      </div>`;
  }

  function hkAssignModal() {
    const staff = HK_STAFF.filter(member => member.id);
    return `
      <div class="modal-head">
        <div>
          <div class="eyebrow" style="margin-bottom:6px">Tata Graha · penugasan</div>
          <h2>Bagikan tugas</h2>
          <div class="sub">Assign petugas untuk setiap tugas aktif; kosongkan untuk melepas penugasan.</div>
        </div>
        <button class="drawer-close" type="button" data-action="close-overlay" aria-label="Tutup"><i data-lucide="x"></i></button>
      </div>
      <div class="modal-body">
        <div class="table-wrap"><table class="data compact"><thead><tr><th>Kamar</th><th>Tugas</th><th>Status</th><th>Petugas</th></tr></thead><tbody>
          ${HK_TASKS.map(task => `<tr><td><strong class="strong">${escapeHtml(String(task.room))}</strong><span class="sub">Lantai ${task.floor}</span></td><td>${escapeHtml(task.type)}</td><td>${escapeHtml(task.state)}</td><td><select id="hk-assign-${task.id}"><option value="">Belum ditugaskan</option>${staff.map(member => `<option value="${member.id}" ${member.name === task.attendant ? 'selected' : ''}>${escapeHtml(member.name)}</option>`).join('')}</select></td></tr>`).join('')}
        </tbody></table></div>
      </div>
      <div class="modal-foot">
        <button class="btn btn-ghost" type="button" data-action="close-overlay">Batal</button>
        <button class="btn btn-primary" type="button" data-action="save-hk-assign"><i data-lucide="check"></i>Simpan penugasan</button>
      </div>`;
  }

  function hkTaskListModal() {
    return `
      <div class="modal-head">
        <div>
          <div class="eyebrow" style="margin-bottom:6px">Tata Graha · daftar</div>
          <h2>Daftar tugas kamar</h2>
          <div class="sub">${HK_TASKS.length} tugas dari mai.housekeeping.task</div>
        </div>
        <button class="drawer-close" type="button" data-action="close-overlay" aria-label="Tutup"><i data-lucide="x"></i></button>
      </div>
      <div class="modal-body">
        <div class="table-wrap"><table class="data compact"><thead><tr><th>Kamar</th><th>Lantai</th><th>Jenis</th><th>Petugas</th><th>Prioritas</th><th>Status</th><th>Jatuh tempo</th></tr></thead><tbody>
          ${HK_TASKS.map(task => `<tr><td><strong class="strong">${escapeHtml(String(task.room))}</strong></td><td>${task.floor}</td><td>${escapeHtml(task.type)}</td><td>${escapeHtml(task.attendant)}</td><td>${escapeHtml(task.priority)}</td><td>${escapeHtml(task.state)}</td><td>${escapeHtml(task.due)}</td></tr>`).join('')}
        </tbody></table></div>
      </div>
      <div class="modal-foot"><button class="btn btn-primary" type="button" data-action="close-overlay">Tutup</button></div>`;
  }

  function hkInspectModal() {
    const rooms = ROOMS.filter(room => room.id);
    const staff = HK_STAFF.filter(member => member.id);
    return `
      <div class="modal-head">
        <div>
          <div class="eyebrow" style="margin-bottom:6px">Tata Graha · mutu</div>
          <h2>Tambah inspeksi</h2>
          <div class="sub">Catat hasil inspeksi kamar; metrik mutu dihitung ulang setelah halaman dimuat.</div>
        </div>
        <button class="drawer-close" type="button" data-action="close-overlay" aria-label="Tutup"><i data-lucide="x"></i></button>
      </div>
      <div class="modal-body">
        <div class="form-grid">
          <div class="field"><label for="hk-inspect-room">Kamar</label><select id="hk-inspect-room">${rooms.map(room => `<option value="${room.id}">${escapeHtml(room.number)} · ${escapeHtml(room.roomType || '')}</option>`).join('')}</select></div>
          <div class="field"><label for="hk-inspect-staff">Inspektur</label><select id="hk-inspect-staff"><option value="">Tanpa inspektur</option>${staff.map(member => `<option value="${member.id}">${escapeHtml(member.name)}</option>`).join('')}</select></div>
          <div class="field"><label for="hk-inspect-result">Hasil</label><select id="hk-inspect-result"><option value="pass">Lulus</option><option value="repass">Pembersihan ulang</option></select></div>
          <div class="field"><label for="hk-inspect-duration">Durasi (menit)</label><input id="hk-inspect-duration" type="number" min="1" step="1" value="8"></div>
        </div>
      </div>
      <div class="modal-foot">
        <button class="btn btn-ghost" type="button" data-action="close-overlay">Batal</button>
        <button class="btn btn-primary" type="button" data-action="save-hk-inspect"><i data-lucide="check"></i>Simpan inspeksi</button>
      </div>`;
  }

  function maintenanceTicketModal() {
    const roomId = state.modal && state.modal.roomId;
    const roomNumber = (state.modal && state.modal.roomNumber) || '';
    return `
      <div class="modal-head">
        <div>
          <div class="eyebrow" style="margin-bottom:6px">Tata Graha · pemeliharaan</div>
          <h2>Laporkan kendala kamar ${escapeHtml(roomNumber)}</h2>
          <div class="sub">Tiket dibuat di Pusat Bantuan dengan kategori Pemeliharaan.</div>
        </div>
        <button class="drawer-close" type="button" data-action="close-overlay" aria-label="Tutup"><i data-lucide="x"></i></button>
      </div>
      <div class="modal-body">
        <div class="field"><label for="mt-title">Subjek</label><input id="mt-title" value="Kendala kamar ${escapeHtml(roomNumber)}" autocomplete="off"></div>
        <div class="field"><label for="mt-desc">Rincian kendala</label><textarea id="mt-desc" placeholder="Jelaskan kerusakan atau kebutuhan perbaikan…"></textarea></div>
        <div class="notice info"><i data-lucide="info"></i><div>Tiket internal dibuat atas nama Tim Operasional; kamar tetap mengikuti status tata graha saat ini.</div></div>
        <input id="mt-room-id" type="hidden" value="${roomId || ''}">
      </div>
      <div class="modal-foot">
        <button class="btn btn-ghost" type="button" data-action="close-overlay">Batal</button>
        <button class="btn btn-primary" type="button" data-action="submit-maintenance"><i data-lucide="wrench"></i>Laporkan</button>
      </div>`;
  }

  function hkLinenModal() {
    const linen = (BOOT.hkLinen || []).filter(item => item.itemId);
    return `
      <div class="modal-head">
        <div>
          <div class="eyebrow" style="margin-bottom:6px">Tata Graha · stok</div>
          <h2>Catat pemakaian linen &amp; amenitas</h2>
          <div class="sub">Konsumsi dicatat sebagai stock.move base dari gudang ke lokasi produksi.</div>
        </div>
        <button class="drawer-close" type="button" data-action="close-overlay" aria-label="Tutup"><i data-lucide="x"></i></button>
      </div>
      <div class="modal-body">
        <div class="table-wrap"><table class="data compact"><thead><tr><th>Item</th><th class="num">Tersedia</th><th class="num">Target</th><th class="num">Pakai</th></tr></thead><tbody>
          ${linen.map(item => `<tr><td><strong class="strong">${productName(item.label, item.itemId)}</strong></td><td class="num">${escapeHtml(String(item.onHand))} ${escapeHtml(item.unit)}</td><td class="num">${escapeHtml(String(item.par))} ${escapeHtml(item.unit)}</td><td class="num"><input id="hk-linen-${item.itemId}" type="number" min="0" step="0.01" value="0" style="width:90px;text-align:right"></td></tr>`).join('')}
        </tbody></table></div>
      </div>
      <div class="modal-foot">
        <button class="btn btn-ghost" type="button" data-action="close-overlay">Batal</button>
        <button class="btn btn-primary" type="button" data-action="save-hk-linen"><i data-lucide="check"></i>Catat pemakaian</button>
      </div>`;
  }

  function refundModal(r) {
    return `
      <div class="modal-head">
        <div>
          <div class="eyebrow" style="margin-bottom:6px">Reservasi · refund</div>
          <h2>Refund ${escapeHtml(r.guest)}</h2>
          <div class="sub">${r.id} · dibayar ${rupiah(r.paid)} · saldo ${rupiah(r.balance)}</div>
        </div>
        <button class="drawer-close" type="button" data-action="close-overlay" aria-label="Tutup"><i data-lucide="x"></i></button>
      </div>
      <div class="modal-body">
        <div class="field"><label for="refund-amount">Jumlah refund (Rp)</label><input id="refund-amount" type="number" min="1" step="1" max="${r.paid}" value="${Math.min(r.paid, r.total)}"></div>
        <div class="field"><label for="refund-memo">Memo</label><input id="refund-memo" placeholder="Alasan refund untuk tamu" autocomplete="off"></div>
        <div class="notice info"><i data-lucide="info"></i><div>Refund membuat credit note dan account.payment keluar base; jumlah dibayar reservasi berkurang.</div></div>
      </div>
      <div class="modal-foot">
        <button class="btn btn-ghost" type="button" data-action="close-overlay">Batal</button>
        <button class="btn btn-primary" type="button" data-action="submit-refund"><i data-lucide="undo-2"></i>Proses refund</button>
      </div>`;
  }

  function contactDetailModal(data) {
    if (!data || data.found === false) {
      return `
        <div class="modal-head">
          <div><div class="eyebrow" style="margin-bottom:6px">Contacts · res.partner</div><h2>Kontak tidak ditemukan</h2><div class="sub">${escapeHtml((data && data.name) || '')}</div></div>
          <button class="drawer-close" type="button" data-action="close-overlay" aria-label="Tutup"><i data-lucide="x"></i></button>
        </div>
        <div class="modal-body"><div class="notice info"><i data-lucide="contact-round"></i><div>Data kontak untuk nama ini belum tersedia di Contacts Odoo.</div></div></div>
        <div class="modal-foot"><button class="btn btn-primary" type="button" data-action="close-overlay">Tutup</button></div>`;
    }
    const address = [data.street, data.street2, data.city, data.state, data.zip, data.country].filter(Boolean).join(', ');
    const categories = (data.categories || []).join(', ');
    return `
      <div class="modal-head">
        <div><div class="eyebrow" style="margin-bottom:6px">Contacts · res.partner</div><h2>${escapeHtml(data.name)}</h2><div class="sub">${escapeHtml([data.job_title, data.parent_name].filter(Boolean).join(' · ') || 'Detail kontak Odoo')}</div></div>
        <button class="drawer-close" type="button" data-action="close-overlay" aria-label="Tutup"><i data-lucide="x"></i></button>
      </div>
      <div class="modal-body">
        <div class="info-grid">
          <div class="info-item"><div class="l">Email</div><div class="v">${escapeHtml(data.email || '—')}</div></div>
          <div class="info-item"><div class="l">Telepon</div><div class="v">${escapeHtml(data.phone || data.mobile || '—')}</div></div>
          <div class="info-item"><div class="l">Jabatan</div><div class="v">${escapeHtml(data.job_title || '—')}</div></div>
          <div class="info-item"><div class="l">Perusahaan</div><div class="v">${escapeHtml(data.parent_name || '—')}<small>${data.is_company ? 'Kontak perusahaan' : 'Kontak perorangan'}</small></div></div>
          <div class="info-item"><div class="l">Alamat</div><div class="v">${escapeHtml(address || '—')}</div></div>
          <div class="info-item"><div class="l">NPWP / VAT</div><div class="v">${escapeHtml(data.vat || '—')}</div></div>
          <div class="info-item"><div class="l">Kategori</div><div class="v">${escapeHtml(categories || '—')}</div></div>
          <div class="info-item"><div class="l">Status</div><div class="v">${data.customer_rank ? 'Pelanggan' : 'Kontak'}${data.supplier_rank ? ' · Pemasok' : ''}${data.employee_name ? ' · Karyawan ' + escapeHtml(data.employee_name) : ''}<small>${escapeHtml(data.department || '')}</small></div></div>
        </div>
      </div>
      <div class="modal-foot">
        <a class="btn btn-ghost btn-sm" href="${escapeHtml(data.odoo_url || '#')}" target="_blank" rel="noopener"><i data-lucide="external-link"></i>Buka di Contacts Odoo</a>
        <button class="btn btn-primary" type="button" data-action="close-overlay">Tutup</button>
      </div>`;
  }

  function productDetailModal(data) {
    if (!data || data.found === false) {
      return `
        <div class="modal-head">
          <div><div class="eyebrow" style="margin-bottom:6px">Products · product.product</div><h2>Produk tidak ditemukan</h2><div class="sub">${escapeHtml((data && data.name) || '')}</div></div>
          <button class="drawer-close" type="button" data-action="close-overlay" aria-label="Tutup"><i data-lucide="x"></i></button>
        </div>
        <div class="modal-body"><div class="notice info"><i data-lucide="package-search"></i><div>Data barang untuk nama ini belum tersedia di Products Odoo.</div></div></div>
        <div class="modal-foot"><button class="btn btn-primary" type="button" data-action="close-overlay">Tutup</button></div>`;
    }
    return `
      <div class="modal-head">
        <div><div class="eyebrow" style="margin-bottom:6px">Products · product.product</div><h2>${escapeHtml(data.name)}</h2><div class="sub">${escapeHtml([data.default_code, data.category].filter(Boolean).join(' · ') || 'Detail produk Odoo')}</div></div>
        <button class="drawer-close" type="button" data-action="close-overlay" aria-label="Tutup"><i data-lucide="x"></i></button>
      </div>
      <div class="modal-body">
        <div class="info-grid">
          <div class="info-item"><div class="l">Kode</div><div class="v">${escapeHtml(data.default_code || '—')}<small>${escapeHtml(data.barcode || '')}</small></div></div>
          <div class="info-item"><div class="l">Kategori</div><div class="v">${escapeHtml(data.category || '—')}</div></div>
          <div class="info-item"><div class="l">Satuan</div><div class="v">${escapeHtml(data.uom || '—')}</div></div>
          <div class="info-item"><div class="l">Harga jual</div><div class="v">${rupiah(data.list_price || 0)}</div></div>
          <div class="info-item"><div class="l">Harga pokok</div><div class="v">${rupiah(data.standard_price || 0)}</div></div>
          <div class="info-item"><div class="l">Stok tersedia</div><div class="v">${escapeHtml(String(data.qty_available || 0))}<small>${escapeHtml(data.location || '')}</small></div></div>
          <div class="info-item"><div class="l">Reorder min / max</div><div class="v">${escapeHtml(String(data.reorder_min || 0))} / ${escapeHtml(String(data.reorder_max || 0))}</div></div>
          <div class="info-item"><div class="l">Status</div><div class="v">${data.is_inventory ? 'Item inventaris' : 'Produk'}<small>${data.purchase_ok ? 'Dapat dibeli' : ''}${data.sale_ok ? ' · Dapat dijual' : ''}</small></div></div>
          ${data.seller ? `<div class="info-item"><div class="l">Pemasok</div><div class="v">${escapeHtml(data.seller)}</div></div>` : ''}
          ${data.description ? `<div class="info-item" style="grid-column:1/-1"><div class="l">Deskripsi</div><div class="v">${escapeHtml(data.description)}</div></div>` : ''}
        </div>
      </div>
      <div class="modal-foot">
        <a class="btn btn-ghost btn-sm" href="${escapeHtml(data.odoo_url || '#')}" target="_blank" rel="noopener"><i data-lucide="external-link"></i>Buka di Products Odoo</a>
        <button class="btn btn-primary" type="button" data-action="close-overlay">Tutup</button>
      </div>`;
  }

  function profileModal() {
    const user = BOOT.user || {};
    return `
      <div class="modal-head">
        <div>
          <div class="eyebrow" style="margin-bottom:6px">Profil · pengaturan</div>
          <h2>Profil saya</h2>
          <div class="sub">Perubahan disimpan pada partner pengguna Odoo.</div>
        </div>
        <button class="drawer-close" type="button" data-action="close-overlay" aria-label="Tutup"><i data-lucide="x"></i></button>
      </div>
      <div class="modal-body">
        <div class="form-grid">
          <div class="field"><label for="profile-name">Nama</label><input id="profile-name" value="${escapeHtml(user.name || '')}" autocomplete="off"></div>
          <div class="field"><label for="profile-email">Email</label><input id="profile-email" type="email" value="${escapeHtml(user.email || '')}" autocomplete="off"></div>
          <div class="field"><label>Peran</label><input value="${escapeHtml(user.roleLabel || '')}" disabled></div>
        </div>
      </div>
      <div class="modal-foot">
        <button class="btn btn-ghost" type="button" data-action="close-overlay">Batal</button>
        <button class="btn btn-primary" type="button" data-action="save-profile"><i data-lucide="check"></i>Simpan profil</button>
      </div>`;
  }

  function notificationPrefsModal() {
    const user = BOOT.user || {};
    return `
      <div class="modal-head">
        <div>
          <div class="eyebrow" style="margin-bottom:6px">Profil · notifikasi</div>
          <h2>Preferensi notifikasi</h2>
          <div class="sub">Preferensi disimpan pada pengguna Odoo.</div>
        </div>
        <button class="drawer-close" type="button" data-action="close-overlay" aria-label="Tutup"><i data-lucide="x"></i></button>
      </div>
      <div class="modal-body">
        <div class="field"><label><input id="np-email" type="checkbox" ${user.notificationEmail ? 'checked' : ''}> Notifikasi email</label></div>
        <div class="field"><label><input id="np-desktop" type="checkbox" ${user.notificationDesktop ? 'checked' : ''}> Notifikasi desktop</label></div>
      </div>
      <div class="modal-foot">
        <button class="btn btn-ghost" type="button" data-action="close-overlay">Batal</button>
        <button class="btn btn-primary" type="button" data-action="save-notification-prefs"><i data-lucide="check"></i>Simpan preferensi</button>
      </div>`;
  }

  function shortcutsModal() {
    return `
      <div class="modal-head">
        <div><div class="eyebrow" style="margin-bottom:6px">Bantuan · keyboard</div><h2>Pintasan keyboard</h2><div class="sub">Navigasi cepat di backoffice.</div></div>
        <button class="drawer-close" type="button" data-action="close-overlay" aria-label="Tutup"><i data-lucide="x"></i></button>
      </div>
      <div class="modal-body">
        <div class="table-wrap"><table class="data compact"><thead><tr><th>Pintasan</th><th>Aksi</th></tr></thead><tbody>
          <tr><td><strong>⌘K / Ctrl+K</strong></td><td>Buka pencarian perintah</td></tr>
          <tr><td><strong>Esc</strong></td><td>Tutup modal, drawer, atau popover</td></tr>
          <tr><td><strong>N</strong></td><td>Buka aksi cepat Buat baru</td></tr>
        </tbody></table></div>
      </div>
      <div class="modal-foot"><button class="btn btn-primary" type="button" data-action="close-overlay">Tutup</button></div>`;
  }

  function helpModal() {
    return `
      <div class="modal-head">
        <div><div class="eyebrow" style="margin-bottom:6px">Bantuan · pusat bantuan</div><h2>Pusat bantuan M-AI HMS</h2><div class="sub">Panduan singkat layar dan kontak dukungan.</div></div>
        <button class="drawer-close" type="button" data-action="close-overlay" aria-label="Tutup"><i data-lucide="x"></i></button>
      </div>
      <div class="modal-body">
        <div class="info-grid">
          <div class="info-item"><div class="l">Resepsionis</div><div class="v">Check-in, check-out, folio, dan pembayaran<small>Gunakan drawer reservasi untuk aksi tamu.</small></div></div>
          <div class="info-item"><div class="l">Keuangan</div><div class="v">Faktur, tagihan, pembayaran, refund<small>Semua dokumen memakai account.move dan account.payment base.</small></div></div>
          <div class="info-item"><div class="l">Inventaris</div><div class="v">PO, penerimaan, tagihan vendor, buku stok<small>Gunakan purchase.order, stock.picking, dan stock.quant base.</small></div></div>
          <div class="info-item"><div class="l">SDM</div><div class="v">Karyawan, absensi, cuti, rekrutmen<small>Data memakai hr.employee, hr.attendance, hr.leave, hr.applicant.</small></div></div>
        </div>
        <div class="notice info" style="margin-top:14px"><i data-lucide="mail"></i><div>Butuh bantuan lain? Hubungi tim M-AI Solution melalui pengelola aplikasi internal Anda.</div></div>
      </div>
      <div class="modal-foot"><button class="btn btn-primary" type="button" data-action="close-overlay">Tutup</button></div>`;
  }

  function modifyDatesModal(r) {
    const checkedIn = r.stateCode === 'checked_in';
    return `
      <div class="modal-head">
        <div>
          <div class="eyebrow" style="margin-bottom:6px">Reservasi · tanggal</div>
          <h2>Ubah tanggal menginap</h2>
          <div class="sub">${escapeHtml(r.id)} · ${escapeHtml(r.guest)} · total dihitung ulang dari tarif kamar base.</div>
        </div>
        <button class="drawer-close" type="button" data-action="close-overlay" aria-label="Tutup"><i data-lucide="x"></i></button>
      </div>
      <div class="modal-body">
        <div class="form-grid">
          <div class="field"><label for="md-arrival">Kedatangan</label><input id="md-arrival" type="date" value="${escapeHtml(r.arrivalIso || '')}" ${checkedIn ? 'disabled' : ''}></div>
          <div class="field"><label for="md-departure">Keberangkatan</label><input id="md-departure" type="date" value="${escapeHtml(r.departureIso || '')}"></div>
        </div>
        <div class="notice info" style="margin-top:14px"><i data-lucide="info"></i><div>Ketersediaan dan kapasitas tipe kamar diperiksa ulang saat menyimpan; folio mengikuti total baru.</div></div>
      </div>
      <div class="modal-foot">
        <button class="btn btn-ghost" type="button" data-action="close-overlay">Batal</button>
        <button class="btn btn-primary" type="button" data-action="submit-modify-dates"><i data-lucide="check"></i>Simpan tanggal</button>
      </div>`;
  }

  function moveRoomModal(r) {
    const rooms = ROOMS
      .filter(room => room.id && room.number !== r.room && room.status !== 'occupied' && room.status !== 'ooo')
      .sort((a, b) => Number(a.number) - Number(b.number));
    return `
      <div class="modal-head">
        <div>
          <div class="eyebrow" style="margin-bottom:6px">Reservasi · kamar</div>
          <h2>Pindah kamar</h2>
          <div class="sub">${escapeHtml(r.id)} · sekarang ${escapeHtml(r.room || '—')} · ${escapeHtml(r.roomType || '')}</div>
        </div>
        <button class="drawer-close" type="button" data-action="close-overlay" aria-label="Tutup"><i data-lucide="x"></i></button>
      </div>
      <div class="modal-body">
        <div class="field"><label for="mv-room">Kamar baru</label><select id="mv-room">${rooms.map(room => `<option value="${room.id}" data-room-type="${escapeHtml(room.roomType || '')}">${escapeHtml(room.number)} · ${escapeHtml(room.roomType || '')}</option>`).join('')}</select></div>
        <div class="notice info"><i data-lucide="info"></i><div>Kamar harus bebas dari reservasi aktif. Tipe berbeda akan diproses sebagai upgrade dan tarif dihitung ulang.</div></div>
      </div>
      <div class="modal-foot">
        <button class="btn btn-ghost" type="button" data-action="close-overlay">Batal</button>
        <button class="btn btn-primary" type="button" data-action="submit-move-room"><i data-lucide="check"></i>Pindahkan</button>
      </div>`;
  }

  function prearrivalModal(r) {
    return `
      <div class="modal-head">
        <div>
          <div class="eyebrow" style="margin-bottom:6px">Reservasi · pra-kedatangan</div>
          <h2>Pre-arrival</h2>
          <div class="sub">${escapeHtml(r.id)} · ${escapeHtml(r.guest)}</div>
        </div>
        <button class="drawer-close" type="button" data-action="close-overlay" aria-label="Tutup"><i data-lucide="x"></i></button>
      </div>
      <div class="modal-body">
        <div class="field"><label for="pa-requests">Permintaan khusus</label><textarea id="pa-requests" placeholder="Preferensi kamar, perayaan, kebutuhan khusus…">${escapeHtml(r.specialRequests || '')}</textarea></div>
        <div class="field"><label><input id="pa-early" type="checkbox" ${r.earlyCheckin ? 'checked' : ''}> Check-in lebih awal</label></div>
        <div class="field"><label><input id="pa-quiet" type="checkbox" ${r.quietRoom ? 'checked' : ''}> Kamar tenang</label></div>
      </div>
      <div class="modal-foot">
        <button class="btn btn-ghost" type="button" data-action="close-overlay">Batal</button>
        <button class="btn btn-primary" type="button" data-action="save-prearrival"><i data-lucide="check"></i>Simpan pre-arrival</button>
      </div>`;
  }

  function nightAuditModal(data) {
    const closed = data.state === 'closed';
    return `
      <div class="modal-head">
        <div>
          <div class="eyebrow" style="margin-bottom:6px">Akuntansi · audit malam</div>
          <h2>Audit malam · ${escapeHtml(data.date || '')}</h2>
          <div class="sub">Status ${escapeHtml(data.stateName || data.state || '')}</div>
        </div>
        <button class="drawer-close" type="button" data-action="close-overlay" aria-label="Tutup"><i data-lucide="x"></i></button>
      </div>
      <div class="modal-body">
        <div class="stat-grid" style="margin-top:0">
          ${kpi('Pendapatan kamar', 'bed-double', 'teal', rupiahKpi(data.totalRoom || 0))}
          ${kpi('Pendapatan layanan', 'concierge-bell', 'gold', rupiahKpi(data.totalService || 0))}
          ${kpi('Total pendapatan', 'receipt-text', 'green', rupiahKpi(data.totalRevenue || 0))}
          ${kpi('Faktur diposting', 'file-check-2', 'teal', String(data.invoiceCount || 0), `<span class="kpi-note">${rupiah(data.totalInvoiced || 0)} total</span>`)}
        </div>
        ${closed ? `<div class="notice success" style="margin-top:14px"><i data-lucide="check-circle-2"></i><div>Ditutup ${escapeHtml(data.closedAt || '')} oleh ${escapeHtml(data.closedBy || '')}.${data.reopenReason ? '<br>Dibuka kembali sebelumnya: ' + escapeHtml(data.reopenReason) : ''}</div></div>
          <div class="field" style="margin-top:14px"><label for="na-reason">Alasan membuka kembali</label><textarea id="na-reason" placeholder="Alasan audit perlu dibuka kembali…"></textarea></div>` : '<div class="notice info" style="margin-top:14px"><i data-lucide="info"></i><div>Menutup audit menghitung pendapatan kamar dan layanan dari folio bertanggal hari ini.</div></div>'}
      </div>
      <div class="modal-foot">
        <button class="btn btn-ghost" type="button" data-action="close-overlay">Tutup</button>
        ${closed ? '<button class="btn btn-primary" type="button" data-action="reopen-night-audit"><i data-lucide="lock-open"></i>Buka kembali</button>' : '<button class="btn btn-primary" type="button" data-action="close-night-audit"><i data-lucide="lock"></i>Tutup hari</button>'}
      </div>`;
  }

  function roomBlockModal() {
    const blockTypes = BOOT.roomBlockTypes || [];
    return `
      <div class="modal-head">
        <div>
          <div class="eyebrow" style="margin-bottom:6px">Papan Kamar · blokir</div>
          <h2>Blokir kamar ${escapeHtml((state.modal && state.modal.roomNumber) || '')}</h2>
          <div class="sub">Blokir kamar untuk rentang tanggal tertentu; kamar tidak dihitung tersedia.</div>
        </div>
        <button class="drawer-close" type="button" data-action="close-overlay" aria-label="Tutup"><i data-lucide="x"></i></button>
      </div>
      <div class="modal-body">
        <div class="form-grid">
          <div class="field"><label for="rb-from">Dari tanggal</label><input id="rb-from" type="date" value="${BOOT.todayIso || ''}"></div>
          <div class="field"><label for="rb-to">Sampai tanggal</label><input id="rb-to" type="date" value="${BOOT.defaultCheckoutIso || BOOT.todayIso || ''}"></div>
          <div class="field"><label for="rb-type">Jenis</label><select id="rb-type">${blockTypes.map(type => `<option value="${escapeHtml(type.code)}">${escapeHtml(type.name)}</option>`).join('')}</select></div>
        </div>
        <div class="field"><label for="rb-reason">Alasan</label><input id="rb-reason" placeholder="mis. perbaikan AC" autocomplete="off"></div>
        <input id="rb-room-id" type="hidden" value="${(state.modal && state.modal.roomId) || ''}">
      </div>
      <div class="modal-foot">
        <button class="btn btn-ghost" type="button" data-action="close-overlay">Batal</button>
        <button class="btn btn-primary" type="button" data-action="submit-room-block"><i data-lucide="lock"></i>Simpan blokir</button>
      </div>`;
  }

  function hrPayrollModal(data) {
    const batch = data && data.batch;
    const lines = (batch && batch.lines) || [];
    return `
      <div class="modal-head">
        <div>
          <div class="eyebrow" style="margin-bottom:6px">SDM · penggajian</div>
          <h2>${batch ? escapeHtml(batch.name) : 'Batch penggajian'}</h2>
          <div class="sub">${batch ? `${escapeHtml(batch.periodStart)}–${escapeHtml(batch.periodEnd)} · ${escapeHtml(batch.stateName)}` : 'Belum ada batch untuk properti ini.'}</div>
        </div>
        <button class="drawer-close" type="button" data-action="close-overlay" aria-label="Tutup"><i data-lucide="x"></i></button>
      </div>
      <div class="modal-body">
        ${batch ? `<div class="stat-grid" style="margin-top:0">
          ${kpi('Kontrak', 'users', 'teal', String(batch.lineCount || 0))}
          ${kpi('Bruto', 'wallet-cards', 'gold', rupiahKpi(batch.grossTotal || 0))}
          ${kpi('Gaji bersih', 'banknote', 'green', rupiahKpi(batch.netTotal || 0))}
        </div>
        <div class="table-wrap" style="margin-top:14px"><table class="data compact"><thead><tr><th>Karyawan</th><th>Kontrak</th><th class="num">Gaji pokok</th><th class="num">Bersih</th></tr></thead><tbody>
          ${lines.map(line => `<tr><td><strong class="strong">${escapeHtml(line.employee)}</strong><span class="sub">${escapeHtml(line.dept)}</span></td><td>${escapeHtml(line.contract)}</td><td class="num">${rupiah(line.wage)}</td><td class="num">${rupiah(line.net)}</td></tr>`).join('')}
        </tbody></table></div>
        ${batch.state === 'confirmed' ? `<div class="notice info" style="margin-top:14px"><i data-lucide="book-open"></i><div>Jurnal ${escapeHtml(batch.journalName)} sudah diposting; lanjutkan pembayaran base.</div></div>` : ''}
        ${batch.state === 'paid' ? `<div class="notice success" style="margin-top:14px"><i data-lucide="check-circle-2"></i><div>${batch.paymentCount} pembayaran base senilai ${rupiah(batch.paidTotal)} sudah diposting.</div></div>` : ''}` : '<div class="notice info"><i data-lucide="info"></i><div>Batch dibuat dari kontrak base yang aktif; kontrak karyawan disiapkan otomatis bila belum ada.</div></div>'}
      </div>
      <div class="modal-foot">
        ${!batch || batch.state === 'draft' ? `<button class="btn btn-ghost" type="button" data-action="generate-hr-payroll"><i data-lucide="file-plus"></i>${batch ? 'Siapkan ulang' : 'Buat batch'}</button>` : ''}
        ${batch && batch.state === 'draft' ? '<button class="btn btn-primary" type="button" data-action="confirm-hr-payroll"><i data-lucide="book-open"></i>Konfirmasi &amp; jurnal</button>' : ''}
        ${batch && batch.state === 'confirmed' ? '<button class="btn btn-primary" type="button" data-action="pay-hr-payroll"><i data-lucide="banknote"></i>Bayar gaji</button>' : ''}
        <button class="btn btn-ghost" type="button" data-action="close-overlay">Tutup</button>
      </div>`;
  }

  function hrRosterModal(data) {
    const rows = (data && data.rows) || [];
    const shifts = (data && data.shifts) || [];
    return `
      <div class="modal-head">
        <div>
          <div class="eyebrow" style="margin-bottom:6px">SDM · roster shift</div>
          <h2>Roster ${escapeHtml((data && data.date) || '')}</h2>
          <div class="sub">${rows.length} karyawan · ${shifts.length} shift</div>
        </div>
        <button class="drawer-close" type="button" data-action="close-overlay" aria-label="Tutup"><i data-lucide="x"></i></button>
      </div>
      <div class="modal-body">
        <div class="table-wrap"><table class="data compact"><thead><tr><th>Karyawan</th><th>Departemen</th><th>Shift</th></tr></thead><tbody>
          ${rows.map(row => `<tr><td><strong class="strong">${escapeHtml(row.employee)}</strong></td><td>${escapeHtml(row.dept)}</td><td><span class="chip inhouse">${escapeHtml(row.shift)}</span></td></tr>`).join('')}
        </tbody></table></div>
      </div>
      <div class="modal-foot">
        <button class="btn btn-ghost" type="button" data-action="rotate-hr-roster"><i data-lucide="refresh-cw"></i>Jalankan rotasi</button>
        <button class="btn btn-primary" type="button" data-action="close-overlay">Tutup</button>
      </div>`;
  }

  function roomModal(room) {
    const stay = RESERVATIONS.find(item => item.room === room.number && ['inhouse', 'dueout'].includes(item.status));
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
          <div class="info-item"><div class="l">Tamu</div><div class="v">${room.status === 'occupied' ? contactName(room.guest, room.partnerId) : '—'}<small>${room.status === 'occupied' ? 'Keberangkatan ' + room.checkout : 'Tidak ada tamu di kamar'}</small></div></div>
          <div class="info-item"><div class="l">Tata Graha</div><div class="v">${room.status === 'dirty' ? 'Menunggu dibersihkan' : room.status === 'clean' ? 'Dirilis Tata Graha' : room.status === 'ooo' ? 'Diblokir teknik' : 'Layanan kamar menginap'}<small>Lantai ${room.floor} · ${room.roomType}</small></div></div>
        </div>
        ${room.status === 'ooo' ? `<div class="notice danger"><i data-lucide="wrench"></i><div>Dalam perbaikan: <strong style="font-weight:600">${room.reason}</strong>. Tiket teknik tertaut dan kamar diblokir dari penjualan.</div></div>` : ''}
        ${room.status === 'dirty' ? `<div class="notice"><i data-lucide="sparkles"></i><div>Kamar kotor. Menandai siap hanya boleh dilakukan setelah daftar periksa inspeksi selesai.</div></div>` : ''}
        ${room.status === 'occupied' ? `<div class="notice info"><i data-lucide="concierge-bell"></i><div>Kamar terisi. Periksa folio atau buka menginap tamu untuk permintaan layanan.</div></div>` : ''}
      </div>
      <div class="modal-foot">
        <button class="btn btn-ghost" type="button" data-action="open-room-block" data-room-id="${room.id}" data-room-number="${escapeHtml(room.number)}"><i data-lucide="lock"></i>Blokir tanggal</button>
        <button class="btn btn-ghost" type="button" data-action="open-maintenance" data-room-id="${room.id}" data-room-number="${escapeHtml(room.number)}"><i data-lucide="wrench"></i>Laporkan kendala</button>
        ${room.status === 'dirty' ? `<button class="btn btn-primary" type="button" data-action="complete-room-clean" data-room="${room.number}"><i data-lucide="check"></i>Tandai bersih</button>` : room.status === 'ooo' ? `<button class="btn btn-primary" type="button" data-action="complete-room-clean" data-room="${room.number}"><i data-lucide="check"></i>Rilis kamar</button>` : stay ? `<button class="btn btn-primary" type="button" data-action="open-folio" data-id="${stay.id}"><i data-lucide="receipt-text"></i>Buka folio</button>` : ''}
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
        <div id="nr-quote-result" style="margin-top:12px"></div>
      </div>
      <div class="modal-foot">
        <button class="btn btn-ghost" type="button" data-action="close-overlay">Batal</button>
        <button class="btn btn-ghost" type="button" data-action="quote-reservation"><i data-lucide="calculator"></i>Cek tarif</button>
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
    const items = BOOT.notifications || [];
    const unread = BOOT.unreadNotifications || 0;
    return `<div class="popover" role="dialog" aria-label="Notifikasi">
      <div class="popover-head"><strong>Notifikasi</strong><span class="chip high no-dot">${unread} baru</span></div>
      <div class="popover-list">
        ${items.length ? items.map(i => `<button class="popover-item" type="button" data-action="open-notification" data-route="${escapeHtml(i.route || 'command')}"><span class="icon-wrap"><i data-lucide="${escapeHtml(i.icon || 'bell')}"></i></span><span class="meta"><span class="title">${escapeHtml(i.title || '')}</span><span class="sub">${escapeHtml(i.sub || '')}</span></span><span class="time">${escapeHtml(i.time || '')}</span></button>`).join('') : '<div class="popover-empty" style="padding:14px;color:var(--muted);font-size:12px">Tidak ada notifikasi baru.</div>'}
      </div>
      <div class="popover-foot"><button class="btn btn-quiet btn-sm" type="button" data-action="mark-notifications-read">Tandai semua sudah dibaca</button></div>
    </div>`;
  }

  function newPopover() {
    const actions = [];
    if (canAccessRoute('reservations')) actions.push('<button type="button" data-action="new-reservation"><i data-lucide="calendar-plus"></i>Reservasi</button>');
    if (canAccessRoute('helpdesk')) actions.push('<button type="button" data-action="new-ticket"><i data-lucide="headphones"></i>Tiket Pusat Bantuan</button>');
    if (canAccessRoute('finance')) actions.push('<button type="button" data-action="new-invoice"><i data-lucide="file-plus"></i>Faktur</button>');
    if (canAccessRoute('inventory')) actions.push('<button type="button" data-action="new-purchase-order"><i data-lucide="shopping-cart"></i>Pesanan pembelian</button>');
    if (canAccessRoute('loyalty')) actions.push('<button type="button" data-action="open-loyalty-member"><i data-lucide="user-plus"></i>Anggota loyalitas</button>');
    if (canAccessRoute('people')) actions.push('<div class="sep"></div><button type="button" data-action="new-employee"><i data-lucide="users-round"></i>Karyawan</button>');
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
        <button type="button" data-action="open-profile"><i data-lucide="user-round"></i>Profil saya</button>
        <button type="button" data-action="open-notification-prefs"><i data-lucide="bell"></i>Preferensi notifikasi</button>
        <button type="button" data-action="open-properties"><i data-lucide="building-2"></i>Ganti properti</button>
        <button type="button" data-action="open-shortcuts"><i data-lucide="keyboard"></i>Pintasan keyboard</button>
        <div class="sep"></div>
        <button type="button" data-action="about"><i data-lucide="info"></i>Tentang M-AI HMS</button>
        <button type="button" data-action="open-help"><i data-lucide="circle-help"></i>Pusat bantuan</button>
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
      const financePayment = m.type === 'finance-payment'
        ? (m.kind === 'invoice' ? INVOICES.find(x => x.moveId === m.moveId) : BILLS.find(x => x.moveId === m.moveId))
        : null;
      const content = m.type === 'checkin' && r ? checkinModal(r)
        : m.type === 'checkout' && r ? checkoutModal(r)
        : m.type === 'payment' && r ? paymentModal(r)
        : m.type === 'new-invoice' ? newInvoiceModal()
        : m.type === 'new-bill' ? newBillModal()
        : m.type === 'stock-opname' ? stockOpnameModal()
        : m.type === 'close-checklist' ? closeChecklistModal()
        : m.type === 'payment-proposal' ? paymentProposalModal()
        : m.type === 'finance-journal' ? financeJournalModal(m.data)
        : m.type === 'new-purchase' ? newPurchaseOrderModal()
        : m.type === 'stock-ledger' ? stockLedgerModal(m.data)
        : m.type === 'hr-attendance' ? hrAttendanceModal(m.data)
        : m.type === 'hr-leaves' ? hrLeaveCalendarModal(m.data)
        : m.type === 'new-employee' ? newEmployeeModal()
        : m.type === 'refund' ? refundModal(RESERVATIONS.find(x => x.id === m.id))
        : m.type === 'folio-charge' ? folioChargeModal(RESERVATIONS.find(x => x.id === m.id))
        : m.type === 'finance-forecast' ? financeForecastModal()
        : m.type === 'ticket-quick-replies' ? ticketQuickRepliesModal()
        : m.type === 'ticket-sla' ? ticketSlaModal()
        : m.type === 'ticket-csat' ? ticketCsatModal(TICKETS.find(x => x.numericId === m.ticketId) || TICKETS[0])
        : m.type === 'loyalty-member' ? loyaltyMemberModal()
        : m.type === 'loyalty-ledger' ? loyaltyLedgerModal(m.data)
        : m.type === 'loyalty-campaign' ? loyaltyCampaignModal()
        : m.type === 'loyalty-vouchers' ? loyaltyVouchersModal(m.data)
        : m.type === 'loyalty-voucher-create' ? loyaltyVoucherCreateModal()
        : m.type === 'booking-rate-plans' ? bookingRatePlansModal(m.data)
        : m.type === 'booking-rate-plan-create' ? bookingRatePlanCreateModal()
        : m.type === 'booking-calendar' ? bookingCalendarModal(m.data)
        : m.type === 'booking-daily' ? bookingDailyModal(m.data)
        : m.type === 'spa-appointments' ? spaAppointmentsModal(m.data)
        : m.type === 'spa-booking' ? spaBookingModal(m.data)
        : m.type === 'bank-feed' ? bankFeedModal()
        : m.type === 'contact-detail' ? contactDetailModal(m.data)
        : m.type === 'product-detail' ? productDetailModal(m.data)
        : m.type === 'report-schedule' ? reportScheduleModal()
        : m.type === 'consolidated-report' ? consolidatedReportModal(m.data)
        : m.type === 'report-comment' ? reportCommentModal()
        : m.type === 'report-filter' ? reportFilterModal()
        : m.type === 'report-detail' ? reportDetailModal(m.name)
        : m.type === 'properties' ? propertiesModal(m.data)
        : m.type === 'reservation-groups' ? reservationGroupsModal(m.data)
        : m.type === 'reservation-group' ? reservationGroupAssignModal(m.data)
        : m.type === 'guest-message' ? guestMessageModal(RESERVATIONS.find(x => x.id === m.id))
        : m.type === 'night-audit' ? nightAuditModal(m.data)
        : m.type === 'room-block' ? roomBlockModal()
        : m.type === 'hr-roster' ? hrRosterModal(m.data)
        : m.type === 'hr-payroll' ? hrPayrollModal(m.data)
        : m.type === 'modify-dates' ? modifyDatesModal(RESERVATIONS.find(x => x.id === m.id))
        : m.type === 'move-room' ? moveRoomModal(RESERVATIONS.find(x => x.id === m.id))
        : m.type === 'prearrival' ? prearrivalModal(RESERVATIONS.find(x => x.id === m.id))
        : m.type === 'profile' ? profileModal()
        : m.type === 'notification-prefs' ? notificationPrefsModal()
        : m.type === 'shortcuts' ? shortcutsModal()
        : m.type === 'help' ? helpModal()
        : m.type === 'hr-jobs' ? hrJobListModal(m.data)
        : m.type === 'new-job' ? newJobModal()
        : m.type === 'hr-applicants' ? hrApplicantPipelineModal(m.data)
        : m.type === 'new-applicant' ? newApplicantModal()
        : m.type === 'hk-assign' ? hkAssignModal()
        : m.type === 'hk-list' ? hkTaskListModal()
        : m.type === 'hk-inspect' ? hkInspectModal()
        : m.type === 'hk-linen' ? hkLinenModal()
        : m.type === 'maintenance' ? maintenanceTicketModal()
        : m.type === 'finance-payment' && financePayment ? financePaymentModal(financePayment, m.kind)
        : m.type === 'folio' && r ? folioModal(r, m.data)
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
    const internal = !!state.ticketInternal;
    maiAction(`/mai-hms/api/tickets/${t.numericId}/messages`, { message: text, internal })
      .then(() => {
        t.messages.push({ from: 'agent', text, time: 'sekarang', mine: true, internal });
        if (!internal && t.status === 'waiting') t.status = 'open';
        refreshView();
        createIcons();
        toast(internal ? 'Catatan internal disimpan.' : 'Balasan dikirim ke ' + t.guest + '.', 'success');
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
        window.location.href = '/mai-hms/api/dashboard/brief.pdf';
        toast('Ringkasan harian diunduh sebagai PDF.', 'success');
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
        window.location.href = '/mai-hms/api/reservations/export';
        toast('Ekspor reservasi diunduh sebagai CSV.', 'success');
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
      case 'new-invoice':
        openModal({ type: 'new-invoice' });
        return;
      case 'new-bill':
        openModal({ type: 'new-bill' });
        return;
      case 'open-finance-payment': {
        const moveId = Number(el.dataset.moveId) || null;
        if (moveId) openModal({ type: 'finance-payment', kind: el.dataset.kind || 'invoice', moveId });
        return;
      }
      case 'create-finance-payment': {
        if (!state.modal || state.modal.type !== 'finance-payment') return;
        const kind = state.modal.kind || 'invoice';
        const item = (kind === 'invoice' ? INVOICES : BILLS).find(x => x.moveId === state.modal.moveId);
        if (!item) return;
        const amount = Number(document.getElementById('fp-amount')?.value);
        const methodId = Number(document.getElementById('fp-method')?.value) || null;
        if (!Number.isFinite(amount) || amount <= 0) { reportActionError(new Error('Nominal pembayaran harus lebih dari nol.')); return; }
        if (amount > (item.residual || 0) + 0.005) { reportActionError(new Error('Nominal melebihi sisa dokumen.')); return; }
        if (!methodId) { reportActionError(new Error('Metode pembayaran belum tersedia.')); return; }
        maiAction(`/mai-hms/api/finance/moves/${item.moveId}/payments`, {
          amount,
          payment_method_line_id: methodId,
        }).then(result => {
          closeOverlays();
          reloadWithToast(`Pembayaran ${rupiah(amount)} dicatat — sisa ${rupiah(result.amount_residual)}.`, 'success');
        }).catch(reportActionError);
        return;
      }
      case 'new-purchase-order':
        openModal({ type: 'new-purchase' });
        return;
      case 'create-purchase-order': {
        if (!state.modal || state.modal.type !== 'new-purchase') return;
        const vendorId = Number(document.getElementById('po-vendor')?.value) || null;
        const itemId = Number(document.getElementById('po-item')?.value) || null;
        const quantity = Number(document.getElementById('po-qty')?.value);
        const price = Number(document.getElementById('po-price')?.value);
        if (!vendorId) { reportActionError(new Error('Pilih pemasok terlebih dahulu.')); return; }
        if (!itemId) { reportActionError(new Error('Pilih item terlebih dahulu.')); return; }
        if (!Number.isFinite(quantity) || quantity <= 0) { reportActionError(new Error('Jumlah PO harus lebih dari nol.')); return; }
        if (!Number.isFinite(price) || price < 0) { reportActionError(new Error('Harga satuan tidak valid.')); return; }
        maiAction('/mai-hms/api/inventory/purchase-orders', {
          vendor_id: vendorId,
          item_id: itemId,
          quantity,
          unit_price: price,
          date_planned: document.getElementById('po-date')?.value || null,
        }).then(order => {
          closeOverlays();
          reloadWithToast(`PO ${order.name} dikonfirmasi${order.picking_count ? ' — ' + order.picking_count + ' penerimaan dibuat.' : '.'}`, 'success');
        }).catch(reportActionError);
        return;
      }
      case 'open-night-audit':
        maiAction('/mai-hms/api/finance/night-audit', {})
          .then(data => openModal({ type: 'night-audit', data }))
          .catch(reportActionError);
        return;
      case 'close-night-audit':
        maiAction('/mai-hms/api/finance/night-audit/close', {})
          .then(() => {
            closeOverlays();
            reloadWithToast('Audit malam ditutup.', 'success');
          })
          .catch(reportActionError);
        return;
      case 'reopen-night-audit': {
        const reason = (document.getElementById('na-reason')?.value || '').trim();
        if (!reason) { reportActionError(new Error('Alasan membuka kembali audit wajib diisi.')); return; }
        maiAction('/mai-hms/api/finance/night-audit/reopen', { reason })
          .then(() => {
            closeOverlays();
            reloadWithToast('Audit malam dibuka kembali.', 'success');
          })
          .catch(reportActionError);
        return;
      }
      case 'open-spa-appointments':
        maiAction('/mai-hms/api/spa/appointments', {})
          .then(data => openModal({ type: 'spa-appointments', data }))
          .catch(reportActionError);
        return;
      case 'open-spa-booking':
        maiAction('/mai-hms/api/spa/options', {})
          .then(data => openModal({ type: 'spa-booking', data }))
          .catch(reportActionError);
        return;
      case 'submit-spa-booking': {
        const memberId = Number(document.getElementById('spa-member')?.value) || null;
        const productId = Number(document.getElementById('spa-service')?.value) || null;
        const therapistId = Number(document.getElementById('spa-therapist')?.value) || null;
        const start = document.getElementById('spa-start')?.value || '';
        const duration = Number(document.getElementById('spa-duration')?.value || 60);
        const notes = (document.getElementById('spa-notes')?.value || '').trim();
        if (!memberId || !productId || !start) { reportActionError(new Error('Anggota, layanan, dan waktu mulai wajib diisi.')); return; }
        maiAction('/mai-hms/api/spa/appointments/create', {
          member_id: memberId, product_id: productId, therapist_id: therapistId,
          start, duration_minutes: duration, notes,
        })
          .then(result => {
            closeOverlays();
            reloadWithToast(`Appointment spa ${result.name} dibuat.`, 'success');
          })
          .catch(reportActionError);
        return;
      }
      case 'open-booking-rate-plans':
        maiAction('/mai-hms/api/booking/rate-plans', {})
          .then(data => openModal({ type: 'booking-rate-plans', data }))
          .catch(reportActionError);
        return;
      case 'open-booking-rate-plan-create':
        openModal({ type: 'booking-rate-plan-create' });
        return;
      case 'submit-booking-rate-plan': {
        const name = (document.getElementById('brp-name')?.value || '').trim();
        const code = (document.getElementById('brp-code')?.value || '').trim();
        const discount = Number(document.getElementById('brp-discount')?.value || 0);
        const roomTypeId = Number(document.getElementById('brp-room')?.value) || null;
        if (!name || !code) { reportActionError(new Error('Nama dan kode rencana tarif wajib diisi.')); return; }
        maiAction('/mai-hms/api/booking/rate-plans/create', {
          name, code, discount, room_type_id: roomTypeId,
        })
          .then(result => {
            closeOverlays();
            reloadWithToast(`Rencana tarif ${result.name} dibuat.`, 'success');
          })
          .catch(reportActionError);
        return;
      }
      case 'open-booking-calendar':
        maiAction('/mai-hms/api/booking/calendar', {})
          .then(data => openModal({ type: 'booking-calendar', data }))
          .catch(reportActionError);
        return;
      case 'open-booking-daily':
        maiAction('/mai-hms/api/booking/daily', {})
          .then(data => openModal({ type: 'booking-daily', data }))
          .catch(reportActionError);
        return;
      case 'open-loyalty-campaign':
        openModal({ type: 'loyalty-campaign' });
        return;
      case 'submit-loyalty-campaign': {
        const name = (document.getElementById('lc-name')?.value || '').trim();
        const description = (document.getElementById('lc-desc')?.value || '').trim();
        const icon = document.getElementById('lc-icon')?.value || 'gift';
        if (!name) { reportActionError(new Error('Nama kampanye wajib diisi.')); return; }
        maiAction('/mai-hms/api/loyalty/campaigns', { name, description, icon })
          .then(result => {
            closeOverlays();
            reloadWithToast(`Kampanye ${result.name} dibuat.`, 'success');
          })
          .catch(reportActionError);
        return;
      }
      case 'open-loyalty-vouchers':
        maiAction('/mai-hms/api/loyalty/vouchers', {})
          .then(data => openModal({ type: 'loyalty-vouchers', data }))
          .catch(reportActionError);
        return;
      case 'open-loyalty-voucher-create':
        openModal({ type: 'loyalty-voucher-create' });
        return;
      case 'submit-loyalty-voucher-create': {
        const name = (document.getElementById('lvc-name')?.value || '').trim();
        const code = (document.getElementById('lvc-code')?.value || '').trim();
        const campaignId = Number(document.getElementById('lvc-campaign')?.value) || null;
        const discount = Number(document.getElementById('lvc-discount')?.value || 0);
        const maxUses = Number(document.getElementById('lvc-max')?.value || 0);
        const dateFrom = document.getElementById('lvc-from')?.value || null;
        const dateTo = document.getElementById('lvc-to')?.value || null;
        if (!name || !code) { reportActionError(new Error('Nama dan kode voucher wajib diisi.')); return; }
        maiAction('/mai-hms/api/loyalty/vouchers/create', {
          name, code, campaign_id: campaignId, discount_amount: discount, max_uses: maxUses,
          date_from: dateFrom, date_to: dateTo,
        })
          .then(result => {
            closeOverlays();
            reloadWithToast(`Voucher ${result.code} dibuat.`, 'success');
          })
          .catch(reportActionError);
        return;
      }
      case 'redeem-loyalty-voucher': {
        const code = (document.getElementById('lv-code')?.value || '').trim();
        const memberId = Number(document.getElementById('lv-member')?.value) || null;
        if (!code) { reportActionError(new Error('Kode voucher wajib diisi.')); return; }
        if (!memberId) { reportActionError(new Error('Pilih anggota terlebih dahulu.')); return; }
        maiAction('/mai-hms/api/loyalty/vouchers/redeem', { code, member_id: memberId })
          .then(result => {
            closeOverlays();
            reloadWithToast(`Voucher ${result.voucher} diklaim ${result.member}.`, 'success');
          })
          .catch(reportActionError);
        return;
      }
      case 'open-loyalty-member':
        openModal({ type: 'loyalty-member' });
        return;
      case 'submit-loyalty-member': {
        const name = (document.getElementById('lm-name')?.value || '').trim();
        const email = (document.getElementById('lm-email')?.value || '').trim();
        const phone = (document.getElementById('lm-phone')?.value || '').trim();
        const tierId = Number(document.getElementById('lm-tier')?.value) || null;
        if (!name) { reportActionError(new Error('Nama anggota wajib diisi.')); return; }
        maiAction('/mai-hms/api/loyalty/members', { name, email, phone, tier_id: tierId })
          .then(result => {
            closeOverlays();
            reloadWithToast(`${result.name} terdaftar sebagai ${result.membershipNo}.`, 'success');
          })
          .catch(reportActionError);
        return;
      }
      case 'loyalty-sort':
        state.loyaltySort = el.dataset.sort || 'value';
        refreshView();
        return;
      case 'open-loyalty-ledger':
        maiAction('/mai-hms/api/loyalty/ledger', {})
          .then(data => openModal({ type: 'loyalty-ledger', data }))
          .catch(reportActionError);
        return;
      case 'open-finance-forecast':
        openModal({ type: 'finance-forecast' });
        return;
      case 'open-finance-journal':
        maiAction('/mai-hms/api/finance/journal', {})
          .then(data => openModal({ type: 'finance-journal', data }))
          .catch(reportActionError);
        return;
      case 'export-efaktur':
        window.location.href = '/mai-hms/api/finance/efaktur/export';
        return;
      case 'export-finance':
        window.location.href = '/mai-hms/api/finance/export.xlsx';
        toast('Paket keuangan diunduh sebagai Excel.', 'success');
        return;
      case 'finance-overdue-toggle':
        state.financeOverdue = el.dataset.overdue === '1';
        refreshView();
        return;
      case 'start-dunning':
        maiAction('/mai-hms/api/finance/dunning', {})
          .then(result => toast(`Aktivitas penagihan dibuat untuk ${result.created} dari ${result.total} faktur lewat jatuh tempo.`, 'success'))
          .catch(reportActionError);
        return;
      case 'open-close-checklist':
        openModal({ type: 'close-checklist' });
        return;
      case 'open-payment-proposal':
        openModal({ type: 'payment-proposal' });
        return;
      case 'bill-purchase-order': {
        const orderId = Number(el.dataset.orderId) || null;
        if (!orderId) { reportActionError(new Error('PO tidak ditemukan.')); return; }
        maiAction(`/mai-hms/api/inventory/purchase-orders/${orderId}/bill`, {})
          .then(result => {
            const bill = (result.bills || [])[0];
            const matchText = result.matched ? 'cocok tiga arah' : 'perlu dicek';
            reloadWithToast(`Tagihan ${bill ? bill.name : ''} dibuat — ${matchText}.`, 'success');
          })
          .catch(reportActionError);
        return;
      }
      case 'receive-purchase-order': {
        const orderId = Number(el.dataset.orderId) || null;
        if (!orderId) { reportActionError(new Error('PO tidak ditemukan.')); return; }
        maiAction(`/mai-hms/api/inventory/purchase-orders/${orderId}/receive`, {})
          .then(result => {
            reloadWithToast(`Penerimaan ${result.name} divalidasi (${(result.pickings || []).length} picking).`, 'success');
          })
          .catch(reportActionError);
        return;
      }
      case 'open-hk-linen':
        openModal({ type: 'hk-linen' });
        return;
      case 'save-hk-linen': {
        const lines = (BOOT.hkLinen || []).filter(item => item.itemId).map(item => ({
          item_id: item.itemId,
          quantity: Number(document.getElementById(`hk-linen-${item.itemId}`)?.value || 0),
        })).filter(row => Number.isFinite(row.quantity) && row.quantity > 0);
        if (!lines.length) { reportActionError(new Error('Isi jumlah pemakaian lebih dari nol.')); return; }
        maiAction('/mai-hms/api/housekeeping/linen/consume', { lines })
          .then(result => {
            closeOverlays();
            reloadWithToast(`${(result.consumed || []).length} item pemakaian tata graha dicatat.`, 'success');
          })
          .catch(reportActionError);
        return;
      }
      case 'open-hk-inspect':
        openModal({ type: 'hk-inspect' });
        return;
      case 'save-hk-inspect': {
        const roomId = Number(document.getElementById('hk-inspect-room')?.value) || null;
        const inspectorId = Number(document.getElementById('hk-inspect-staff')?.value) || null;
        const result = document.getElementById('hk-inspect-result')?.value || 'pass';
        const duration = Number(document.getElementById('hk-inspect-duration')?.value || 8);
        if (!roomId) { reportActionError(new Error('Pilih kamar terlebih dahulu.')); return; }
        maiAction('/mai-hms/api/housekeeping/inspections', { room_id: roomId, inspector_id: inspectorId, result, duration })
          .then(() => {
            closeOverlays();
            reloadWithToast('Inspeksi tata graha disimpan.', 'success');
          })
          .catch(reportActionError);
        return;
      }
      case 'open-maintenance': {
        openModal({ type: 'maintenance', roomId: el.dataset.roomId, roomNumber: el.dataset.roomNumber || '' });
        return;
      }
      case 'submit-maintenance': {
        const roomId = Number(document.getElementById('mt-room-id')?.value) || null;
        const title = (document.getElementById('mt-title')?.value || '').trim();
        const description = (document.getElementById('mt-desc')?.value || '').trim();
        if (!title) { reportActionError(new Error('Subjek kendala wajib diisi.')); return; }
        const category = TICKET_CATEGORIES.find(item => item.code === 'maintenance') || TICKET_CATEGORIES[0] || {};
        const priority = TICKET_PRIORITIES.find(item => item.code === 'high') || TICKET_PRIORITIES[0] || {};
        maiAction('/mai-hms/api/tickets', {
          guest_name: 'Tim Operasional',
          room_id: roomId,
          category_id: category.id || null,
          priority_id: priority.id || null,
          title,
          description,
        }).then(ticket => {
          closeOverlays();
          reloadWithToast(`Tiket pemeliharaan ${ticket.name} dibuat.`, 'success');
        }).catch(reportActionError);
        return;
      }
      case 'open-hk-assign':
        openModal({ type: 'hk-assign' });
        return;
      case 'save-hk-assign': {
        const assignments = HK_TASKS.map(task => {
          const select = document.getElementById(`hk-assign-${task.id}`);
          return { task_id: task.id, staff_id: select && select.value ? Number(select.value) : null };
        });
        maiAction('/mai-hms/api/housekeeping-tasks/assign', { assignments })
          .then(result => {
            closeOverlays();
            reloadWithToast(`${result.updated} penugasan tata graha disimpan.`, 'success');
          })
          .catch(reportActionError);
        return;
      }
      case 'open-hk-list':
        openModal({ type: 'hk-list' });
        return;
      case 'print-hk-worksheet':
        window.location.href = '/mai-hms/api/housekeeping/worksheet.pdf';
        toast('Lembar kerja tata graha diunduh sebagai PDF.', 'success');
        return;
      case 'open-hr-jobs':
        maiAction('/mai-hms/api/hr/jobs/list', {})
          .then(data => openModal({ type: 'hr-jobs', data }))
          .catch(reportActionError);
        return;
      case 'new-job':
        openModal({ type: 'new-job' });
        return;
      case 'create-job': {
        const role = (document.getElementById('job-role')?.value || '').trim();
        const department = document.getElementById('job-dept')?.value || '';
        const openings = Number(document.getElementById('job-openings')?.value || 0);
        if (!role) { reportActionError(new Error('Nama posisi wajib diisi.')); return; }
        if (!Number.isFinite(openings) || openings < 1) { reportActionError(new Error('Jumlah lowongan minimal 1.')); return; }
        maiAction('/mai-hms/api/hr/jobs', { role, department, openings })
          .then(job => {
            closeOverlays();
            reloadWithToast(`Lowongan ${job.name} dibuat di HR base.`, 'success');
          })
          .catch(reportActionError);
        return;
      }
      case 'open-hr-applicants':
        maiAction('/mai-hms/api/hr/applicants/list', {})
          .then(data => openModal({ type: 'hr-applicants', data }))
          .catch(reportActionError);
        return;
      case 'new-applicant':
        openModal({ type: 'new-applicant' });
        return;
      case 'create-applicant': {
        const name = (document.getElementById('app-name')?.value || '').trim();
        const email = (document.getElementById('app-email')?.value || '').trim();
        const jobId = Number(document.getElementById('app-job')?.value) || null;
        const interviewDate = document.getElementById('app-interview')?.value || null;
        if (!name) { reportActionError(new Error('Nama kandidat wajib diisi.')); return; }
        if (!jobId) { reportActionError(new Error('Pilih posisi lowongan terlebih dahulu.')); return; }
        maiAction('/mai-hms/api/hr/applicants', { name, email, job_id: jobId, interview_date: interviewDate })
          .then(applicant => {
            closeOverlays();
            reloadWithToast(`Kandidat ${applicant.name} ditambahkan ke pipeline${applicant.interviewDate ? '; wawancara ' + applicant.interviewDate : ''}.`, 'success');
          })
          .catch(reportActionError);
        return;
      }
      case 'open-notification':
        closeOverlays();
        navigate(el.dataset.route || 'command');
        return;
      case 'mark-notifications-read':
        maiAction('/mai-hms/api/notifications/read', {})
          .then(() => {
            closeOverlays();
            reloadWithToast('Semua notifikasi ditandai sudah dibaca.', 'success');
          })
          .catch(reportActionError);
        return;
      case 'open-profile':
        openModal({ type: 'profile' });
        return;
      case 'save-profile': {
        const name = (document.getElementById('profile-name')?.value || '').trim();
        const email = (document.getElementById('profile-email')?.value || '').trim();
        if (!name) { reportActionError(new Error('Nama profil wajib diisi.')); return; }
        maiAction('/mai-hms/api/profile', { name, email })
          .then(() => {
            closeOverlays();
            reloadWithToast('Profil disimpan.', 'success');
          })
          .catch(reportActionError);
        return;
      }
      case 'open-notification-prefs':
        openModal({ type: 'notification-prefs' });
        return;
      case 'save-notification-prefs':
        maiAction('/mai-hms/api/profile/notifications', {
          email: Boolean(document.getElementById('np-email')?.checked),
          desktop: Boolean(document.getElementById('np-desktop')?.checked),
        }).then(() => {
          closeOverlays();
          reloadWithToast('Preferensi notifikasi disimpan.', 'success');
        }).catch(reportActionError);
        return;
      case 'open-shortcuts':
        openModal({ type: 'shortcuts' });
        return;
      case 'open-help':
        openModal({ type: 'help' });
        return;
      case 'open-move-room': {
        const r = RESERVATIONS.find(x => x.id === el.dataset.id);
        if (r) openModal({ type: 'move-room', id: r.id });
        return;
      }
      case 'submit-move-room': {
        if (!state.modal || state.modal.type !== 'move-room') return;
        const r = RESERVATIONS.find(x => x.id === state.modal.id);
        if (!r || !r.numericId) { reportActionError(new Error('Reservasi belum memiliki ID Odoo.')); return; }
        const select = document.getElementById('mv-room');
        const roomId = Number(select?.value) || null;
        if (!roomId) { reportActionError(new Error('Pilih kamar baru terlebih dahulu.')); return; }
        const option = select.options[select.selectedIndex];
        const upgrade = Boolean(option && option.dataset.roomType && option.dataset.roomType !== r.roomType);
        maiAction(`/mai-hms/api/reservations/${r.numericId}/room`, { room_id: roomId, upgrade })
          .then(result => {
            closeOverlays();
            reloadWithToast(`Reservasi ${r.guest} dipindahkan ke kamar ${result.room}.`, 'success');
          })
          .catch(reportActionError);
        return;
      }
      case 'open-prearrival': {
        const r = RESERVATIONS.find(x => x.id === el.dataset.id);
        if (r) openModal({ type: 'prearrival', id: r.id });
        return;
      }
      case 'save-prearrival': {
        if (!state.modal || state.modal.type !== 'prearrival') return;
        const r = RESERVATIONS.find(x => x.id === state.modal.id);
        if (!r || !r.numericId) { reportActionError(new Error('Reservasi belum memiliki ID Odoo.')); return; }
        maiAction(`/mai-hms/api/reservations/${r.numericId}/prearrival`, {
          special_requests: document.getElementById('pa-requests')?.value || '',
          early_checkin: Boolean(document.getElementById('pa-early')?.checked),
          quiet_room: Boolean(document.getElementById('pa-quiet')?.checked),
        }).then(() => {
          closeOverlays();
          reloadWithToast('Pre-arrival reservasi disimpan.', 'success');
        }).catch(reportActionError);
        return;
      }
      case 'quote-reservation': {
        const result = document.getElementById('nr-quote-result');
        const roomTypeId = Number(document.getElementById('nr-type')?.value) || null;
        const arrival = document.getElementById('nr-in')?.value || null;
        const departure = document.getElementById('nr-out')?.value || null;
        if (!roomTypeId || !arrival || !departure) {
          if (result) result.innerHTML = '<div class="notice danger"><i data-lucide="triangle-alert"></i><div>Pilih tipe kamar dan tanggal terlebih dahulu.</div></div>';
          return;
        }
        maiAction('/mai-hms/api/reservations/quote', { room_type_id: roomTypeId, arrival, departure })
          .then(quote => {
            if (result) result.innerHTML = `<div class="notice success"><i data-lucide="calculator"></i><div><strong style="font-weight:600">Estimasi ${rupiah(quote.total)}</strong> untuk ${quote.nights} malam · tarif ${rupiah(quote.base_rate)}/malam${quote.discount_amount ? ' · diskon ' + rupiah(quote.discount_amount) : ''}.</div></div>`;
          })
          .catch(reportActionError);
        return;
      }
      case 'confirm-reservation': {
        const r = RESERVATIONS.find(x => x.id === el.dataset.id);
        if (!r || !r.numericId) { reportActionError(new Error('Reservasi belum memiliki ID Odoo.')); return; }
        maiAction(`/mai-hms/api/reservations/${r.numericId}/confirm`, {})
          .then(() => reloadWithToast(`${r.guest} dikonfirmasi.`, 'success'))
          .catch(reportActionError);
        return;
      }
      case 'cancel-reservation': {
        const r = RESERVATIONS.find(x => x.id === el.dataset.id);
        if (!r || !r.numericId) { reportActionError(new Error('Reservasi belum memiliki ID Odoo.')); return; }
        maiAction(`/mai-hms/api/reservations/${r.numericId}/cancel`, {})
          .then(() => reloadWithToast(`Reservasi ${r.guest} dibatalkan.`, 'success'))
          .catch(reportActionError);
        return;
      }
      case 'noshow-reservation': {
        const r = RESERVATIONS.find(x => x.id === el.dataset.id);
        if (!r || !r.numericId) { reportActionError(new Error('Reservasi belum memiliki ID Odoo.')); return; }
        maiAction(`/mai-hms/api/reservations/${r.numericId}/noshow`, {})
          .then(() => reloadWithToast(`Reservasi ${r.guest} ditandai no-show.`, 'success'))
          .catch(reportActionError);
        return;
      }
      case 'open-modify-dates': {
        const r = RESERVATIONS.find(x => x.id === el.dataset.id);
        if (r) openModal({ type: 'modify-dates', id: r.id });
        return;
      }
      case 'submit-modify-dates': {
        if (!state.modal || state.modal.type !== 'modify-dates') return;
        const r = RESERVATIONS.find(x => x.id === state.modal.id);
        if (!r || !r.numericId) { reportActionError(new Error('Reservasi belum memiliki ID Odoo.')); return; }
        const arrival = document.getElementById('md-arrival')?.value || null;
        const departure = document.getElementById('md-departure')?.value || null;
        if (!arrival || !departure) { reportActionError(new Error('Tanggal kedatangan dan keberangkatan wajib diisi.')); return; }
        maiAction(`/mai-hms/api/reservations/${r.numericId}/dates`, { arrival, departure })
          .then(() => {
            closeOverlays();
            reloadWithToast(`Tanggal reservasi ${r.guest} diperbarui.`, 'success');
          })
          .catch(reportActionError);
        return;
      }
      case 'open-guest-message': {
        const r = RESERVATIONS.find(x => x.id === el.dataset.id);
        if (r) openModal({ type: 'guest-message', id: r.id });
        return;
      }
      case 'submit-guest-message': {
        const reservationId = Number(document.getElementById('gm-reservation-id')?.value) || null;
        const message = (document.getElementById('gm-message')?.value || '').trim();
        if (!reservationId) { reportActionError(new Error('Reservasi tidak ditemukan.')); return; }
        if (!message) { reportActionError(new Error('Isi pesan wajib diisi.')); return; }
        maiAction(`/mai-hms/api/reservations/${reservationId}/message`, { message })
          .then(result => {
            closeOverlays();
            reloadWithToast(`Pesan untuk ${result.email} disimpan sebagai email keluar.`, 'success');
          })
          .catch(reportActionError);
        return;
      }
      case 'open-reservation-groups':
        maiAction('/mai-hms/api/reservation-groups', {})
          .then(data => openModal({ type: 'reservation-groups', data }))
          .catch(reportActionError);
        return;
      case 'open-reservation-group': {
        const r = RESERVATIONS.find(x => x.id === el.dataset.id);
        if (!r) return;
        maiAction('/mai-hms/api/reservation-groups', {})
          .then(data => openModal({
            type: 'reservation-group',
            data: { reservationId: r.numericId, guest: r.guest, groupId: r.groupId, groups: data.groups || [] },
          }))
          .catch(reportActionError);
        return;
      }
      case 'submit-reservation-group': {
        const reservationId = Number(document.getElementById('rg-reservation-id')?.value) || null;
        const groupId = Number(document.getElementById('rg-group')?.value) || 0;
        const groupName = (document.getElementById('rg-name')?.value || '').trim();
        if (!reservationId) { reportActionError(new Error('Reservasi tidak ditemukan.')); return; }
        maiAction(`/mai-hms/api/reservations/${reservationId}/group`, { group_id: groupName ? 0 : groupId, group_name: groupName })
          .then(result => {
            closeOverlays();
            reloadWithToast(result.groupName ? `Reservasi masuk grup ${result.groupName}.` : 'Reservasi dikeluarkan dari grup.', 'success');
          })
          .catch(reportActionError);
        return;
      }
      case 'open-folio-charge': {
        const r = RESERVATIONS.find(x => x.id === el.dataset.id);
        if (r) openModal({ type: 'folio-charge', id: r.id });
        return;
      }
      case 'submit-folio-charge': {
        if (!state.modal || state.modal.type !== 'folio-charge') return;
        const r = RESERVATIONS.find(x => x.id === state.modal.id);
        if (!r || !r.numericId) { reportActionError(new Error('Reservasi belum memiliki ID Odoo.')); return; }
        const productId = Number(document.getElementById('fc-product')?.value) || null;
        const description = (document.getElementById('fc-description')?.value || '').trim();
        const amount = Number(document.getElementById('fc-amount')?.value || 0);
        if (!productId) { reportActionError(new Error('Pilih produk layanan terlebih dahulu.')); return; }
        if (!Number.isFinite(amount) || amount <= 0) { reportActionError(new Error('Jumlah tagihan harus lebih dari nol.')); return; }
        maiAction(`/mai-hms/api/reservations/${r.numericId}/folio/charges`, { product_id: productId, description, amount })
          .then(result => {
            closeOverlays();
            reloadWithToast(`Tagihan ${result.description} (${rupiah(result.amount)}) diposting ke folio.`, 'success');
          })
          .catch(reportActionError);
        return;
      }
      case 'open-room-block': {
        openModal({ type: 'room-block', roomId: el.dataset.roomId, roomNumber: el.dataset.roomNumber || '' });
        return;
      }
      case 'submit-room-block': {
        const roomId = Number(document.getElementById('rb-room-id')?.value) || null;
        const dateFrom = document.getElementById('rb-from')?.value || null;
        const dateTo = document.getElementById('rb-to')?.value || null;
        const blockType = document.getElementById('rb-type')?.value || 'block';
        const reason = (document.getElementById('rb-reason')?.value || '').trim();
        if (!roomId) { reportActionError(new Error('Kamar tidak ditemukan.')); return; }
        if (!dateFrom || !dateTo) { reportActionError(new Error('Tanggal blokir wajib diisi.')); return; }
        maiAction(`/mai-hms/api/rooms/${roomId}/blocks`, { date_from: dateFrom, date_to: dateTo, block_type: blockType, reason })
          .then(result => {
            closeOverlays();
            reloadWithToast(`Kamar ${result.room} diblokir ${result.dateFrom}–${result.dateTo}.`, 'success');
          })
          .catch(reportActionError);
        return;
      }
      case 'open-refund': {
        const r = RESERVATIONS.find(x => x.id === el.dataset.id);
        if (r) openModal({ type: 'refund', id: r.id });
        return;
      }
      case 'submit-refund': {
        if (!state.modal || state.modal.type !== 'refund') return;
        const r = RESERVATIONS.find(x => x.id === state.modal.id);
        if (!r || !r.numericId) { reportActionError(new Error('Reservasi belum memiliki ID Odoo.')); return; }
        const amount = Number(document.getElementById('refund-amount')?.value || 0);
        const memo = (document.getElementById('refund-memo')?.value || '').trim();
        if (!Number.isFinite(amount) || amount <= 0) { reportActionError(new Error('Jumlah refund harus lebih dari nol.')); return; }
        if (amount > (r.paid || 0)) { reportActionError(new Error('Jumlah refund melebihi pembayaran.')); return; }
        maiAction(`/mai-hms/api/reservations/${r.numericId}/refund`, { amount, memo })
          .then(result => {
            closeOverlays();
            reloadWithToast(`Refund ${rupiah(result.amount)} untuk ${r.guest} diproses.`, 'success');
          })
          .catch(reportActionError);
        return;
      }
      case 'new-employee':
        openModal({ type: 'new-employee' });
        return;
      case 'create-employee': {
        const name = (document.getElementById('emp-name')?.value || '').trim();
        const department = document.getElementById('emp-dept')?.value || '';
        const role = (document.getElementById('emp-role')?.value || '').trim();
        if (!name) { reportActionError(new Error('Nama karyawan wajib diisi.')); return; }
        maiAction('/mai-hms/api/hr/employees', { name, department, role })
          .then(employee => {
            closeOverlays();
            reloadWithToast(`Karyawan ${employee.name} ditambahkan ke HR base.`, 'success');
          })
          .catch(reportActionError);
        return;
      }
      case 'open-hr-payroll':
        maiAction('/mai-hms/api/hr/payroll', {})
          .then(data => openModal({ type: 'hr-payroll', data }))
          .catch(reportActionError);
        return;
      case 'generate-hr-payroll':
        maiAction('/mai-hms/api/hr/payroll/generate', {})
          .then(data => openModal({ type: 'hr-payroll', data }))
          .catch(reportActionError);
        return;
      case 'confirm-hr-payroll':
        maiAction('/mai-hms/api/hr/payroll/confirm', {})
          .then(() => {
            closeOverlays();
            reloadWithToast('Batch penggajian dikonfirmasi dan jurnal base diposting.', 'success');
          })
          .catch(reportActionError);
        return;
      case 'pay-hr-payroll':
        maiAction('/mai-hms/api/hr/payroll/pay', {})
          .then(() => {
            closeOverlays();
            reloadWithToast('Pembayaran gaji base diposting.', 'success');
          })
          .catch(reportActionError);
        return;
      case 'open-hr-roster':
        maiAction('/mai-hms/api/hr/roster', {})
          .then(data => openModal({ type: 'hr-roster', data }))
          .catch(reportActionError);
        return;
      case 'rotate-hr-roster':
        maiAction('/mai-hms/api/hr/roster/rotate', {})
          .then(result => {
            closeOverlays();
            reloadWithToast(`Roster ${result.date} dirotasi untuk ${result.rotated} karyawan.`, 'success');
          })
          .catch(reportActionError);
        return;
      case 'open-hr-attendance':
        maiAction('/mai-hms/api/hr/attendance', {})
          .then(data => openModal({ type: 'hr-attendance', data }))
          .catch(reportActionError);
        return;
      case 'open-hr-leaves':
        maiAction('/mai-hms/api/hr/leaves', {})
          .then(data => openModal({ type: 'hr-leaves', data }))
          .catch(reportActionError);
        return;
      case 'open-stock-ledger':
        maiAction('/mai-hms/api/inventory/stock-ledger', {})
          .then(data => openModal({ type: 'stock-ledger', data }))
          .catch(reportActionError);
        return;
      case 'reorder-all':
        maiAction('/mai-hms/api/inventory/reorder-all', {})
          .then(result => {
            const created = result.created || [];
            if (!created.length) {
              toast('Tidak ada item yang perlu dipesan ulang.', 'info');
            } else {
              reloadWithToast(`${created.length} draf PO dibuat untuk item stok rendah.`, 'success');
            }
          })
          .catch(reportActionError);
        return;
      case 'confirm-purchase-order': {
        const orderId = Number(el.dataset.orderId) || null;
        if (!orderId) { reportActionError(new Error('PO tidak ditemukan.')); return; }
        maiAction(`/mai-hms/api/inventory/purchase-orders/${orderId}/confirm`, {})
          .then(result => reloadWithToast(`PO ${result.name} dikonfirmasi (${result.picking_count} penerimaan).`, 'success'))
          .catch(reportActionError);
        return;
      }
      case 'open-stock-opname':
        openModal({ type: 'stock-opname' });
        return;
      case 'create-stock-opname': {
        const counts = STOCK_ITEMS.map(item => {
          const input = document.getElementById(`so-item-${item.id}`);
          return { item_id: item.id, quantity: Number(input ? input.value : item.n) };
        });
        if (counts.some(row => !Number.isFinite(row.quantity) || row.quantity < 0)) {
          reportActionError(new Error('Jumlah hitung fisik tidak valid.'));
          return;
        }
        maiAction('/mai-hms/api/inventory/stock-opname', { counts })
          .then(() => {
            closeOverlays();
            reloadWithToast('Stock opname disimpan; stok base diperbarui.', 'success');
          })
          .catch(reportActionError);
        return;
      }
      case 'create-finance-invoice': {
        const partnerId = Number(document.getElementById('fi-partner')?.value) || null;
        const amount = Number(document.getElementById('fi-amount')?.value);
        if (!partnerId) { reportActionError(new Error('Pilih pelanggan terlebih dahulu.')); return; }
        if (!Number.isFinite(amount) || amount <= 0) { reportActionError(new Error('Jumlah faktur harus lebih dari nol.')); return; }
        maiAction('/mai-hms/api/finance/invoices', {
          partner_id: partnerId,
          amount,
          description: (document.getElementById('fi-desc')?.value || '').trim(),
          invoice_date: document.getElementById('fi-date')?.value || null,
          due_date: document.getElementById('fi-due')?.value || null,
        }).then(inv => {
          closeOverlays();
          reloadWithToast(`Faktur ${inv.name} diposting — total ${rupiah(inv.amount_total)}.`, 'success');
        }).catch(reportActionError);
        return;
      }
      case 'create-finance-bill': {
        const partnerId = Number(document.getElementById('bi-partner')?.value) || null;
        const amount = Number(document.getElementById('bi-amount')?.value);
        if (!partnerId) { reportActionError(new Error('Pilih pemasok terlebih dahulu.')); return; }
        if (!Number.isFinite(amount) || amount <= 0) { reportActionError(new Error('Jumlah tagihan harus lebih dari nol.')); return; }
        maiAction('/mai-hms/api/finance/bills', {
          partner_id: partnerId,
          amount,
          description: (document.getElementById('bi-desc')?.value || '').trim(),
          invoice_date: document.getElementById('bi-date')?.value || null,
          due_date: document.getElementById('bi-due')?.value || null,
        }).then(bill => {
          closeOverlays();
          reloadWithToast(`Tagihan ${bill.name} diposting — total ${rupiah(bill.amount_total)}.`, 'success');
        }).catch(reportActionError);
        return;
      }
      case 'create-invoice': {
        const r = RESERVATIONS.find(x => x.id === id);
        if (!r) return;
        if (!r.numericId) { reportActionError(new Error('Reservasi belum memiliki ID Odoo.')); return; }
        maiAction(`/mai-hms/api/reservations/${r.numericId}/invoice`, {})
          .then(invoice => {
            closeOverlays();
            toast(`Faktur ${invoice.name} siap — total ${rupiah(invoice.amount_total)}, sisa ${rupiah(invoice.amount_residual)}.`, 'success');
          })
          .catch(reportActionError);
        return;
      }
      case 'print-room-board':
        window.location.href = '/mai-hms/api/frontdesk/room-board.pdf';
        toast('Papan kamar diunduh sebagai PDF.', 'success');
        return;
      case 'open-ticket-stay': {
        const reservationId = Number(el.dataset.reservationId) || null;
        const reservation = RESERVATIONS.find(x => x.numericId === reservationId);
        if (reservation) openDrawer('reservation', reservation.id);
        else reportActionError(new Error('Reservasi tamu tidak ditemukan.'));
        return;
      }
      case 'open-folio': {
        const r = RESERVATIONS.find(x => x.id === id);
        if (!r) return;
        if (!r.numericId) { reportActionError(new Error('Reservasi belum memiliki ID Odoo.')); return; }
        maiAction(`/mai-hms/api/reservations/${r.numericId}/folio`, {})
          .then(data => openModal({ type: 'folio', id: r.id, data }))
          .catch(reportActionError);
        return;
      }
      case 'open-payment': {
        const r = RESERVATIONS.find(x => x.id === id);
        if (r) openModal({ type: 'payment', id: r.id });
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
      case 'complete-payment': {
        if (!state.modal || state.modal.type !== 'payment') return;
        const r = RESERVATIONS.find(x => x.id === state.modal.id);
        if (!r) return;
        if (!r.numericId) { reportActionError(new Error('Reservasi belum memiliki ID Odoo.')); return; }
        const amount = Number(document.getElementById('payment-amount')?.value);
        const methodId = Number(document.getElementById('payment-method')?.value) || null;
        if (!Number.isFinite(amount) || amount <= 0) { reportActionError(new Error('Nominal pembayaran harus lebih dari nol.')); return; }
        if (amount > r.balance) { reportActionError(new Error('Nominal melebihi saldo reservasi.')); return; }
        if (!methodId) { reportActionError(new Error('Metode pembayaran belum tersedia.')); return; }
        const memo = (document.getElementById('payment-memo')?.value || '').trim();
        maiAction(`/mai-hms/api/reservations/${r.numericId}/payments`, {
          amount,
          payment_method_line_id: methodId,
          memo,
        }).then(() => {
          closeOverlays();
          reloadWithToast(`Pembayaran ${rupiah(amount)} tercatat untuk ${r.guest}.`, 'success');
        }).catch(reportActionError);
        return;
      }
      case 'complete-checkout': {
        if (!state.modal || state.modal.type !== 'checkout') return;
        const r = RESERVATIONS.find(x => x.id === state.modal.id);
        if (!r) return;
        if (!r.numericId) { reportActionError(new Error('Reservasi belum memiliki ID Odoo.')); return; }
        const methodId = Number(document.getElementById('checkout-method')?.value) || null;
        maiAction(`/mai-hms/api/reservations/${r.numericId}/checkout`, { payment_method_line_id: methodId })
          .then(() => {
            closeOverlays();
            reloadWithToast(`${r.guest} sudah check-out. Pembayaran base tercatat dan kamar dilepas.`, 'success');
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
      case 'hk-backward': {
        if (!id) return;
        maiAction(`/mai-hms/api/housekeeping-tasks/${id}/backward`)
          .then(result => {
            reloadWithToast(`Tugas kamar ${result.room} dikembalikan ke ${result.stateLabel}.`, 'success');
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
      case 'open-ticket': {
        if (!id) return;
        state.selectedTicket = id;
        if (state.route === 'helpdesk') {
          refreshView();
        } else {
          window.location.hash = '#/helpdesk';
        }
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
      case 'ticket-escalate':
        if (!id) return;
        maiAction(`/mai-hms/api/tickets/${id}/escalate`, {})
          .then(result => reloadWithToast(result.assignee ? `Tiket dieskalasi ke ${result.assignee}.` : 'Tiket dieskalasi.', 'success'))
          .catch(reportActionError);
        return;
      case 'open-ticket-sla':
        openModal({ type: 'ticket-sla' });
        return;
      case 'open-ticket-quick-replies':
        openModal({ type: 'ticket-quick-replies' });
        return;
      case 'apply-quick-reply': {
        const index = Number(el.dataset.replyIndex);
        const reply = (BOOT.ticketQuickReplies || [])[index];
        const area = document.getElementById('ticket-reply');
        if (reply && area) area.value = reply.text;
        closeOverlays();
        renderOverlays();
        if (area) area.focus();
        return;
      }
      case 'toggle-ticket-internal':
        state.ticketInternal = !state.ticketInternal;
        refreshView();
        return;
      case 'ticket-attach': {
        const input = document.getElementById('ticket-attachment-file');
        if (input) input.click();
        return;
      }
      case 'open-ticket-csat': {
        if (!id) return;
        openModal({ type: 'ticket-csat', ticketId: Number(id) });
        return;
      }
      case 'submit-ticket-csat': {
        const ticketId = Number(document.getElementById('csat-ticket-id')?.value) || null;
        const rating = Number(document.getElementById('csat-rating')?.value) || 0;
        const comment = (document.getElementById('csat-comment')?.value || '').trim();
        if (!ticketId) { reportActionError(new Error('Tiket tidak ditemukan.')); return; }
        maiAction(`/mai-hms/api/tickets/${ticketId}/csat`, { rating, comment })
          .then(() => {
            closeOverlays();
            reloadWithToast('Kepuasan tamu disimpan.', 'success');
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
      case 'open-contact': {
        const payload = { partner_id: el.dataset.contactId || null, name: el.dataset.contactName || '' };
        maiAction('/mai-hms/api/contacts/detail', payload)
          .then(data => openModal({ type: 'contact-detail', data }))
          .catch(reportActionError);
        return;
      }
      case 'open-product': {
        const payload = { product_id: el.dataset.productId || null, name: el.dataset.productName || '' };
        maiAction('/mai-hms/api/products/detail', payload)
          .then(data => openModal({ type: 'product-detail', data }))
          .catch(reportActionError);
        return;
      }
      case 'open-report':
        openModal({ type: 'report-detail', name: el.dataset.report || '' });
        return;
      case 'open-consolidated-report':
        maiAction('/mai-hms/api/reports/consolidated', {})
          .then(result => openModal({ type: 'consolidated-report', data: result }))
          .catch(reportActionError);
        return;
      case 'open-bank-feed':
        openModal({ type: 'bank-feed' });
        return;
      case 'submit-bank-feed': {
        const journalId = Number(document.getElementById('bank-feed-journal')?.value) || null;
        const csvText = (document.getElementById('bank-feed-csv')?.value || '').trim();
        if (!csvText) { reportActionError(new Error('Tempel CSV mutasi bank terlebih dahulu.')); return; }
        maiAction('/mai-hms/api/finance/bank-feed/import', { journal_id: journalId, csv_text: csvText })
          .then(result => {
            closeOverlays();
            reloadWithToast(`${result.imported} mutasi diimpor · ${result.matched} cocok.`, 'success');
          })
          .catch(reportActionError);
        return;
      }
      case 'open-report-schedule':
        openModal({ type: 'report-schedule' });
        return;
      case 'submit-report-schedule': {
        const reportName = document.getElementById('rs-report')?.value || '';
        const frequency = document.getElementById('rs-frequency')?.value || 'weekly';
        const note = (document.getElementById('rs-note')?.value || '').trim();
        if (!reportName) { reportActionError(new Error('Pilih laporan terlebih dahulu.')); return; }
        maiAction('/mai-hms/api/reports/schedule', { report_name: reportName, frequency, note })
          .then(result => {
            closeOverlays();
            reloadWithToast(`Laporan ${result.name} dijadwalkan hingga ${result.date}.`, 'success');
          })
          .catch(reportActionError);
        return;
      }
      case 'open-report-comment':
        openModal({ type: 'report-comment' });
        return;
      case 'submit-report-comment': {
        const reportName = document.getElementById('rc-report')?.value || '';
        const comment = (document.getElementById('rc-comment')?.value || '').trim();
        if (!comment) { reportActionError(new Error('Komentar wajib diisi.')); return; }
        maiAction('/mai-hms/api/reports/comment', { report_name: reportName, comment })
          .then(result => {
            closeOverlays();
            reloadWithToast(`Komentar untuk ${result.name} disimpan.`, 'success');
          })
          .catch(reportActionError);
        return;
      }
      case 'open-report-filter':
        openModal({ type: 'report-filter' });
        return;
      case 'open-properties':
        maiAction('/mai-hms/api/properties', {})
          .then(data => openModal({ type: 'properties', data }))
          .catch(reportActionError);
        return;
      case 'select-property': {
        const propertyId = Number(el.dataset.propertyId || 0);
        if (!propertyId) return;
        maiAction('/mai-hms/api/properties/select', { property_id: propertyId })
          .then(result => {
            closeOverlays();
            reloadWithToast(`Properti aktif: ${result.name}.`, 'success');
          })
          .catch(reportActionError);
        return;
      }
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

  document.addEventListener('keydown', event => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    const link = event.target.closest('.link-name[data-action]');
    if (!link) return;
    event.preventDefault();
    link.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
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
    } else if (target.id === 'po-item') {
      const item = STOCK_ITEMS.find(row => row.id === Number(target.value));
      const price = document.getElementById('po-price');
      if (item && price) price.value = item.unitCost || 0;
    } else if (target.id === 'fc-product') {
      const option = target.options[target.selectedIndex];
      const price = document.getElementById('fc-amount');
      const description = document.getElementById('fc-description');
      if (option && price) price.value = option.dataset.price || 0;
      if (option && description) description.value = option.textContent || '';
    } else if (target.id === 'ticket-attachment-file') {
      const file = target.files && target.files[0];
      const ticketId = Number(target.dataset.ticketId) || null;
      if (!file || !ticketId) return;
      if (file.size > 10 * 1024 * 1024) {
        toast('Ukuran lampiran maksimal 10 MB.', 'error');
        target.value = '';
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        maiAction(`/mai-hms/api/tickets/${ticketId}/attachments`, {
          name: file.name,
          data: String(reader.result || ''),
          mimetype: file.type || 'application/octet-stream',
        })
          .then(() => {
            target.value = '';
            reloadWithToast('Lampiran ditambahkan ke tiket.', 'success');
          })
          .catch(error => {
            target.value = '';
            reportActionError(error);
          });
      };
      reader.readAsDataURL(file);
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
    } else if (target.id === 'report-filter-input') {
      const query = target.value.trim().toLowerCase();
      document.querySelectorAll('[data-report-item]').forEach(item => {
        item.style.display = !query || (item.dataset.search || '').includes(query) ? '' : 'none';
      });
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
