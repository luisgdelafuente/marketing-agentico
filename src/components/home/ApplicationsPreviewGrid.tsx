import React from 'react';
import { Link } from 'react-router-dom';
import { Container } from '../shared/Container';
import { Icon } from '../shared/Icon';
import { brand } from '../../brand';
import { ArrowUpRightIcon } from 'lucide-react';
export function ApplicationsPreviewGrid() {
  const { applicationsPreview } = brand.home;
  return (
    <section
      aria-labelledby="apps-preview-heading"
      className="w-full border-b border-border">
      
      <Container className="py-16 md:py-24">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <h2
              id="apps-preview-heading"
              className="text-3xl md:text-4xl font-bold tracking-tight text-text-primary">
              
              {applicationsPreview.heading}
            </h2>
            <p className="mt-4 text-base md:text-lg text-text-secondary leading-relaxed">
              {applicationsPreview.intro}
            </p>
          </div>
          <Link
            to={applicationsPreview.footerLink.href}
            className="focus-ring inline-flex items-center gap-1.5 self-start rounded-sm text-sm font-medium text-accent transition-colors hover:text-text-primary md:self-auto">
            
            {applicationsPreview.footerLink.label}
            <ArrowUpRightIcon className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <ul className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {applicationsPreview.cards.map((card) =>
          <li key={card.title}>
              <Link
              to={applicationsPreview.footerLink.href}
              className="focus-ring group flex h-full flex-col gap-4 rounded-lg border border-border bg-surface1 p-6 transition-colors hover:border-accent">
              
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-surface2 text-accent">
                  <Icon name={card.iconKey} className="h-4.5 w-4.5" />
                </span>
                <h3 className="text-lg font-semibold tracking-tight text-text-primary">
                  {card.title}
                </h3>
                <p className="text-sm text-text-secondary leading-relaxed">
                  {card.body}
                </p>
              </Link>
            </li>
          )}
        </ul>
      </Container>
    </section>);

}