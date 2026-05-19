import React, { useState } from 'react';
import { Container } from '../shared/Container';
import { brand } from '../../brand';
import { ChevronDownIcon } from 'lucide-react';
export function FaqAccordion() {
  const { faq } = brand.home;
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  return (
    <section
      aria-labelledby="faq-heading"
      className="w-full border-b border-border">
      
      <Container className="py-16 md:py-24">
        <div className="max-w-3xl">
          <h2
            id="faq-heading"
            className="text-3xl md:text-4xl font-bold tracking-tight text-text-primary">
            
            {faq.heading}
          </h2>
          <p className="mt-4 text-base md:text-lg text-text-secondary leading-relaxed">
            {faq.intro}
          </p>
        </div>

        <div className="mt-12 max-w-3xl divide-y divide-border border-y border-border">
          {faq.items.map((item, idx) => {
            const isOpen = openIndex === idx;
            const buttonId = `faq-button-${idx}`;
            const panelId = `faq-panel-${idx}`;
            return (
              <div key={idx}>
                <h3>
                  <button
                    type="button"
                    id={buttonId}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="focus-ring group flex w-full items-start justify-between gap-6 py-5 text-left">
                    
                    <span className="text-base md:text-lg font-medium text-text-primary">
                      {item.q}
                    </span>
                    <ChevronDownIcon
                      aria-hidden="true"
                      className={`mt-1 h-5 w-5 shrink-0 text-text-secondary transition-transform duration-200 group-hover:text-accent ${isOpen ? 'rotate-180 text-accent' : ''}`} />
                    
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  hidden={!isOpen}
                  className="pb-6 pr-10">
                  
                  <p className="text-base text-text-secondary leading-relaxed max-w-prose">
                    {item.a}
                  </p>
                </div>
              </div>);

          })}
        </div>
      </Container>
    </section>);

}