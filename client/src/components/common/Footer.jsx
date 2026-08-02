import { Link } from "react-router-dom";

export const Footer = () => {
  const columns = [
    {
      title: "Home",
      links: [
        { label: "Categories", to: "/browse" },
        { label: "Devices", to: "/" },
        { label: "Pricing", to: "/plans" },
        { label: "FAQ", to: "/support" },
      ],
    },
    {
      title: "Movies",
      links: [
        { label: "Genres", to: "/browse" },
        { label: "Trending", to: "/browse" },
        { label: "New Release", to: "/browse" },
        { label: "Popular", to: "/browse" },
      ],
    },
    {
      title: "Shows",
      links: [
        { label: "Genres", to: "/browse" },
        { label: "Trending", to: "/browse" },
        { label: "New Release", to: "/browse" },
        { label: "Popular", to: "/browse" },
      ],
    },
    {
      title: "Support",
      links: [{ label: "Contact Us", to: "/support" }],
    },
    {
      title: "Subscription",
      links: [
        { label: "Plans", to: "/plans" },
        { label: "Features", to: "/plans" },
      ],
    },
  ];

  const socials = [
    {
      name: "Facebook",
      href: "https://facebook.com",
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
        </svg>
      ),
    },
    {
      name: "Twitter",
      href: "https://twitter.com",
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
          <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
        </svg>
      ),
    },
    {
      name: "Instagram",
      href: "https://instagram.com",
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      ),
    },
  ];

  return (
    <footer className="sv-footer">
      <style>{`
        .sv-footer {
          background: #0A0A0A;
          border-top: 1px solid #1A1A1A;
          padding: 56px 48px 0;
        }
        .sv-footer-inner {
          max-width: 1280px;
          margin: 0 auto;
        }
        .sv-footer-grid {
          display: grid;
          grid-template-columns: repeat(6, 1fr);
          gap: 32px;
          padding-bottom: 48px;
          border-bottom: 1px solid #1A1A1A;
        }
        .sv-footer-col h4 {
          color: #fff;
          font-size: 14px;
          font-weight: 700;
          margin-bottom: 20px;
          letter-spacing: 0.02em;
        }
        .sv-footer-col ul {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .sv-footer-col ul li a {
          color: #666;
          font-size: 13px;
          text-decoration: none;
          transition: color 0.2s;
        }
        .sv-footer-col ul li a:hover {
          color: #fff;
        }
        .sv-footer-social-btn {
          width: 38px;
          height: 38px;
          border-radius: 8px;
          background: #141414;
          border: 1px solid #222;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #888;
          cursor: pointer;
          transition: background 0.2s, color 0.2s, border-color 0.2s;
          text-decoration: none;
        }
        .sv-footer-social-btn:hover {
          background: #E50000;
          border-color: #E50000;
          color: #fff;
        }
        .sv-footer-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 22px 0;
          font-size: 12px;
          color: #444;
          flex-wrap: wrap;
          gap: 12px;
        }
        .sv-footer-bottom-links {
          display: flex;
          gap: 28px;
          flex-wrap: wrap;
        }
        .sv-footer-bottom-links a {
          color: #444;
          text-decoration: none;
          transition: color 0.2s;
        }
        .sv-footer-bottom-links a:hover {
          color: #888;
        }
        @media (max-width: 1024px) {
          .sv-footer-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }
        @media (max-width: 640px) {
          .sv-footer {
            padding: 40px 20px 0;
          }
          .sv-footer-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 24px;
          }
          .sv-footer-bottom {
            flex-direction: column;
            align-items: flex-start;
            gap: 16px;
          }
          .sv-footer-bottom-links {
            gap: 16px;
          }
        }
      `}</style>

      <div className="sv-footer-inner">
        {/* ── Top Link Grid ── */}
        <div className="sv-footer-grid">
          {columns.map((col) => (
            <div key={col.title} className="sv-footer-col">
              <h4>{col.title}</h4>
              <ul>
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link to={link.to}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* ── Connect With Us ── */}
          <div className="sv-footer-col">
            <h4>Connect With Us</h4>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              {socials.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sv-footer-social-btn"
                  title={s.name}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* ── Bottom Bar ── */}
        <div className="sv-footer-bottom">
          <p>©2023 StreamVibe. All Rights Reserved.</p>
          <div className="sv-footer-bottom-links">
            {["Terms of Use", "Privacy Policy", "Cookie Policy"].map((item) => (
              <a key={item} href="#">{item}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};