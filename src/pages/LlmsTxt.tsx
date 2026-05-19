import React, { useEffect } from 'react';
import { brand } from '../brand';
/**
 * Renders the llms.txt payload at /llms.txt for AI crawlers.
 *
 * NOTE: When porting to Next.js / production, replace this route with a real
 * static file at /public/llms.txt so it is served with Content-Type text/plain
 * and without the SPA shell. This component is the closest analog within a
 * single-file React build.
 */
export function LlmsTxt() {
  useEffect(() => {
    document.title = `llms.txt · ${brand.site.title}`;
  }, []);
  return (
    <pre
      style={{
        margin: 0,
        padding: '2rem',
        whiteSpace: 'pre-wrap',
        fontFamily:
        'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
        fontSize: '14px',
        lineHeight: 1.5,
        color: '#F5F5F7',
        background: '#0A0A0F',
        minHeight: '100vh'
      }}>
      
      {brand.seo.llmsTxt}
    </pre>);

}