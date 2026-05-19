import React, { Fragment } from 'react';
import { Link } from 'react-router-dom';
import { Container } from '../shared/Container';
import { brand } from '../../brand';
import { ArrowRightIcon } from 'lucide-react';
/**
 * Renders the hero headline as a definition, with the brand-specified
 * `highlight` terms wrapped in the accent color.
 */
function renderHighlightedLine(line: string, highlights: readonly string[]) {
  // Build a single regex that matches any of the highlight terms.
  const escaped = highlights.
  map((h) => h.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).
  join('|');
  if (!escaped) return line;
  const re = new RegExp(`(${escaped})`, 'g');
  const parts = line.split(re);
  return parts.map((part, i) =>
  highlights.includes(part) ?
  <span key={i} className="text-accent">
        {part}
      </span> :

  <Fragment key={i}>{part}</Fragment>

  );
}
export function Hero() {
  const { hero } = brand.home;
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative w-full border-b border-border">
      
      <Container className="py-20 md:py-28">
        <div className="max-w-4xl">
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-surface1 px-3 py-1 text-xs uppercase tracking-wider text-text-secondary">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            {hero.eyebrow}
          </p>
          <h1
            id="hero-heading"
            className="text-4xl md:text-6xl font-bold tracking-tight leading-[1.05] text-text-primary">
            
            {renderHighlightedLine(hero.definitionLine, hero.highlight)}
          </h1>
          <p className="mt-6 max-w-2xl text-lg md:text-xl text-text-secondary leading-relaxed">
            {hero.supportingLine}
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Link
              to={hero.primaryCta.href}
              className="focus-ring inline-flex items-center gap-2 rounded-md bg-accent px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-accent-muted">
              
              {hero.primaryCta.label}
              <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to={hero.secondaryCta.href}
              className="focus-ring inline-flex items-center gap-2 rounded-md border border-border bg-transparent px-5 py-3 text-sm font-medium text-text-primary transition-colors hover:border-accent">
              
              {hero.secondaryCta.label}
            </Link>
          </div>
        </div>
      </Container>
    </section>);

}