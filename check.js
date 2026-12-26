// Written in the oldest style on purpose: if the phone or browser is too old for the app itself, this still runs and says so.
(function () {
  function say() {
    if (window.appUp) return; var ios = /iPhone|iPad|iPod/.test(navigator.userAgent), a = document.getElementById('app');
    a.innerHTML = '<div style="padding:90px 28px;text-align:center"><h1>' + (ios ? 'Please update this phone first' : 'This browser is too old') + '</h1><p style="margin-top:14px">' + (ios ? 'The editor needs iOS 16.4 or newer. Open Settings, General, Software Update, then come back to this page.' : 'Open this page in an up to date Edge, Chrome, Firefox or Safari.') + '</p></div>';
  }
  var ok = typeof WebAssembly === 'object' && WebAssembly.validate(new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, 1, 5, 1, 96, 0, 1, 123, 3, 2, 1, 0, 10, 10, 1, 8, 0, 65, 0, 253, 15, 253, 98, 11]));
  if (!ok) { window.appUp = false; setTimeout(say, 50); } else window.addEventListener('load', function () { setTimeout(say, 1500); });
})();
