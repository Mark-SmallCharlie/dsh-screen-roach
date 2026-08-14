// dsh-screen-roach — 让一只写实的蟑螂在 DeepSeek Harness (DSH) 页面上爬行。
//
// 这是一个 DSH 动态 Cordis 插件的「Client 端函数体」。
// 用法：把本文件整体内容作为 cordis_define 的 code.client 传入，
// 然后用 cordis_run 激活（详见 README.md）。
//
// 纯 Client 端，无第三方依赖：JavaScript + SVG + SMIL 动画 + CSS。
return {
  inject: ['timer'],
  apply(ctx) {
    const slots = ctx.get('slots')
    if (slots === undefined) return

    styles.insert(`
      .roach-stage { position: fixed; inset: 0; pointer-events: none; overflow: hidden; z-index: 2147483000; }
      .roach-bug { position: absolute; left: 50%; top: 50%; pointer-events: auto; cursor: pointer; will-change: transform; }
      .roach-inner { animation: roachBob .22s ease-in-out infinite; }
      .roach-svg { display: block; filter: drop-shadow(0 3px 4px rgba(0,0,0,.42)); }
      @keyframes roachBob { 0%,100% { transform: translateY(0) } 50% { transform: translateY(1.5px) } }
    `)

    function leg(x, y, kx, ky, fx, fy, begin) {
      return `
        <g transform="translate(${x} ${y})">
          <g>
            <animateTransform attributeName="transform" type="rotate"
              values="-14 0 0; 16 0 0; -14 0 0" dur="0.24s" begin="${begin}s" repeatCount="indefinite"/>
            <path d="M0 0 L ${kx} ${ky} L ${fx} ${fy}" fill="none" stroke="#2c1a10" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M0 0 L ${kx} ${ky} L ${fx} ${fy}" fill="none" stroke="#6b4226" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
          </g>
        </g>`
    }

    const svg = `
      <svg class="roach-svg" viewBox="0 0 160 320" width="100" height="200" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="roachWing" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#8a5a33"/>
            <stop offset="0.45" stop-color="#6b4226"/>
            <stop offset="1" stop-color="#37200f"/>
          </linearGradient>
          <radialGradient id="roachPronotum" cx="0.5" cy="0.35" r="0.75">
            <stop offset="0" stop-color="#6b4226"/>
            <stop offset="0.7" stop-color="#4a2c17"/>
            <stop offset="1" stop-color="#24150b"/>
          </radialGradient>
        </defs>

        ${leg(46,118, -24,-12, -46,4, -0.12)}
        ${leg(114,118, 24,-12, 46,4, 0)}
        ${leg(42,160, -28,-2, -50,14, 0)}
        ${leg(118,160, 28,-2, 50,14, -0.12)}
        ${leg(45,200, -26,8, -46,24, -0.12)}
        ${leg(115,200, 26,8, 46,24, 0)}

        <path d="M76 296 L 66 322" fill="none" stroke="#24150b" stroke-width="4" stroke-linecap="round"/>
        <path d="M84 296 L 94 322" fill="none" stroke="#24150b" stroke-width="4" stroke-linecap="round"/>

        <ellipse cx="80" cy="290" rx="25" ry="16" fill="#37200f"/>
        <path d="M57 284 Q 80 290 103 284" fill="none" stroke="#24150b" stroke-width="1.5" opacity="0.7"/>
        <path d="M55 293 Q 80 299 105 293" fill="none" stroke="#24150b" stroke-width="1.5" opacity="0.7"/>

        <path d="M78 152 C 54 154 38 188 38 228 C 38 270 52 292 78 296 Z" fill="url(#roachWing)"/>
        <path d="M82 152 C 106 154 122 188 122 228 C 122 270 108 292 82 296 Z" fill="url(#roachWing)"/>
        <path d="M80 152 L 80 294" stroke="#24150b" stroke-width="2" opacity="0.55"/>
        <path d="M50 200 C 48 228 50 256 60 280" fill="none" stroke="#d9b38a" stroke-width="3" opacity="0.16"/>
        <path d="M110 200 C 112 228 110 256 100 280" fill="none" stroke="#d9b38a" stroke-width="3" opacity="0.16"/>

        <ellipse cx="80" cy="142" rx="37" ry="23" fill="url(#roachPronotum)"/>
        <ellipse cx="80" cy="142" rx="37" ry="23" fill="none" stroke="#9a6a3a" stroke-width="2.5"/>
        <ellipse cx="66" cy="138" rx="12" ry="14" fill="#24150b" opacity="0.55"/>
        <ellipse cx="94" cy="138" rx="12" ry="14" fill="#24150b" opacity="0.55"/>

        <ellipse cx="80" cy="106" rx="25" ry="19" fill="#3a2113"/>
        <ellipse cx="80" cy="100" rx="21" ry="12" fill="#4a2c17" opacity="0.7"/>

        <ellipse cx="65" cy="103" rx="7.5" ry="10" fill="#120a05"/>
        <ellipse cx="95" cy="103" rx="7.5" ry="10" fill="#120a05"/>
        <circle cx="67.5" cy="100" r="2" fill="#fff" opacity="0.7"/>
        <circle cx="97.5" cy="100" r="2" fill="#fff" opacity="0.7"/>

        <g transform="translate(66 98)">
          <g>
            <animateTransform attributeName="transform" type="rotate" values="-5 0 0; 6 0 0; -5 0 0" dur="0.32s" repeatCount="indefinite"/>
            <path d="M0 0 C -14 -26 -26 -44 -42 -60" fill="none" stroke="#9a6a3a" stroke-width="2.6" stroke-linecap="round"/>
          </g>
        </g>
        <g transform="translate(94 98)">
          <g>
            <animateTransform attributeName="transform" type="rotate" values="5 0 0; -6 0 0; 5 0 0" dur="0.32s" repeatCount="indefinite"/>
            <path d="M0 0 C 14 -26 26 -44 42 -60" fill="none" stroke="#9a6a3a" stroke-width="2.6" stroke-linecap="round"/>
          </g>
        </g>
      </svg>`

    const sim = {
      x: 20 + Math.random() * 60,
      y: 20 + Math.random() * 60,
      heading: Math.random() * 360,
      speed: 0.06,
      scatter: 0,
      wander: 120,
    }

    function bounce(sim) {
      const m = 5
      if (sim.x < m) { sim.x = m; sim.heading = 180 - sim.heading + (Math.random() * 2 - 1) * 30 }
      if (sim.x > 100 - m) { sim.x = 100 - m; sim.heading = 180 - sim.heading + (Math.random() * 2 - 1) * 30 }
      if (sim.y < m) { sim.y = m; sim.heading = -sim.heading + (Math.random() * 2 - 1) * 30 }
      if (sim.y > 100 - m) { sim.y = 100 - m; sim.heading = -sim.heading + (Math.random() * 2 - 1) * 30 }
    }

    function step(sim) {
      sim.wander -= 1
      if (sim.wander <= 0) {
        sim.wander = Math.floor(80 + Math.random() * 220)
        sim.heading += (Math.random() * 2 - 1) * 110
        sim.speed = 0.035 + Math.random() * 0.09
      }
      if (sim.scatter > 0) {
        sim.scatter *= 0.9
        if (sim.scatter < 0.4) sim.scatter = 0
      }
      const s = sim.speed + sim.scatter
      const r = sim.heading * Math.PI / 180
      sim.x += Math.cos(r) * s
      sim.y += Math.sin(r) * s
      bounce(sim)
    }

    function Cockroach() {
      const force = React.useState(0)[1]
      React.useEffect(() => {
        return ctx.interval(() => { step(sim); force(n => n + 1) }, 16)
      }, [])
      const angle = sim.heading + 90
      const scatter = () => {
        sim.scatter = 3.0
        sim.heading = Math.random() * 360
        force(n => n + 1)
      }
      return React.createElement('div',
        { className: 'roach-stage', 'aria-hidden': 'true' },
        React.createElement('div',
          {
            className: 'roach-bug',
            style: { left: sim.x + '%', top: sim.y + '%', transform: 'translate(-50%,-50%) rotate(' + angle + 'deg)' },
            onClick: scatter,
            title: '蟑螂',
          },
          React.createElement('div', { className: 'roach-inner', dangerouslySetInnerHTML: { __html: svg } }),
        ),
      )
    }

    slots.inject('shell.overlay', () => slots.register(
      { name: 'shell.overlay', id: 'cockroach-roamer', order: 0, label: '蟑螂' },
      () => React.createElement(Cockroach),
    ))
  },
}
