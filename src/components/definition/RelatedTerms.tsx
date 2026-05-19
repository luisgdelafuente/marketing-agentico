import React from 'react';
import { brand } from '../../brand';
export function RelatedTerms() {
  const { relatedTerms } = brand.definition;
  return (
    <section
      id="terminos"
      aria-labelledby="terminos-heading"
      className="scroll-mt-24">
      
      <h2
        id="terminos-heading"
        className="text-2xl md:text-3xl font-bold tracking-tight text-text-primary">
        
        {relatedTerms.heading}
      </h2>
      <p className="mt-4 max-w-prose text-base md:text-lg text-text-secondary leading-relaxed">
        {relatedTerms.intro}
      </p>
      <dl className="mt-8 grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-2">
        {relatedTerms.items.map((item) =>
        <div key={item.term} className="bg-surface1 p-5">
            <dt className="text-sm font-semibold text-text-primary">
              {item.term}
            </dt>
            <dd className="mt-2 text-sm text-text-secondary leading-relaxed">
              {item.definition}
            </dd>
          </div>
        )}
      </dl>
    </section>);

}