const NS = 'http://www.w3.org/2000/svg';
const cx = 260, cy = 260, r = 235;
const totalTicks = 80;
const orangeCount = 16;

function makeTick(svg, i, color) {
  const rad = ((i / totalTicks) * 360 - 90) * Math.PI / 180;
  const line = document.createElementNS(NS, 'line');
  line.setAttribute('x1', cx + (r - 9) * Math.cos(rad));
  line.setAttribute('y1', cy + (r - 9) * Math.sin(rad));
  line.setAttribute('x2', cx + (r + 9) * Math.cos(rad));
  line.setAttribute('y2', cy + (r + 9) * Math.sin(rad));
  line.setAttribute('stroke-width', '5');
  line.setAttribute('stroke-linecap', 'round');
  line.setAttribute('stroke', color);
  svg.appendChild(line);
}

const staticSVG = document.getElementById('staticRing');
const orangeSVG = document.getElementById('orangeRing');

for (let i = 0; i < totalTicks; i++) makeTick(staticSVG, i, '#2e3a50');
for (let i = 0; i < orangeCount; i++) makeTick(orangeSVG, i, '#f6a800');