import React, { useState } from 'react';
import { Icon } from '../shared/Icon';
import { ChevronDownIcon } from 'lucide-react';
type ApplicationCardProps = {
  iconKey: string;
  title: string;
  summary: string;
  detail: string;
  index: number;
};
export function ApplicationCard({
  iconKey,
  title,
  summary,
  detail,
  index
}: ApplicationCardProps) {
  const [open, setOpen] = useState(false);
  const buttonId = `app-${index}-toggle`;
  const panelId = `app-${index}-panel`;
  return (
    <article className="group flex flex-col rounded-lg border border-border bg-surface1 p-6 transition-colors hover:border-accent">
      <div className="flex items-start gap-4">
        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-surface2 text-accent">
          <Icon name={iconKey} className="h-5 w-5" />
        </span>
        <div className="flex-1">
          <h2 className="text-lg font-semibold tracking-tight text-text-primary">
            {title}
          </h2>
          <p className="mt-2 text-sm md:text-base text-text-secondary leading-relaxed">
            {summary}
          </p>
        </div>
      </div>

      <div className="mt-6 border-t border-border pt-4">
        <button
          type="button"
          id={buttonId}
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((v) => !v)}
          className="focus-ring inline-flex items-center gap-1.5 rounded-sm text-sm font-medium text-accent transition-colors hover:text-text-primary">
          
          {open ? 'Ocultar detalle' : 'Ver más'}
          <ChevronDownIcon
            aria-hidden="true"
            className={`h-4 w-4 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
          
        </button>
        <div
          id={panelId}
          role="region"
          aria-labelledby={buttonId}
          hidden={!open}
          className="mt-4">
          
          <p className="text-sm text-text-secondary leading-relaxed max-w-prose">
            {detail}
          </p>
        </div>
      </div>
    </article>);

}