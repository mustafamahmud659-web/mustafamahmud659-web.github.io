// Engine-test publish shim (Bro, 2026-12-26): GitHub push is text-only, so the
// binary assets (textures + body.bin) travel as base64 in assets-b64-*.js and
// this shim serves them back to the app under their original URLs.
(function () {
  var B = window.__B64 || {};
  function keyFor(url) {
    if (typeof url !== 'string') return null;
    var u = url.split('?')[0];
    for (var k in B) { if (u.endsWith(k)) return k; }
    return null;
  }
  function bytes(b64) {
    var bin = atob(b64), out = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }
  var origFetch = window.fetch.bind(window);
  var bodyPromise = null;
  function bodyBytes() {
    if (!bodyPromise) {
      bodyPromise = Promise.all([
        origFetch('body64-1.txt?v=300').then(function (r) { return r.text(); }),
        origFetch('body64-2.txt?v=300').then(function (r) { return r.text(); }),
        origFetch('body64-3.txt?v=300').then(function (r) { return r.text(); })
      ]).then(function (parts) { return bytes(parts.join('')); });
    }
    return bodyPromise;
  }
  var HI2 = { 'hi/moon.txt': ['hi/moon-1.txt', 'hi/moon-2.txt'], 'hi/mercury.txt': ['hi/mercury-1.txt', 'hi/mercury-2.txt'] };
  window.fetch = function (input, init) {
    var url = (typeof input === 'string') ? input : (input && input.url) || '';
    var hiParts = (typeof url === 'string') ? HI2[url.split('?')[0]] : null;
    if (hiParts) {
      return Promise.all(hiParts.map(function (p) { return origFetch(p + '?v=300').then(function (r) { return r.text(); }); }))
        .then(function (parts) { return new Response(parts.join(''), { status: 200, headers: { 'Content-Type': 'text/plain' } }); });
    }
    if (typeof url === 'string' && url.indexOf('data/body.bin') !== -1) {
      return bodyBytes().then(function (b) {
        return new Response(b.buffer, { status: 200, headers: { 'Content-Type': 'application/octet-stream' } });
      });
    }
    var key = keyFor(url);
    if (key) {
      var mime = key.slice(-4) === '.jpg' ? 'image/jpeg' : 'application/octet-stream';
      return Promise.resolve(new Response(bytes(B[key]).buffer, { status: 200, headers: { 'Content-Type': mime } }));
    }
    return origFetch(input, init);
  };
  var desc = Object.getOwnPropertyDescriptor(HTMLImageElement.prototype, 'src');
  if (desc && desc.set) {
    Object.defineProperty(HTMLImageElement.prototype, 'src', {
      configurable: true, enumerable: desc.enumerable, get: desc.get,
      set: function (v) {
        var key = keyFor(v);
        if (key && key.indexOf('tex/') === 0) desc.set.call(this, 'data:image/jpeg;base64,' + B[key]);
        else desc.set.call(this, v);
      }
    });
  }
})();
