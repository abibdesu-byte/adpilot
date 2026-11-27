// A call-button tap opens the dialer; it does not establish that a call connected.
// The shared layout loads the owner's Google Tag Manager container.
// This interaction event is not a connected call or an insurance transfer.
// Owner-supplied Google Ads Contact conversion. Calls below omit the optional
// URL so the existing tel: link opens normally, without a second dialer launch.
window.gtag_report_conversion = function (url) {
  const callback = function () {
    if (typeof url !== 'undefined') window.location = url;
  };
  if (typeof window.gtag === 'function') {
    try {
      window.gtag('event', 'conversion', {
        send_to: 'AW-18590229446/pGB1CL2-ysAdEMbHwaBF',
        event_callback: callback
      });
    } catch {
      // A measurement failure must not stop the visitor from calling.
    }
  }
  return false;
};

document.addEventListener('click', (event) => {
  const link = event.target.closest('a[data-call]');
  if (!link || !link.getAttribute('href')?.startsWith('tel:')) return;
  const detail = {
    topic: document.body.dataset.topic,
    placement: link.dataset.call,
    action: 'open_phone_dialer'
  };
  document.dispatchEvent(new CustomEvent('egd:call-click', { detail }));
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: 'help_desk_call_click', ...detail });
  // Do not return this helper's false value or prevent the native link action.
  window.gtag_report_conversion();
});
