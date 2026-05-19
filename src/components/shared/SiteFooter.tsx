import React from 'react';
import { Container } from './Container';
import { brand } from '../../brand';
export function SiteFooter() {
  const year = new Date().getFullYear();
  const copyright = brand.footer.copyrightTemplate.replace(
    '{year}',
    String(year)
  );
  return (
    <footer className="w-full border-t border-border bg-bg" role="contentinfo">
      <Container className="py-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <p className="text-sm text-text-secondary">
            <span>{copyright}</span>
            <span className="mx-2 text-text-tertiary" aria-hidden="true">
              |
            </span>
            <a
              href={`mailto:${brand.footer.email}`}
              className="focus-ring rounded-sm text-text-secondary transition-colors hover:text-accent">
              
              {brand.footer.email}
            </a>
          </p>

          <ul className="flex flex-wrap gap-x-5 gap-y-1">
            {brand.footer.legalLinks.map((link) =>
            <li key={link.href}>
                <a
                href={link.href}
                className="focus-ring rounded-sm text-xs text-text-tertiary transition-colors hover:text-text-secondary">
                
                  {link.label}
                </a>
              </li>
            )}
          </ul>
        </div>
      </Container>
    </footer>);

}