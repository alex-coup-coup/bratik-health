const metricArtwork = {
  pulse: {
    colors: ['#ff829c', '#ce1553'],
    shape: 'M12 21S2 14.5 2 8.6a5.2 5.2 0 0 1 10-1.8 5.2 5.2 0 0 1 10 1.8C22 14.5 12 21 12 21Z',
    detail: 'M5 8.7a2.8 2.8 0 0 1 3-2.5 M6 12h3l1.5-2.1 2.1 4.4 1.4-2.3h4'
  },
  steps: {
    colors: ['#64e5bd', '#008365'],
    shape: 'M3 9c2.4 0 3.2-.8 4.1-3.1l2.4.3 4.1 5 5.8 1.3c1.8.4 2.6 1.5 2.6 3.4V19H3.5C2.6 19 2 18.4 2 17.5v-6.9C2 9.6 2.4 9 3 9Z',
    detail: 'M3.3 16.4h17.4 M9 9.5l-1.3 1 M10.5 11.2l-1.3 1 M12 12.9l-1.3 1'
  },
  calories: {
    colors: ['#ffce57', '#ee5815'],
    shape: 'M12.4 2C14 6 10 7.7 11 11c2-.6 3.4-2.4 3.6-4.4C18 9 20 12.1 20 15.3A7.8 7.8 0 0 1 12 23a7.8 7.8 0 0 1-8-7.7c0-3.2 1.7-5.5 3.9-7.6-.3 2 .3 3.1 1 3.7C8.5 7 11.6 5.8 12.4 2Z',
    core: 'M12 21.3a3.7 3.7 0 0 1-3.7-3.6c0-1.8 1.9-3.5 3.4-5.4 0 1.5.8 2.5 1.4 3 .6-.5 1-1 1.2-1.6 1 1.3 1.5 2.6 1.5 4a3.7 3.7 0 0 1-3.8 3.6Z'
  }
};
let artworkId = 0;

function drawMetricArtwork(svg, art, ns) {
  const gradient = document.createElementNS(ns, 'linearGradient');
  gradient.id = `metric-art-${++artworkId}`;
  gradient.setAttribute('x2', '75%');
  gradient.setAttribute('y2', '100%');
  art.colors.forEach((color, index) => {
    const stop = document.createElementNS(ns, 'stop');
    stop.setAttribute('offset', index);
    stop.setAttribute('stop-color', color);
    gradient.append(stop);
  });
  const defs = document.createElementNS(ns, 'defs');
  defs.append(gradient);
  svg.append(defs);
  const addPath = (d, fill, stroke = 'none') => {
    const path = document.createElementNS(ns, 'path');
    path.setAttribute('d', d);
    path.setAttribute('fill', fill);
    path.setAttribute('stroke', stroke);
    svg.append(path);
  };
  addPath(art.shape, `url(#${gradient.id})`);
  if (art.detail) addPath(art.detail, 'none', '#fff');
  if (art.core) addPath(art.core, '#ffe8a3');
  svg.classList.add('metric-artwork');
}

function healthIcon(name) {
  const paths = {
    home: 'm3 10 9-7 9 7v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z M9 21v-7h6v7',
    diary: 'M6 3h13v18H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z M8 3v18 M11 8h5 M11 12h5',
    reports: 'M3 3v18h18 M8 16v-4 M13 16V8 M18 16V5',
    settings: 'M12 3h2l.6 2.4 2 .9 2.2-1.2 1.5 1.5-1.2 2.2.9 2 2.4.6v2l-2.4.6-.9 2 1.2 2.2-1.5 1.5-2.2-1.2-2 .9L14 22h-2l-.6-2.4-2-.9-2.2 1.2-1.5-1.5 1.2-2.2-.9-2-2.4-.6v-2l2.4-.6.9-2-1.2-2.2 1.5-1.5 2.2 1.2 2-.9z M15.5 12.5a2.5 2.5 0 1 0-5 0 2.5 2.5 0 0 0 5 0',
    sleep: 'M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13z',
    water: 'M12 2c3 5 7 9 7 13a7 7 0 1 1-14 0c0-4 4-8 7-13z M8 15a4 4 0 0 0 4 4'
  };
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.classList.add('health-icon');
  const attributes = {viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor',
    'stroke-width': '1.7', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'aria-hidden': 'true'};
  for (const [key, value] of Object.entries(attributes)) svg.setAttribute(key, value);
  if (metricArtwork[name]) {
    drawMetricArtwork(svg, metricArtwork[name], ns);
    return svg;
  }
  const path = document.createElementNS(ns, 'path');
  path.setAttribute('d', paths[name]);
  svg.append(path);
  return svg;
}
