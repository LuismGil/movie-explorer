import { catalogMessages as messages } from '@/i18n/catalog';
import { footerIconPaths, footerLinks } from '@/lib/footer';

export function Footer() {
  return (
    <footer className="site-footer">
      <span>{messages.navigation.appTitle}</span>
      <p>{messages.common.catalogAttribution}</p>
      <div className="footer-social-group">
        <p className="footer-credit">
          {messages.footer.developedBy}{' '}
          <a
            href={footerLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-author-link"
            aria-label={messages.footer.githubLabel}
          >
            {messages.footer.developerName}
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
              <path d={footerIconPaths.github} />
            </svg>
          </a>
        </p>
        <a
          href={footerLinks.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="footer-social-link"
          aria-label={messages.footer.linkedinLabel}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d={footerIconPaths.linkedin} />
          </svg>
          <span>{messages.footer.linkedin}</span>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d={footerIconPaths.external} />
          </svg>
        </a>
      </div>
    </footer>
  );
}
