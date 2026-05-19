import React from 'react';
import { RichText } from './RichText';
import { ComparisonTable } from './ComparisonTable';
type Section = {
  id: string;
  h2: string;
  paragraphs: readonly string[];
  bullets?: readonly string[];
  comparisonTable?: {
    headers: readonly string[];
    rows: readonly (readonly string[])[];
  };
};
export function DefinitionSection({ section }: {section: Section;}) {
  return (
    <section
      id={section.id}
      aria-labelledby={`${section.id}-heading`}
      className="scroll-mt-24">
      
      <h2
        id={`${section.id}-heading`}
        className="text-2xl md:text-3xl font-bold tracking-tight text-text-primary">
        
        {section.h2}
      </h2>
      <div className="prose-editorial mt-6 max-w-prose text-base md:text-lg text-text-secondary">
        {section.paragraphs.map((p, i) =>
        <p key={i}>
            <RichText text={p} />
          </p>
        )}

        {section.bullets &&
        <ul>
            {section.bullets.map((b, i) =>
          <li key={i}>
                <RichText text={b} />
              </li>
          )}
          </ul>
        }
      </div>

      {section.comparisonTable &&
      <div className="mt-2 max-w-3xl">
          <ComparisonTable
          headers={section.comparisonTable.headers}
          rows={section.comparisonTable.rows} />
        
        </div>
      }
    </section>);

}