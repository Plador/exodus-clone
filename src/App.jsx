import { useEffect, useState } from 'react'
import { App as CapApp } from '@capacitor/app'
import { registerPlugin } from '@capacitor/core'

const Updater = registerPlugin('Updater')

const ASSETS = [
  { id: 'usdt', sym: 'USDT', name: 'Tether USD', price: 0.9993,   chg:  0.5,  bal: 0.491108, color: '#26a17b', logo: '\u20ae' },
  { id: 'eth',  sym: 'ETH',  name: 'Ethereum',   price: 1436.82,  chg:  8.7,  bal: 0,        color: '#6b74c9', logo: '\u25c6' },
  { id: 'btc',  sym: 'BTC',  name: 'Bitcoin',    price: 96412.35, chg:  2.41, bal: 0,        color: '#f7931a', logo: '\u20bf' },
  { id: 'sol',  sym: 'SOL',  name: 'Solana',     price: 198.44,   chg:  5.72, bal: 0,        color: '#14f195', logo: '\u25ce' },
  { id: 'xrp',  sym: 'XRP',  name: 'XRP',        price: 2.31,     chg: -0.64, bal: 0,        color: '#5a6b7d', logo: '\u2715' },
]
const SEED = 'ridge canyon velvet orbit paddle lunar fabric timber cactus marble summit anchor'.split(' ')
const money = (n) => '$' + n.toLocaleString('en-US', { maximumFractionDigits: 2 })

function series(seed, n = 40) {
  const out = []; let v = 50
  for (let i = 0; i < n; i++) { v += Math.sin(seed + i * 1.7) * 7 + Math.cos(seed * 2 + i) * 3; out.push(Math.max(5, Math.min(95, v))) }
  return out
}
const path = (d) => d.map((y, i) => (i ? 'L' : 'M') + (i / (d.length - 1)) * 100 + ' ' + (100 - y)).join(' ')

export default function App() {
  const [onboard, setOnboard] = useState(true)
  const [slide, setSlide] = useState(0)
  const [asset, setAsset] = useState(null)
  const [sheet, setSheet] = useState(null)
  const [update, setUpdate] = useState(null)

  const total = ASSETS.reduce((s, a) => s + a.price * a.bal, 0)
  const [whole, cents] = total.toFixed(2).split('.')

  useEffect(() => {
    (async () => {
      try {
        const info = await CapApp.getInfo()
        const r = await fetch('https://api.github.com/repos/Plador/exodus-clone/releases/latest')
        if (!r.ok) return
        const j = await r.json()
        const latest = parseInt(String(j.tag_name || '').replace(/\D/g, ''), 10)
        if (latest && latest > parseInt(info.build, 10)) {
          setUpdate({ url: j.assets && j.assets[0] ? j.assets[0].browser_download_url : null, v: latest })
        }
      } catch (e) {}
    })()
  }, [])

  const install = async () => {
    if (!update || !update.url) return
    try { await Updater.downloadAndInstall({ url: update.url }) } catch (e) { alert('Update failed: ' + e.message) }
  }

  if (onboard) {
    const slides = [
      ['Own your crypto', 'Your keys, your coins. No accounts, no custodian, no one to ask permission from.'],
      ['Back up your wallet', 'Twelve words are the only way back in. Write them down, offline, twice.'],
      ['Your recovery phrase', null],
    ]
    return (
      <div className="app onboard">
        <div className="row between">
          <span className="label">Exodus</span>
          <span className="muted">{slide + 1} / 3</span>
        </div>
        <div className="obbody">
          <h1>{slides[slide][0]}</h1>
          {slides[slide][1] && <p className="muted">{slides[slide][1]}</p>}
          {slide === 2 && (
            <div className="seed">
              {SEED.map((w, i) => <div key={w}><b>{i + 1}</b>{w}</div>)}
            </div>
          )}
        </div>
        <div>
          <div className="dots">{[0, 1, 2].map((i) => <span key={i} className={'dot' + (i === slide ? ' on' : '')} />)}</div>
          <button className="cta" onClick={() => (slide < 2 ? setSlide(slide + 1) : setOnboard(false))}>
            {slide < 2 ? 'Continue' : "I've backed it up"}
          </button>
        </div>
      </div>
    )
  }

  if (asset) {
    const up = asset.chg >= 0, d = series(asset.price)
    return (
      <div className="app detail">
        <div className="row">
          <button className="back" onClick={() => setAsset(null)}>{'\u2039'}</button>
          <div className="logo" style={{ background: asset.color }}>{asset.logo}</div>
          <div style={{ marginLeft: 12 }}>
            <h2>{asset.name}</h2>
            <p className="muted">{asset.sym}</p>
          </div>
        </div>
        <div className="pricehead">
          <div className="big">{money(asset.price)}</div>
          <span className={'chg ' + (up ? 'up' : 'down')}>{up ? '\u25b2' : '\u25bc'} {Math.abs(asset.chg)}%</span>
        </div>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="chart">
          <defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={up ? '#34d399' : '#f87171'} stopOpacity=".3" />
            <stop offset="100%" stopColor={up ? '#34d399' : '#f87171'} stopOpacity="0" />
          </linearGradient></defs>
          <path d={path(d) + ' L100 100 L0 100 Z'} fill="url(#g)" />
          <path d={path(d)} fill="none" stroke={up ? '#34d399' : '#f87171'} strokeWidth="1.6" vectorEffect="non-scaling-stroke" />
        </svg>
        <div className="row between">
          <span className="muted">Holdings</span>
          <span style={{ fontWeight: 700 }}>{asset.bal} {asset.sym}</span>
        </div>
        <div className="muted">{money(asset.bal * asset.price)}</div>
        <div className="pills" style={{ marginTop: 18 }}>
          <button className="pill primary" onClick={() => setSheet('buy')}><span>{'\u2193'}</span>Buy</button>
          <button className="pill" onClick={() => setSheet('receive')}><span>{'\u2199'}</span>Receive</button>
          <button className="pill" onClick={() => setSheet('send')}><span>{'\u2197'}</span>Send</button>
          <button className="pill" onClick={() => setSheet('swap')}><span>{'\u21c4'}</span>Swap</button>
        </div>
        <p className="label" style={{ marginTop: 14 }}>Transactions</p>
        {[1, 2, 3].map((i) => (
          <div key={i} className="asset">
            <div className="logo flat">{i === 2 ? '\u2193' : '\u2191'}</div>
            <div className="mid">
              <div className="name">{i === 2 ? 'Received' : 'Sent'}</div>
              <div className="price">Dec {7 - i}, 2026</div>
            </div>
            <div className="right">
              <div className="amt" style={{ color: i === 2 ? '#34d399' : '#fff' }}>{i === 2 ? '+' : '\u2212'}0.0{i}42</div>
            </div>
          </div>
        ))}
        {sheet && <Sheet kind={sheet} asset={asset} close={() => setSheet(null)} />}
      </div>
    )
  }

  return (
    <div className="app">
      <div className="topbar">
        <button className="round glow"><span>{'\u2013'}</span></button>
        <div className="chip">+1,140.00</div>
        <div style={{ flex: 1 }} />
        <button className="round">{'\u2315'}</button>
        <button className="round">{'\u27f2'}</button>
      </div>

      <div className="ringwrap">
        <div className="ring" />
        <div className="center">
          <div className="balance">
            <span className="cur">$</span>
            <span className="whole">{whole}</span>
            <span className="cents">.{cents}</span>
          </div>
          <div className="walletlabel">Wallet</div>
        </div>
      </div>

      <div className="pills">
        <button className="pill primary" onClick={() => setSheet('buy')}><span>{'\u2193'}</span>Buy</button>
        <button className="pill" onClick={() => setSheet('receive')}><span>{'\u2199'}</span>Receive</button>
        <button className="pill" onClick={() => setSheet('send')}><span>{'\u2197'}</span>Send</button>
        <button className="pill" onClick={() => setSheet('sell')}><span>{'\u2191'}</span>Sell</button>
      </div>

      <div className="promo">
        <div className="btc">{'\u20bf'}</div>
        <div style={{ flex: 1 }}>
          <div className="promo-title">Pay with Bitcoin</div>
          <div className="promo-sub">Spend BTC from your Card</div>
        </div>
        <button className="x">{'\u2715'}</button>
      </div>

      {ASSETS.map((a) => {
        const up = a.chg >= 0
        return (
          <div key={a.id} className="asset" onClick={() => setAsset(a)}>
            <div className="logo" style={{ background: a.color }}>{a.logo}</div>
            <div className="mid">
              <div className="name">{a.name}</div>
              <div className="price">
                {money(a.price)} <span className={up ? 'up' : 'down'}>{up ? '+' : ''}{a.chg}%</span>
              </div>
            </div>
            <div className="right">
              {a.bal > 0
                ? <><div className="amt">{a.bal} {a.sym}</div><div className="fiat">{money(a.bal * a.price)}</div></>
                : <div className="sym">{a.sym}</div>}
            </div>
          </div>
        )
      })}

      <nav className="tabbar">
        <button className="tab active">{'\u25a4'}</button>
        <button className="tab">{'\u21c4'}</button>
        <button className="tab">{'\u0024'}</button>
      </nav>

      {sheet && <Sheet kind={sheet} asset={ASSETS[0]} close={() => setSheet(null)} />}
    </div>
  )
}

function Sheet({ kind, asset, close }) {
  return (
    <div className="sheetbg" onClick={close}>
      <div className="sheet" onClick={(e) => e.stopPropagation()}>
        <div className="grab" />
        {kind === 'receive' && (
          <>
            <h2>Receive {asset.sym}</h2>
            <div className="qr">
              <svg viewBox="0 0 21 21" shapeRendering="crispEdges">
                <rect width="21" height="21" fill="#fff" />
                {Array.from({ length: 441 }).map((_, i) => {
                  const x = i % 21, y = Math.floor(i / 21)
                  return (x * 7 + y * 13 + (x ^ y)) % 3 === 0 ? <rect key={i} x={x} y={y} width="1" height="1" fill="#000" /> : null
                })}
              </svg>
            </div>
            <p className="addr">bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh</p>
            <button className="cta" onClick={close}>Copy address</button>
          </>
        )}
        {kind === 'send' && (
          <>
            <h2>Send {asset.sym}</h2>
            <input className="field" placeholder="Recipient address" />
            <input className="field" placeholder={'Amount in ' + asset.sym} inputMode="decimal" />
            <div className="row between" style={{ marginTop: 12 }}>
              <span className="muted">Network fee</span>
              <span className="muted">0.000012 BTC {'\u00b7'} ~2 min</span>
            </div>
            <button className="cta" onClick={close}>Review &amp; send</button>
          </>
        )}
        {(kind === 'swap' || kind === 'sell') && (
          <>
            <h2>{kind === 'swap' ? 'Swap' : 'Sell ' + asset.sym}</h2>
            <input className="field" placeholder="You pay" />
            <input className="field" placeholder={kind === 'swap' ? 'You receive' : 'Amount in USD'} />
            <button className="cta" onClick={close}>{kind === 'swap' ? 'Get quote' : 'Continue'}</button>
          </>
        )}
        {kind === 'buy' && (
          <>
            <h2>Buy crypto</h2>
            <input className="field" placeholder="Amount in USD" inputMode="decimal" />
            <input className="field" placeholder="Pay with card" />
            <button className="cta" onClick={close}>Continue</button>
          </>
        )}
      </div>
    </div>
  )
}