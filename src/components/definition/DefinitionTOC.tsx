import React from 'react';
import { brand } from '../../brand';
export function DefinitionTOC() {
  return (
    <nav aria-label="Tabla de contenidos" className="hidden lg:block">
      <div className="sticky top-24">
        <p className="text-xs uppercase tracking-wider text-text-tertiary">
          En esta página
        </p>
        <ul className="mt-4 flex flex-col gap-2 border-l border-border pl-4">
          {brand.definition.toc.map((item) =>
          <li key={item.id}>
              <a
              href={`#${item.id}`}
              className="focus-ring rounded-sm text-sm text-text-secondary transition-colors hover:text-accent">
              
                {item.label}
              </a>
            </li>
          )}
        </ul>
      </div>
    </nav>);

}