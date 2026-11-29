import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { Footer } from '@/components/Footer';
import { catalogMessages as messages } from '@/i18n/catalog';

afterEach(cleanup);

describe('Footer', () => {
  it('preserves the app title and catalog attribution', () => {
    render(<Footer />);

    expect(screen.getByText(messages.navigation.appTitle)).toBeInTheDocument();
    expect(screen.getByText(messages.common.catalogAttribution)).toBeInTheDocument();
  });

  it('credits Luis Gil and links his name to his GitHub profile', () => {
    render(<Footer />);

    const link = screen.getByRole('link', { name: messages.footer.githubLabel });
    expect(link.closest('p')).toHaveTextContent(`${messages.footer.developedBy} ${messages.footer.developerName}`);
    expect(link).toHaveAttribute('href', 'https://github.com/LuismGil');
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    expect(link.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
  });

  it('provides an accessible LinkedIn link that opens safely in a new tab', () => {
    render(<Footer />);

    const link = screen.getByRole('link', { name: messages.footer.linkedinLabel });
    expect(link).toHaveTextContent(messages.footer.linkedin);
    expect(link).toHaveAttribute('href', 'https://www.linkedin.com/in/giltorresluis/');
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    const icons = link.querySelectorAll('svg');
    expect(icons.length).toBeGreaterThan(0);
    icons.forEach(icon => expect(icon).toHaveAttribute('aria-hidden', 'true'));
  });
});
