'use strict';
(function () {
  const nav = document.getElementById('aku-nav');
  const menu = document.getElementById('aku-menu');
  function closeMenu() {
    nav.classList.remove('is-open');
    menu.setAttribute('aria-expanded', 'false');
  }
  menu.addEventListener('click', function () {
    const open = nav.classList.toggle('is-open');
    menu.setAttribute('aria-expanded', String(open));
  });
  nav.addEventListener('click', function (event) {
    if (event.target.closest('a')) closeMenu();
  });
  document.addEventListener('click', function (event) {
    if (!event.target.closest('.header')) closeMenu();
    const link = event.target.closest('a[data-contact]');
    if (link) trackContact(link.dataset.contact, link.id);
  });
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && nav.classList.contains('is-open')) {
      closeMenu();
      menu.focus();
    }
  });
  const production = /(^|\.)ssotoelektrik\.com$/i.test(location.hostname);
  function trackContact(channel, id) {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({event: channel + '_click', cta_id: id, page_path: location.pathname, service: 'aku'});
    if (!production || typeof window.gtag !== 'function') return;
    window.gtag('event', channel + '_click', {cta_id: id, service: 'aku', page_path: location.pathname});
    // Existing site's confirmed WhatsApp conversion destination. Do not reuse it for phone clicks.
    if (channel === 'whatsapp') {
      window.gtag('event', 'conversion', {send_to: 'AW-18453476969/rPArCLS8yvkcEOnspt9E', event_timeout: 1500});
    }
  }
  const form = document.getElementById('aku-quote');
  const vehicle = document.getElementById('aku-vehicle');
  const service = document.getElementById('aku-service');
  const brand = document.getElementById('aku-brand');
  const district = document.getElementById('aku-district');
  const message = document.getElementById('aku-message');
  function updateMessage() {
    const lines = ['Merhaba SS Oto Elektrik, akü hizmetiniz için bilgi ve fiyat almak istiyorum.', 'Araç: ' + vehicle.value.trim(), 'İhtiyaç: ' + service.value, 'Akü markası: ' + brand.value];
    if (district.value.trim()) lines.push('Bulunduğum bölge: ' + district.value.trim());
    lines.push('Uygun akü, stok ve toplam ücret hakkında bilgi verir misiniz?');
    message.value = lines.join('\n');
  }
  form.addEventListener('input', function () {
    vehicle.setCustomValidity('');
    updateMessage();
  });
  form.addEventListener('change', updateMessage);
  form.addEventListener('submit', function (event) {
    if (vehicle.value.trim().length < 2) {
      event.preventDefault();
      vehicle.setCustomValidity('Lütfen araç marka ve modelini yazın.');
      vehicle.reportValidity();
      return;
    }
    updateMessage();
    trackContact('whatsapp', 'aku-quote-submit');
    // Native form submission opens the draft in WhatsApp; no message is sent here.
  });
  updateMessage();
})();
