/* Estudo isolado. Não importado pelo jogo. As palavras são parâmetros, nunca imagens prontas. */
(function (host) {
  'use strict';
  const labels = {
    pt: ['Catálogo', 'Ranking', 'Como jogar'],
    fr: ['Catalogue', 'Classement', 'Comment jouer'],
    de: ['Katalog', 'Rangliste', 'Spielanleitung']
  };
  const variants = [
    { id: 'a', family: 'StoneA', name: 'A · Pedra esculpida', subtitle: 'Serifas clássicas · bisel mais definido', embolden: 0.3, bevel: 2.8 },
    { id: 'b', family: 'StoneB', name: 'B · Pedra antiga', subtitle: 'Contornos irregulares · acabamento mais gasto', embolden: 0.8, bevel: 2.2 }
  ];
  function noise(x, y) {
    let h = Math.imul(x + 173, 374761393) ^ Math.imul(y + 47, 668265263);
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
  }
  function maskDistance(alpha, width, height) {
    const dist = new Float32Array(width * height);
    for (let i = 0; i < dist.length; i++) dist[i] = alpha[i * 4 + 3] > 100 ? 10000 : 0;
    for (let y = 1; y < height - 1; y++) for (let x = 1; x < width - 1; x++) {
      const i = y * width + x;
      if (dist[i]) dist[i] = Math.min(dist[i], dist[i - 1] + 1, dist[i - width] + 1, dist[i - width - 1] + 1.414, dist[i - width + 1] + 1.414);
    }
    for (let y = height - 2; y > 0; y--) for (let x = width - 2; x > 0; x--) {
      const i = y * width + x;
      if (dist[i]) dist[i] = Math.min(dist[i], dist[i + 1] + 1, dist[i + width] + 1, dist[i + width + 1] + 1.414, dist[i + width - 1] + 1.414);
    }
    return dist;
  }
  function lettering(createCanvas, text, variant, width = 660, height = 124, scale = 2) {
    if (!text.trim()) text = ' ';
    const canvas = createCanvas(width * scale, height * scale), ctx = canvas.getContext('2d');
    const mask = createCanvas(canvas.width, canvas.height), m = mask.getContext('2d');
    let size = 77 * scale;
    m.font = `${size}px ${variant.family}`;
    const measured = m.measureText(text);
    if (measured.width > (width - 40) * scale) size *= (width - 40) * scale / measured.width;
    m.font = `${size}px ${variant.family}`;
    const box = m.measureText(text);
    const left = (canvas.width - box.actualBoundingBoxLeft - box.actualBoundingBoxRight) / 2 + box.actualBoundingBoxLeft;
    const baseline = (canvas.height + box.actualBoundingBoxAscent - box.actualBoundingBoxDescent) / 2 - 3 * scale;
    m.fillStyle = '#fff'; m.strokeStyle = '#fff';
    if (variant.embolden) { m.lineWidth = variant.embolden * scale; m.strokeText(text, left, baseline); }
    m.fillText(text, left, baseline);
    // Sombra e profundidade curtas: silhueta exata dos glifos, sem halo esfumaçado.
    const silhouette = createCanvas(canvas.width, canvas.height), s = silhouette.getContext('2d');
    s.drawImage(mask, 0, 0); s.globalCompositeOperation = 'source-in'; s.fillStyle = '#0a0906'; s.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(silhouette, 2 * scale, 4 * scale);
    s.fillStyle = '#5d4024'; s.fillRect(0, 0, canvas.width, canvas.height);
    for (let z = 3 * scale; z >= 1; z--) ctx.drawImage(silhouette, z * 0.32, z);
    const original = m.getImageData(0, 0, canvas.width, canvas.height), face = m.createImageData(canvas.width, canvas.height);
    const dist = maskDistance(original.data, canvas.width, canvas.height);
    const bevel = variant.bevel * scale;
    for (let y = 1; y < canvas.height - 1; y++) for (let x = 1; x < canvas.width - 1; x++) {
      const i = y * canvas.width + x, k = i * 4, a = original.data[k + 3];
      if (!a) continue;
      const edge = Math.max(0, 1 - dist[i] / bevel);
      const dx = (dist[i + 1] - dist[i - 1]) / 2, dy = (dist[i + canvas.width] - dist[i - canvas.width]) / 2;
      const light = (dx * 0.62 + dy * 0.78) / (Math.hypot(dx, dy) || 1);
      const grain = (noise(x, y) - 0.5) * 9;
      const strata = Math.sin(x * 0.022 + y * 0.091 + Math.sin(x * 0.008) * 2) * 2;
      const heightFactor = Math.max(0, Math.min(1, (y - baseline + box.actualBoundingBoxAscent) / Math.max(1, box.actualBoundingBoxAscent + box.actualBoundingBoxDescent)));
      const facet = (noise(Math.floor((x + y * 0.32) / (13 * scale)), Math.floor(y / (11 * scale))) - 0.5) * 7;
      const shade = edge * (light > 0 ? light * 28 : light * 105) + grain + strata + facet;
      const fleck = noise(Math.floor(x / 2), Math.floor(y / 2)) > 0.995 ? -21 : 0;
      face.data[k] = 251 - heightFactor * 27 + shade + fleck;
      face.data[k + 1] = 226 - heightFactor * 38 + shade + fleck;
      face.data[k + 2] = 175 - heightFactor * 45 + shade + fleck;
      face.data[k + 3] = a;
    }
    m.putImageData(face, 0, 0);
    // Fraturas curtas recortadas pelo próprio texto; nenhuma palavra ou idioma pré-desenhado.
    m.globalCompositeOperation = 'source-atop';
    for (let n = 0; n < 48; n++) {
      const x = noise(n, 37) * canvas.width, y = noise(n, 53) * canvas.height;
      const length = (4 + noise(n, 61) * 10) * scale;
      m.strokeStyle = variant.id === 'b' ? 'rgba(67,46,28,0.38)' : 'rgba(67,46,28,0.26)';
      m.lineWidth = 0.52 * scale; m.beginPath(); m.moveTo(x, y);
      m.lineTo(x - length * 0.28, y + length * 0.34);
      m.lineTo(x + length * 0.1, y + length * 0.61);
      m.lineTo(x - length * 0.15, y + length); m.stroke();
    }
    m.globalCompositeOperation = 'source-over'; ctx.drawImage(mask, 0, 0);
    return { canvas, metrics: { text, family: variant.family, size: size / scale, inkWidth: (box.actualBoundingBoxLeft + box.actualBoundingBoxRight) / scale, width, height } };
  }
  function backdrop(ctx, x, y, width, height) {
    ctx.fillStyle = '#0b2223'; ctx.fillRect(x, y, width, height);
    ctx.save(); ctx.beginPath(); ctx.rect(x, y, width, height); ctx.clip();
    for (let n = 0; n < 900; n++) {
      const px = x + noise(n, 1) * width, py = y + noise(n, 2) * height;
      ctx.strokeStyle = n % 2 ? '#193638' : '#06191a'; ctx.lineWidth = 0.6;
      ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px + noise(n, 4) * 28, py - noise(n, 5) * 7); ctx.stroke();
    }
    ctx.restore();
  }
  const api = { labels, variants, lettering, backdrop };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else host.StoneLettering = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
