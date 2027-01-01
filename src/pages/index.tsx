import Head from "next/head";
import React from "react";

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "ResearchOrganization",
  name: "Opscientia Labs Inc.",
  alternateName: ["OpSci", "Opscientia"],
  url: "https://opsci.io",
  sameAs: [
    "https://glimmer.science",
    "https://github.com/opscientia",
    "https://x.com/opscientia",
  ],
  taxID: "87-3591887",
  nonprofitStatus: "Nonprofit501c3",
  description:
    "U.S. 501(c)(3) nonprofit building open verification infrastructure, benchmarks, and computable preprints for trustworthy AI-assisted science.",
  email: "shady@opsci.io",
};

export default function Home() {
  return (
    <>
      <Head>
        <title>OpSci (Opscientia Labs Inc.) | Open Verification Infrastructure for Science</title>
        <meta
          name="description"
          content="Opscientia Labs Inc. (OpSci) is a U.S. 501(c)(3) nonprofit building Glimmer, DeSciBench, and multi-terabyte open research commons for trustworthy AI-assisted science."
        />
        <meta
          property="og:title"
          content="OpSci — Open Verification Infrastructure for Trustworthy AI-Assisted Science"
        />
        <meta
          property="og:description"
          content="U.S. 501(c)(3) nonprofit stewarding Glimmer (MIT), DeSciBench (CC0), and the 61.75 TB Open Neural Discovery Commons."
        />
        <meta property="og:url" content="https://opsci.io" />
        <meta property="og:type" content="website" />
        <link rel="icon" href="/opsci-official.svg" type="image/svg+xml" />
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
        />
      </Head>

      <div className="opsci-page">
        <header className="opsci-nav">
          <div className="opsci-wrap nav-inner">
            <a className="brand" href="/">
              <img src="/opsci-official.svg" alt="OpSci emblem" width={28} height={28} />
              <span className="brand-name">OpSci</span>
              <span className="brand-tag">501(c)(3)</span>
            </a>
            <nav className="nav-links" aria-label="Primary">
              <a href="https://glimmer.science" target="_blank" rel="noreferrer">
                Glimmer
              </a>
              <a href="#programs">Infrastructure</a>
              <a href="#evidence">Evidence</a>
              <a href="#governance">Transparency</a>
              <a href="https://github.com/opscientia" target="_blank" rel="noreferrer">
                GitHub
              </a>
              <a
                className="btn-nav"
                href="https://glimmer.science"
                target="_blank"
                rel="noreferrer"
              >
                Explore Glimmer &rarr;
              </a>
            </nav>
          </div>
        </header>

        <main>
          <section className="hero">
            <div className="opsci-wrap hero-inner">
              <div className="eyebrow">
                <span className="dot" />
                U.S. 501(c)(3) Open Science Nonprofit &middot; EIN 87-3591887
              </div>
              <h1>Open verification infrastructure for trustworthy AI-assisted science.</h1>
              <p className="subhead">
                Opscientia Labs Inc. (OpSci) builds open-source software, reproducible benchmarks,
                and multi-terabyte research commons so laboratories and AI coding assistants can
                verify scientific claims from raw data to published manuscript &mdash; with zero
                vendor lock-in.
              </p>
              <div className="cta-row">
                <a
                  className="btn-primary"
                  href="https://glimmer.science"
                  target="_blank"
                  rel="noreferrer"
                >
                  Explore Glimmer &rarr;
                </a>
                <a
                  className="btn-secondary"
                  href="https://github.com/opscientia/glimmer"
                  target="_blank"
                  rel="noreferrer"
                >
                  Read the Code on GitHub
                </a>
              </div>
            </div>
          </section>

          <section id="evidence" className="stats-band">
            <div className="opsci-wrap stats-grid">
              <div className="stat-card">
                <div className="stat-num">710+</div>
                <div className="stat-label">Live Research Graph Nodes</div>
                <p>
                  Production longitudinal neuroimaging repository (
                  <a
                    href="https://glimmer.science/explore/ads/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    ADS
                  </a>
                  ) built in collaboration with Georgetown University CFMI.
                </p>
              </div>
              <div className="stat-card">
                <div className="stat-num">61.75 TB</div>
                <div className="stat-label">Indexed Neural Commons</div>
                <p>
                  163 OpenNeuro &amp; DANDI BIDS/NWB datasets pinned to SHA-256 content hashes and
                  verified in 324&nbsp;ms with zero local download.
                </p>
              </div>
              <div className="stat-card">
                <div className="stat-num verified">0% &rarr; 100%</div>
                <div className="stat-label">Replayable Run Capture</div>
                <p>
                  Measured lift in machine-replayable provenance across 130 sandboxed coding-agent
                  sessions using tested <code>SKILL.md</code> guardrails.
                </p>
              </div>
            </div>
          </section>

          <section id="programs" className="section">
            <div className="opsci-wrap">
              <div className="section-head">
                <span className="kicker">Flagship Public Goods</span>
                <h2>Built for working labs, RSEs, and AI coding assistants</h2>
              </div>
              <div className="cards-grid">
                <article className="card">
                  <div className="card-meta">
                    <span className="pill blue">MIT License</span>
                    <span className="mono">glimmer.science</span>
                  </div>
                  <h3>Glimmer &amp; Glimmer Write</h3>
                  <p>
                    Local, Git-native Python verification toolkit, pre-commit privacy and staleness
                    hook, and computable-preprint studio. Catches stale downstream tables,
                    synthetic placeholder numbers, <code>statcheck</code> mismatches, and raw
                    participant-ID leaks in under one second at $0 LLM API cost.
                  </p>
                  <a
                    className="card-link"
                    href="https://github.com/opscientia/glimmer"
                    target="_blank"
                    rel="noreferrer"
                  >
                    github.com/opscientia/glimmer &rarr;
                  </a>
                </article>

                <article className="card">
                  <div className="card-meta">
                    <span className="pill green">MIT / CC0</span>
                    <span className="mono">Zero-LLM-Judge</span>
                  </div>
                  <h3>DeSciBench</h3>
                  <p>
                    Reproducible verification benchmark pairing realistic AI-assisted research
                    software defects 1-to-1 with valid scientific controls &mdash; measuring both
                    bug-catch sensitivity and false-alarm specificity across frontier coding
                    agents.
                  </p>
                  <a
                    className="card-link"
                    href="https://glimmer.science"
                    target="_blank"
                    rel="noreferrer"
                  >
                    View benchmarks on glimmer.science &rarr;
                  </a>
                </article>

                <article className="card">
                  <div className="card-meta">
                    <span className="pill slate">DataLad + BIDS/NWB</span>
                    <span className="mono">163 Datasets</span>
                  </div>
                  <h3>Open Neural Discovery Commons</h3>
                  <p>
                    Federated, content-addressed neuroimaging and electrophysiology commons
                    spanning 11,121 subjects and 508,345 files across OpenNeuro and DANDI &mdash;
                    ready for isolated, verifiable container execution.
                  </p>
                  <a
                    className="card-link"
                    href="https://github.com/opscientia/open-neural-commons-glimmer"
                    target="_blank"
                    rel="noreferrer"
                  >
                    open-neural-commons-glimmer &rarr;
                  </a>
                </article>
              </div>
            </div>
          </section>

          <section id="governance" className="section gov-band">
            <div className="opsci-wrap gov-grid">
              <div>
                <span className="kicker">501(c)(3) Transparency &amp; Governance</span>
                <h2>Public-interest stewardship, open by default.</h2>
                <p className="gov-copy">
                  <strong>Opscientia Labs Inc.</strong> is a California Nonprofit Public Benefit
                  Corporation recognized by the IRS as a tax-exempt <strong>501(c)(3)</strong>{" "}
                  public charity under IRC Section <code>170(b)(1)(A)(vi)</code>. All core software
                  is released under OSI-approved open-source licenses (<code>MIT</code>), and all
                  benchmarks, curricula, and guides under <code>CC0-1.0</code> or{" "}
                  <code>CC-BY-4.0</code>.
                </p>
                <div className="cta-row">
                  <a className="btn-primary" href="mailto:shady@opsci.io">
                    Partner or Fund Open Science
                  </a>
                  <a className="btn-secondary" href="/llms.txt">
                    Read /llms.txt
                  </a>
                </div>
              </div>
              <div className="ledger-card">
                <div className="ledger-row">
                  <span>Legal Entity</span>
                  <strong>Opscientia Labs Inc.</strong>
                </div>
                <div className="ledger-row">
                  <span>IRS Classification</span>
                  <strong>501(c)(3) Public Charity</strong>
                </div>
                <div className="ledger-row">
                  <span>EIN</span>
                  <strong className="mono">87-3591887</strong>
                </div>
                <div className="ledger-row">
                  <span>Registered Address</span>
                  <strong>600 W Broadway Suite 660, San Diego, CA 92101</strong>
                </div>
                <div className="ledger-row">
                  <span>Exemption Effective</span>
                  <strong className="mono">2021-10-28</strong>
                </div>
                <div className="ledger-row">
                  <span>Contact</span>
                  <strong>
                    <a href="mailto:shady@opsci.io">shady@opsci.io</a>
                  </strong>
                </div>
              </div>
            </div>
          </section>
        </main>

        <footer className="opsci-footer">
          <div className="opsci-wrap footer-inner">
            <div>
              &copy; 2027 Opscientia Labs Inc. (OpSci), a U.S. 501(c)(3) public charity (EIN
              87-3591887).
            </div>
            <div className="footer-links">
              <a href="https://glimmer.science" target="_blank" rel="noreferrer">
                Glimmer
              </a>
              <a href="https://github.com/opscientia" target="_blank" rel="noreferrer">
                GitHub
              </a>
              <a href="https://x.com/opscientia" target="_blank" rel="noreferrer">
                X (@opscientia)
              </a>
              <a href="/llms.txt">llms.txt</a>
              <a href="mailto:shady@opsci.io">shady@opsci.io</a>
            </div>
          </div>
        </footer>
      </div>

      <style jsx global>{`
        :root {
          --bg: #f6f8fc;
          --surface: #ffffff;
          --fg: #11151d;
          --mut: #546175;
          --accent: #2967d8;
          --accent-press: #2157bc;
          --ok: #2d9362;
          --hairline: rgba(15, 23, 42, 0.08);
          --shadow: 0 12px 32px -16px rgba(15, 23, 42, 0.09), 0 3px 10px -4px rgba(15, 23, 42, 0.04);
        }
        html,
        body {
          margin: 0;
          padding: 0;
          background: var(--bg) !important;
          color: var(--fg) !important;
          font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif !important;
          -webkit-font-smoothing: antialiased;
          line-height: 1.6;
        }
        * {
          box-sizing: border-box;
        }
        a {
          color: var(--accent);
          text-decoration: none;
        }
        code,
        .mono {
          font-family: "JetBrains Mono", Menlo, monospace;
          font-size: 0.88em;
        }
        .opsci-wrap {
          max-width: 1120px;
          margin: 0 auto;
          padding: 0 24px;
        }
        .opsci-nav {
          position: sticky;
          top: 0;
          z-index: 20;
          background: rgba(246, 248, 252, 0.88);
          backdrop-filter: blur(12px);
          border-bottom: 1px solid var(--hairline);
        }
        .nav-inner {
          height: 68px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
        }
        .brand {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          color: var(--fg);
          font-weight: 700;
          font-size: 1.08rem;
          letter-spacing: -0.02em;
        }
        .brand-tag {
          font-family: "JetBrains Mono", monospace;
          font-size: 0.72rem;
          font-weight: 600;
          color: var(--accent);
          background: #e9f0fd;
          padding: 2px 8px;
          border-radius: 999px;
        }
        .nav-links {
          display: flex;
          align-items: center;
          gap: 22px;
          font-size: 0.92rem;
          font-weight: 500;
        }
        .nav-links a {
          color: var(--mut);
        }
        .nav-links a:hover {
          color: var(--fg);
        }
        .btn-nav {
          color: #fff !important;
          background: var(--accent);
          padding: 8px 15px;
          border-radius: 8px;
          font-weight: 600;
        }
        .btn-nav:hover {
          background: var(--accent-press);
        }
        .hero {
          padding: 84px 0 60px;
        }
        .hero-inner {
          max-width: 820px;
        }
        .eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-family: "JetBrains Mono", monospace;
          font-size: 0.78rem;
          font-weight: 500;
          color: var(--mut);
          background: var(--surface);
          border: 1px solid var(--hairline);
          padding: 6px 12px;
          border-radius: 999px;
          margin-bottom: 22px;
        }
        .dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: var(--ok);
          display: inline-block;
        }
        h1 {
          font-family: "Newsreader", Georgia, serif;
          font-size: clamp(2.35rem, 4.6vw, 3.6rem);
          font-weight: 500;
          line-height: 1.1;
          letter-spacing: -0.025em;
          margin: 0 0 20px;
          color: var(--fg);
        }
        .subhead {
          font-size: 1.12rem;
          color: var(--mut);
          max-width: 680px;
          margin: 0 0 30px;
        }
        .cta-row {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
        }
        .btn-primary {
          display: inline-flex;
          align-items: center;
          padding: 12px 22px;
          border-radius: 10px;
          background: var(--accent);
          color: #fff;
          font-weight: 600;
          font-size: 0.95rem;
        }
        .btn-primary:hover {
          background: var(--accent-press);
        }
        .btn-secondary {
          display: inline-flex;
          align-items: center;
          padding: 12px 22px;
          border-radius: 10px;
          background: var(--surface);
          color: var(--fg);
          border: 1px solid var(--hairline);
          font-weight: 600;
          font-size: 0.95rem;
        }
        .btn-secondary:hover {
          border-color: rgba(15, 23, 42, 0.22);
        }
        .stats-band {
          padding: 8px 0 48px;
        }
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 18px;
        }
        .stat-card {
          background: var(--surface);
          border: 1px solid var(--hairline);
          border-radius: 14px;
          padding: 24px;
          box-shadow: var(--shadow);
        }
        .stat-num {
          font-family: "Newsreader", Georgia, serif;
          font-size: 2.15rem;
          font-weight: 600;
          color: var(--fg);
          line-height: 1.1;
          margin-bottom: 6px;
        }
        .stat-num.verified {
          color: var(--ok);
        }
        .stat-label {
          font-size: 0.85rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.04em;
          color: var(--accent);
          margin-bottom: 8px;
        }
        .stat-card p {
          margin: 0;
          font-size: 0.92rem;
          color: var(--mut);
        }
        .section {
          padding: 56px 0;
        }
        .section-head {
          margin-bottom: 28px;
        }
        .kicker {
          display: block;
          font-family: "JetBrains Mono", monospace;
          font-size: 0.78rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          color: var(--accent);
          margin-bottom: 8px;
        }
        h2 {
          font-family: "Newsreader", Georgia, serif;
          font-size: clamp(1.75rem, 3vw, 2.35rem);
          font-weight: 500;
          letter-spacing: -0.02em;
          margin: 0;
          color: var(--fg);
        }
        .cards-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 20px;
        }
        .card {
          background: var(--surface);
          border: 1px solid var(--hairline);
          border-radius: 14px;
          padding: 26px;
          box-shadow: var(--shadow);
          display: flex;
          flex-direction: column;
        }
        .card-meta {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          margin-bottom: 14px;
          font-size: 0.78rem;
          color: var(--mut);
        }
        .pill {
          font-family: "JetBrains Mono", monospace;
          font-size: 0.72rem;
          font-weight: 600;
          padding: 3px 9px;
          border-radius: 999px;
        }
        .pill.blue {
          background: #e9f0fd;
          color: #1e4fae;
        }
        .pill.green {
          background: #e6f6ed;
          color: #1e6f47;
        }
        .pill.slate {
          background: #eef2f7;
          color: #334155;
        }
        .card h3 {
          font-size: 1.18rem;
          font-weight: 600;
          margin: 0 0 10px;
          color: var(--fg);
        }
        .card p {
          margin: 0 0 18px;
          font-size: 0.94rem;
          color: var(--mut);
          flex: 1;
        }
        .card-link {
          font-weight: 600;
          font-size: 0.9rem;
        }
        .gov-band {
          border-top: 1px solid var(--hairline);
          background: #eef3fb;
        }
        .gov-grid {
          display: grid;
          grid-template-columns: 1.15fr 0.85fr;
          gap: 36px;
          align-items: center;
        }
        .gov-copy {
          color: var(--mut);
          font-size: 0.98rem;
          margin: 16px 0 24px;
        }
        .ledger-card {
          background: var(--surface);
          border: 1px solid var(--hairline);
          border-radius: 14px;
          padding: 20px 24px;
          box-shadow: var(--shadow);
        }
        .ledger-row {
          display: flex;
          justify-content: space-between;
          gap: 16px;
          padding: 10px 0;
          border-bottom: 1px solid var(--hairline);
          font-size: 0.9rem;
        }
        .ledger-row:last-child {
          border-bottom: none;
        }
        .ledger-row span {
          color: var(--mut);
        }
        .ledger-row strong {
          color: var(--fg);
          text-align: right;
        }
        .opsci-footer {
          border-top: 1px solid var(--hairline);
          padding: 28px 0;
          font-size: 0.86rem;
          color: var(--mut);
          background: var(--surface);
        }
        .footer-inner {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
        }
        .footer-links {
          display: flex;
          flex-wrap: wrap;
          gap: 18px;
        }
        .footer-links a {
          color: var(--mut);
        }
        .footer-links a:hover {
          color: var(--accent);
        }
        @media (max-width: 860px) {
          .stats-grid,
          .cards-grid,
          .gov-grid {
            grid-template-columns: 1fr;
          }
          .nav-links a:not(.btn-nav) {
            display: none;
          }
          .hero {
            padding: 52px 0 36px;
          }
        }
      `}</style>
    </>
  );
}
