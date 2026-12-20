(() => {
  'use strict';

  const ROOM_META = {
    'Deluxe King': {
      img: 'room-king', tag: 'Favorit tamu',
      perks: [{ label: 'Kasur king', icon: 'bed-double' }, { label: 'Sarapan untuk dua', icon: 'coffee' }, { label: 'Pembatalan gratis', icon: 'calendar-check' }],
      max: '2 dewasa'
    },
    'Deluxe Twin': {
      img: 'room-king', tag: 'Ideal untuk dua',
      perks: [{ label: 'Dua kasur', icon: 'bed-double' }, { label: 'Sarapan untuk dua', icon: 'coffee' }, { label: 'Pembatalan gratis', icon: 'calendar-check' }],
      max: '2 dewasa'
    },
    'Garden Suite': {
      img: 'room-suite', tag: 'Sudut tenang',
      perks: [{ label: 'Taman pribadi', icon: 'trees' }, { label: 'Sarapan untuk dua', icon: 'coffee' }, { label: 'Pembatalan gratis', icon: 'calendar-check' }],
      max: '2 dewasa'
    },
    'Ocean Suite': {
      img: 'resort-pool', tag: 'Pemandangan laut',
      perks: [{ label: 'Pemandangan laut', icon: 'waves' }, { label: 'Sarapan untuk dua', icon: 'coffee' }, { label: 'Pembatalan gratis', icon: 'calendar-check' }],
      max: '2 dewasa + 2 anak'
    },
    'Pool Villa': {
      img: 'resort-pool', tag: 'Vila kolam',
      perks: [{ label: 'Kolam pribadi', icon: 'waves' }, { label: 'Sarapan untuk dua', icon: 'coffee' }, { label: 'Pembatalan gratis', icon: 'calendar-check' }],
      max: '2 dewasa + 2 anak'
    }
  };
  const LEGACY_ROOM_NAMES = { deluxe: 'Deluxe King', garden: 'Garden Suite', ocean: 'Ocean Suite' };
  const DEFAULT_META = { img: 'room-king', tag: 'Kamar', perks: [{ label: 'Sarapan untuk dua', icon: 'coffee' }], max: '2 dewasa' };

  const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  function addDays(date, days) { const copy = new Date(date); copy.setDate(copy.getDate() + days); return copy; }
  function isoDate(date) { const y = date.getFullYear(); const m = String(date.getMonth() + 1).padStart(2, '0'); const d = String(date.getDate()).padStart(2, '0'); return y + '-' + m + '-' + d; }
  function parseDate(value) { const parts = String(value || '').split('-').map(Number); return new Date(parts[0], (parts[1] || 1) - 1, parts[2] || 1); }
  function dateLabel(value) { const date = parseDate(value); return date.getDate() + ' ' + MONTHS[date.getMonth()] + ' ' + date.getFullYear(); }
  function rangeLabel(arrival, departure) {
    const a = parseDate(arrival); const b = parseDate(departure);
    if (a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth()) {
      return a.getDate() + '–' + b.getDate() + ' ' + MONTHS[a.getMonth()] + ' ' + a.getFullYear();
    }
    return dateLabel(arrival) + '–' + dateLabel(departure);
  }
  function nightsBetween(arrival, departure) { return Math.max(1, Math.round((parseDate(departure) - parseDate(arrival)) / 86400000)); }
  function money(n) { return 'Rp ' + new Intl.NumberFormat('id-ID').format(Math.round(n || 0)); }
  function escapeHtml(value) { return String(value || '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch])); }

  const today = new Date();
  const state = {
    step: 1, roomId: null, pendingRoomName: null, guestName: '', guestEmail: '', payment: 'pay_at_hotel',
    arrival: isoDate(addDays(today, 1)), departure: isoDate(addDays(today, 4)), adults: 2, children: 0, rooms: 1,
    quote: null, booking: null, error: '', busy: false
  };

  function createIcons() { if (window.lucide) window.lucide.createIcons(); }
  const nav = document.getElementById('site-nav');
  const overlay = document.getElementById('booking-overlay');
  const stepsEl = document.getElementById('booking-steps');
  const bodyEl = document.getElementById('booking-body');

  function onScroll() { nav.classList.toggle('scrolled', window.scrollY > 36); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  updateHeroDates();

  function updateHeroDates() {
    const checkin = document.getElementById('bar-checkin');
    const checkout = document.getElementById('bar-checkout');
    if (checkin) { checkin.value = state.arrival; checkin.min = isoDate(new Date()); }
    if (checkout) { checkout.value = state.departure; checkout.min = state.arrival; }
    const label = document.getElementById('bar-guests-label');
    if (label) label.textContent = state.adults + ' dewasa · ' + state.rooms + ' kamar';
    const adults = document.getElementById('bar-adults');
    const rooms = document.getElementById('bar-rooms');
    if (adults) adults.value = String(state.adults);
    if (rooms) rooms.value = String(state.rooms);
  }

  async function apiCall(path, params) {
    const response = await fetch(path, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ jsonrpc: '2.0', id: Date.now(), method: 'call', params: params || {} })
    });
    const data = await response.json();
    if (data.error) {
      let message = data.error.data && data.error.data.message;
      if (!message) message = data.error.message || 'Terjadi kesalahan.';
      throw new Error(message);
    }
    return data.result;
  }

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

  function roomMeta(row) {
    const meta = ROOM_META[row.name] || DEFAULT_META;
    return {
      ...meta,
      max: row.adults ? row.adults + ' dewasa' + (row.children ? ' · ' + row.children + ' anak' : '') : meta.max
    };
  }

  function selectedRow() {
    return (state.quote && state.quote.rooms || []).find(row => String(row.roomTypeId) === String(state.roomId)) || null;
  }

  function dateChips() {
    const nights = state.quote && state.quote.nights ? state.quote.nights : nightsBetween(state.arrival, state.departure);
    return `<div class="book-date-chips">
      <span class="book-chip"><i data-lucide="calendar-days"></i>${rangeLabel(state.arrival, state.departure)}</span>
      <span class="book-chip"><i data-lucide="moon"></i>${nights} malam</span>
      <span class="book-chip"><i data-lucide="users"></i>${state.adults} dewasa · ${state.rooms} kamar</span>
    </div>`;
  }

  function summary(ctaLabel = 'Lanjut ke detail tamu', ctaAction = 'booking-continue') {
    const row = selectedRow();
    const nights = state.quote && state.quote.nights ? state.quote.nights : nightsBetween(state.arrival, state.departure);
    if (!row) {
      return `<aside class="book-summary">
        <div class="s-eyebrow">Penginapan Anda</div>
        <h3>Sagara Nusantara</h3>
        <div class="hotel-sub">Seminyak, Bali · 120 kamar</div>
        <div class="selected-note">Pilih kamar untuk melihat tarif dan total Anda untuk ${rangeLabel(state.arrival, state.departure)}.</div>
        <div class="book-price-lines">
          <div class="book-price-line"><span>Tanggal</span><strong>${rangeLabel(state.arrival, state.departure)}</strong></div>
          <div class="book-price-line"><span>Tamu</span><strong>${state.adults} dewasa · ${state.rooms} kamar</strong></div>
          <div class="book-price-line"><span>Kamar</span><strong>${state.rooms} kamar</strong></div>
        </div>
        <div class="secure-note"><i data-lucide="shield-check"></i><span>Jaminan tarif terbaik. Pembayaran baru diproses setelah Anda mengonfirmasi.</span></div>
      </aside>`;
    }
    const meta = roomMeta(row);
    return `<aside class="book-summary">
      <div class="s-eyebrow">Penginapan Anda</div>
      <h3>Sagara Nusantara</h3>
      <div class="hotel-sub">Seminyak, Bali · 120 kamar</div>
      <div class="room-thumb" style="background-image:url('/mai_hms_web/static/src/website/photos/${meta.img}.jpg')"><span>${escapeHtml(row.name)} · ${escapeHtml(meta.max)}</span></div>
      <div class="book-price-lines">
        <div class="book-price-line"><span>${escapeHtml(row.name)} × ${nights} malam · ${state.rooms} kamar</span><strong>${money(row.subtotal)}</strong></div>
        ${row.discount ? `<div class="book-price-line discount"><span>Diskon ${escapeHtml(row.ratePlan || 'tarif publik')} −${row.discount}%</span><strong>−${money((row.subtotal || 0) - (row.total || 0))}</strong></div>` : ''}
        <div class="book-price-line"><span>Sarapan dan pajak</span><strong>Termasuk</strong></div>
        <div class="book-price-line total"><span>Total</span><strong>${money(row.total)}</strong></div>
      </div>
      <div class="secure-note"><i data-lucide="shield-check"></i><span>Pembatalan gratis sesuai tarif yang dipilih. Tarif terbaik dijamin saat Anda memesan langsung.</span></div>
      <div class="book-actions" style="flex-direction:column;align-items:stretch;gap:8px">
        <button class="btn btn-dark block" type="button" data-action="${ctaAction}" ${state.busy ? 'disabled' : ''}>${state.busy ? 'Memproses…' : ctaLabel} <i data-lucide="arrow-right"></i></button>
        ${state.step > 1 ? '<button class="back-link" type="button" data-action="booking-back" style="justify-content:center"><i data-lucide="chevron-left"></i>Kembali ke kamar</button>' : ''}
      </div>
    </aside>`;
  }

  function quoteFields() {
    return `<div class="book-form book-date-form">
      <div class="book-field"><label for="site-arrival">Check-in</label><input id="site-arrival" type="date" min="${isoDate(new Date())}" value="${state.arrival}"></div>
      <div class="book-field"><label for="site-departure">Check-out</label><input id="site-departure" type="date" min="${state.arrival}" value="${state.departure}"></div>
      <div class="book-field"><label for="site-adults">Dewasa</label><select id="site-adults">${[1,2,3,4,5,6].map(n => `<option value="${n}" ${n === state.adults ? 'selected' : ''}>${n} dewasa</option>`).join('')}</select></div>
      <div class="book-field"><label for="site-children">Anak</label><select id="site-children">${[0,1,2].map(n => `<option value="${n}" ${n === state.children ? 'selected' : ''}>${n} anak</option>`).join('')}</select></div>
      <div class="book-field"><label for="site-rooms">Kamar</label><select id="site-rooms">${[1,2,3,4].map(n => `<option value="${n}" ${n === state.rooms ? 'selected' : ''}>${n} kamar</option>`).join('')}</select></div>
      <div class="book-field full"><button class="btn btn-dark block" type="button" data-action="booking-quote" ${state.busy ? 'disabled' : ''}>${state.busy ? 'Mencari kamar…' : 'Cek ketersediaan'}</button></div>
    </div>`;
  }

  function stepChooseRoom() {
    const rooms = (state.quote && state.quote.rooms) || [];
    bodyEl.innerHTML = `<div class="book-layout">
      <div class="book-main">
        <h2>Pilih kamar Anda.</h2>
        <div class="sub">Tempat yang tenang untuk singgah pada ${rangeLabel(state.arrival, state.departure)}. Setiap tarif sudah termasuk sarapan, pajak, dan layanan.</div>
        ${quoteFields()}
        ${state.error ? `<div class="book-error" role="alert">${escapeHtml(state.error)}</div>` : ''}
        ${dateChips()}
        ${state.busy && !state.quote ? '<div class="book-loading">Mencari ketersediaan kamar…</div>' : ''}
        ${!state.busy && !state.quote ? '<div class="book-loading">Pilih tanggal lalu tekam Cek ketersediaan.</div>' : ''}
        ${rooms.length ? `<div class="book-rooms">
          ${rooms.map(row => {
            const meta = roomMeta(row);
            const selected = String(state.roomId) === String(row.roomTypeId);
            return `<article class="book-room ${selected ? 'selected' : ''}">
              <div class="book-room-photo" style="background-image:url('/mai_hms_web/static/src/website/photos/${meta.img}.jpg')"><span class="tag">${escapeHtml(meta.tag)}</span></div>
              <div class="book-room-body">
                <div class="row">
                  <div><h3>${escapeHtml(row.name)}</h3><div class="desc">${escapeHtml(row.description || '')} · ${row.size || ''} m² · tersisa ${row.available} kamar</div></div>
                  <div class="price"><small>per malam</small><strong>${money(row.nightly)}</strong><span>${escapeHtml(meta.max)}</span></div>
                </div>
                <div class="perks">${meta.perks.map(p => `<span class="perk"><i data-lucide="${p.icon}"></i>${p.label}</span>`).join('')}</div>
                <div class="select-row"><span>${selected ? 'Dipilih — tarif anggota berlaku' : 'Tersisa ' + row.available + ' kamar untuk tanggal ini'}</span><button class="pick" type="button" data-action="select-room" data-room="${row.roomTypeId}">${selected ? 'Dipilih' : 'Pilih'} <i data-lucide="${selected ? 'check' : 'plus'}"></i></button></div>
              </div>
            </article>`;
          }).join('')}
        </div>` : ''}
        ${state.quote && !rooms.length && !state.busy ? '<div class="book-loading">Tidak ada kamar tersedia untuk tanggal tersebut. Coba tanggal lain.</div>' : ''}
      </div>
      ${summary()}
    </div>`;
  }

  function stepGuestDetails() {
    const row = selectedRow();
    if (!row) { state.step = 1; stepChooseRoom(); return; }
    bodyEl.innerHTML = `<div class="book-layout">
      <div class="book-main">
        <h2>Tinggal selangkah lagi.</h2>
        <div class="sub">Kamar ini akan kami tahan sembari Anda melengkapi detail. ${escapeHtml(row.name)} · ${state.quote.nights} malam.</div>
        ${dateChips()}
        <div class="book-form">
          <div class="book-field"><label for="b-first">Nama depan</label><input id="b-first" placeholder="Nama depan" autocomplete="given-name"></div>
          <div class="book-field"><label for="b-last">Nama belakang</label><input id="b-last" placeholder="Nama belakang" autocomplete="family-name"></div>
          <div class="book-field"><label for="b-email">Email</label><input id="b-email" type="email" placeholder="nama@email.com" autocomplete="email"></div>
          <div class="book-field"><label for="b-phone">Nomor telepon</label><input id="b-phone" placeholder="+62…" autocomplete="tel"></div>
          <div class="book-field"><label for="b-arrival">Perkiraan kedatangan</label><select id="b-arrival"><option>14.00</option><option selected>15.00</option><option>16.30</option><option>Setelah pukul 18.00</option></select></div>
          <div class="book-field"><label for="b-payment">Pembayaran</label><select id="b-payment"><option value="pay_at_hotel" selected>Bayar di resor</option><option value="demo">Bayar sekarang (demo test)</option></select></div>
          <div class="book-field full"><label for="b-requests">Ada yang perlu kami ketahui?</label><textarea id="b-requests" placeholder="Kamar yang tenang, perayaan, kedatangan larut malam…"></textarea><span class="hint">Kami akan berusaha sebaik mungkin memenuhi setiap permintaan. Konfirmasi dikirim dalam beberapa menit.</span></div>
        </div>
        <label class="book-terms"><input type="checkbox" id="b-terms"> Saya menyetujui ketentuan pemesanan dan kebijakan privasi, serta bersedia menerima konfirmasi dan informasi kedatangan melalui email.</label>
        <div class="book-pay-note"><i data-lucide="lock"></i><span>Pembayaran diproses di halaman aman penyedia pembayaran. Sagara tidak pernah menyimpan detail kartu Anda. Tidak ada pembayaran yang diproses saat Anda memilih “Bayar di resor”.</span></div>
        <div id="booking-error" class="book-error" role="alert" ${state.error ? '' : 'hidden'}>${escapeHtml(state.error || '')}</div>
      </div>
      ${summary('Konfirmasi reservasi', 'booking-confirm')}
    </div>`;
  }

  function stepDone() {
    const booking = state.booking || {};
    const row = selectedRow();
    const meta = row ? roomMeta(row) : DEFAULT_META;
    bodyEl.innerHTML = `<div class="book-done">
      <div class="check"><i data-lucide="check"></i></div>
      <h2>Pemesanan Anda<br>berhasil, ${escapeHtml((state.guestName || '').split(' ')[0] || 'tamu')}.</h2>
      <p>Kami telah menerima permintaan reservasi untuk <strong>${escapeHtml(state.guestEmail)}</strong>. Kamar Anda akan siap mulai pukul 14.00 pada ${dateLabel(booking.arrival || state.arrival)}. Kami tak sabar menyambut Anda di Seminyak.</p>
      <span class="book-ref"><i data-lucide="ticket"></i>${escapeHtml((booking.references && booking.references.length ? booking.references.join(' · ') : booking.reference) || '')}</span>
      <div class="done-card">
        <div class="thumb" style="background-image:url('/mai_hms_web/static/src/website/photos/${meta.img}.jpg')"></div>
        <div class="meta"><strong>${escapeHtml(booking.roomType || (row && row.name) || 'Kamar')}</strong><span>${rangeLabel(booking.arrival || state.arrival, booking.departure || state.departure)} · ${booking.nights || state.quote && state.quote.nights || nightsBetween(state.arrival, state.departure)} malam · ${state.adults} dewasa<br>${escapeHtml(booking.status || '')} · ${escapeHtml(booking.paymentState || '')}</span></div>
        <div class="amount">${money(booking.total || (row && row.total) || 0)}</div>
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

  async function loadQuote(preserveRoom = true) {
    if (state.busy) return;
    state.busy = true;
    state.error = '';
    renderBooking();
    try {
      const result = await apiCall('/mai-hms/api/public/quote', {
        arrival: state.arrival, departure: state.departure, adults: state.adults, children: state.children, rooms: state.rooms
      });
      state.quote = result;
      const rooms = result.rooms || [];
      if (state.pendingRoomName) {
        const found = rooms.find(row => row.name === state.pendingRoomName);
        if (found) state.roomId = found.roomTypeId;
        state.pendingRoomName = null;
      }
      if (!preserveRoom) state.roomId = null;
      if (state.roomId && !rooms.some(row => String(row.roomTypeId) === String(state.roomId))) state.roomId = null;
    } catch (error) {
      state.quote = null;
      state.error = error.message;
    } finally {
      state.busy = false;
      renderBooking();
    }
  }

  function openBooking(roomId = null) {
    if (roomId && LEGACY_ROOM_NAMES[roomId]) state.pendingRoomName = LEGACY_ROOM_NAMES[roomId];
    state.step = 1;
    state.error = '';
    state.booking = null;
    overlay.hidden = false;
    document.body.classList.add('no-scroll');
    updateHeroDates();
    loadQuote();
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

  async function confirmBooking() {
    if (state.busy) return;
    const firstField = document.getElementById('b-first');
    const lastField = document.getElementById('b-last');
    const emailField = document.getElementById('b-email');
    const phoneField = document.getElementById('b-phone');
    const paymentField = document.getElementById('b-payment');
    const terms = document.getElementById('b-terms');
    const errorEl = document.getElementById('booking-error');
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
    const row = selectedRow();
    if (!row) { state.step = 1; renderBooking(); return; }
    state.guestName = (first + ' ' + last).trim();
    state.guestEmail = email;
    state.busy = true;
    state.error = '';
    const button = document.querySelector('[data-action="booking-confirm"]');
    if (button) { button.disabled = true; button.textContent = 'Memproses…'; }
    if (errorEl) { errorEl.hidden = true; errorEl.textContent = ''; }
    try {
      const result = await apiCall('/mai-hms/api/public/book', {
        arrival: state.arrival, departure: state.departure, room_type_id: row.roomTypeId,
        guest_name: state.guestName, email, phone: (phoneField?.value || '').trim(),
        adults: state.adults, children: state.children, rooms: state.rooms,
        payment_method: paymentField?.value === 'demo' ? 'demo' : 'pay_at_hotel'
      });
      state.booking = result;
      state.busy = false;
      state.step = 3;
      renderBooking();
    } catch (error) {
      state.busy = false;
      state.error = error.message;
      if (errorEl) { errorEl.hidden = false; errorEl.textContent = error.message; }
      if (button) { button.disabled = false; button.textContent = 'Konfirmasi reservasi'; }
    }
  }

  document.addEventListener('click', event => {
    const el = event.target.closest('[data-action]');
    if (!el) return;
    const action = el.dataset.action;
    if (action === 'open-booking') {
      openBooking(el.dataset.room || null);
    } else if (action === 'close-booking') {
      closeBooking();
    } else if (action === 'booking-quote') {
      const arrival = document.getElementById('site-arrival')?.value;
      const departure = document.getElementById('site-departure')?.value;
      const adults = Number(document.getElementById('site-adults')?.value || 2);
      const children = Number(document.getElementById('site-children')?.value || 0);
      const rooms = Number(document.getElementById('site-rooms')?.value || 1);
      if (arrival) state.arrival = arrival;
      if (departure) state.departure = departure;
      state.adults = adults; state.children = children; state.rooms = rooms;
      state.roomId = null;
      updateHeroDates();
      loadQuote(false);
    } else if (action === 'select-room') {
      state.roomId = el.dataset.room;
      renderBooking();
    } else if (action === 'booking-continue') {
      if (!state.roomId) { state.step = 1; renderBooking(); return; }
      state.step = 2;
      renderBooking();
    } else if (action === 'booking-back') {
      state.step = Math.max(1, state.step - 1);
      renderBooking();
    } else if (action === 'booking-confirm') {
      confirmBooking();
    } else if (action === 'toggle-guests') {
      const popover = document.getElementById('guest-popover');
      const button = document.getElementById('bar-guests');
      if (!popover) return;
      const show = popover.hidden;
      popover.hidden = !show;
      if (button) button.setAttribute('aria-expanded', String(show));
    } else if (action === 'apply-guests') {
      state.adults = Number(document.getElementById('bar-adults')?.value || 2);
      state.rooms = Number(document.getElementById('bar-rooms')?.value || 1);
      updateHeroDates();
      const popover = document.getElementById('guest-popover');
      const button = document.getElementById('bar-guests');
      if (popover) popover.hidden = true;
      if (button) button.setAttribute('aria-expanded', 'false');
    }
  });

  document.addEventListener('change', event => {
    const id = event.target && event.target.id;
    if (id === 'bar-checkin') {
      state.arrival = event.target.value;
      if (!state.arrival) return;
      if (state.departure <= state.arrival) state.departure = isoDate(addDays(parseDate(state.arrival), 3));
      updateHeroDates();
    } else if (id === 'bar-checkout') {
      state.departure = event.target.value;
      if (state.departure <= state.arrival) state.departure = isoDate(addDays(parseDate(state.arrival), 1));
      updateHeroDates();
    } else if (id === 'bar-adults') {
      state.adults = Number(event.target.value || 2);
      updateHeroDates();
    } else if (id === 'bar-rooms') {
      state.rooms = Number(event.target.value || 1);
      updateHeroDates();
    } else if (id === 'site-rooms') {
      state.rooms = Number(event.target.value || 1);
      updateHeroDates();
    }
  });

  document.addEventListener('click', event => {
    if (event.target.closest('#guest-popover') || event.target.closest('#bar-guests')) return;
    const popover = document.getElementById('guest-popover');
    const button = document.getElementById('bar-guests');
    if (popover && !popover.hidden) {
      popover.hidden = true;
      if (button) button.setAttribute('aria-expanded', 'false');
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
