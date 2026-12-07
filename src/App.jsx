import { useEffect, useState } from 'react'
import { App as CapApp } from '@capacitor/app'
import { registerPlugin } from '@capacitor/core'

const Updater = registerPlugin('Updater')

const RAW = `BTC|Bitcoin|96412.35
ETH|Ethereum|1436.82
USDT|Tether USD|0.9993
BNB|BNB|612.44
SOL|Solana|198.44
XRP|XRP|2.31
USDC|USD Coin|1.00
ADA|Cardano|0.8912
DOGE|Dogecoin|0.3215
TRX|TRON|0.2418
AVAX|Avalanche|38.72
LINK|Chainlink|22.14
DOT|Polkadot|7.42
POL|Polygon|0.4812
TON|Toncoin|5.62
SHIB|Shiba Inu|0.00002214
LTC|Litecoin|104.28
BCH|Bitcoin Cash|452.11
UNI|Uniswap|13.44
XLM|Stellar|0.3912
ATOM|Cosmos|6.84
ETC|Ethereum Classic|26.12
ICP|Internet Computer|10.24
FIL|Filecoin|4.92
HBAR|Hedera|0.2144
APT|Aptos|8.91
ARB|Arbitrum|0.7124
OP|Optimism|1.842
NEAR|NEAR Protocol|5.12
VET|VeChain|0.0442
IMX|Immutable|1.284
GRT|The Graph|0.1942
INJ|Injective|22.14
RENDER|Render|6.42
AAVE|Aave|162.44
MKR|Maker|1420.12
ALGO|Algorand|0.3412
FTM|Fantom|0.7421
SAND|The Sandbox|0.3842
MANA|Decentraland|0.4122
AXS|Axie Infinity|5.44
EGLD|MultiversX|28.14
THETA|Theta Network|1.442
XTZ|Tezos|0.8124
FLOW|Flow|0.6124
CHZ|Chiliz|0.0642
ENJ|Enjin Coin|0.1842
BAT|Basic Attention|0.2412
ZEC|Zcash|48.12
DASH|Dash|32.44
XMR|Monero|198.42
NEO|Neo|12.44
IOTA|IOTA|0.2142
QTUM|Qtum|3.12
KSM|Kusama|24.12
CRV|Curve DAO|0.6412
COMP|Compound|48.12
SNX|Synthetix|2.14
SUSHI|SushiSwap|0.8842
YFI|yearn.finance|7120.44
1INCH|1inch|0.3242
BAL|Balancer|2.44
ZRX|0x Protocol|0.3842
ANKR|Ankr|0.0242
CELO|Celo|0.6124
KAVA|Kava|0.4422
BAND|Band Protocol|1.24
STORJ|Storj|0.4421
OCEAN|Ocean Protocol|0.5124
KNC|Kyber Network|0.5242
LRC|Loopring|0.2412
DYDX|dYdX|1.124
GMX|GMX|28.44
LDO|Lido DAO|1.942
RPL|Rocket Pool|12.44
EIGEN|EigenLayer|3.42
WIF|dogwifhat|2.84
BONK|Bonk|0.00003142
JUP|Jupiter|0.8421
PYTH|Pyth Network|0.3412
TIA|Celestia|5.12
SEI|Sei|0.3842
SUI|Sui|3.44
STX|Stacks|1.442
ORDI|ORDI|22.14
RUNE|THORChain|4.12
FET|Artificial Superintelligence|1.342
AGIX|SingularityNET|0.6124
AKT|Akash Network|2.44
AR|Arweave|18.42
HNT|Helium|5.24
TAO|Bittensor|412.44
KAS|Kaspa|0.1142
XEC|eCash|0.00004212
BSV|Bitcoin SV|48.12
EOS|EOS|0.5842
WAXP|WAX|0.04212
ONT|Ontology|0.2142
ZIL|Zilliqa|0.02142
ICX|ICON|0.1442
SC|Siacoin|0.004212
DGB|DigiByte|0.009124
RVN|Ravencoin|0.02124
XVG|Verge|0.006142
NANO|Nano|0.9124
DAI|Dai|1.0002
TUSD|TrueUSD|0.9984
USDD|USDD|0.9996
FDUSD|First Digital USD|0.9991
PYUSD|PayPal USD|1.0001
USDP|Pax Dollar|0.9994
GUSD|Gemini Dollar|1.0002
LUSD|Liquity USD|0.9988
FRAX|Frax|0.9972
PEPE|Pepe|0.000009842
FLOKI|Floki|0.0001424
MEME|Memecoin|0.004421
BRETT|Brett|0.06412
MOG|Mog Coin|0.000001242
TURBO|Turbo|0.004212
CAKE|PancakeSwap|2.42
PENDLE|Pendle|4.84
ENA|Ethena|0.4421
ETHFI|ether.fi|1.284
STRK|Starknet|0.3242
ZK|zkSync|0.1242
MNT|Mantle|0.7421
BLAST|Blast|0.004212
GALA|Gala|0.02412
ILV|Illuvium|22.14
APE|ApeCoin|0.8842
RON|Ronin|1.442
PRIME|Echelon Prime|8.42
BEAM|Beam|0.01412
WLD|Worldcoin|1.842
SCRT|Secret|0.2842
CRO|Cronos|0.0842
KCS|KuCoin|9.42
OKB|OKB|48.12
BGB|Bitget Token|4.12
GT|GateToken|12.44
LEO|UNUS SED LEO|8.12
MX|MX Token|3.42
WBT|WhiteBIT|24.12
XDC|XDC Network|0.0621
CKB|Nervos Network|0.008421
ROSE|Oasis|0.0642
CFX|Conflux|0.1242
ASTR|Astar|0.0421
MINA|Mina Protocol|0.3421
DYM|Dymension|0.8421
OSMO|Osmosis|0.4212
JUNO|Juno|0.0642
ONE|Harmony|0.01412
COTI|COTI|0.0642
DUSK|Dusk|0.1242
ARDR|Ardor|0.0642
LSK|Lisk|0.8421
STEEM|Steem|0.1842
HIVE|Hive|0.2142
GNO|Gnosis|142.44
MLN|Enzyme|18.42
NMR|Numeraire|14.42
REP|Augur|0.8842
BNT|Bancor|0.4421
REN|Ren|0.0442
SXP|Solar|0.2142
MTL|Metal DAO|0.8842
POWR|Powerledger|0.1842
DENT|Dent|0.000842
HOT|Holo|0.001242
IOST|IOST|0.004212
QNT|Quant|72.14
LPT|Livepeer|8.42
MASK|Mask Network|2.14
SSV|SSV Network|18.42
FLR|Flare|0.01412
JASMY|JasmyCoin|0.01412
BLUR|Blur|0.1842
LOOKS|LooksRare|0.0242
SFP|SafePal|0.6421
TWT|Trust Wallet|0.8842
ELF|aelf|0.3242
MAGIC|Magic|0.2412
VOXEL|Voxies|0.1242
HIGH|Highstreet|0.8421
GHST|Aavegotchi|0.6421
LUNC|Terra Classic|0.0000642
USTC|TerraClassicUSD|0.01412`

const ASSETS = RAW.trim().split('\n').map((line) => {
  const [sym, name, price] = line.split('|')
  let h = 0
  for (let i = 0; i < sym.length; i++) h = (h * 31 + sym.charCodeAt(i)) % 360
  return {
    id: sym.toLowerCase(), sym, name, price: parseFloat(price),
    chg: ((h % 900) - 450) / 100,
    bal: sym === 'USDT' ? 0.491108 : 0,
    color: 'hsl(' + h + ' 58% 45%)',
  }
})

const SEED = 'ridge canyon velvet orbit paddle lunar fabric timber cactus marble summit anchor'.split(' ')
const STABLE = ['USDT','USDC','DAI','TUSD','USDD','FDUSD','PYUSD','USDP','GUSD','LUSD','FRAX']
const money = (n) => '$' + n.toLocaleString('en-US', { maximumFractionDigits: n < 1 ? 6 : 2 })

function Coin({ a }) {
  return (
    <span className="logo">
      <span className="fb" style={{ background: a.color }}>{a.sym.slice(0, 3)}</span>
      <img src={'icons/' + a.id + '.png'} alt="" loading="lazy" onError={(e) => { e.currentTarget.style.display = 'none' }} />
    </span>
  )
}

const IcoWallet = ({ on }) => (
  <svg viewBox="0 0 24 24" className="ico">
    <rect x="2.5" y="6" width="19" height="13" rx="4" fill={on ? '#7c5bff' : 'rgba(255,255,255,.4)'} />
    <rect x="2.5" y="6" width="19" height="4.5" rx="2.2" fill={on ? '#a98cff' : 'rgba(255,255,255,.26)'} />
    <circle cx="16.8" cy="13.6" r="1.6" fill="#fff" />
  </svg>
)
const IcoSwap = () => (
  <svg viewBox="0 0 24 24" className="ico">
    <path d="M3 8.5h13m0 0-3.6-3.6M16 8.5l-3.6 3.6" fill="none" stroke="#fff" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M21 15.5H8m0 0 3.6-3.6M8 15.5l3.6 3.6" fill="none" stroke="rgba(255,255,255,.42)" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)
const IcoDollar = () => (
  <svg viewBox="0 0 24 24" className="ico">
    <defs><linearGradient id="dg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stopColor="#d8dbe2" /><stop offset="100%" stopColor="#8b8f99" />
    </linearGradient></defs>
    <circle cx="12" cy="12" r="9" fill="url(#dg)" />
    <text x="12" y="16.4" textAnchor="middle" fontSize="12" fontWeight="800" fill="#2b2f38">{'\u0024'}</text>
  </svg>
)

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
  const [q, setQ] = useState('')
  const [searching, setSearching] = useState(false)
  const [live, setLive] = useState({})
  const [tab, setTab] = useState('wallet')
  const [hidden, setHidden] = useState(false)
  const [promo, setPromo] = useState(true)
  const [from, setFrom] = useState('BTC')
  const [to, setTo] = useState('ETH')
  const [amt, setAmt] = useState('')
  const [usd, setUsd] = useState('')
  const [copied, setCopied] = useState(false)

  const px = (a) => { const v = live[a.sym] || a; return STABLE.includes(a.sym) ? { price: v.price, chg: 0 } : v }
  const bySym = (s) => ASSETS.find((a) => a.sym === s) || ASSETS[0]

  const total = ASSETS.reduce((s, a) => s + px(a).price * a.bal, 0)
  const [whole, cents] = total.toFixed(2).split('.')
  const list = (q ? ASSETS.filter((a) => (a.name + ' ' + a.sym).toLowerCase().includes(q.toLowerCase())) : ASSETS.slice().sort((x, y) => (y.bal > 0) - (x.bal > 0)))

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

  useEffect(() => {
    let stop = false
    const load = async () => {
      const map = {}
      try {
        const r = await fetch('https://data-api.binance.vision/api/v3/ticker/24hr')
        if (r.ok) {
          for (const k of await r.json()) {
            if (!k.symbol.endsWith('USDT')) continue
            const s = k.symbol.slice(0, -4)
            const pr = parseFloat(k.lastPrice)
            if (pr > 0) map[s] = { price: pr, chg: parseFloat(k.priceChangePercent) }
          }
        }
      } catch (e) {}
      if (!Object.keys(map).length) {
        try {
          const r = await fetch('https://api.bybit.com/v5/market/tickers?category=spot')
          if (r.ok) {
            const j = await r.json()
            for (const k of j.result.list) {
              if (!k.symbol.endsWith('USDT')) continue
              const s = k.symbol.slice(0, -4)
              const pr = parseFloat(k.lastPrice)
              if (pr > 0) map[s] = { price: pr, chg: parseFloat(k.price24hPcnt) * 100 }
            }
          }
        } catch (e) {}
      }
      if (!stop && Object.keys(map).length) setLive(map)
    }
    load()
    const t = setInterval(load, 10000)
    return () => { stop = true; clearInterval(t) }
  }, [])

  const install = async () => {
    if (!update || !update.url) return
    try { await Updater.downloadAndInstall({ url: update.url }) } catch (e) { alert('Update failed: ' + e.message) }
  }

  const copy = async (txt) => {
    try { await navigator.clipboard.writeText(txt) } catch (e) {}
    setCopied(true)
    setTimeout(() => setCopied(false), 1600)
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
    const lv = px(asset), up = lv.chg >= 0, d = series(lv.price)
    return (
      <div className="app detail">
        <div className="row">
          <button className="back" onClick={() => setAsset(null)}>{'\u2039'}</button>
          <Coin a={asset} />
          <div style={{ marginLeft: 12 }}>
            <h2>{asset.name}</h2>
            <p className="muted">{asset.sym}</p>
          </div>
        </div>
        <div className="pricehead">
          <div className="big">{money(lv.price)}</div>
          <span className={'chg ' + (up ? 'up' : 'down')}>{up ? '\u25b2' : '\u25bc'} {Math.abs(lv.chg).toFixed(2)}%</span>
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
          <span style={{ fontWeight: 600 }}>{asset.bal} {asset.sym}</span>
        </div>
        <div className="muted">{money(asset.bal * lv.price)}</div>
        <div className="pills" style={{ marginTop: 18 }}>
          <button className="pill primary" onClick={() => setSheet('buy')}><span>{'\u2193'}</span>Buy</button>
          <button className="pill" onClick={() => { setSheet('receive'); setCopied(false) }}><span>{'\u2199'}</span>Receive</button>
          <button className="pill" onClick={() => setSheet('send')}><span>{'\u2197'}</span>Send</button>
          <button className="pill" onClick={() => { setFrom(asset.sym); setTab('swap'); setAsset(null) }}><span>{'\u21c4'}</span>Swap</button>
        </div>
        <div className="row between" style={{ marginTop: 16 }}>
          <p className="label">Transactions</p>
          <button className="link" onClick={() => setSheet('history')}>See all</button>
        </div>
        {[1, 2, 3].map((i) => (
          <div key={i} className="asset">
            <div className="txicon">{i === 2 ? '\u2193' : '\u2191'}</div>
            <div className="mid">
              <div className="name">{i === 2 ? 'Received' : 'Sent'}</div>
              <div className="price">Dec {7 - i}, 2026</div>
            </div>
            <div className="right">
              <div className="amt" style={{ color: i === 2 ? '#34d399' : '#fff' }}>{i === 2 ? '+' : '\u2212'}0.0{i}42</div>
            </div>
          </div>
        ))}
        {sheet && <Sheet kind={sheet} asset={asset} close={() => setSheet(null)} px={px} copied={copied} copy={copy} />}
      </div>
    )
  }

  const outAmt = amt ? (parseFloat(amt) || 0) * px(bySym(from)).price / px(bySym(to)).price : 0
  const usdOut = usd ? parseFloat(usd) || 0 : 0

  return (
    <div className="app">
      {update && (
        <div className="banner">
          <span>Version {update.v} available</span>
          <button onClick={install}>Update</button>
        </div>
      )}

      {tab === 'wallet' && (
        <>
          <div className="topbar">
            <button className="round brand" onClick={() => setHidden(!hidden)}><span>{hidden ? '\u25cb' : '\u2013'}</span></button>
            <div className="chip">+1,140.00</div>
            <div style={{ flex: 1 }} />
            <button className="round" onClick={() => { setSearching(!searching); setQ('') }}>
              <svg viewBox="0 0 24 24" className="ico"><circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.8" /><path d="M16 16l4.5 4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
            </button>
            <button className="round" onClick={() => setSheet('history')}>
              <svg viewBox="0 0 24 24" className="ico"><path d="M4 12a8 8 0 1 1 2.4 5.7M4 12V7m0 5h5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
          </div>

          {searching && (
            <input className="field search" autoFocus placeholder="Search assets" value={q} onChange={(e) => setQ(e.target.value)} />
          )}

          <div className="ringwrap">
            <div className="ring" />
            <div className="center">
              <div className="balance">
                <span className="cur">$</span>
                <span className="whole">{hidden ? '\u2022\u2022' : whole}</span>
                {!hidden && <span className="cents">.{cents}</span>}
              </div>
              <div className="walletlabel">Wallet</div>
            </div>
          </div>

          <div className="pills">
            <button className="pill primary" onClick={() => setSheet('buy')}><span>{'\u2193'}</span>Buy</button>
            <button className="pill" onClick={() => { setSheet('receive'); setCopied(false) }}><span>{'\u2199'}</span>Receive</button>
            <button className="pill" onClick={() => setSheet('send')}><span>{'\u2197'}</span>Send</button>
            <button className="pill" onClick={() => setSheet('sell')}><span>{'\u2191'}</span>Sell</button>
          </div>

          {promo && !q && (
            <div className="promo">
              <div className="btc">{'\u20bf'}</div>
              <div style={{ flex: 1 }}>
                <div className="promo-title">Pay with Bitcoin</div>
                <div className="promo-sub">Spend BTC from your Card</div>
              </div>
              <button className="x" onClick={() => setPromo(false)}>{'\u2715'}</button>
            </div>
          )}

          <div className="row between" style={{ margin: '4px 2px 8px' }}>
            <span className="label"><i className="livedot" />{q ? 'Results' : 'All assets'}</span>
            <span className="muted">{list.length}</span>
          </div>

          {list.map((a) => {
            const lv = px(a), up = lv.chg >= 0
            return (
              <div key={a.id} className="asset" onClick={() => setAsset(a)}>
                <Coin a={a} />
                <div className="mid">
                  <div className="name">{a.name}</div>
                  <div className="price tick" key={lv.price}>
                    {money(lv.price)} <span className={up ? 'up' : 'down'}>{up ? '+' : ''}{lv.chg.toFixed(2)}%</span>
                  </div>
                </div>
                <div className="right">
                  {a.bal > 0
                    ? <><div className="amt">{a.bal} {a.sym}</div><div className="fiat">{money(a.bal * lv.price)}</div></>
                    : <div className="sym">{a.sym}</div>}
                </div>
              </div>
            )
          })}
          {list.length === 0 && <p className="muted" style={{ textAlign: 'center', padding: 24 }}>No assets match "{q}"</p>}
        </>
      )}

      {tab === 'swap' && (
        <div className="pane">
          <h1>Swap</h1>
          <p className="muted" style={{ marginTop: 6 }}>Trade one asset for another, instantly.</p>
          <div className="swbox">
            <span className="label">You pay</span>
            <div className="row" style={{ gap: 10, marginTop: 8 }}>
              <input className="swin" placeholder="0.00" inputMode="decimal" value={amt} onChange={(e) => setAmt(e.target.value)} />
              <select className="sel" value={from} onChange={(e) => setFrom(e.target.value)}>
                {ASSETS.map((a) => <option key={a.id} value={a.sym}>{a.sym}</option>)}
              </select>
            </div>
            <div className="muted" style={{ marginTop: 8 }}>{'\u2248'} {money((parseFloat(amt) || 0) * px(bySym(from)).price)}</div>
          </div>
          <div className="swarrow">{'\u2193'}</div>
          <div className="swbox">
            <span className="label">You receive</span>
            <div className="row" style={{ gap: 10, marginTop: 8 }}>
              <input className="swin" readOnly value={outAmt ? outAmt.toFixed(6) : ''} placeholder="0.00" />
              <select className="sel" value={to} onChange={(e) => setTo(e.target.value)}>
                {ASSETS.map((a) => <option key={a.id} value={a.sym}>{a.sym}</option>)}
              </select>
            </div>
            <div className="muted" style={{ marginTop: 8 }}>1 {from} = {(px(bySym(from)).price / px(bySym(to)).price).toFixed(6)} {to}</div>
          </div>
          <button className="cta" disabled={!outAmt} onClick={() => setSheet('quote')}>Review swap</button>
        </div>
      )}

      {tab === 'buy' && (
        <div className="pane">
          <h1>Buy crypto</h1>
          <p className="muted" style={{ marginTop: 6 }}>Fund your wallet with a card or bank transfer.</p>
          <div className="swbox">
            <span className="label">Amount in USD</span>
            <input className="swin" placeholder="0.00" inputMode="decimal" value={usd} onChange={(e) => setUsd(e.target.value)} />
          </div>
          <div className="swbox">
            <span className="label">Buy</span>
            <select className="sel full" value={from} onChange={(e) => setFrom(e.target.value)}>
              {ASSETS.map((a) => <option key={a.id} value={a.sym}>{a.name} ({a.sym})</option>)}
            </select>
            <div className="muted" style={{ marginTop: 8 }}>You get {'\u2248'} {(usdOut / px(bySym(from)).price).toFixed(6)} {from}</div>
          </div>
          <div className="row between" style={{ marginTop: 14 }}>
            <span className="muted">Processing fee</span>
            <span className="muted">1.5%</span>
          </div>
          <button className="cta" disabled={!usdOut} onClick={() => setSheet('bought')}>Continue</button>
        </div>
      )}

      <nav className="tabbar">
        <button className={'tab' + (tab === 'wallet' ? ' on' : '')} onClick={() => setTab('wallet')}><IcoWallet on={tab === 'wallet'} /></button>
        <button className={'tab' + (tab === 'swap' ? ' on' : '')} onClick={() => setTab('swap')}><IcoSwap /></button>
        <button className={'tab' + (tab === 'buy' ? ' on' : '')} onClick={() => setTab('buy')}><IcoDollar /></button>
      </nav>

      {sheet && <Sheet kind={sheet} asset={ASSETS[2]} close={() => setSheet(null)} px={px} copied={copied} copy={copy} from={from} to={to} amt={amt} outAmt={outAmt} usd={usdOut} />}
    </div>
  )
}

function Sheet({ kind, asset, close, px, copied, copy, from, to, amt, outAmt, usd }) {
  const addr = 'bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh'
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
            <p className="addr">{addr}</p>
            <button className="cta" onClick={() => copy(addr)}>{copied ? 'Copied' : 'Copy address'}</button>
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
            <button className="cta" onClick={() => close()}>Review &amp; send</button>
          </>
        )}
        {(kind === 'swap' || kind === 'sell') && (
          <>
            <h2>{kind === 'swap' ? 'Swap' : 'Sell ' + asset.sym}</h2>
            <input className="field" placeholder="You pay" />
            <input className="field" placeholder={kind === 'swap' ? 'You receive' : 'Amount in USD'} />
            <button className="cta" onClick={() => close()}>{kind === 'swap' ? 'Get quote' : 'Continue'}</button>
          </>
        )}
        {kind === 'buy' && (
          <>
            <h2>Buy crypto</h2>
            <input className="field" placeholder="Amount in USD" inputMode="decimal" />
            <input className="field" placeholder="Pay with card" />
            <button className="cta" onClick={() => close()}>Continue</button>
          </>
        )}
        {kind === 'quote' && (
          <>
            <h2>Swap quote</h2>
            <div className="quote">
              <div className="row between"><span className="muted">You pay</span><span>{amt} {from}</span></div>
              <div className="row between" style={{ marginTop: 10 }}><span className="muted">You receive</span><span>{outAmt.toFixed(6)} {to}</span></div>
              <div className="row between" style={{ marginTop: 10 }}><span className="muted">Rate</span><span className="muted">1 {from} = {(px(ASSETS[0]).price / px(ASSETS[0]).price).toFixed(0)} {'\u00b7'} market</span></div>
              <div className="row between" style={{ marginTop: 10 }}><span className="muted">Network fee</span><span className="muted">~$1.20</span></div>
            </div>
            <button className="cta" onClick={() => close()}>Confirm swap</button>
          </>
        )}
        {kind === 'bought' && (
          <>
            <h2>Order placed</h2>
            <p className="muted" style={{ marginTop: 8 }}>{money(usd)} of {from} is on the way. It usually lands in under a minute.</p>
            <button className="cta" onClick={() => close()}>Done</button>
          </>
        )}
        {kind === 'history' && (
          <>
            <h2>Transactions</h2>
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="asset" style={{ marginTop: 8 }}>
                <div className="txicon">{i % 2 ? '\u2191' : '\u2193'}</div>
                <div className="mid">
                  <div className="name">{i % 2 ? 'Sent' : 'Received'}</div>
                  <div className="price">Dec {7 - i}, 2026 {'\u00b7'} 14:0{i}</div>
                </div>
                <div className="right">
                  <div className="amt" style={{ color: i % 2 ? '#fff' : '#34d399' }}>{i % 2 ? '\u2212' : '+'}0.0{i}42</div>
                </div>
              </div>
            ))}
            <button className="cta" onClick={() => close()}>Close</button>
          </>
        )}
      </div>
    </div>
  )
}