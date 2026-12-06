import { useState } from 'react'

const ASSETS = [
  { id: 'btc', sym: 'BTC', name: 'Bitcoin',  price: 96412.35, chg:  2.41, bal: 0.4213, color: '#f7931a' },
  { id: 'eth', sym: 'ETH', name: 'Ethereum', price:  3412.08, chg: -1.18, bal: 3.912,  color: '#627eea' },
  { id: 'sol', sym: 'SOL', name: 'Solana',   price:   198.44, chg:  5.72, bal: 24.5,   color: '#14f195' },
  { id: 'xrp', sym: 'XRP',  name: 'XRP',      price:     2.31, chg: -0.64, bal: 1840,   color: '#5a6b7d' },
]
const SEED = 'ridge canyon velvet orbit paddle lunar fabric timber cactus marble summit anchor'.split(' ')
const money = (n) => '$' + n.toLocaleString('en-US', { maximumFractionDigits: 2 })

function series(seed, n = 30) {
  const out = []; let v = 50
  for (let i = 0; i < n; i++) { v += Math.sin(seed + i * 1.7) * 7 + Math.cos(seed * 2 + i) * 3; out.push(Math.max(5, Math.min(95, v))) }
  return out
}
const path = (d) => d.map((y, i) => (i ? 'L' : 'M') + (i / (d.length - 1)) * 100 + ' ' + (100 - y)).join(' ')

function Line({ d, up }) {
  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" style={{ width: '100%', height: 150 }}>
      <defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor={up ? '#34d399' : '#f87171'} stopOpacity=".28" />
        <stop offset="100%" stopColor={up ? '#34d399' : '#f87171'} stopOpacity="0" />
      </linearGradient></defs>
      <path d={path(d) + ' L100 100 L0 100 Z'} fill="url(#g)" />
      <path d={path(d)} fill="none" stroke={up ? '#34d399' : '#f87171'} strokeWidth="1.6" vectorEffect="non-scaling-stroke" />
    </svg>
  )
}

function Donut({ parts }) {
  const R = 54, C = 2 * Math.PI * R; let acc = 0
  return (
    <svg viewBox="0 0 140 140" className="donut">
      <circle cx="70" cy="70" r={R} fill="none" stroke="#191d23" strokeWidth="15" />
      {parts.map((p, i) => {
        const len = p.pct * C
        const el = <circle key={i} cx="70" cy="70" r={R} fill="none" stroke={p.color} strokeWidth="15"
          strokeDasharray={len + ' ' + (C - len)} strokeDashoffset={-acc} transform="rotate(-90 70 70)" />
        acc += len; return el
      })}
    </svg>
  )
}

export default function App() {
  const [onboard, setOnboard] = useState(true)
  const [slide, setSlide] = useState(0)
  const [asset, setAsset] = useState(null)
  const [sheet, setSheet] = useState(null)

  const total = ASSETS.reduce((s, a) => s + a.price * a.bal, 0)
  const parts = ASSETS.map((a) => ({ color: a.color, pct: (a.price * a.bal) / total }))

  if (onboard) {
    const slides = [
      ['Own your crypto', 'Your keys, your coins. No accounts, no custodian, no one to ask permission from.'],
      ['Back up your wallet', 'Twelve words are the only way back in. Write them down, offline, twice.'],
      ['Your recovery phrase', null],
    ]
    return (
      <div className="app" style={{ justifyContent: 'space-between' }}>
        <div className="row between" style={{ paddingTop: 8 }}>
          <span className="label">Exodus</span>
          <span className="muted">{slide + 1} / 3</span>
        </div>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <h1 style={{ fontSize: 30, letterSpacing: -1, lineHeight: 1.15 }}>{slides[slide][0]}</h1>
          {slides[slide][1] && <p className="muted" style={{ marginTop: 12, fontSize: 15, lineHeight: 1.5 }}>{slides[slide][1]}</p>}
          {slide === 2 && (
            <div className="seed">
              {SEED.map((w, i) => <div key={w}><b>{i + 1}</b>{w}</div>)}
            </div>
          )}
        </div>
        <div>
          <div className="row" style={{ gap: 6, justifyContent: 'center', marginBottom: 18 }}>
            {[0, 1, 2].map((i) => <span key={i} className={'dot' + (i === slide ? ' on' : '')} />)}
          </div>
          <button className="btn" onClick={() => (slide < 2 ? setSlide(slide + 1) : setOnboard(false))}>
            {slide < 2 ? 'Continue' : "I've backed it up"}
          </button>
        </div>
      </div>
    )
  }

  if (asset) {
    const d = series(asset.price, 40), up = asset.chg >= 0
    return (
      <div className="app">
        <div className="row">
          <button className="back" onClick={() => setAsset(null)}>‹</button>
          <div className="coin" style={{ background: asset.color }}>{asset.sym}</div>
          <div style={{ marginLeft: 12 }}>
            <h2 style={{ fontSize: 17 }}>{asset.name}</h2>
            <p className="muted">{asset.sym}</p>
          </div>
        </div>
        <div style={{ marginTop: 22 }}>
          <div className="big">{money(asset.price)}</div>
          <span className={'pill ' + (up ? 'up' : 'down')} style={{ marginTop: 8, display: 'inline-block' }}>
            {up ? '▲' : '▼'} {Math.abs(asset.chg)}% 24h
          </span>
        </div>
        <Line d={d} up={up} />
        <div className="row between" style={{ margin: '18px 0 4px' }}>
          <span className="muted">Holdings</span>
          <span style={{ fontWeight: 700 }}>{asset.bal} {asset.sym}</span>
        </div>
        <div className="muted">{money(asset.bal * asset.price)}</div>
        <div className="actions" style={{ marginTop: 22 }}>
          <button className="act" onClick={() => setSheet('send')}><span>↑</span>Send</button>
          <button className="act" onClick={() => setSheet('receive')}><span>↓</span>Receive</button>
          <button className="act" onClick={() => setSheet('swap')}><span>⇄</span>Swap</button>
          <button className="act" onClick={() => setSheet('send')}><span>＋</span>Buy</button>
        </div>
        <p className="label">Transactions</p>
        {[1, 2, 3].map((i) => (
          <div key={i} className="asset" style={{ marginTop: 8 }}>
            <div className="coin" style={{ background: '#1e242c', color: '#8b94a3' }}>{i === 2 ? '↓' : '↑'}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 600 }}>{i === 2 ? 'Received' : 'Sent'}</div>
              <div className="muted">Dec {7 - i}, 2026</div>
            </div>
            <div style={{ fontSize: 14, fontWeight: 700, color: i === 2 ? 'var(--up)' : 'var(--txt)' }}>
              {i === 2 ? '+' : '−'}0.0{i}42 {asset.sym}
            </div>
          </div>
        ))}
        {sheet && <Sheet kind={sheet} asset={asset} close={() => setSheet(null)} />}
      </div>
    )
  }

  return (
    <div className="app">
      <div className="row between">
        <div>
          <p className="label">Total portfolio</p>
          <h1 className="big">{money(total)}</h1>
          <span className="pill up" style={{ marginTop: 6, display: 'inline-block' }}>▲ 3.18%</span>
        </div>
        <div className="coin" style={{ background: '#1e242c', width: 38, height: 38 }}>◉</div>
      </div>

      <div className="donut-wrap">
        <Donut parts={parts} />
        <div className="donut-mid">
          <div>
            <div style={{ fontSize: 11 }} className="muted">Allocations</div>
            <div style={{ fontWeight: 700 }}>{ASSETS.length} assets</div>
          </div>
        </div>
      </div>

      <div className="actions">
        <button className="act" onClick={() => setSheet('receive')}><span>↓</span>Receive</button>
        <button className="act" onClick={() => setSheet('send')}><span>↑</span>Send</button>
        <button className="act" onClick={() => setSheet('swap')}><span>⇄</span>Swap</button>
        <button className="act" onClick={() => setSheet('send')}><span>＋</span>Buy</button>
      </div>

      <p className="label" style={{ marginBottom: 10 }}>Your assets</p>
      {ASSETS.map((a) => {
        const up = a.chg >= 0
        return (
          <div key={a.id} className="asset" onClick={() => setAsset(a)}>
            <div className="coin" style={{ background: a.color }}>{a.sym}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 15, fontWeight: 600 }}>{a.name}</div>
              <div className="muted">{a.bal} {a.sym}</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: 15, fontWeight: 600 }}>{money(a.bal * a.price)}</div>
              <div className={'pill ' + (up ? 'up' : 'down')}>{up ? '▲' : '▼'} {Math.abs(a.chg)}%</div>
            </div>
          </div>
        )
      })}
      {sheet && <Sheet kind={sheet} close={() => setSheet(null)} />}
    </div>
  )
}

function Sheet({ kind, asset, close }) {
  const a = asset || ASSETS[0]
  return (
    <div className="sheet-bg" onClick={close}>
      <div className="sheet" onClick={(e) => e.stopPropagation()}>
        <div className="grab" />
        {kind === 'receive' && (
          <>
            <h2 style={{ fontSize: 19 }}>Receive {a.sym}</h2>
            <div className="qr">
              <svg viewBox="0 0 21 21" shapeRendering="crispEdges">
                <rect width="21" height="21" fill="#fff" />
                {Array.from({ length: 441 }).map((_, i) => {
                  const x = i % 21, y = Math.floor(i / 21)
                  const on = (x * 7 + y * 13 + (x ^ y)) % 3 === 0
                  return on ? <rect key={i} x={x} y={y} width="1" height="1" fill="#000" /> : null
                })}
              </svg>
            </div>
            <p className="addr">bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh</p>
            <button className="btn" onClick={close}>Copy address</button>
          </>
        )}
        {kind === 'send' && (
          <>
            <h2 style={{ fontSize: 19 }}>Send {a.sym}</h2>
            <input className="field" placeholder="Recipient address" />
            <input className="field" placeholder={'Amount in ' + a.sym} inputMode="decimal" />
            <div className="row between" style={{ marginTop: 12 }}>
              <span className="muted">Network fee</span>
              <span className="muted">0.000012 BTC · ~2 min</span>
            </div>
            <button className="btn" onClick={close}>Review &amp; send</button>
          </>
        )}
        {kind === 'swap' && (
          <>
            <h2 style={{ fontSize: 19 }}>Swap</h2>
            <input className="field" placeholder="You pay" />
            <input className="field" placeholder="You receive" />
            <div className="row between" style={{ marginTop: 12 }}>
              <span className="muted">Rate</span>
              <span className="muted">1 {a.sym} = $—</span>
            </div>
            <button className="btn" onClick={close}>Get quote</button>
          </>
        )}
      </div>
    </div>
  )
}
