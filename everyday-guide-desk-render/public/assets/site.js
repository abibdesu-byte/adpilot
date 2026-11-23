// A call-button tap opens the dialer; it does not establish that a call connected.
// The shared layout loads the owner's Google Tag Manager container.
// This interaction event is not a connected call or an insurance transfer.
document.addEventListener('click', (event) => {
  const link = event.target.closest('a[data-call]');
  if (!link) return;
  const detail = {
    topic: document.body.dataset.topic,
    placement: link.dataset.call,
    action: 'open_phone_dialer'
  };
  document.dispatchEvent(new CustomEvent('egd:call-click', { detail }));
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: 'help_desk_call_click', ...detail });
});
