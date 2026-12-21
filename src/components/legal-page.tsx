
import type { ReactNode } from "react";
import Link from "next/link";

type LegalPageProps = {
  title: string;
  description: string;
  updated: string;
  children: ReactNode;
};

export default function LegalPage({
  title,
  description,
  updated,
  children,
}: LegalPageProps) {
  return (
    <main className="legal-shell">
      <header className="legal-header">
        <Link href="/" className="legal-brand">
          <span className="legal-brand-mark">Z</span>
          <span>ZENTRIX <span className="legal-brand-ai">AI</span></span>
        </Link>
        <Link href="/chat" className="legal-app-link">
          Open ZENTRIX AI
        </Link>
      </header>

      <article className="legal-document">
        <div className="legal-kicker">
          AYANFE INNOVATION LABS LIMITED
        </div>

        <h1>{title}</h1>
        <p className="legal-description">{description}</p>
        <p className="legal-updated">Effective date: {updated}</p>

        <div className="legal-content">{children}</div>

        <div className="legal-contact">
          <strong>Questions about this document?</strong>
          <p>
            Contact ZENTRIX AI support at{" "}
            <a href="mailto:bizstarter.support@gmail.com">
              bizstarter.support@gmail.com
            </a>.
          </p>
        </div>
      </article>

      <footer className="legal-footer">
        <span>
          © {new Date().getFullYear()} Ayanfe Innovation Labs Limited.
        </span>

        <nav aria-label="Legal pages">
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
          <Link href="/data-deletion">Data deletion</Link>
          <Link href="/">Home</Link>
        </nav>
      </footer>

      <style>{`
        .legal-shell {
          min-height: 100vh;
          background: #f5f3ef;
          color: #211a32;
          font-family: "DM Sans", sans-serif;
        }
        .legal-header {
          min-height: 76px;
          padding: 14px max(22px, calc((100vw - 1100px) / 2));
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 18px;
          border-bottom: 1px solid rgba(137,87,229,.14);
          background: rgba(255,255,255,.72);
        }
        .legal-brand {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          font-family: "Space Grotesk", sans-serif;
          font-weight: 700;
          letter-spacing: .7px;
        }
        .legal-brand-mark {
          width: 38px;
          height: 38px;
          display: grid;
          place-items: center;
          border-radius: 12px;
          color: white;
          background: linear-gradient(135deg,#8957e5,#b58aff);
          font-size: 20px;
        }
        .legal-brand-ai { color: #8957e5; }
        .legal-app-link {
          color: #7041c6;
          font-size: 13px;
          font-weight: 700;
        }
        .legal-document {
          width: min(900px, calc(100% - 36px));
          margin: 54px auto 70px;
          padding: clamp(26px, 5vw, 58px);
          border: 1px solid rgba(137,87,229,.13);
          border-radius: 24px;
          background: #fff;
          box-shadow: 0 18px 55px rgba(41,27,69,.06);
        }
        .legal-kicker {
          color: #8957e5;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 1.8px;
        }
        .legal-document h1 {
          margin-top: 15px;
          font-family: "Space Grotesk", sans-serif;
          font-size: clamp(34px, 5vw, 48px);
          line-height: 1.12;
          letter-spacing: -1.7px;
        }
        .legal-description {
          max-width: 690px;
          margin-top: 15px;
          color: #6f687d;
          font-size: 15px;
          line-height: 1.8;
        }
        .legal-updated {
          margin-top: 20px;
          color: #8a8496;
          font-size: 12px;
        }
        .legal-content {
          margin-top: 38px;
          color: #484153;
          font-size: 14px;
          line-height: 1.85;
        }
        .legal-content h2 {
          margin: 30px 0 9px;
          color: #211a32;
          font-family: "Space Grotesk", sans-serif;
          font-size: 19px;
          line-height: 1.35;
        }
        .legal-content p { margin: 9px 0; }
        .legal-content ul, .legal-content ol {
          margin: 10px 0 12px 22px;
        }
        .legal-content li {
          margin: 5px 0;
          padding-left: 3px;
        }
        .legal-content a, .legal-contact a {
          color: #7041c6;
          text-decoration: underline;
          text-underline-offset: 3px;
        }
        .legal-contact {
          margin-top: 38px;
          padding: 20px 22px;
          border: 1px solid rgba(137,87,229,.15);
          border-radius: 16px;
          background: #f8f5fd;
          color: #484153;
          font-size: 13px;
        }
        .legal-contact strong { color: #211a32; }
        .legal-contact p { margin-top: 6px; }
        .legal-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 16px;
          padding: 22px max(22px, calc((100vw - 1100px) / 2));
          border-top: 1px solid rgba(137,87,229,.12);
          color: #817a90;
          font-size: 11px;
        }
        .legal-footer nav {
          display: flex;
          flex-wrap: wrap;
          gap: 18px;
        }
        .legal-footer a:hover { color: #7041c6; }
        @media (max-width: 560px) {
          .legal-document {
            margin-top: 24px;
            margin-bottom: 35px;
          }
          .legal-header { min-height: 66px; }
          .legal-footer {
            justify-content: center;
            text-align: center;
          }
          .legal-footer nav { justify-content: center; }
        }
        :root[data-theme="dark"] .legal-shell {
          background: #080b18;
          color: #f5f2ff;
        }
        :root[data-theme="dark"] .legal-header,
        :root[data-theme="dark"] .legal-document {
          background: #101529;
          border-color: rgba(181,138,255,.18);
        }
        :root[data-theme="dark"] .legal-document h1,
        :root[data-theme="dark"] .legal-content h2,
        :root[data-theme="dark"] .legal-contact strong {
          color: #f5f2ff;
        }
        :root[data-theme="dark"] .legal-description,
        :root[data-theme="dark"] .legal-content,
        :root[data-theme="dark"] .legal-contact {
          color: #c4bfd5;
        }
        :root[data-theme="dark"] .legal-contact {
          background: #171d35;
          border-color: rgba(181,138,255,.18);
        }
        :root[data-theme="dark"] .legal-footer {
          border-color: rgba(181,138,255,.15);
          color: #aaa5bd;
        }
      `}</style>
    </main>
  );
}
