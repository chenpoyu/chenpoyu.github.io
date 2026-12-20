<template>
  <!-- 首頁開頭的背景系統圖：裝置、Gateway、雲端、團隊連到照片後方的中心點，資料光點沿線流動 -->
  <svg class="sysmap" viewBox="0 0 1400 560" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">
    <defs>
      <radialGradient id="sysmap-node" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="var(--brand-emerald)" stop-opacity="0.35" />
        <stop offset="100%" stop-color="var(--brand-emerald)" stop-opacity="0" />
      </radialGradient>
    </defs>

    <g class="sysmap__links">
      <path v-for="link in links" :id="`sysmap-${link.id}`" :key="link.id" :d="link.d" class="sysmap__link" :class="{ 'sysmap__link--soft': link.soft }" pathLength="1" />
    </g>

    <g class="sysmap__nodes">
      <g v-for="node in nodes" :key="node.id" :transform="`translate(${node.x} ${node.y})`" class="sysmap__node">
        <circle r="22" fill="url(#sysmap-node)" />
        <circle r="5" class="sysmap__ripple" :style="{ animationDelay: `${node.delay}s` }" />
        <circle r="5" class="sysmap__dot" />
        <text :x="node.lx || 12" :y="node.ly || -12" :text-anchor="node.anchor || 'start'" class="sysmap__label">{{ node.label }}</text>
      </g>
    </g>

    <g class="sysmap__pulses">
      <circle v-for="pulse in pulses" :key="pulse.id" r="3.5" :class="['sysmap__pulse', { 'sysmap__pulse--gold': pulse.gold }]">
        <animateMotion :dur="pulse.dur" :begin="pulse.begin" repeatCount="indefinite" :keyPoints="pulse.reverse ? '1;0' : '0;1'" keyTimes="0;1" calcMode="linear">
          <mpath :href="`#sysmap-${pulse.link}`" />
        </animateMotion>
      </circle>
    </g>
  </svg>
</template>

<script setup>
// 中心點在照片正中央（照片不透明，線從照片邊緣延伸出來）
const HUB = { x: 1057, y: 250 }

const nodes = [
  { id: 'edge', delay: 0, x: 770, y: 60, label: 'EDGE' },
  { id: 'gateway', delay: 0.7, x: 735, y: 300, label: 'GATEWAY', anchor: 'middle', lx: 0, ly: 30 },
  { id: 'data', delay: 1.4, x: 820, y: 520, label: 'DATA' },
  { id: 'cloud', delay: 2.1, x: 1345, y: 70, label: 'CLOUD', anchor: 'end', lx: -12 },
  { id: 'team', delay: 2.8, x: 1370, y: 380, label: 'TEAM', anchor: 'end', lx: -12 },
  { id: 'cicd', delay: 3.5, x: 1150, y: 540, label: 'CI/CD', anchor: 'middle', lx: 0, ly: 30 }
]

const curve = (a, b, bend = 0.18) => {
  const mx = (a.x + b.x) / 2
  const my = (a.y + b.y) / 2
  const cx = mx - (b.y - a.y) * bend
  const cy = my + (b.x - a.x) * bend
  return `M ${a.x} ${a.y} Q ${cx} ${cy} ${b.x} ${b.y}`
}

const byId = Object.fromEntries(nodes.map((n) => [n.id, n]))

const links = [
  ...nodes.map((n) => ({ id: `hub-${n.id}`, d: curve(n, HUB, n.x < HUB.x ? 0.12 : -0.12) })),
  { id: 'edge-cloud', d: curve(byId.edge, byId.cloud, -0.12), soft: true },
  { id: 'edge-gateway', d: curve(byId.edge, byId.gateway, 0.2), soft: true },
  { id: 'gateway-data', d: curve(byId.gateway, byId.data, 0.2), soft: true },
  { id: 'data-cicd', d: curve(byId.data, byId.cicd, -0.1), soft: true },
  { id: 'cicd-team', d: curve(byId.cicd, byId.team, -0.15), soft: true },
  { id: 'cloud-team', d: curve(byId.cloud, byId.team, -0.15), soft: true }
]

const pulses = [
  { id: 1, link: 'hub-edge', dur: '3.6s', begin: '0s' },
  { id: 2, link: 'hub-gateway', dur: '3.2s', begin: '-1.1s' },
  { id: 3, link: 'hub-data', dur: '3.8s', begin: '-2.4s' },
  { id: 4, link: 'hub-cloud', dur: '3.4s', begin: '-0.6s', reverse: true, gold: true },
  { id: 5, link: 'hub-team', dur: '3.0s', begin: '-1.8s', reverse: true, gold: true },
  { id: 6, link: 'hub-cicd', dur: '3.5s', begin: '-2.9s', reverse: true },
  { id: 7, link: 'edge-cloud', dur: '6s', begin: '-3s' },
  { id: 8, link: 'gateway-data', dur: '4.4s', begin: '-1.5s', gold: true },
  { id: 9, link: 'cicd-team', dur: '4.8s', begin: '-0.4s' }
]
</script>

<style scoped>
.sysmap {
  position: absolute;
  inset: -48px -100px -48px -100px;
  width: calc(100% + 200px);
  height: calc(100% + 96px);
  overflow: visible;
  pointer-events: none;
}

.sysmap__link {
  fill: none;
  stroke: var(--brand-emerald);
  stroke-width: 1.2;
  stroke-opacity: 0.45;
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
  animation: sysmap-draw 1.6s ease-out 0.2s forwards;
}

.sysmap__link--soft {
  stroke: var(--brand-gold);
  stroke-opacity: 0.25;
  stroke-width: 1;
  animation-delay: 0.8s;
}

.sysmap__dot {
  fill: var(--bg-canvas);
  stroke: var(--brand-emerald);
  stroke-width: 1.5;
}

.sysmap__ripple {
  fill: none;
  stroke: var(--brand-emerald);
  stroke-width: 1;
  transform-box: fill-box;
  transform-origin: center;
  opacity: 0;
  animation: sysmap-ripple 4.2s ease-out infinite;
}

@keyframes sysmap-ripple {
  0% { transform: scale(1); opacity: 0.7; }
  60%, 100% { transform: scale(4.5); opacity: 0; }
}

.sysmap__node {
  opacity: 0;
  animation: sysmap-fade 0.6s ease-out 0.6s forwards;
}

.sysmap__label {
  font-family: var(--font-mono);
  font-size: 12px;
  letter-spacing: 0.14em;
  fill: var(--text-tertiary);
}

.sysmap__pulse {
  fill: var(--brand-emerald);
  filter: drop-shadow(0 0 4px var(--brand-emerald));
  opacity: 0;
  animation: sysmap-fade 0.4s ease-out 1.6s forwards;
}

.sysmap__pulse--gold {
  fill: var(--brand-gold);
  filter: drop-shadow(0 0 4px var(--brand-gold));
}

@keyframes sysmap-draw {
  to { stroke-dashoffset: 0; }
}

@keyframes sysmap-fade {
  to { opacity: 1; }
}

/* 使用者設定「減少動態效果」：直接顯示靜態的圖，不畫線、不流動 */
@media (prefers-reduced-motion: reduce) {
  .sysmap__link,
  .sysmap__node {
    animation: none;
    stroke-dashoffset: 0;
    opacity: 1;
  }

  .sysmap__pulses,
  .sysmap__ripple { display: none; }
}
</style>
