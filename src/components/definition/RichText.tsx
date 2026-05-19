import React, { Fragment } from 'react';
/**
 * Minimal markdown-bold renderer. Converts **text** into <strong>text</strong>.
 * Keeps the rest of the string untouched. Used so brand.ts copy can carry
 * inline emphasis without HTML strings.
 */
export function RichText({ text }: {text: string;}) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return (
    <>
      {parts.map((part, i) => {
        const m = part.match(/^\*\*([^*]+)\*\*$/);
        if (m) {
          return <strong key={i}>{m[1]}</strong>;
        }
        return <Fragment key={i}>{part}</Fragment>;
      })}
    </>);

}