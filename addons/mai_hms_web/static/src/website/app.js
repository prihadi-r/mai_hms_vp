(() => {
  'use strict';

  const ROOMS = {
    deluxe: {
      name: 'Deluxe King',
      desc: '44 m² · Pemandangan taman · Kasur king · Bak mandi berendam',
      price: 2450000,
      img: 'room-king',
      tag: 'Favorit tamu',
      perks: [
        { label: 'Kasur king', icon: 'bed-double' },
        { label: 'Sarapan untuk dua', icon: 'coffee' },
        { label: 'Pembatalan gratis', icon: 'calendar-check' }
      ],
      max: '2 dewasa'
    },
    garden: {
      name: 'Garden Suite',
      desc: '62 m² · Taman pribadi · Ruang tamu · Pancuran luar ruang',
      price: 2600000,
      img: 'room-suite',
      tag: 'Sudut tenang',
      perks: [
        { label: 'Taman pribadi', icon: 'trees' },
        { label: 'Sarapan untuk dua', icon: 'coffee' },
        { label: 'Pembatalan gratis', icon: 'calendar-check' }
      ],
      max: '2 dewasa'
    },
    ocean: {
      name: 'Ocean Suite',
      desc: '78 m² · Pemandangan laut · Balkon · Ruang santai · Untuk 2 dewasa + 2 anak',
      price: 3100000,
      img: 'resort-pool',
      tag: 'Pemandangan laut',
      perks: [
        { label: 'Pemandangan laut', icon: 'waves' },
        { label: 'Sarapan untuk dua', icon: 'coffee' },
        { label: 'Pembatalan gratis', icon: 'calendar-check' }
      ],
      max: '2 dewasa + 2 anak'
    }
  };
  const NIGHTS = 3;
  const state = { step: 1, room: null, guestName: 'Sofia Lindqvist', guestEmail: 'sofia.lindqvist@example.com', payment: 'Bayar di resor' };

  function createIcons() { if (window.lucide) window.lucide.createIcons(); }
  function money(n) { return 'Rp ' + new Intl.NumberFormat('id-ID').format(Math.round(n)); }
  function nightsSubtotal(r) { return r.price * NIGHTS; }
  function memberDiscount(r) { return Math.round(nightsSubtotal(r) * 0.1); }
  function total(r) { return nightsSubtotal(r) - memberDiscount(r); }

  const nav = document.getElementById('site-nav');
  const overlay = document.getElementById('booking-overlay');
  const stepsEl = document.getElementById('booking-steps');
  const bodyEl = document.getElementById('booking-body');

  function onScroll() { nav.classList.toggle('scrolled', window.scrollY > 36); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  function setStep(step) {
    state.step = step;
    stepsEl.innerHTML = [
      { n: 1, label: 'Pilih kamar' },
      { n: 2, label: 'Detail tamu' },
      { n: 3, label: 'Terkonfirmasi' }
    ].map((s, i) => {
      const cls = s.n < step ? 'done' : s.n === step ? 'active' : '';
      const n = s.n < step ? '<i data-lucide="check" style="width:10px;height:10px"></i>' : s.n;
      return `<span class="bstep ${cls}"><span class="n">${n}</span>${s.label}</span>${i < 2 ? '<span class="line"></span>' : ''}`;
    }).join('');
    createIcons();
  }

  function dateChips() {
    return `<div class="book-date-chips">
      <span class="book-chip"><i data-lucide="calendar-days"></i>18–21 Des 2026</span>
      <span class="book-chip"><i data-lucide="moon"></i>3 malam</span>
      <span class="book-chip"><i data-lucide="users"></i>2 dewasa · 1 kamar</span>
    </div>`;
  }

  function summary(roomId, ctaLabel = 'Lanjut ke detail tamu', ctaAction = 'booking-continue') {
    const r = roomId ? ROOMS[roomId] : null;
    if (!r) {
      return `<aside class="book-summary">
        <div class="s-eyebrow">Penginapan Anda</div>
        <h3>Sagara Nusantara</h3>
        <div class="hotel-sub">Seminyak, Bali · 120 kamar</div>
        <div class="selected-note">Pilih kamar untuk melihat tarif anggota dan total Anda untuk 18–21 Desember.</div>
        <div class="book-price-lines">
          <div class="book-price-line"><span>Tanggal</span><strong>18–21 Des 2026</strong></div>
          <div class="book-price-line"><span>Tamu</span><strong>2 dewasa</strong></div>
          <div class="book-price-line"><span>Kamar</span><strong>Belum dipilih</strong></div>
        </div>
        <div class="secure-note"><i data-lucide="shield-check"></i><span>Jaminan tarif terbaik. Pembayaran baru diproses setelah Anda mengonfirmasi.</span></div>
      </aside>`;
    }
    return `<aside class="book-summary">
      <div class="s-eyebrow">Penginapan Anda</div>
      <h3>Sagara Nusantara</h3>
      <div class="hotel-sub">Seminyak, Bali · 120 kamar</div>
      <div class="room-thumb" style="background-image:url('/mai_hms_web/static/src/website/photos/${r.img}.jpg')"><span>${r.name} · ${r.max}</span></div>
      <div class="book-price-lines">
        <div class="book-price-line"><span>${r.name} × ${NIGHTS} malam</span><strong>${money(nightsSubtotal(r))}</strong></div>
        <div class="book-price-line discount"><span>Tarif anggota Ocean Circle −10%</span><strong>−${money(memberDiscount(r))}</strong></div>
        <div class="book-price-line"><span>Sarapan dan pajak</span><strong>Termasuk</strong></div>
        <div class="book-price-line total"><span>Total</span><strong>${money(total(r))}</strong></div>
      </div>
      <div class="secure-note"><i data-lucide="shield-check"></i><span>Pembatalan gratis hingga 16 Des. Tarif terbaik dijamin saat Anda memesan langsung.</span></div>
      <div class="book-actions" style="flex-direction:column;align-items:stretch;gap:8px">
        <button class="btn btn-dark block" type="button" data-action="${ctaAction}">${ctaLabel} <i data-lucide="arrow-right"></i></button>
        ${state.step > 1 ? '<button class="back-link" type="button" data-action="booking-back" style="justify-content:center"><i data-lucide="chevron-left"></i>Kembali ke kamar</button>' : ''}
      </div>
    </aside>`;
  }

  function stepChooseRoom() {
    bodyEl.innerHTML = `<div class="book-layout">
      <div class="book-main">
        <h2>Pilih kamar Anda.</h2>
        <div class="sub">Tempat yang tenang untuk singgah pada 18–21 Desember. Setiap tarif sudah termasuk sarapan, pajak, dan layanan.</div>
        ${dateChips()}
        <div class="book-rooms">
          ${Object.entries(ROOMS).map(([id, r]) => {
            const selected = state.room === id;
            return `<article class="book-room ${selected ? 'selected' : ''}">
              <div class="book-room-photo" style="background-image:url('/mai_hms_web/static/src/website/photos/${r.img}.jpg')"><span class="tag">${r.tag}</span></div>
              <div class="book-room-body">
                <div class="row">
                  <div><h3>${r.name}</h3><div class="desc">${r.desc}</div></div>
                  <div class="price"><small>per malam</small><strong>${money(r.price)}</strong><span>${r.max}</span></div>
                </div>
                <div class="perks">${r.perks.map(p => `<span class="perk"><i data-lucide="${p.icon}"></i>${p.label}</span>`).join('')}</div>
                <div class="select-row"><span>${selected ? 'Dipilih — tarif anggota berlaku' : 'Tersisa beberapa kamar untuk tanggal ini'}</span><button class="pick" type="button" data-action="select-room" data-room="${id}">${selected ? 'Dipilih' : 'Pilih'} <i data-lucide="${selected ? 'check' : 'plus'}"></i></button></div>
              </div>
            </article>`;
          }).join('')}
        </div>
      </div>
      ${summary(state.room)}
    </div>`;
  }

  function stepGuestDetails() {
    const r = ROOMS[state.room] || ROOMS.deluxe;
    bodyEl.innerHTML = `<div class="book-layout">
      <div class="book-main">
        <h2>Tinggal selangkah lagi.</h2>
        <div class="sub">Kamar ini akan kami tahan selama 30 menit sembari Anda melengkapi detail. ${r.name} · 3 malam.</div>
        ${dateChips()}
        <div class="book-form">
          <div class="book-field"><label for="b-first">Nama depan</label><input id="b-first" value="Sofia" autocomplete="given-name"></div>
          <div class="book-field"><label for="b-last">Nama belakang</label><input id="b-last" value="Lindqvist" autocomplete="family-name"></div>
          <div class="book-field"><label for="b-email">Email</label><input id="b-email" type="email" value="sofia.lindqvist@example.com" autocomplete="email"></div>
          <div class="book-field"><label for="b-phone">Nomor telepon</label><input id="b-phone" value="+46 70 123 4567" autocomplete="tel"></div>
          <div class="book-field"><label for="b-arrival">Perkiraan kedatangan</label><select id="b-arrival"><option>14.00</option><option selected>15.00</option><option>16.30</option><option>Setelah pukul 18.00</option></select></div>
          <div class="book-field"><label for="b-payment">Pembayaran</label><select id="b-payment"><option selected>Bayar di resor</option><option>Bayar sekarang dengan kartu · aman</option></select></div>
          <div class="book-field full"><label for="b-requests">Ada yang perlu kami ketahui?</label><textarea id="b-requests" placeholder="Kamar yang tenang, perayaan, kedatangan larut malam…">Kamar tenang yang jauh dari kolam, jika memungkinkan.</textarea><span class="hint">Kami akan berusaha sebaik mungkin memenuhi setiap permintaan. Konfirmasi dikirim dalam beberapa menit.</span></div>
        </div>
        <label class="book-terms"><input type="checkbox" id="b-terms" checked> Saya menyetujui ketentuan pemesanan dan kebijakan privasi, serta bersedia menerima konfirmasi dan informasi kedatangan melalui email.</label>
        <div class="book-pay-note"><i data-lucide="lock"></i><span>Pembayaran diproses di halaman aman penyedia pembayaran. Sagara tidak pernah menyimpan detail kartu Anda. Tidak ada pembayaran yang diproses saat Anda memilih “Bayar di resor”.</span></div>
      </div>
      ${summary(state.room, 'Konfirmasi reservasi', 'booking-confirm')}
    </div>`;
  }

  function stepDone() {
    const r = ROOMS[state.room] || ROOMS.deluxe;
    const ref = 'SG-' + Math.floor(100000 + Math.random() * 899999);
    bodyEl.innerHTML = `<div class="book-done">
      <div class="check"><i data-lucide="check"></i></div>
      <h2>Pemesanan Anda<br>berhasil, ${state.guestName.split(' ')[0]}.</h2>
      <p>Kami telah mengirimkan konfirmasi ke <strong>${state.guestEmail}</strong>. Kamar Anda akan siap mulai pukul 14.00 pada Jumat, 18 Desember 2026. Kami tak sabar menyambut Anda di Seminyak.</p>
      <span class="book-ref"><i data-lucide="ticket"></i>${ref}</span>
      <div class="done-card">
        <div class="thumb" style="background-image:url('/mai_hms_web/static/src/website/photos/${r.img}.jpg')"></div>
        <div class="meta"><strong>${r.name}</strong><span>18–21 Des 2026 · 3 malam · 2 dewasa<br>Termasuk sarapan · Tarif Ocean Circle</span></div>
        <div class="amount">${money(total(r))}</div>
      </div>
      <button class="btn btn-dark" type="button" data-action="close-booking">Kembali ke situs web <i data-lucide="arrow-right"></i></button>
    </div>`;
  }

  function renderBooking() {
    setStep(state.step);
    if (state.step === 2) stepGuestDetails();
    else if (state.step === 3) stepDone();
    else stepChooseRoom();
    createIcons();
    bodyEl.scrollTop = 0;
  }

  function openBooking(roomId = null) {
    if (roomId && ROOMS[roomId]) state.room = roomId;
    state.step = 1;
    overlay.hidden = false;
    document.body.classList.add('no-scroll');
    renderBooking();
  }
  function closeBooking() {
    overlay.hidden = true;
    document.body.classList.remove('no-scroll');
  }

  function clearFieldValidity(field) {
    if (!field || typeof field.setCustomValidity !== 'function') return;
    field.setCustomValidity('');
    field.removeAttribute('aria-invalid');
  }

  function showFieldMessage(field, message) {
    if (!field) return;
    field.setCustomValidity(message);
    field.setAttribute('aria-invalid', 'true');
    if (typeof field.reportValidity === 'function') field.reportValidity();
    field.focus();
  }

  document.addEventListener('click', event => {
    const el = event.target.closest('[data-action]');
    if (!el) return;
    const action = el.dataset.action;
    if (action === 'open-booking') {
      openBooking(el.dataset.room || null);
    } else if (action === 'close-booking') {
      closeBooking();
    } else if (action === 'select-room') {
      state.room = el.dataset.room;
      renderBooking();
    } else if (action === 'booking-continue') {
      if (!state.room) { state.step = 1; renderBooking(); return; }
      state.step = 2;
      renderBooking();
    } else if (action === 'booking-back') {
      state.step = Math.max(1, state.step - 1);
      renderBooking();
    } else if (action === 'booking-confirm') {
      const firstField = document.getElementById('b-first');
      const lastField = document.getElementById('b-last');
      const emailField = document.getElementById('b-email');
      const terms = document.getElementById('b-terms');
      const first = (firstField?.value || '').trim();
      const last = (lastField?.value || '').trim();
      const email = (emailField?.value || '').trim();
      [firstField, lastField, emailField, terms].forEach(clearFieldValidity);
      if (!first || !last || !email) {
        if (!first) showFieldMessage(firstField, 'Mohon isi nama depan Anda.');
        else if (!last) showFieldMessage(lastField, 'Mohon isi nama belakang Anda.');
        else showFieldMessage(emailField, 'Mohon isi alamat email Anda.');
        return;
      }
      if (terms && !terms.checked) {
        showFieldMessage(terms, 'Mohon setujui ketentuan pemesanan dan kebijakan privasi untuk melanjutkan.');
        return;
      }
      state.guestName = (first + ' ' + last).trim() || 'Sofia Lindqvist';
      state.guestEmail = email || 'sofia.lindqvist@example.com';
      state.step = 3;
      renderBooking();
    }
  });

  bodyEl.addEventListener('input', event => {
    const el = event.target;
    if (el && el.matches('input, textarea, select')) clearFieldValidity(el);
  });

  bodyEl.addEventListener('change', event => {
    const el = event.target;
    if (el && el.matches('input, textarea, select')) clearFieldValidity(el);
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !overlay.hidden) closeBooking();
  });

  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', event => {
      const id = link.getAttribute('href').slice(1);
      const target = document.getElementById(id);
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  createIcons();
})();
