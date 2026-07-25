import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, ChevronDown, ExternalLink, LockKeyhole, Menu, Radar, ShieldCheck, WalletCards, X } from 'lucide-react';

type ToastTone = 'light' | 'dark';

const navItems = [
  { label: 'System', href: '#system' },
  { label: 'Agents', href: '#agents' },
  { label: 'Network', href: '#network' },
  { label: 'Pricing', href: '#pricing' },
];

const agents = [
  {
    index: '01',
    name: 'Executive Agent',
    role: 'Direction',
    copy: 'Translates the Treasury Constitution into a living capital strategy — always legible to the people who govern it.',
    accent: 'bg-[#d87960]',
  },
  {
    index: '02',
    name: 'Financial Agent',
    role: 'Allocation',
    copy: 'Monitors positions, liquidity and yield routing across every connected treasury surface.',
    accent: 'bg-[#93bda8]',
  },
  {
    index: '03',
    name: 'Oversight Agent',
    role: 'Assurance',
    copy: 'Checks proposed actions against policy, risk thresholds and the intent encoded by your organization.',
    accent: 'bg-[#e3c281]',
  },
  {
    index: '04',
    name: 'Operational Agent',
    role: 'Execution',
    copy: 'Coordinates approved moves with multisig execution, leaving a clear trail from decision to settlement.',
    accent: 'bg-[#6b9a8a]',
  },
];

const pricing = [
  {
    name: 'Protocol',
    price: 'Free',
    summary: 'For teams establishing their first treasury constitution.',
    features: ['Treasury Constitution', 'Treasury Dashboard', 'Governance System'],
    emphasis: false,
  },
  {
    name: 'Collective',
    price: '$499',
    suffix: '/ month',
    summary: 'For internet-native organizations operating with conviction.',
    features: ['Multi-Agent Coordination', 'Yield Routing', 'Multisig Execution', 'Priority support'],
    emphasis: true,
  },
  {
    name: 'Sovereign',
    price: 'Custom',
    summary: 'For complex capital systems that need a tailored operating layer.',
    features: ['Dedicated agent configuration', 'Custom policy architecture', 'Strategic onboarding'],
    emphasis: false,
  },
];

function Logo({ light = false }: { light?: boolean }) {
  return (
    <a href="#top" className="flex items-center gap-2.5" data-testid="link-logo">
      <span className={`relative grid h-7 w-7 place-items-center rounded-full border ${light ? 'border-[#a9d5bd]' : 'border-[#1d493e]'}`}>
        <span className={`h-2.5 w-2.5 rounded-full ${light ? 'bg-[#d87960]' : 'bg-[#d87960]'}`} />
        <span className={`absolute h-5 w-5 rounded-full border ${light ? 'border-[#6e9d89]' : 'border-[#8eb5a4]'}`} />
      </span>
      <span className={`font-display text-[1.08rem] font-bold tracking-[-0.04em] ${light ? 'text-[#f5f1e8]' : 'text-[#153c33]'}`}>orivat</span>
    </a>
  );
}

function Toast({ message, tone = 'dark', onClose }: { message: string; tone?: ToastTone; onClose: () => void }) {
  return (
    <div className={`fixed bottom-5 left-1/2 z-50 flex -translate-x-1/2 items-center gap-3 rounded-full border px-4 py-3 text-sm shadow-xl ${tone === 'dark' ? 'border-[#315d50] bg-[#153c33] text-[#f5f1e8]' : 'border-[#d6cfc0] bg-[#f5f1e8] text-[#153c33]'}`} role="status" data-testid="status-toast">
      <span className="grid h-5 w-5 place-items-center rounded-full bg-[#d87960] text-[#f5f1e8]"><Check size={13} /></span>
      <span>{message}</span>
      <button onClick={onClose} className="ml-2 opacity-60 transition-opacity hover:opacity-100" aria-label="Dismiss notification" data-testid="button-dismiss-toast"><X size={15} /></button>
    </div>
  );
}

function NetworkGlyph({ label, letter }: { label: string; letter: string }) {
  return (
    <div className="flex flex-col items-center gap-3" data-testid={`network-${label.toLowerCase()}`}>
      <span className="grid h-14 w-14 place-items-center rounded-full border border-[#527b6d] bg-[#214e41] font-display text-xl font-bold text-[#b8dfc9]">{letter}</span>
      <span className="font-mono-custom text-[10px] uppercase tracking-[.16em] text-[#bdd5c7]">{label}</span>
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [waitlisted, setWaitlisted] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [expandedAgent, setExpandedAgent] = useState<string | null>(null);

  const showNotice = (message: string) => {
    setNotice(message);
    window.setTimeout(() => setNotice(null), 3600);
  };

  const handleWaitlist = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      showNotice('Enter a valid email to join the waitlist.');
      return;
    }
    setWaitlisted(true);
    showNotice('You are on the Orivat waitlist.');
  };

  const handleWallet = () => showNotice('Wallet connection will open when Orivat enters public access.');

  const scrollTo = (href: string) => {
    setMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div id="top" className="min-h-[100dvh] bg-[#f5f1e8] text-[#153c33]">
      <header className="absolute left-0 right-0 top-0 z-40">
        <div className="container-orivat flex h-[78px] items-center justify-between">
          <Logo light />
          <nav className="hidden items-center gap-8 md:flex" aria-label="Primary navigation">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} className="text-xs font-medium text-[#bed5c6] transition-colors hover:text-[#f5f1e8]" data-testid={`link-nav-${item.label.toLowerCase()}`}>{item.label}</a>
            ))}
          </nav>
          <button onClick={handleWallet} className="hidden items-center gap-2 rounded-full border border-[#638b7a] px-4 py-2.5 text-xs font-semibold text-[#f5f1e8] transition-colors hover:border-[#d87960] hover:bg-[#d87960] md:flex" data-testid="button-connect-wallet">
            Connect wallet <ArrowUpRight size={14} />
          </button>
          <button onClick={() => setMenuOpen(!menuOpen)} className="grid h-10 w-10 place-items-center rounded-full border border-[#527b6d] text-[#e8eee9] md:hidden" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} data-testid="button-mobile-menu">
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
        {menuOpen && (
          <div className="container-orivat rounded-2xl border border-[#416b5d] bg-[#1c493d] p-3 shadow-2xl md:hidden" data-testid="menu-mobile">
            {navItems.map((item) => <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)} className="block rounded-xl px-4 py-3 text-sm text-[#dce9df] hover:bg-[#2a5a4b]" data-testid={`link-mobile-${item.label.toLowerCase()}`}>{item.label}</a>)}
            <button onClick={handleWallet} className="mt-2 flex w-full items-center justify-between rounded-xl bg-[#d87960] px-4 py-3 text-left text-sm font-semibold text-[#f5f1e8]" data-testid="button-mobile-wallet">Connect wallet <ArrowUpRight size={16} /></button>
          </div>
        )}
      </header>

      <main>
        <section className="relative min-h-[760px] overflow-hidden bg-[#153c33] text-[#f5f1e8]" aria-labelledby="hero-title">
          <div className="hero-grid absolute inset-0 opacity-70" />
          <div className="absolute -right-40 top-20 h-[540px] w-[540px] rounded-full border border-[#537d6d]/40" />
          <div className="absolute -right-16 top-44 h-[330px] w-[330px] rounded-full border border-[#537d6d]/40" />
          <div className="absolute right-32 top-[305px] h-2 w-2 rounded-full bg-[#d87960] shadow-[0_0_0_9px_rgba(216,121,96,.12)]" />
          <div className="container-orivat relative flex min-h-[760px] flex-col justify-end pb-16 pt-32 md:pb-24">
            <div className="max-w-[870px]">
              <div className="reveal mb-7 flex items-center gap-3 text-[#a8ccb8]">
                <span className="h-px w-10 bg-[#d87960]" />
                <span className="eyebrow">Treasury infrastructure / 01</span>
              </div>
              <h1 id="hero-title" className="reveal reveal-delay-1 max-w-4xl font-display text-[clamp(3.5rem,9vw,8.4rem)] font-semibold leading-[.88] tracking-[-.075em]">
                The autonomous<br /><span className="text-[#9ac4ae]">treasury</span> operating system.
              </h1>
              <div className="reveal reveal-delay-2 mt-9 flex max-w-2xl flex-col gap-7 md:flex-row md:items-end md:justify-between">
                <p className="max-w-md text-[15px] leading-7 text-[#c2d9cb]">Orivat helps internet-native organizations govern, grow and deploy capital through soulbound, policy-driven AI agents.</p>
                <a href="#waitlist" onClick={(event) => { event.preventDefault(); scrollTo('#waitlist'); }} className="button-arrow inline-flex w-fit items-center gap-3 border-b border-[#d87960] pb-2 text-sm font-semibold text-[#f5f1e8]" data-testid="link-hero-waitlist">Join the waitlist <ArrowUpRight size={16} /></a>
              </div>
            </div>
            <div className="reveal reveal-delay-3 mt-20 flex items-end justify-between border-t border-[#456d5f] pt-5 text-[#a8ccb8]">
              <span className="eyebrow">Designed for organizations that move</span>
              <span className="hidden font-mono-custom text-[10px] md:block">ORV / 2025 — 001</span>
            </div>
          </div>
        </section>

        <section className="border-b border-[#d6cfc0] bg-[#ede8dc]" aria-label="Orivat principles">
          <div className="container-orivat grid divide-y divide-[#d6cfc0] md:grid-cols-3 md:divide-x md:divide-y-0">
            {[
              ['01', 'Constitutional', 'Capital follows the rules your organization agrees to.'],
              ['02', 'Coordinated', 'A system of specialized agents, working from one intent.'],
              ['03', 'Composed', 'A clear view of every position, proposal and action.'],
            ].map(([number, title, copy]) => (
              <div key={number} className="flex gap-5 py-7 md:px-8 md:first:pl-0 md:last:pr-0">
                <span className="font-mono-custom text-[10px] text-[#d87960]">{number}</span>
                <div><h2 className="font-display text-lg font-semibold tracking-[-.03em]">{title}</h2><p className="mt-1 max-w-xs text-sm leading-6 text-[#5d7169]">{copy}</p></div>
              </div>
            ))}
          </div>
        </section>

        <section id="system" className="paper-grid overflow-hidden py-24 md:py-36" aria-labelledby="system-title">
          <div className="container-orivat">
            <div className="grid gap-16 lg:grid-cols-[.8fr_1.2fr] lg:gap-28">
              <div>
                <span className="eyebrow text-[#d87960]">The operating layer / 02</span>
                <h2 id="system-title" className="mt-5 max-w-md font-display text-4xl font-semibold leading-[.98] tracking-[-.06em] md:text-6xl">A treasury with a point of view.</h2>
                <p className="mt-7 max-w-sm text-[15px] leading-7 text-[#5d7169]">Capital systems are no longer static. Orivat makes the intent behind your treasury executable — with policy, context and accountability built in.</p>
                <a href="#agents" className="button-arrow mt-9 inline-flex items-center gap-3 rounded-full bg-[#153c33] px-5 py-3 text-sm font-semibold text-[#f5f1e8] transition-transform hover:-translate-y-0.5" data-testid="link-system-agents">Meet the agents <ArrowUpRight size={16} /></a>
              </div>
              <div className="relative min-h-[430px] rounded-2xl border border-[#bfc9bd] bg-[#e8e3d7] p-5 md:p-8">
                <div className="flex items-center justify-between border-b border-[#c7cec3] pb-5">
                  <div><span className="eyebrow text-[#71887d]">Treasury constitution</span><p className="mt-1 font-display text-lg font-semibold">Northstar Collective</p></div>
                  <span className="flex items-center gap-2 font-mono-custom text-[10px] text-[#468367]"><span className="h-2 w-2 rounded-full bg-[#65a37e]" /> active</span>
                </div>
                <div className="mt-7 grid grid-cols-2 gap-3 md:grid-cols-4">
                  {[
                    ['Total treasury', '$2.84m', '+8.4%'],
                    ['Available', '$482.1k', '16.9%'],
                    ['In yield', '$1.92m', '+4.2%'],
                    ['Policy health', '98.7', 'clear'],
                  ].map(([label, value, delta]) => <div key={label} className="rounded-xl border border-[#c7cec3] bg-[#f5f1e8]/50 p-3"><span className="block text-[10px] text-[#71887d]">{label}</span><strong className="mt-2 block font-display text-lg tracking-[-.04em]">{value}</strong><span className="mt-1 block font-mono-custom text-[9px] text-[#468367]">{delta}</span></div>)}
                </div>
                <div className="mt-7 rounded-xl border border-[#c7cec3] bg-[#f5f1e8]/40 p-4">
                  <div className="flex items-center justify-between"><span className="eyebrow text-[#71887d]">Capital position</span><span className="font-mono-custom text-[10px] text-[#71887d]">30 days</span></div>
                  <div className="mt-8 flex h-28 items-end gap-1.5">
                    {[34, 46, 42, 57, 50, 67, 60, 76, 72, 88, 83, 96, 91, 100].map((height, index) => <span key={index} className={`w-full rounded-t-sm ${index > 10 ? 'bg-[#d87960]' : 'bg-[#77a990]'}`} style={{ height: `${height}%` }} />)}
                  </div>
                  <div className="mt-3 flex justify-between font-mono-custom text-[9px] text-[#71887d]"><span>APR 08</span><span>APR 22</span><span>MAY 08</span></div>
                </div>
                <div className="absolute -bottom-7 -left-8 hidden rounded-xl border border-[#bfc9bd] bg-[#153c33] px-4 py-3 text-[#f5f1e8] shadow-xl md:block float-slow"><span className="eyebrow text-[#9ac4ae]">Latest proposal</span><p className="mt-1 text-xs">Route 12% to stable yield <span className="text-[#d87960]">→</span></p></div>
              </div>
            </div>
          </div>
        </section>

        <section id="agents" className="bg-[#153c33] py-24 text-[#f5f1e8] md:py-32" aria-labelledby="agents-title">
          <div className="container-orivat">
            <div className="flex flex-col justify-between gap-7 border-b border-[#416b5d] pb-12 md:flex-row md:items-end">
              <div><span className="eyebrow text-[#d87960]">Multi-agent coordination / 03</span><h2 id="agents-title" className="mt-5 max-w-xl font-display text-4xl font-semibold leading-[.96] tracking-[-.06em] md:text-6xl">One treasury.<br /><span className="text-[#9ac4ae]">Four perspectives.</span></h2></div>
              <p className="max-w-xs text-sm leading-6 text-[#b4cec0]">Soulbound agents keep their role, memory and policy context close to the organization they serve.</p>
            </div>
            <div className="mt-8 divide-y divide-[#416b5d]">
              {agents.map((agent) => {
                const isExpanded = expandedAgent === agent.name;
                return <button key={agent.name} onClick={() => setExpandedAgent(isExpanded ? null : agent.name)} className="group grid w-full gap-5 py-7 text-left transition-colors hover:text-[#bfe0ca] md:grid-cols-[70px_1fr_150px_26px] md:items-center" aria-expanded={isExpanded} data-testid={`button-agent-${agent.index}`}>
                  <span className="font-mono-custom text-xs text-[#6f9b87]">{agent.index}</span>
                  <span className="flex items-center gap-4"><span className={`h-2.5 w-2.5 rounded-full ${agent.accent}`} /><span className="font-display text-2xl font-semibold tracking-[-.04em] md:text-3xl">{agent.name}</span></span>
                  <span className="eyebrow text-[#88ae9b]">{agent.role}</span>
                  <ChevronDown className={`text-[#88ae9b] transition-transform ${isExpanded ? 'rotate-180' : ''}`} size={18} />
                  {isExpanded && <span className="md:col-start-2 md:col-span-3 max-w-2xl text-sm leading-7 text-[#b4cec0]">{agent.copy}</span>}
                </button>;
              })}
            </div>
          </div>
        </section>

        <section id="network" className="overflow-hidden bg-[#d87960] py-24 text-[#f5f1e8] md:py-32" aria-labelledby="network-title">
          <div className="container-orivat">
            <div className="grid gap-16 lg:grid-cols-[1fr_1fr] lg:items-center">
              <div><span className="eyebrow text-[#fbe1d8]">Built for the multichain world / 04</span><h2 id="network-title" className="mt-5 max-w-lg font-display text-4xl font-semibold leading-[.95] tracking-[-.06em] md:text-6xl">Your treasury does not live in one place.</h2><p className="mt-7 max-w-md text-[15px] leading-7 text-[#f8ded6]">Orivat brings governance and execution into one coherent view across the networks where your organization already operates.</p></div>
              <div className="relative flex min-h-[280px] items-center justify-center">
                <div className="absolute h-64 w-64 rounded-full border border-[#f5b2a0]/50" /><div className="absolute h-44 w-44 rounded-full border border-[#f5b2a0]/60" />
                <div className="relative grid h-24 w-24 place-items-center rounded-full bg-[#f5f1e8] text-center text-[#153c33] shadow-2xl"><span className="eyebrow text-[9px] text-[#d87960]">ORIVAT<br />CORE</span></div>
                <div className="absolute left-0 top-3 md:left-8"><NetworkGlyph label="Solana" letter="S" /></div><div className="absolute right-0 top-3 md:right-8"><NetworkGlyph label="Ethereum" letter="Ξ" /></div><div className="absolute bottom-0 left-1/2 -translate-x-1/2"><NetworkGlyph label="Base" letter="B" /></div>
                <span className="system-line absolute left-[21%] top-[38%] h-px w-[25%] rotate-[22deg] bg-[#f4b2a0]" /><span className="system-line absolute right-[21%] top-[38%] h-px w-[25%] -rotate-[22deg] bg-[#f4b2a0]" /><span className="system-line absolute bottom-[32%] left-1/2 h-[25%] w-px -translate-x-1/2 bg-[#f4b2a0]" />
              </div>
            </div>
          </div>
        </section>

        <section className="paper-grid py-24 md:py-32" aria-labelledby="stack-title">
          <div className="container-orivat">
            <div className="grid gap-12 lg:grid-cols-[.7fr_1.3fr]">
              <div><span className="eyebrow text-[#d87960]">The stack / 05</span><h2 id="stack-title" className="mt-5 font-display text-4xl font-semibold leading-[.97] tracking-[-.06em] md:text-6xl">Governance,<br />made operational.</h2></div>
              <div className="grid gap-px overflow-hidden rounded-2xl border border-[#bcc8bd] bg-[#bcc8bd] sm:grid-cols-2">
                {[
                  [ShieldCheck, 'Treasury Constitution', 'Set the principles, permissions and boundaries that capital must operate within.'],
                  [Radar, 'Treasury Dashboard', 'See your treasury as a system — positions, proposals, risk and performance in context.'],
                  [LockKeyhole, 'Governance System', 'Turn collective intent into explicit policy with an auditable decision path.'],
                  [WalletCards, 'Multisig Execution', 'Move from approved proposal to settlement without leaving the operating layer.'],
                ].map(([Icon, title, copy], index) => <div key={title as string} className={`bg-[#ede8dc] p-7 ${index % 2 === 0 ? 'sm:border-r sm:border-[#bcc8bd]' : ''} ${index < 2 ? 'sm:border-b sm:border-[#bcc8bd]' : ''}`}><span className="grid h-10 w-10 place-items-center rounded-full bg-[#d1e1d4] text-[#2e6855]"><Icon size={19} /></span><h3 className="mt-7 font-display text-xl font-semibold tracking-[-.04em]">{title as string}</h3><p className="mt-3 text-sm leading-6 text-[#5d7169]">{copy as string}</p></div>)}
              </div>
            </div>
          </div>
        </section>

        <section id="pricing" className="bg-[#ede8dc] py-24 md:py-32" aria-labelledby="pricing-title">
          <div className="container-orivat">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end"><div><span className="eyebrow text-[#d87960]">Choose your operating layer / 06</span><h2 id="pricing-title" className="mt-5 font-display text-4xl font-semibold tracking-[-.06em] md:text-6xl">Start with intent.</h2></div><p className="max-w-xs text-sm leading-6 text-[#5d7169]">Simple access for teams building the next generation of organizations.</p></div>
            <div className="mt-12 grid gap-4 lg:grid-cols-3">
              {pricing.map((tier) => <div key={tier.name} className={`relative flex min-h-[390px] flex-col rounded-2xl border p-7 ${tier.emphasis ? 'border-[#153c33] bg-[#153c33] text-[#f5f1e8]' : 'border-[#c5cdbf] bg-[#f5f1e8]'}`}><div className="flex items-center justify-between"><span className="eyebrow">{tier.name}</span>{tier.emphasis && <span className="rounded-full bg-[#d87960] px-2.5 py-1 font-mono-custom text-[9px] uppercase tracking-wider text-[#f5f1e8]">Most adopted</span>}</div><div className="mt-10"><span className="font-display text-4xl font-semibold tracking-[-.06em]">{tier.price}</span>{tier.suffix && <span className="ml-2 text-sm opacity-60">{tier.suffix}</span>}</div><p className={`mt-3 max-w-xs text-sm leading-6 ${tier.emphasis ? 'text-[#b4cec0]' : 'text-[#5d7169]'}`}>{tier.summary}</p><ul className="mt-8 space-y-3 border-t border-current/15 pt-6">{tier.features.map((feature) => <li key={feature} className="flex items-center gap-2 text-sm"><Check size={15} className={tier.emphasis ? 'text-[#9ac4ae]' : 'text-[#468367'} />{feature}</li>)}</ul><button onClick={() => showNotice(`${tier.name} access request noted.`)} className={`button-arrow mt-auto flex w-full items-center justify-between rounded-full border px-4 py-3 text-sm font-semibold transition-transform hover:-translate-y-0.5 ${tier.emphasis ? 'border-[#6f9b87] text-[#f5f1e8] hover:bg-[#245344]' : 'border-[#9aaea1] text-[#153c33] hover:bg-[#e5dfd2]'}`} data-testid={`button-pricing-${tier.name.toLowerCase()}`}>Request access <ArrowUpRight size={16} /></button></div>)}
            </div>
          </div>
        </section>

        <section id="waitlist" className="relative overflow-hidden bg-[#153c33] py-24 text-[#f5f1e8] md:py-32" aria-labelledby="waitlist-title">
          <div className="absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full border border-[#416b5d]" /><div className="absolute -right-24 -top-24 h-[340px] w-[340px] rounded-full border border-[#416b5d]" />
          <div className="container-orivat relative grid gap-12 lg:grid-cols-[1fr_.8fr] lg:items-end">
            <div><span className="eyebrow text-[#d87960]">Early access / 07</span><h2 id="waitlist-title" className="mt-5 max-w-2xl font-display text-5xl font-semibold leading-[.92] tracking-[-.07em] md:text-7xl">Build a treasury<br /><span className="text-[#9ac4ae]">with a memory.</span></h2><p className="mt-7 max-w-md text-[15px] leading-7 text-[#b4cec0]">Orivat is preparing for a first cohort of organizations. Leave your email and we will be in touch when the operating layer is ready.</p></div>
            <form onSubmit={handleWaitlist} className="relative" noValidate><label htmlFor="waitlist-email" className="eyebrow text-[#9ac4ae]">Your work email</label><div className="mt-3 flex border-b border-[#638b7a] pb-2"><input id="waitlist-email" type="email" value={email} onChange={(event) => { setEmail(event.target.value); setWaitlisted(false); }} placeholder="name@organization.xyz" className="min-w-0 flex-1 bg-transparent py-3 text-base text-[#f5f1e8] outline-none placeholder:text-[#6f9b87]" aria-label="Email address" data-testid="input-waitlist-email" /><button type="submit" className="button-arrow flex shrink-0 items-center gap-2 rounded-full bg-[#d87960] px-4 py-2.5 text-xs font-bold text-[#f5f1e8]" data-testid="button-join-waitlist">{waitlisted ? 'Joined' : 'Join waitlist'} <ArrowUpRight size={15} /></button></div><p className="mt-4 font-mono-custom text-[10px] text-[#719786]">No noise. Just a note when access opens.</p></form>
          </div>
        </section>
      </main>

      <footer className="bg-[#153c33] text-[#a9c7b6]">
        <div className="container-orivat flex flex-col gap-8 border-t border-[#416b5d] py-8 md:flex-row md:items-center md:justify-between">
          <Logo light />
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-xs"><a href="#system" className="transition-colors hover:text-[#f5f1e8]" data-testid="link-footer-system">System</a><a href="#pricing" className="transition-colors hover:text-[#f5f1e8]" data-testid="link-footer-pricing">Pricing</a><a href="https://orivat.digital/" target="_blank" rel="noreferrer" className="flex items-center gap-1 transition-colors hover:text-[#f5f1e8]" data-testid="link-footer-source">orivat.digital <ExternalLink size={12} /></a></div>
          <span className="font-mono-custom text-[10px]">© 2025 ORIVAT</span>
        </div>
      </footer>
      {notice && <Toast message={notice} onClose={() => setNotice(null)} />}
    </div>
  );
}

export default App;