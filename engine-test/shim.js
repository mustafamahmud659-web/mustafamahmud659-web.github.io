// Engine-test publish shim (Bro, 2026-12-26): GitHub push is text-only, so the
// binary assets (textures + body.bin) travel as base64 in assets-b64-*.js and
// this shim serves them back to the app under their original URLs.
(function () {
  var B = window.__B64 || {};
  function keyFor(url) {
    if (typeof url !== 'string') return null;
    for (var k in B) { if (url.endsWith(k)) return k; }
    return null;
  }
  function bytes(b64) {
    var bin = atob(b64), out = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }
  var origFetch = window.fetch.bind(window);
  window.fetch = function (input, init) {
    var url = (typeof input === 'string') ? input : (input && input.url) || '';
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
