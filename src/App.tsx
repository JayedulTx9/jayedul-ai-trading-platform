import { useRef, useState } from "react";
import {
  Activity,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Bell,
  CandlestickChart,
  ChevronDown,
  CircleHelp,
  Clock3,
  Cpu,
  FileImage,
  Globe2,
  Home,
  ImagePlus,
  LockKeyhole,
  Menu,
  Search,
  ShieldCheck,
  Sparkles,
  Upload,
  UserRound,
  WandSparkles,
  X,
} from "lucide-react";

type Section = "HOME" | "LIVE SIGNAL" | "CHART ANALYZER" | "FUTURE SIGNAL" | "MY PROFILE";

const navigation: { name: Section; icon: typeof Home }[] = [
  { name: "HOME", icon: Home },
  { name: "LIVE SIGNAL", icon: Activity },
  { name: "CHART ANALYZER", icon: CandlestickChart },
  { name: "FUTURE SIGNAL", icon: Clock3 },
  { name: "MY PROFILE", icon: UserRound },
];

const markets = [
  { symbol: "EUR / USD", name: "Euro · US Dollar", region: "EUROPE / US" },
  { symbol: "GBP / USD", name: "British Pound · US Dollar", region: "UK / US" },
  { symbol: "USD / JPY", name: "US Dollar · Japanese Yen", region: "US / JAPAN" },
  { symbol: "AUD / USD", name: "Australian Dollar · US Dollar", region: "AUSTRALIA / US" },
  { symbol: "USD / CAD", name: "US Dollar · Canadian Dollar", region: "US / CANADA" },
  { symbol: "USD / CHF", name: "US Dollar · Swiss Franc", region: "US / SWITZERLAND" },
];

const marketHours = "Forex market hours vary by session. Live quotes are not connected.";

function Logo() {
  return (
    <div className="brand-lockup" aria-label="Jayedul">
      <div className="brand-mark"><CandlestickChart size={21} strokeWidth={1.8} /></div>
      <div className="brand-name">JAYEDUL<span>MARKET INTELLIGENCE</span></div>
    </div>
  );
}

function Header({ onNavigate }: { onNavigate: (section: Section) => void }) {
  return (
    <header className="topbar">
      <Logo />
      <div className="topbar-center"><span className="live-dot" /> MARKET DATA <span className="muted">/</span> <span className="offline-label">NOT CONNECTED</span></div>
      <div className="topbar-actions">
        <button className="icon-button" aria-label="Help"><CircleHelp size={18} /></button>
        <button className="icon-button notification-button" aria-label="Notifications"><Bell size={18} /><i /></button>
        <button className="profile-chip" onClick={() => onNavigate("MY PROFILE")}><span className="avatar">J</span><span className="profile-chip-name">Workspace</span><ChevronDown size={14} /></button>
      </div>
    </header>
  );
}

function BottomNav({ active, onNavigate }: { active: Section; onNavigate: (section: Section) => void }) {
  return (
    <nav className="bottom-nav" aria-label="Main navigation">
      {navigation.map(({ name, icon: Icon }) => (
        <button key={name} className={`nav-item ${active === name ? "active" : ""}`} onClick={() => onNavigate(name)}>
          <Icon size={19} strokeWidth={active === name ? 2 : 1.7} />
          <span>{name}</span>
          {active === name && <i className="nav-indicator" />}
        </button>
      ))}
    </nav>
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <div className="eyebrow"><span />{children}</div>;
}

function StatusBadge({ children }: { children: React.ReactNode }) {
  return <span className="status-badge"><span />{children}</span>;
}

function HomePage({ onNavigate }: { onNavigate: (section: Section) => void }) {
  return (
    <>
      <section className="welcome-row">
        <div><Eyebrow>YOUR MARKET WORKSPACE <span className="eyebrow-date">· DECEMBER 11, 2026</span></Eyebrow><h1>Clarity in every<br /><em>market moment.</em></h1><p className="welcome-copy">A focused workspace for chart research, market context, and deliberate decisions.</p>
          <button className="button button-primary" onClick={() => onNavigate("LIVE SIGNAL")}>Explore markets <ArrowRight size={16} /></button>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="orb orb-one" /><div className="orb orb-two" /><div className="orbit orbit-one" /><div className="orbit orbit-two" />
          <div className="hero-glyph"><CandlestickChart size={58} strokeWidth={1} /></div>
          <div className="hero-spark"><Sparkles size={16} /></div>
          <div className="hero-label"><span>J / 01</span><span>RESEARCH FIRST</span></div>
        </div>
      </section>

      <section className="market-strip">
        <div className="section-heading compact"><div><Eyebrow>MARKET PULSE</Eyebrow><h2>Session overview</h2></div><StatusBadge>Awaiting provider</StatusBadge></div>
        <div className="pulse-grid">
          <div className="pulse-item"><span className="pulse-symbol">EUR / USD</span><span className="pulse-value">— <small>USD</small></span><span className="pulse-note">Live quote unavailable</span><div className="pulse-chart neutral"><span /></div></div>
          <div className="pulse-item"><span className="pulse-symbol">GBP / USD</span><span className="pulse-value">— <small>USD</small></span><span className="pulse-note">Live quote unavailable</span><div className="pulse-chart neutral"><span /></div></div>
          <div className="pulse-item"><span className="pulse-symbol">USD / JPY</span><span className="pulse-value">— <small>JPY</small></span><span className="pulse-note">Live quote unavailable</span><div className="pulse-chart neutral"><span /></div></div>
          <div className="pulse-item pulse-session"><div className="session-icon"><Globe2 size={17} /></div><span className="pulse-symbol">MARKET STATUS</span><strong>Feed not connected</strong><span className="pulse-note">Quotes will appear when configured</span></div>
        </div>
      </section>

      <section className="tools-section">
        <div className="section-heading"><div><Eyebrow>BUILT FOR BETTER RESEARCH</Eyebrow><h2>Your analytical toolkit</h2><p>Thoughtful workflows. Evidence before indicators.</p></div><button className="text-button" onClick={() => onNavigate("CHART ANALYZER")}>View all tools <ArrowRight size={15} /></button></div>
        <div className="tool-grid">
          <button className="tool-card tool-card-featured" onClick={() => onNavigate("CHART ANALYZER")}><div className="tool-card-top"><span className="tool-icon purple"><WandSparkles size={19} /></span><span className="tool-arrow"><ArrowUpRight size={17} /></span></div><div><span className="tool-kicker">IMAGE RESEARCH</span><h3>Chart analyzer</h3><p>Review a chart screenshot with a structured, evidence-first workflow.</p></div><span className="tool-card-foot"><span className="tiny-dot" /> UPLOAD A CHART <ArrowRight size={13} /></span></button>
          <button className="tool-card" onClick={() => onNavigate("LIVE SIGNAL")}><div className="tool-card-top"><span className="tool-icon gold"><BarChart3 size={19} /></span><span className="tool-arrow"><ArrowUpRight size={17} /></span></div><div><span className="tool-kicker">REAL FOREX PAIRS</span><h3>Live markets</h3><p>Explore major currency pairs with clear market-session context.</p></div><span className="tool-card-foot"><span className="tiny-dot" /> PROVIDER REQUIRED <ArrowRight size={13} /></span></button>
          <button className="tool-card" onClick={() => onNavigate("FUTURE SIGNAL")}><div className="tool-card-top"><span className="tool-icon green"><Activity size={19} /></span><span className="tool-arrow"><ArrowUpRight size={17} /></span></div><div><span className="tool-kicker">RESEARCH QUEUE</span><h3>Future watchlist</h3><p>Organize markets and analysis preferences in one focused view.</p></div><span className="tool-card-foot"><span className="tiny-dot" /> NO PREDICTIONS <ArrowRight size={13} /></span></button>
        </div>
      </section>

      <section className="principle-banner"><div className="principle-icon"><ShieldCheck size={19} /></div><div><strong>Evidence over certainty.</strong><p>Market analysis is informational, never a promise. This workspace will not display invented prices or unverified signals.</p></div><span className="principle-number">01 — 03</span></section>
    </>
  );
}

function LivePage() {
  const [query, setQuery] = useState("");
  const visibleMarkets = markets.filter((market) => `${market.symbol} ${market.name}`.toLowerCase().includes(query.toLowerCase()));
  return <section className="page-section">
    <Eyebrow>REAL FOREX · MAJOR PAIRS</Eyebrow><div className="page-title-row"><div><h1>Live markets</h1><p>Real currency pairs only. OTC instruments are excluded.</p></div><StatusBadge>Provider not connected</StatusBadge></div>
    <div className="notice"><Globe2 size={17} /><div><strong>Live data is not configured</strong><p>{marketHours} Connect a market-data provider to enable quotes and charts.</p></div></div>
    <label className="search-field"><Search size={16} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search forex pairs" /><span>⌘ K</span></label>
    <div className="market-list">{visibleMarkets.map((market) => <div className="market-row" key={market.symbol}><div className="pair-icon">{market.symbol.split(" / ").map((part) => part.slice(0, 1)).join("")}</div><div className="market-name"><strong>{market.symbol}</strong><span>{market.name}</span></div><span className="market-region">{market.region}</span><span className="market-price">—</span><span className="market-state"><i /> DATA UNAVAILABLE</span><button className="row-arrow" aria-label={`Open ${market.symbol}`} disabled><ArrowRight size={16} /></button></div>)}</div>
  </section>;
}

function ChartAnalyzerPage() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [message, setMessage] = useState("");
  const fileInput = useRef<HTMLInputElement>(null);
  function chooseFile(event: React.ChangeEvent<HTMLInputElement>) {
    const selected = event.target.files?.[0];
    if (!selected) return;
    if (!selected.type.startsWith("image/")) { setMessage("Please select an image file."); return; }
    if (selected.size > 12 * 1024 * 1024) { setMessage("Image must be smaller than 12 MB."); return; }
    setFile(selected);
    setMessage("");
    setPreview(URL.createObjectURL(selected));
  }
  function clearFile() {
    if (preview) URL.revokeObjectURL(preview);
    setPreview("");
    setFile(null);
    setMessage("");
    if (fileInput.current) fileInput.current.value = "";
  }
  return <section className="page-section">
    <Eyebrow>SCREENSHOT WORKSPACE</Eyebrow><div className="page-title-row"><div><h1>Chart analyzer</h1><p>Upload a chart to prepare a private, structured review.</p></div><span className="private-label"><LockKeyhole size={13} /> PRIVATE BY DESIGN</span></div>
    <div className="analyzer-layout">
      <div className="upload-panel">
        <input ref={fileInput} className="visually-hidden" type="file" accept="image/*" capture="environment" onChange={chooseFile} />
        {preview ? <div className="image-preview"><img src={preview} alt="Selected chart screenshot preview" /><button className="remove-image" onClick={clearFile} aria-label="Remove image"><X size={16} /></button></div> : <button className="dropzone" onClick={() => fileInput.current?.click()}><span className="upload-icon"><ImagePlus size={23} /></span><strong>Drop a chart screenshot here</strong><span>or browse your device · PNG, JPG, WEBP</span><span className="upload-limit">MAX FILE SIZE 12 MB</span><span className="button button-secondary"><Upload size={15} /> Choose image</span></button>}
        {message && <p className="inline-error">{message}</p>}
        {file && <div className="file-selected"><FileImage size={16} /><span>{file.name}</span><button onClick={clearFile}>Remove</button></div>}
        <div className="validation-note"><ShieldCheck size={16} /><span>Images are previewed locally. No upload or analysis is sent until a secure analysis service is configured.</span></div>
        <button className="button button-primary full-button" disabled={!file} onClick={() => setMessage("Analysis is unavailable until a secure chart-analysis service is configured.")}>Prepare analysis <Sparkles size={15} /></button>
      </div>
      <aside className="analysis-aside"><div className="aside-icon"><Cpu size={21} /></div><Eyebrow>HOW REVIEW WORKS</Eyebrow><h3>Context before conclusions.</h3><p>A useful chart review needs readable market identity, timeframe, and visible price action. Missing or unclear details should mean no conclusion.</p><div className="check-list"><span><i>01</i> Verify chart & market</span><span><i>02</i> Review structure & context</span><span><i>03</i> State uncertainty clearly</span></div><div className="aside-disclaimer"><ShieldCheck size={14} /> No screenshot provides live market data.</div></aside>
    </div>
  </section>;
}

function FuturePage() {
  const [selected, setSelected] = useState<string[]>([]);
  const [search, setSearch] = useState("");
  const toggle = (pair: string) => setSelected((current) => current.includes(pair) ? current.filter((item) => item !== pair) : [...current, pair]);
  return <section className="page-section">
    <Eyebrow>WATCHLIST BUILDER</Eyebrow><div className="page-title-row"><div><h1>Future watchlist</h1><p>Build a research queue. This tool does not forecast future prices.</p></div><span className="private-label"><ShieldCheck size={14} /> NO FABRICATED SIGNALS</span></div>
    <div className="notice"><Activity size={17} /><div><strong>Analysis requires verified market data</strong><p>Connect an authorized provider before requesting market analysis. No prediction will be created from missing or simulated prices.</p></div></div>
    <div className="watchlist-controls"><label className="search-field"><Search size={16} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search real forex pairs" /></label><div className="select-control"><span>TIMEFRAME</span><select aria-label="Timeframe"><option>5 minutes</option><option>15 minutes</option><option>1 hour</option><option>4 hours</option></select></div><div className="select-control"><span>MARKETS</span><select aria-label="Market type"><option>Real forex</option></select></div></div>
    <div className="watchlist-grid">{markets.filter((market) => `${market.symbol} ${market.name}`.toLowerCase().includes(search.toLowerCase())).map((market) => <button key={market.symbol} className={`watch-card ${selected.includes(market.symbol) ? "selected" : ""}`} onClick={() => toggle(market.symbol)}><span className="watch-check">{selected.includes(market.symbol) ? "✓" : "+"}</span><strong>{market.symbol}</strong><span>{market.name}</span><small>REAL FOREX · QUOTES UNAVAILABLE</small></button>)}</div>
    <div className="watchlist-footer"><span>{selected.length} markets selected</span><button className="button button-primary" disabled onClick={() => undefined}>Generate analysis <Sparkles size={15} /></button></div>
  </section>;
}

function ProfilePage() {
  return <section className="page-section">
    <Eyebrow>YOUR ACCOUNT</Eyebrow><div className="page-title-row"><div><h1>Profile & settings</h1><p>Account preferences and security controls.</p></div></div>
    <div className="profile-card"><div className="profile-large-avatar">J</div><div className="profile-details"><strong>Workspace preview</strong><span>Authentication is not configured</span></div><span className="private-label"><LockKeyhole size={14} /> AUTH REQUIRED</span></div>
    <div className="settings-grid"><div className="setting-card"><div className="setting-icon"><UserRound size={17} /></div><div><strong>Personal information</strong><p>Profile details become available after secure sign-in is connected.</p></div><ArrowDownRight size={16} /></div><div className="setting-card"><div className="setting-icon"><ShieldCheck size={17} /></div><div><strong>Security & sessions</strong><p>Password management requires a configured authentication provider.</p></div><ArrowDownRight size={16} /></div><div className="setting-card"><div className="setting-icon"><Bell size={17} /></div><div><strong>Notifications</strong><p>Notification preferences are not enabled in this workspace yet.</p></div><ArrowDownRight size={16} /></div><div className="setting-card"><div className="setting-icon"><Menu size={17} /></div><div><strong>Display preferences</strong><p>Personal workspace settings are coming with account support.</p></div><ArrowDownRight size={16} /></div></div>
    <div className="account-notice"><LockKeyhole size={16} /><span>Secure registration, password reset, and account persistence require a trusted identity provider and server-side configuration.</span></div>
  </section>;
}

function App() {
  const [active, setActive] = useState<Section>("HOME");
  function renderSection() {
    switch (active) {
      case "LIVE SIGNAL": return <LivePage />;
      case "CHART ANALYZER": return <ChartAnalyzerPage />;
      case "FUTURE SIGNAL": return <FuturePage />;
      case "MY PROFILE": return <ProfilePage />;
      default: return <HomePage onNavigate={setActive} />;
    }
  }
  return <div className="app-shell">
    <Header onNavigate={setActive} />
    <main className="main-content"><div className="content-wrap">{renderSection()}</div></main>
    <footer className="site-footer"><span>© 2026 JAYEDUL MARKET INTELLIGENCE</span><span><span className="tiny-dot" /> RESEARCH WORKSPACE · NOT FINANCIAL ADVICE</span></footer>
    <BottomNav active={active} onNavigate={setActive} />
  </div>;
}

export default App;
