import { catalogMessages as messages } from '@/i18n/catalog';

export function Footer() {
  return (
    <footer className="site-footer">
      <span>{messages.navigation.appTitle}</span>
      <p>{messages.common.catalogAttribution}</p>
      <a
        href="https://www.linkedin.com/in/giltorresluis/"
        target="_blank"
        rel="noopener noreferrer"
        className="footer-social-link"
        aria-label={messages.footer.linkedinLabel}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M20.447 20.452H16.89v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.34V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.601 0 4.268 2.37 4.268 5.455v6.286zM5.337 7.433a2.064 2.064 0 1 1 0-4.128 2.064 2.064 0 0 1 0 4.128zM7.12 20.452H3.555V9H7.12v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
        <span>{messages.footer.linkedin}</span>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m7 17 10-10M8 7h9v9" />
        </svg>
      </a>
    </footer>
  );
}
