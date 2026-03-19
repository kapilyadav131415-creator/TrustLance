
"use client"
import { useState } from "react";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;700&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg: #f5f0e8;
    --surface: #ede8de;
    --card: #ffffff;
    --border: #d9d2c5;
    --ink: #1a1510;
    --muted: #7a7060;
    --sol: #9945FF;
    --sol-light: #f0e8ff;
    --eth: #627EEA;
    --eth-light: #e8edff;
    --mm: #F6851B;
    --mm-light: #fff3e8;
    --green: #2d8a4e;
  }

  html { scroll-behavior: smooth; }
  body { background: var(--bg); color: var(--ink); font-family: 'Outfit', sans-serif; overflow-x: hidden; }

  .texture {
    position: fixed; inset: 0; pointer-events: none; z-index: 0;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='4' height='4'%3E%3Crect width='4' height='4' fill='%23f5f0e8'/%3E%3Crect width='1' height='1' fill='%23e8e2d8' opacity='0.5'/%3E%3C/svg%3E");
    opacity: 0.5;
  }

  nav {
    position: sticky; top: 0; z-index: 100;
    background: rgba(245,240,232,0.92);
    backdrop-filter: blur(12px);
    border-bottom: 2px solid var(--ink);
    padding: 0 2rem;
    display: flex; align-items: center; justify-content: space-between;
    height: 64px;
  }
  .nav-brand { font-family: 'JetBrains Mono', monospace; font-weight: 700; font-size: 1rem; color: var(--ink); display: flex; align-items: center; gap: 0.5rem; }
  .nav-brand .badge { background: var(--ink); color: var(--bg); padding: 0.2rem 0.5rem; font-size: 0.6rem; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; }
  .nav-tabs { display: flex; gap: 0; }
  .nav-tab { padding: 0 1.2rem; height: 64px; display: flex; align-items: center; font-size: 0.85rem; font-weight: 600; cursor: pointer; border-left: 1px solid var(--border); text-decoration: none; color: var(--muted); transition: all 0.15s; }
  .nav-tab:hover { color: var(--ink); background: var(--surface); }
  .nav-dot { width: 8px; height: 8px; border-radius: 50%; margin-right: 0.4rem; display: inline-block; }

  .learn-hero { background: var(--ink); color: var(--bg); padding: 5rem 2rem 4rem; position: relative; overflow: hidden; }
  .learn-hero::after { content: 'CRYPTO 101'; position: absolute; right: -20px; top: 50%; font-family: 'Outfit', sans-serif; font-size: 8rem; font-weight: 900; opacity: 0.04; white-space: nowrap; transform: translateY(-50%); letter-spacing: -0.04em; pointer-events: none; }
  .learn-hero-inner { max-width: 1100px; margin: 0 auto; position: relative; z-index: 1; }
  .hero-kicker { font-family: 'JetBrains Mono', monospace; font-size: 0.7rem; letter-spacing: 0.2em; text-transform: uppercase; color: rgba(245,240,232,0.4); margin-bottom: 1.5rem; }
  .hero-h1 { font-size: clamp(2.5rem, 6vw, 5rem); font-weight: 900; line-height: 0.95; letter-spacing: -0.04em; margin-bottom: 1.5rem; }
  .hero-h1 em { font-style: normal; color: var(--mm); }
  .hero-sub { color: rgba(245,240,232,0.55); max-width: 540px; line-height: 1.7; font-size: 1rem; margin-bottom: 2.5rem; }
  .hero-pills { display: flex; gap: 0.75rem; flex-wrap: wrap; }
  .pill { padding: 0.4rem 1rem; border-radius: 100px; font-size: 0.8rem; font-weight: 600; display: flex; align-items: center; gap: 0.4rem; }
  .pill-sol { background: var(--sol-light); color: var(--sol); }
  .pill-eth { background: var(--eth-light); color: var(--eth); }
  .pill-mm { background: var(--mm-light); color: var(--mm); }

  .progress-bar { background: var(--surface); border-bottom: 1px solid var(--border); padding: 0.75rem 2rem; }
  .progress-bar .inner { max-width: 1100px; margin: 0 auto; display: flex; align-items: center; gap: 1rem; font-family: 'JetBrains Mono', monospace; font-size: 0.72rem; color: var(--muted); }
  .prog-step { display: flex; align-items: center; gap: 0.4rem; }
  .prog-num { width: 20px; height: 20px; border-radius: 50%; background: var(--border); display: flex; align-items: center; justify-content: center; font-size: 0.65rem; font-weight: 700; }
  .prog-num.done { background: var(--ink); color: var(--bg); }
  .prog-num.active { background: var(--sol); color: white; }
  .prog-arrow { color: var(--border); }

  .wrapper { position: relative; z-index: 1; max-width: 1100px; margin: 0 auto; padding: 0 2rem; }
  .section { padding: 5rem 0; }
  .section + .section { border-top: 1px solid var(--border); }

  .sec-eyebrow { font-family: 'JetBrains Mono', monospace; font-size: 0.65rem; letter-spacing: 0.2em; text-transform: uppercase; color: var(--muted); margin-bottom: 0.75rem; }
  .sec-title { font-size: clamp(1.8rem, 4vw, 2.8rem); font-weight: 800; letter-spacing: -0.03em; margin-bottom: 1rem; }
  .sec-body { color: var(--muted); line-height: 1.75; max-width: 600px; margin-bottom: 2.5rem; }

  .concept-card { border: 2px solid var(--ink); background: var(--card); margin-bottom: 3rem; overflow: hidden; }
  .concept-header { padding: 2.5rem; display: flex; align-items: flex-start; gap: 2rem; border-bottom: 2px solid var(--ink); }
  .concept-icon-wrap { width: 80px; height: 80px; border: 2px solid var(--ink); display: flex; align-items: center; justify-content: center; font-size: 2.5rem; flex-shrink: 0; }
  .concept-header-text { flex: 1; }
  .concept-tag { font-family: 'JetBrains Mono', monospace; font-size: 0.65rem; letter-spacing: 0.15em; text-transform: uppercase; display: inline-block; padding: 0.2rem 0.6rem; margin-bottom: 0.5rem; border-radius: 4px; }
  .tag-sol { background: var(--sol-light); color: var(--sol); }
  .tag-eth { background: var(--eth-light); color: var(--eth); }
  .tag-mm { background: var(--mm-light); color: var(--mm); }
  .concept-name { font-size: 2rem; font-weight: 800; letter-spacing: -0.03em; margin-bottom: 0.3rem; }
  .concept-ticker { font-family: 'JetBrains Mono', monospace; font-size: 0.85rem; color: var(--muted); }
  .concept-body { padding: 2.5rem; }
  .concept-lead { font-size: 1.1rem; line-height: 1.75; color: var(--ink); margin-bottom: 2rem; }

  .info-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 2rem; }
  .info-cell { background: var(--surface); padding: 1.2rem; border: 1px solid var(--border); }
  .info-cell-label { font-family: 'JetBrains Mono', monospace; font-size: 0.65rem; letter-spacing: 0.15em; text-transform: uppercase; color: var(--muted); margin-bottom: 0.4rem; }
  .info-cell-value { font-size: 1rem; font-weight: 700; }

  .analogy-box { border-left: 4px solid; padding: 1.2rem 1.5rem; margin-bottom: 2rem; background: var(--surface); }
  .analogy-label { font-family: 'JetBrains Mono', monospace; font-size: 0.65rem; text-transform: uppercase; letter-spacing: 0.15em; color: var(--muted); margin-bottom: 0.5rem; }
  .analogy-text { font-size: 0.95rem; line-height: 1.7; }

  .feature-list { list-style: none; margin-bottom: 2rem; }
  .feature-list li { display: flex; align-items: flex-start; gap: 0.75rem; padding: 0.9rem 0; border-bottom: 1px solid var(--border); font-size: 0.95rem; line-height: 1.6; }
  .feature-list li:last-child { border-bottom: none; }
  .feat-icon { font-size: 1.1rem; flex-shrink: 0; margin-top: 0.05rem; }
  .feat-text strong { display: block; font-weight: 700; font-size: 0.9rem; }
  .feat-text span { color: var(--muted); font-size: 0.875rem; }

  .stamp-divider { display: flex; align-items: center; gap: 1rem; margin: 2rem 0; }
  .stamp-divider::before, .stamp-divider::after { content: ''; flex: 1; height: 1px; background: var(--border); }
  .stamp { font-family: 'JetBrains Mono', monospace; font-size: 0.65rem; letter-spacing: 0.2em; text-transform: uppercase; color: var(--muted); white-space: nowrap; }

  .quiz-card { background: var(--ink); color: var(--bg); padding: 3rem; margin: 3rem 0; }
  .quiz-kicker { font-family: 'JetBrains Mono', monospace; font-size: 0.65rem; letter-spacing: 0.2em; text-transform: uppercase; color: rgba(245,240,232,0.4); margin-bottom: 1rem; }
  .quiz-q { font-size: 1.3rem; font-weight: 700; margin-bottom: 1.5rem; }
  .quiz-options { display: flex; flex-direction: column; gap: 0.75rem; }
  .quiz-opt { background: rgba(245,240,232,0.06); border: 1px solid rgba(245,240,232,0.1); padding: 0.9rem 1.2rem; cursor: pointer; font-size: 0.9rem; color: var(--bg); text-align: left; transition: all 0.15s; display: flex; align-items: center; gap: 0.75rem; font-family: 'Outfit', sans-serif; }
  .quiz-opt:hover { background: rgba(245,240,232,0.12); border-color: rgba(245,240,232,0.3); }
  .quiz-opt.correct { background: rgba(45,138,78,0.25); border-color: #2d8a4e; color: #7fff6e; }
  .quiz-opt.wrong { background: rgba(192,57,43,0.25); border-color: #c0392b; color: #ff9a8a; }
  .quiz-opt-letter { width: 26px; height: 26px; border: 1px solid rgba(245,240,232,0.2); display: flex; align-items: center; justify-content: center; font-family: 'JetBrains Mono', monospace; font-size: 0.75rem; font-weight: 700; flex-shrink: 0; }
  .quiz-result { margin-top: 1.2rem; padding: 1rem; border: 1px solid rgba(245,240,232,0.15); font-size: 0.9rem; line-height: 1.6; }

  .wallet-visual { background: linear-gradient(135deg, #1a1510 0%, #2d1f05 100%); border: 2px solid var(--ink); padding: 2rem; color: var(--bg); font-family: 'JetBrains Mono', monospace; margin-bottom: 2rem; position: relative; overflow: hidden; }
  .wallet-visual::before { content: '🦊'; position: absolute; right: 1.5rem; top: 1.5rem; font-size: 3rem; opacity: 0.15; }
  .wallet-header { display: flex; align-items: center; gap: 0.75rem; margin-bottom: 1.5rem; }
  .wallet-dot { width: 12px; height: 12px; border-radius: 50%; }
  .wallet-title-bar { font-size: 0.75rem; color: rgba(245,240,232,0.5); }
  .wallet-addr { font-size: 0.75rem; background: rgba(245,240,232,0.07); padding: 0.6rem 1rem; margin-bottom: 1.5rem; word-break: break-all; color: var(--mm); }
  .wallet-balance-label { font-size: 0.6rem; letter-spacing: 0.15em; text-transform: uppercase; color: rgba(245,240,232,0.4); margin-bottom: 0.3rem; }
  .wallet-balance { font-size: 2rem; font-weight: 700; margin-bottom: 0.25rem; }
  .wallet-balance-usd { font-size: 0.8rem; color: rgba(245,240,232,0.4); }
  .wallet-assets { margin-top: 1.5rem; border-top: 1px solid rgba(245,240,232,0.1); padding-top: 1rem; }
  .wallet-asset-row { display: flex; justify-content: space-between; padding: 0.5rem 0; font-size: 0.8rem; color: rgba(245,240,232,0.7); }
  .wallet-asset-row .name { display: flex; align-items: center; gap: 0.5rem; }

  .steps { display: flex; flex-direction: column; gap: 0; }
  .step { display: flex; gap: 1.5rem; align-items: flex-start; padding: 1.5rem 0; border-bottom: 1px solid var(--border); }
  .step:last-child { border-bottom: none; }
  .step-num-wrap { display: flex; flex-direction: column; align-items: center; flex-shrink: 0; }
  .step-num { width: 40px; height: 40px; display: flex; align-items: center; justify-content: center; font-family: 'JetBrains Mono', monospace; font-weight: 700; font-size: 0.85rem; background: var(--mm); color: white; flex-shrink: 0; border: 2px solid var(--mm); }
  .step-line { width: 2px; flex: 1; background: var(--border); margin-top: 4px; min-height: 20px; }
  .step:last-child .step-line { display: none; }
  .step-content { flex: 1; padding-top: 0.5rem; }
  .step-title { font-weight: 700; font-size: 1rem; margin-bottom: 0.4rem; }
  .step-desc { color: var(--muted); font-size: 0.9rem; line-height: 1.65; }
  .step-tip { margin-top: 0.75rem; background: var(--mm-light); border-left: 3px solid var(--mm); padding: 0.6rem 0.9rem; font-size: 0.82rem; color: var(--ink); }

  .compare-table { width: 100%; border-collapse: collapse; font-size: 0.875rem; margin-bottom: 2rem; }
  .compare-table th { text-align: left; padding: 0.75rem 1rem; font-family: 'JetBrains Mono', monospace; font-size: 0.7rem; letter-spacing: 0.1em; text-transform: uppercase; color: white; border: 1px solid var(--ink); }
  .compare-table td { padding: 0.8rem 1rem; border: 1px solid var(--border); vertical-align: top; line-height: 1.5; }
  .compare-table tr:nth-child(even) td { background: var(--surface); }
  .compare-table td:first-child { font-weight: 600; color: var(--muted); font-size: 0.8rem; font-family: 'JetBrains Mono', monospace; }

  .glossary-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 1rem; }
  .glossary-item { border: 1px solid var(--border); padding: 1.2rem; background: var(--card); }
  .glos-term { font-family: 'JetBrains Mono', monospace; font-weight: 700; font-size: 0.85rem; margin-bottom: 0.35rem; }
  .glos-def { color: var(--muted); font-size: 0.85rem; line-height: 1.6; }

  .page-footer { background: var(--ink); color: var(--bg); padding: 3rem 2rem; text-align: center; }
  .page-footer .inner { max-width: 600px; margin: 0 auto; }
  .footer-logo { font-family: 'JetBrains Mono', monospace; font-weight: 700; font-size: 1.1rem; color: var(--mm); margin-bottom: 0.5rem; }
  .footer-note { color: rgba(245,240,232,0.4); font-size: 0.85rem; line-height: 1.7; }

  @media (max-width: 768px) {
    .info-grid { grid-template-columns: 1fr; }
    .glossary-grid { grid-template-columns: 1fr; }
    .concept-header { flex-direction: column; gap: 1rem; }
    .nav-tabs { display: none; }
    .quiz-card { padding: 2rem 1.5rem; }
    .concept-body, .concept-header { padding: 1.5rem; }
  }
`;

function Quiz({ question, options, correctIndex, explanation }: {
  question: string; options: string[]; correctIndex: number; explanation: string;
}) {
  const [selected, setSelected] = useState<number | null>(null);
  const letters = ["A", "B", "C", "D"];
  return (
    <div className="quiz-card">
      <div className="quiz-kicker">✦ Quick Check</div>
      <div className="quiz-q">{question}</div>
      <div className="quiz-options">
        {options.map((opt, i) => {
          let cls = "quiz-opt";
          if (selected !== null) {
            if (i === correctIndex) cls += " correct";
            else if (i === selected) cls += " wrong";
          }
          return (
            <button key={i} className={cls} onClick={() => { if (selected === null) setSelected(i); }}>
              <span className="quiz-opt-letter">{letters[i]}</span>{opt}
            </button>
          );
        })}
      </div>
      {selected !== null && (
        <div className="quiz-result" style={{ display: "block", borderColor: selected === correctIndex ? "#2d8a4e" : "#c0392b" }}>
          {selected === correctIndex ? "✅ Correct! " : "❌ Not quite. "}{explanation}
        </div>
      )}
    </div>
  );
}

export default function CryptoLearnPage() {
  return (
    <>
      <style>{styles}</style>
      <div className="texture" />

      <nav>
        <div className="nav-brand">TrustLance <span className="badge">Learn</span></div>
        <div className="nav-tabs">
          <a className="nav-tab" href="#solana"><span className="nav-dot" style={{ background: "#9945FF" }} />Solana</a>
          <a className="nav-tab" href="#ethereum"><span className="nav-dot" style={{ background: "#627EEA" }} />Ethereum</a>
          <a className="nav-tab" href="#metamask"><span className="nav-dot" style={{ background: "#F6851B" }} />MetaMask</a>
          <a className="nav-tab" href="#compare"><span className="nav-dot" style={{ background: "#2d8a4e" }} />Compare</a>
        </div>
      </nav>

      <div className="learn-hero">
        <div className="learn-hero-inner">
          <div className="hero-kicker">// trustlance → crypto 101</div>
          <h1 className="hero-h1">Crypto made<br /><em>actually</em><br />simple.</h1>
          <p className="hero-sub">Before you send or receive payments on TrustLance, learn what Solana, Ethereum, and MetaMask are — in plain English, no jargon required.</p>
          <div className="hero-pills">
            <span className="pill pill-sol">◎ Solana (SOL)</span>
            <span className="pill pill-eth">⟠ Ethereum (ETH)</span>
            <span className="pill pill-mm">🦊 MetaMask Wallet</span>
          </div>
        </div>
      </div>

      <div className="progress-bar">
        <div className="inner">
          <span className="prog-step"><span className="prog-num done">✓</span> Basics</span>
          <span className="prog-arrow">›</span>
          <span className="prog-step"><span className="prog-num active">2</span> Currencies</span>
          <span className="prog-arrow">›</span>
          <span className="prog-step"><span className="prog-num">3</span> Wallet Setup</span>
          <span className="prog-arrow">›</span>
          <span className="prog-step"><span className="prog-num">4</span> First Payment</span>
        </div>
      </div>

      <div className="wrapper">

        {/* WHAT IS CRYPTO */}
        <section className="section">
          <p className="sec-eyebrow">// start here</p>
          <h2 className="sec-title">What even is cryptocurrency?</h2>
          <p className="sec-body">Think of it as digital money that no bank or government controls. Instead of a bank keeping track of your balance, thousands of computers around the world all keep the same record — making it nearly impossible to fake or cheat.</p>
          <div className="analogy-box" style={{ borderColor: "#627EEA" }}>
            <div className="analogy-label">💡 Simple Analogy</div>
            <div className="analogy-text">Imagine a shared Google Doc that <strong>millions of people can see</strong>, but <strong>no single person can secretly edit</strong>. Every transaction is written in that doc permanently. That's basically a blockchain — the technology powering all crypto.</div>
          </div>
        </section>

        {/* SOLANA */}
        <section className="section" id="solana">
          <div className="concept-card" style={{ borderColor: "#9945FF" }}>
            <div className="concept-header" style={{ borderColor: "#9945FF", background: "#faf7ff" }}>
              <div className="concept-icon-wrap" style={{ borderColor: "#9945FF", background: "#f0e8ff" }}>◎</div>
              <div className="concept-header-text">
                <span className="concept-tag tag-sol">Blockchain Network</span>
                <div className="concept-name">Solana</div>
                <div className="concept-ticker">Ticker: SOL &nbsp;·&nbsp; Founded: 2020 &nbsp;·&nbsp; Speed: ~65,000 TPS</div>
              </div>
            </div>
            <div className="concept-body">
              <p className="concept-lead">Solana is a super-fast blockchain — like a highway built for high-speed transactions. It can process tens of thousands of transactions per second, making it one of the fastest blockchains ever built. This speed comes with very low fees, often just a fraction of a cent per transaction.</p>
              <div className="analogy-box" style={{ borderColor: "#9945FF" }}>
                <div className="analogy-label">🚄 Think of it like...</div>
                <div className="analogy-text">If Bitcoin is a bicycle and Ethereum is a car, <strong>Solana is a bullet train</strong>. It gets you there incredibly fast, and the ticket (transaction fee) costs almost nothing compared to other blockchains.</div>
              </div>
              <div className="info-grid">
                <div className="info-cell"><div className="info-cell-label">Transaction Speed</div><div className="info-cell-value" style={{ color: "#9945FF" }}>~400ms ⚡</div></div>
                <div className="info-cell"><div className="info-cell-label">Average Fee</div><div className="info-cell-value" style={{ color: "#9945FF" }}>~$0.00025</div></div>
                <div className="info-cell"><div className="info-cell-label">Currency Symbol</div><div className="info-cell-value">SOL (◎)</div></div>
                <div className="info-cell"><div className="info-cell-label">Best For</div><div className="info-cell-value">Fast, cheap payments</div></div>
              </div>
              <ul className="feature-list">
                <li><span className="feat-icon">⚡</span><div className="feat-text"><strong>Lightning Fast</strong><span>Transactions confirm in under half a second — faster than tapping your debit card.</span></div></li>
                <li><span className="feat-icon">💰</span><div className="feat-text"><strong>Ultra-Low Fees</strong><span>Sending $1000 of SOL costs less than a fraction of a cent. No more losing 3% to payment processors.</span></div></li>
                <li><span className="feat-icon">🌍</span><div className="feat-text"><strong>Global by Default</strong><span>Send SOL to anyone in the world in seconds, without asking a bank for permission.</span></div></li>
                <li><span className="feat-icon">🔒</span><div className="feat-text"><strong>Secure & Decentralised</strong><span>Thousands of validators around the world keep the network running — no single point of failure.</span></div></li>
              </ul>
              <div className="stamp-divider"><span className="stamp">on trustlance</span></div>
              <p style={{ color: "var(--muted)", fontSize: "0.9rem", lineHeight: "1.7" }}>TrustLance uses Solana for its escrow smart contracts because of its speed and low cost. When a client locks funds and a freelancer completes work, the release happens in milliseconds — not hours.</p>
            </div>
          </div>
          <Quiz
            question="Why does TrustLance prefer Solana for payments?"
            options={["Because SOL is the most expensive cryptocurrency", "Because Solana is fast and has very low transaction fees", "Because Solana is the oldest blockchain", "Because it's easier to mine SOL at home"]}
            correctIndex={1}
            explanation="Solana processes thousands of transactions per second with fees under $0.001, making it ideal for frequent freelance payments."
          />
        </section>

        {/* ETHEREUM */}
        <section className="section" id="ethereum">
          <div className="concept-card" style={{ borderColor: "#627EEA" }}>
            <div className="concept-header" style={{ borderColor: "#627EEA", background: "#f4f6ff" }}>
              <div className="concept-icon-wrap" style={{ borderColor: "#627EEA", background: "#e8edff" }}>⟠</div>
              <div className="concept-header-text">
                <span className="concept-tag tag-eth">Smart Contract Platform</span>
                <div className="concept-name">Ethereum</div>
                <div className="concept-ticker">Ticker: ETH &nbsp;·&nbsp; Founded: 2015 &nbsp;·&nbsp; Creator: Vitalik Buterin</div>
              </div>
            </div>
            <div className="concept-body">
              <p className="concept-lead">Ethereum is the world's programmable blockchain — not just a currency, but a global computer. It lets developers write "smart contracts": self-executing code that handles agreements automatically without needing lawyers, banks, or middlemen. ETH is the fuel that powers it all.</p>
              <div className="analogy-box" style={{ borderColor: "#627EEA" }}>
                <div className="analogy-label">💻 Think of it like...</div>
                <div className="analogy-text">Ethereum is like a <strong>vending machine</strong>. You put in the right amount (ETH), press the button (trigger a smart contract), and out comes exactly what was promised — automatically, every single time. No cashier. No disputes. No "let me check with my manager."</div>
              </div>
              <div className="info-grid">
                <div className="info-cell"><div className="info-cell-label">Transaction Speed</div><div className="info-cell-value" style={{ color: "#627EEA" }}>~12 seconds</div></div>
                <div className="info-cell"><div className="info-cell-label">Average Fee (Gas)</div><div className="info-cell-value" style={{ color: "#627EEA" }}>$0.50 – $5+</div></div>
                <div className="info-cell"><div className="info-cell-label">Currency Symbol</div><div className="info-cell-value">ETH (⟠)</div></div>
                <div className="info-cell"><div className="info-cell-label">Best For</div><div className="info-cell-value">Smart contracts & DeFi</div></div>
              </div>
              <ul className="feature-list">
                <li><span className="feat-icon">📜</span><div className="feat-text"><strong>Smart Contracts</strong><span>Self-executing agreements in code. When conditions are met, payment happens automatically — no human in the loop.</span></div></li>
                <li><span className="feat-icon">🏦</span><div className="feat-text"><strong>DeFi Ecosystem</strong><span>Ethereum hosts thousands of decentralised finance apps — lending, trading, insurance — all without banks.</span></div></li>
                <li><span className="feat-icon">🎨</span><div className="feat-text"><strong>NFTs & Token Standards</strong><span>The ERC-20 and ERC-721 standards power most tokens and NFTs you've heard of. Ethereum invented the playbook.</span></div></li>
                <li><span className="feat-icon">⛽</span><div className="feat-text"><strong>Gas Fees</strong><span>Every Ethereum action costs "gas" — a fee paid in ETH. Think of it as the toll you pay to use the network highway.</span></div></li>
              </ul>
              <div className="analogy-box" style={{ borderColor: "#f0a500", background: "#fffbf0" }}>
                <div className="analogy-label">⛽ What are Gas Fees?</div>
                <div className="analogy-text">When the Ethereum network is busy, fees go up — like surge pricing on a ride-sharing app. When it's quiet, fees drop. You can set how much gas you're willing to pay, but low offers might mean your transaction waits in line.</div>
              </div>
            </div>
          </div>
          <Quiz
            question="What is a 'smart contract' on Ethereum?"
            options={["A legal document reviewed by lawyers on the blockchain", "Self-executing code that automatically fulfils an agreement when conditions are met", "A type of Ethereum wallet for storing ETH safely", "An agreement between two banks to exchange currency"]}
            correctIndex={1}
            explanation="Smart contracts are programs stored on the blockchain that run automatically when pre-set conditions are met — no human needed to enforce them."
          />
        </section>

        {/* METAMASK */}
        <section className="section" id="metamask">
          <div className="concept-card" style={{ borderColor: "#F6851B" }}>
            <div className="concept-header" style={{ borderColor: "#F6851B", background: "#fff8f2" }}>
              <div className="concept-icon-wrap" style={{ borderColor: "#F6851B", background: "#fff3e8" }}>🦊</div>
              <div className="concept-header-text">
                <span className="concept-tag tag-mm">Crypto Wallet</span>
                <div className="concept-name">MetaMask</div>
                <div className="concept-ticker">Type: Browser Extension + Mobile App &nbsp;·&nbsp; Supports: ETH & EVM chains</div>
              </div>
            </div>
            <div className="concept-body">
              <p className="concept-lead">MetaMask is a digital wallet — like a bank account you control completely, that lives in your browser. It stores your crypto, lets you log into blockchain apps, and signs transactions when you approve them. No one else has access. Not even MetaMask itself.</p>
              <div className="analogy-box" style={{ borderColor: "#F6851B" }}>
                <div className="analogy-label">👜 Think of it like...</div>
                <div className="analogy-text">MetaMask is your <strong>physical wallet, passport, and key</strong> — all in one. Your wallet holds your crypto. Your passport proves who you are to blockchain apps. Your key lets you sign and approve any transaction. Lose your key → lose access. Guard it carefully.</div>
              </div>
              <div className="wallet-visual">
                <div className="wallet-header">
                  <span className="wallet-dot" style={{ background: "#ff5f57" }} />
                  <span className="wallet-dot" style={{ background: "#febc2e" }} />
                  <span className="wallet-dot" style={{ background: "#28c840" }} />
                  <span className="wallet-title-bar">MetaMask — Account 1</span>
                </div>
                <div className="wallet-addr">0x742d35Cc6634C0532...8f1B4E</div>
                <div className="wallet-balance-label">Total Balance</div>
                <div className="wallet-balance">2.4831 ETH</div>
                <div className="wallet-balance-usd">≈ $8,341.22 USD</div>
                <div className="wallet-assets">
                  <div className="wallet-asset-row"><span className="name"><span>⟠</span> Ethereum</span><span>2.4831 ETH</span></div>
                  <div className="wallet-asset-row"><span className="name"><span>💲</span> USDC</span><span>500.00 USDC</span></div>
                  <div className="wallet-asset-row"><span className="name"><span>◎</span> Wrapped SOL</span><span>12.5 SOL</span></div>
                </div>
              </div>
              <h3 style={{ fontWeight: 700, fontSize: "1rem", marginBottom: "1.2rem" }}>🛠️ How to set up MetaMask (step-by-step)</h3>
              <div className="steps">
                {[
                  { title: "Install the Extension", desc: "Visit metamask.io and download the browser extension for Chrome, Firefox, or Brave. Or get the mobile app from the App Store / Google Play.", tip: "⚠️ Only download from metamask.io — there are fake versions designed to steal your funds." },
                  { title: "Create a New Wallet", desc: "Click 'Create a new wallet'. Set a strong password — this is used to unlock your MetaMask on your device." },
                  { title: "Save Your Secret Recovery Phrase", desc: "MetaMask will show you a 12-word Secret Recovery Phrase. Write it down on paper and store it somewhere safe offline. This is the ONLY way to recover your wallet.", tip: "🔐 Never share this phrase with anyone. Anyone who has it controls your wallet completely." },
                  { title: "Confirm the Phrase", desc: "You'll be asked to re-enter the words in the correct order to prove you saved them. This step can't be skipped." },
                  { title: "Your Wallet is Ready", desc: "You now have a wallet address (starting with 0x...). Share this address to receive crypto. Use MetaMask to connect to TrustLance and approve payments.", tip: "✅ Your wallet address is public — safe to share. Your private key and recovery phrase are NOT." },
                ].map((s, i) => (
                  <div className="step" key={i}>
                    <div className="step-num-wrap">
                      <div className="step-num">{String(i + 1).padStart(2, "0")}</div>
                      <div className="step-line" />
                    </div>
                    <div className="step-content">
                      <div className="step-title">{s.title}</div>
                      <div className="step-desc">{s.desc}</div>
                      {s.tip && <div className="step-tip">{s.tip}</div>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <Quiz
            question="What happens if you lose your MetaMask Secret Recovery Phrase?"
            options={["MetaMask support can reset it for you within 24 hours", "You can recover it using your email and password", "Your wallet is permanently inaccessible — funds cannot be recovered", "The blockchain will automatically refund your balance"]}
            correctIndex={2}
            explanation="The recovery phrase is the only way to restore access to your wallet. MetaMask has no access to it — if it's lost, the wallet cannot be recovered. Always store it safely offline."
          />
        </section>

        {/* COMPARE */}
        <section className="section" id="compare">
          <p className="sec-eyebrow">// side by side</p>
          <h2 className="sec-title">SOL vs ETH — at a glance</h2>
          <p className="sec-body">Both are powerful blockchains. Here's how they compare on the things that matter for freelance payments.</p>
          <table className="compare-table">
            <thead>
              <tr>
                <th style={{ background: "#1a1510" }}>Feature</th>
                <th style={{ background: "#9945FF" }}>◎ Solana (SOL)</th>
                <th style={{ background: "#627EEA" }}>⟠ Ethereum (ETH)</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Speed", "~400ms (sub-second)", "~12 seconds"],
                ["Transaction Fee", "$0.00025 avg", "$0.50–$5+ (varies)"],
                ["Smart Contracts", "Yes (Rust / Anchor)", "Yes (Solidity)"],
                ["Wallet Support", "Phantom, Solflare", "MetaMask, Coinbase"],
                ["Best Use Case", "Fast, cheap payments", "Complex DeFi & contracts"],
                ["Decentralisation", "High (~1,900 validators)", "Very high (~10,000+ validators)"],
                ["Token Standard", "SPL Tokens", "ERC-20 / ERC-721"],
                ["On TrustLance", "✅ Primary network", "✅ Supported (via bridge)"],
              ].map(([feat, sol, eth]) => (
                <tr key={feat}>
                  <td>{feat}</td>
                  <td>{sol}</td>
                  <td>{eth}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        {/* GLOSSARY */}
        <section className="section">
          <p className="sec-eyebrow">// reference</p>
          <h2 className="sec-title">Glossary of terms</h2>
          <div className="glossary-grid">
            {[
              { term: "Blockchain", def: "A chain of data blocks shared across thousands of computers. Once written, data cannot be changed." },
              { term: "Wallet", def: "Software that stores your crypto keys. Think of it as your bank account — but only you control it." },
              { term: "Private Key", def: "A secret code (like a master password) that proves you own your wallet. Never share it." },
              { term: "Public Address", def: "Your wallet's public ID (like an account number). Share it to receive crypto." },
              { term: "Gas Fee", def: "The cost to process a transaction on Ethereum. Paid in ETH. Fluctuates with network demand." },
              { term: "Smart Contract", def: "Self-executing code on the blockchain that runs automatically when pre-defined conditions are met." },
              { term: "Escrow", def: "Funds locked in a smart contract until work is approved. Neither party can touch them alone." },
              { term: "Seed Phrase", def: "A 12–24 word backup for your wallet. The only way to recover access if you lose your device." },
              { term: "DeFi", def: "Decentralised Finance — financial services built on blockchain without banks." },
              { term: "Stablecoin", def: "A crypto token pegged to a real-world asset like the US Dollar (e.g. USDC, USDT)." },
              { term: "Validator", def: "A computer that verifies and confirms transactions on the blockchain network." },
              { term: "Token", def: "A digital asset built on top of a blockchain. USDC (a dollar-pegged stablecoin) is an example." },
            ].map((g) => (
              <div className="glossary-item" key={g.term}>
                <div className="glos-term">{g.term}</div>
                <div className="glos-def">{g.def}</div>
              </div>
            ))}
          </div>
        </section>

      </div>

      <div className="page-footer">
        <div className="inner">
          <div className="footer-logo">TrustLance — Learn Hub</div>
          <p className="footer-note">This guide is for educational purposes. Cryptocurrency values fluctuate. Always do your own research before making financial decisions.</p>
        </div>
      </div>
    </>
  );
}