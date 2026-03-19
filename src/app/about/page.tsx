"use client"

import { useEffect, useRef, useState } from "react";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Space+Mono:ital,wght@0,400;0,700;1,400&family=Syne:wght@400;600;700;800&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg: #050a0e;
    --surface: #0c1419;
    --border: #1a2d3a;
    --accent: #00e5ff;
    --accent2: #7fff6e;
    --accent3: #ff6b35;
    --text: #e8f4f8;
    --muted: #5a7a8a;
    --card: #0f1d25;
  }

  html { scroll-behavior: smooth; }

  body {
    background: var(--bg);
    color: var(--text);
    font-family: 'Syne', sans-serif;
    overflow-x: hidden;
  }

  .noise {
    position: fixed; inset: 0; pointer-events: none; z-index: 0;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E");
    opacity: 0.4;
  }

  .grid-lines {
    position: fixed; inset: 0; pointer-events: none; z-index: 0;
    background-image:
      linear-gradient(rgba(0,229,255,0.03) 1px, transparent 1px),
      linear-gradient(90deg, rgba(0,229,255,0.03) 1px, transparent 1px);
    background-size: 60px 60px;
  }

  .page-wrapper {
    position: relative; z-index: 1;
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 2rem;
  }

  /* NAV */
  nav {
    display: flex; align-items: center; justify-content: space-between;
    padding: 1.5rem 2rem;
    border-bottom: 1px solid var(--border);
    position: sticky; top: 0; z-index: 100;
    background: rgba(5,10,14,0.85);
    backdrop-filter: blur(16px);
  }
  .nav-logo {
    font-family: 'Space Mono', monospace;
    font-size: 1.2rem;
    font-weight: 700;
    color: var(--accent);
    letter-spacing: -0.02em;
    display: flex; align-items: center; gap: 0.5rem;
  }
  .nav-logo .dot { width: 8px; height: 8px; border-radius: 50%; background: var(--accent2); display: inline-block; animation: pulse 2s ease-in-out infinite; }
  .nav-links { display: flex; gap: 2rem; }
  .nav-links a { color: var(--muted); text-decoration: none; font-size: 0.9rem; font-weight: 600; letter-spacing: 0.05em; text-transform: uppercase; transition: color 0.2s; }
  .nav-links a:hover { color: var(--accent); }
  .nav-cta {
    background: transparent;
    border: 1px solid var(--accent);
    color: var(--accent);
    padding: 0.5rem 1.2rem;
    font-family: 'Space Mono', monospace;
    font-size: 0.8rem;
    cursor: pointer;
    transition: all 0.2s;
    letter-spacing: 0.05em;
  }
  .nav-cta:hover { background: var(--accent); color: var(--bg); }

  /* HERO */
  .hero {
    padding: 8rem 0 6rem;
    position: relative;
    overflow: hidden;
  }
  .hero-eyebrow {
    font-family: 'Space Mono', monospace;
    font-size: 0.75rem;
    color: var(--accent);
    letter-spacing: 0.2em;
    text-transform: uppercase;
    margin-bottom: 1.5rem;
    display: flex; align-items: center; gap: 1rem;
  }
  .hero-eyebrow::before {
    content: ''; display: block; width: 40px; height: 1px; background: var(--accent);
  }
  .hero-title {
    font-size: clamp(3rem, 8vw, 6.5rem);
    font-weight: 800;
    line-height: 0.95;
    letter-spacing: -0.03em;
    margin-bottom: 2rem;
  }
  .hero-title .line-accent { color: var(--accent); }
  .hero-title .line-dim { color: var(--muted); font-style: italic; font-weight: 400; font-family: 'Space Mono', monospace; font-size: 0.6em; }
  .hero-desc {
    font-size: 1.1rem;
    color: var(--muted);
    max-width: 520px;
    line-height: 1.7;
    font-weight: 400;
    margin-bottom: 3rem;
  }
  .hero-stats {
    display: flex; gap: 3rem; flex-wrap: wrap;
  }
  .stat {
    display: flex; flex-direction: column;
  }
  .stat-num {
    font-family: 'Space Mono', monospace;
    font-size: 2rem;
    font-weight: 700;
    color: var(--text);
    line-height: 1;
  }
  .stat-num span { color: var(--accent2); }
  .stat-label { font-size: 0.75rem; color: var(--muted); text-transform: uppercase; letter-spacing: 0.1em; margin-top: 0.3rem; }

  .hero-graphic {
    position: absolute; right: -100px; top: 50%; transform: translateY(-50%);
    width: 500px; height: 500px; pointer-events: none;
    opacity: 0.15;
  }

  /* SECTION STYLES */
  section { padding: 6rem 0; }
  .section-label {
    font-family: 'Space Mono', monospace;
    font-size: 0.7rem;
    letter-spacing: 0.25em;
    text-transform: uppercase;
    color: var(--accent3);
    margin-bottom: 1rem;
  }
  .section-title {
    font-size: clamp(2rem, 5vw, 3.5rem);
    font-weight: 800;
    letter-spacing: -0.02em;
    line-height: 1.1;
    margin-bottom: 1.5rem;
  }
  .section-body {
    color: var(--muted);
    line-height: 1.8;
    font-size: 1rem;
    max-width: 640px;
  }

  /* MISSION */
  .mission-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 6rem;
    align-items: center;
  }
  .mission-visual {
    position: relative;
  }
  .chain-block {
    background: var(--card);
    border: 1px solid var(--border);
    padding: 1.2rem 1.5rem;
    margin-bottom: 0.75rem;
    display: flex; align-items: center; gap: 1rem;
    position: relative;
    transition: all 0.3s;
  }
  .chain-block:hover { border-color: var(--accent); transform: translateX(6px); }
  .chain-block::after {
    content: ''; position: absolute; left: 2.25rem; bottom: -0.76rem;
    width: 1px; height: 0.76rem; background: var(--border);
  }
  .chain-block:last-child::after { display: none; }
  .block-icon {
    width: 36px; height: 36px; border-radius: 4px;
    display: flex; align-items: center; justify-content: center;
    font-size: 1rem; flex-shrink: 0;
  }
  .block-text { flex: 1; }
  .block-title { font-size: 0.85rem; font-weight: 700; color: var(--text); }
  .block-sub { font-size: 0.72rem; color: var(--muted); font-family: 'Space Mono', monospace; margin-top: 0.2rem; }
  .block-hash { font-family: 'Space Mono', monospace; font-size: 0.65rem; color: var(--accent); opacity: 0.6; }

  /* HOW IT WORKS */
  .how-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1.5rem;
    margin-top: 4rem;
  }
  .how-card {
    background: var(--card);
    border: 1px solid var(--border);
    padding: 2rem;
    position: relative;
    overflow: hidden;
    transition: border-color 0.3s, transform 0.3s;
  }
  .how-card:hover { border-color: var(--accent); transform: translateY(-4px); }
  .how-card::before {
    content: attr(data-num);
    position: absolute; top: 1.5rem; right: 1.5rem;
    font-family: 'Space Mono', monospace;
    font-size: 4rem; font-weight: 700;
    color: rgba(0,229,255,0.04);
    line-height: 1;
  }
  .how-icon { font-size: 2rem; margin-bottom: 1.2rem; }
  .how-title { font-size: 1.1rem; font-weight: 700; margin-bottom: 0.75rem; }
  .how-desc { color: var(--muted); font-size: 0.9rem; line-height: 1.7; }

  /* VALUES */
  .values-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 1px;
    border: 1px solid var(--border);
    margin-top: 4rem;
    background: var(--border);
  }
  .value-item {
    background: var(--bg);
    padding: 2.5rem;
    transition: background 0.3s;
  }
  .value-item:hover { background: var(--card); }
  .value-icon { font-size: 1.5rem; margin-bottom: 1rem; }
  .value-title { font-size: 1rem; font-weight: 700; margin-bottom: 0.5rem; }
  .value-desc { color: var(--muted); font-size: 0.875rem; line-height: 1.7; }

  /* TEAM */
  .team-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 1.5rem;
    margin-top: 4rem;
  }
  .team-card {
    text-align: center;
  }
  .team-avatar {
    width: 80px; height: 80px;
    border-radius: 50%;
    margin: 0 auto 1rem;
    display: flex; align-items: center; justify-content: center;
    font-size: 2rem;
    border: 2px solid var(--border);
    background: var(--card);
    transition: border-color 0.3s;
  }
  .team-card:hover .team-avatar { border-color: var(--accent); }
  .team-name { font-weight: 700; font-size: 0.95rem; }
  .team-role { color: var(--muted); font-size: 0.8rem; margin-top: 0.2rem; font-family: 'Space Mono', monospace; }

  /* CTA */
  .cta-section {
    margin: 4rem 0;
    border: 1px solid var(--border);
    background: var(--card);
    padding: 5rem;
    text-align: center;
    position: relative;
    overflow: hidden;
  }
  .cta-section::before {
    content: '';
    position: absolute; inset: 0;
    background: radial-gradient(ellipse at 50% 100%, rgba(0,229,255,0.07) 0%, transparent 70%);
    pointer-events: none;
  }
  .cta-title { font-size: clamp(2rem, 4vw, 3rem); font-weight: 800; margin-bottom: 1rem; }
  .cta-desc { color: var(--muted); margin-bottom: 2.5rem; max-width: 480px; margin-left: auto; margin-right: auto; line-height: 1.7; }
  .cta-buttons { display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap; }
  .btn-primary {
    background: var(--accent);
    color: var(--bg);
    border: none;
    padding: 0.9rem 2rem;
    font-family: 'Space Mono', monospace;
    font-size: 0.85rem;
    font-weight: 700;
    cursor: pointer;
    letter-spacing: 0.05em;
    transition: all 0.2s;
  }
  .btn-primary:hover { background: var(--accent2); }
  .btn-ghost {
    background: transparent;
    color: var(--text);
    border: 1px solid var(--border);
    padding: 0.9rem 2rem;
    font-family: 'Space Mono', monospace;
    font-size: 0.85rem;
    cursor: pointer;
    letter-spacing: 0.05em;
    transition: all 0.2s;
  }
  .btn-ghost:hover { border-color: var(--accent); color: var(--accent); }

  /* FOOTER */
  footer {
    border-top: 1px solid var(--border);
    padding: 2rem;
    display: flex; align-items: center; justify-content: space-between;
    flex-wrap: wrap; gap: 1rem;
  }
  .footer-copy { color: var(--muted); font-size: 0.8rem; font-family: 'Space Mono', monospace; }
  .footer-links { display: flex; gap: 2rem; }
  .footer-links a { color: var(--muted); text-decoration: none; font-size: 0.8rem; transition: color 0.2s; }
  .footer-links a:hover { color: var(--accent); }

  @keyframes pulse {
    0%, 100% { opacity: 1; transform: scale(1); }
    50% { opacity: 0.5; transform: scale(0.8); }
  }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(24px); }
    to { opacity: 1; transform: translateY(0); }
  }

  .fade-up { animation: fadeUp 0.7s ease forwards; }
  .delay-1 { animation-delay: 0.1s; opacity: 0; }
  .delay-2 { animation-delay: 0.2s; opacity: 0; }
  .delay-3 { animation-delay: 0.3s; opacity: 0; }
  .delay-4 { animation-delay: 0.4s; opacity: 0; }

  .divider {
    width: 100%; height: 1px;
    background: linear-gradient(to right, transparent, var(--border), transparent);
    margin: 0;
  }

  @media (max-width: 900px) {
    .mission-grid { grid-template-columns: 1fr; gap: 3rem; }
    .how-grid { grid-template-columns: 1fr; }
    .team-grid { grid-template-columns: repeat(2, 1fr); }
    .cta-section { padding: 3rem 2rem; }
    .values-grid { grid-template-columns: 1fr; }
    .nav-links { display: none; }
  }
`;

const ChainBlock = ({
  icon,
  title,
  sub,
  hash,
  bg,
}: {
  icon: string;
  title: string;
  sub: string;
  hash: string;
  bg: string;
}) => (
  <div className="chain-block">
    <div className="block-icon" style={{ background: bg }}>
      {icon}
    </div>
    <div className="block-text">
      <div className="block-title">{title}</div>
      <div className="block-sub">{sub}</div>
    </div>
    <div className="block-hash">{hash}</div>
  </div>
);

export default function AboutPage() {
  const [count, setCount] = useState({ tx: 0, freelancers: 0, clients: 0 });

  useEffect(() => {
    const targets = { tx: 2847391, freelancers: 184000, clients: 73000 };
    const duration = 1800;
    const steps = 60;
    const interval = duration / steps;
    let step = 0;
    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      const ease = 1 - Math.pow(1 - progress, 3);
      setCount({
        tx: Math.floor(targets.tx * ease),
        freelancers: Math.floor(targets.freelancers * ease),
        clients: Math.floor(targets.clients * ease),
      });
      if (step >= steps) clearInterval(timer);
    }, interval);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      <style>{styles}</style>
      <div className="noise" />
      <div className="grid-lines" />

      <nav>
        <div className="nav-logo">
          <span className="dot" />
          TrustLance
        </div>
        <div className="nav-links">
          <a href="/">HOMe</a>
          <a href="#how">How It Works</a>
          <a href="#values">Values</a>
          <a href="#team">Team</a>
        </div>
        <button className="nav-cta">Launch App</button>
      </nav>

      <div className="page-wrapper">
        {/* HERO */}
        <section className="hero">
          <div className="hero-eyebrow fade-up">About TrustLance</div>
          <h1 className="hero-title fade-up delay-1">
            Payments that<br />
            <span className="line-accent">can't be broken.</span>
            <br />
            <span className="line-dim">// built on-chain</span>
          </h1>
          <p className="hero-desc fade-up delay-2">
            TrustLance is a decentralised payment infrastructure that eliminates
            the trust gap between clients and freelancers — powered by blockchain
            smart contracts, with zero middlemen and zero surprises.
          </p>
          <div className="hero-stats fade-up delay-3">
            <div className="stat">
              <span className="stat-num">
                {count.tx.toLocaleString()}<span>+</span>
              </span>
              <span className="stat-label">Transactions Settled</span>
            </div>
            <div className="stat">
              <span className="stat-num">
                {count.freelancers.toLocaleString()}<span>+</span>
              </span>
              <span className="stat-label">Freelancers Paid</span>
            </div>
            <div className="stat">
              <span className="stat-num">
                {count.clients.toLocaleString()}<span>+</span>
              </span>
              <span className="stat-label">Clients Protected</span>
            </div>
          </div>

          {/* Decorative hex grid */}
          <svg className="hero-graphic" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
            {[...Array(7)].map((_, i) =>
              [...Array(7)].map((_, j) => (
                <circle
                  key={`${i}-${j}`}
                  cx={50 + j * 55 + (i % 2 === 0 ? 0 : 27.5)}
                  cy={50 + i * 55}
                  r={20}
                  stroke="#00e5ff"
                  strokeWidth="0.5"
                />
              ))
            )}
          </svg>
        </section>

        <div className="divider" />

        {/* MISSION */}
        <section id="mission">
          <div className="mission-grid">
            <div>
              <p className="section-label">Our Mission</p>
              <h2 className="section-title">
                We make trust<br />a protocol,<br />not a promise.
              </h2>
              <p className="section-body" style={{ marginBottom: "1.5rem" }}>
                The freelance economy loses billions annually to payment disputes,
                delayed invoices, and platform lock-ins. TrustLance rewrites that
                story. Every agreement is encoded in an immutable smart contract.
                Funds are only released when work is verified — automatically,
                transparently, on-chain.
              </p>
              <p className="section-body">
                No chargebacks. No ghosted invoices. No 20% platform fees. Just
                clean, verifiable money movement between people who do great work
                and people who need it done.
              </p>
            </div>
            <div className="mission-visual">
              <ChainBlock
                icon="🔒"
                title="Escrow Created"
                sub="Client deposits funds into smart contract"
                hash="0x4f3a...c82d"
                bg="rgba(0,229,255,0.1)"
              />
              <ChainBlock
                icon="⚙️"
                title="Milestone Verified"
                sub="Work delivered and confirmed on-chain"
                hash="0x9b1e...f44a"
                bg="rgba(127,255,110,0.1)"
              />
              <ChainBlock
                icon="💸"
                title="Instant Release"
                sub="Funds auto-transferred to freelancer"
                hash="0x2c7d...8bb1"
                bg="rgba(255,107,53,0.1)"
              />
              <ChainBlock
                icon="🧾"
                title="Permanent Record"
                sub="Immutable proof of payment on ledger"
                hash="0xa1f0...d329"
                bg="rgba(0,229,255,0.05)"
              />
            </div>
          </div>
        </section>

        <div className="divider" />

        {/* HOW IT WORKS */}
        <section id="how">
          <p className="section-label">The System</p>
          <h2 className="section-title">How TrustLance works</h2>
          <div className="how-grid">
            {[
              {
                num: "01",
                icon: "📝",
                title: "Create a Contract",
                desc: "Define milestones, deadlines, and payment amounts. Both parties sign digitally — everything becomes a smart contract on the blockchain.",
              },
              {
                num: "02",
                icon: "🔐",
                title: "Funds Go Into Escrow",
                desc: "Clients lock payment into a decentralised escrow. Funds are verifiably held — no one can touch them until conditions are met.",
              },
              {
                num: "03",
                icon: "✅",
                title: "Work Gets Delivered",
                desc: "Freelancers submit deliverables. Clients approve. Disputes are resolved through a decentralised arbitration layer.",
              },
              {
                num: "04",
                icon: "⚡",
                title: "Instant Settlement",
                desc: "Smart contracts automatically release payment. No waiting periods. No bank transfers. Near-instant settlement, globally.",
              },
              {
                num: "05",
                icon: "🌐",
                title: "Fully Decentralised",
                desc: "No single entity controls your funds or data. The protocol runs autonomously across a distributed network of nodes.",
              },
              {
                num: "06",
                icon: "📊",
                title: "On-Chain History",
                desc: "Build a verifiable reputation. Every payment, every project, every review — permanently recorded and publicly verifiable.",
              },
            ].map((item) => (
              <div className="how-card" key={item.num} data-num={item.num}>
                <div className="how-icon">{item.icon}</div>
                <div className="how-title">{item.title}</div>
                <div className="how-desc">{item.desc}</div>
              </div>
            ))}
          </div>
        </section>

        <div className="divider" />

        {/* VALUES */}
        <section id="values">
          <p className="section-label">What We Stand For</p>
          <h2 className="section-title">Core values</h2>
          <div className="values-grid">
            {[
              {
                icon: "🔗",
                title: "Radical Transparency",
                desc: "Every transaction is visible on the blockchain. No hidden fees, no black-box decisions, no opaque intermediaries.",
              },
              {
                icon: "⚖️",
                title: "Equal Footing",
                desc: "Whether you're a solo designer or a Fortune 500 client, the protocol treats everyone by the same immutable rules.",
              },
              {
                icon: "🛡️",
                title: "Security First",
                desc: "Audited smart contracts, non-custodial wallets, and multi-sig escrow ensure your funds are always protected.",
              },
              {
                icon: "🌍",
                title: "Borderless Work",
                desc: "Crypto-native payments dissolve geography. Work with anyone, anywhere, and get paid without exchange-rate nightmares.",
              },
            ].map((v) => (
              <div className="value-item" key={v.title}>
                <div className="value-icon">{v.icon}</div>
                <div className="value-title">{v.title}</div>
                <div className="value-desc">{v.desc}</div>
              </div>
            ))}
          </div>
        </section>

        <div className="divider" />

        {/* TEAM */}
        <section id="team">
          <p className="section-label">The Builders</p>
          <h2 className="section-title">Who made this</h2>
          <p className="section-body">
            A small, focused team of blockchain engineers, product designers, and
            ex-freelancers who've experienced payment hell firsthand.
          </p>
          <div className="team-grid">
            {[
              { emoji: "👩‍💻", name: "Aisha Mensah", role: "co-founder / cto" },
              { emoji: "🧑‍🎨", name: "Ryo Tanaka", role: "lead designer" },
              { emoji: "👨‍🔬", name: "Dev Patel", role: "smart contracts" },
              { emoji: "👩‍💼", name: "Sara Lindqvist", role: "co-founder / ceo" },
            ].map((person) => (
              <div className="team-card" key={person.name}>
                <div className="team-avatar">{person.emoji}</div>
                <div className="team-name">{person.name}</div>
                <div className="team-role">{person.role}</div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* CTA */}
      <div className="page-wrapper">
        <div className="cta-section">
          <h2 className="cta-title">Ready to get paid<br />without the drama?</h2>
          <p className="cta-desc">
            Join thousands of freelancers and clients who've moved their work
            onto the most trustworthy payment rail on the internet.
          </p>
          <div className="cta-buttons">
            <button className="btn-primary">Start as a Freelancer</button>
            <button className="btn-ghost">Hire on TrustLance</button>
          </div>
        </div>
      </div>

      <footer>
        <div className="footer-copy">
          © {new Date().getFullYear()} TrustLance Protocol. All rights reserved.
        </div>
        <div className="footer-links">
          <a href="#">Docs</a>
          <a href="#">Privacy</a>
          <a href="#">Terms</a>
          <a href="#">GitHub</a>
        </div>
      </footer>
    </>
  );
}
