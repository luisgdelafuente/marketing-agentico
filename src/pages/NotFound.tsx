import React from 'react';
import { Link } from 'react-router-dom';
import { Container } from '../components/shared/Container';
import { SeoHead } from '../components/shared/SeoHead';
import { brand } from '../brand';
import { ArrowLeftIcon } from 'lucide-react';
export function NotFound() {
  return (
    <>
      <SeoHead title={`Página no encontrada · ${brand.site.title}`} />
      <Container className="py-24 md:py-32">
        <p className="text-xs uppercase tracking-wider text-text-tertiary">
          Error 404
        </p>
        <h1 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight text-text-primary">
          Página no encontrada
        </h1>
        <p className="mt-6 max-w-prose text-base md:text-lg text-text-secondary leading-relaxed">
          La URL solicitada no existe en este recurso. Vuelve a la página de
          inicio o consulta la guía de marketing agéntico.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link
            to="/"
            className="focus-ring inline-flex items-center gap-2 rounded-md bg-accent px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-accent-muted">
            
            <ArrowLeftIcon className="h-4 w-4" aria-hidden="true" />
            Volver al inicio
          </Link>
          <Link
            to="/que-es-marketing-agentico"
            className="focus-ring inline-flex items-center gap-2 rounded-md border border-border bg-transparent px-5 py-3 text-sm font-medium text-text-primary transition-colors hover:border-accent">
            
            Leer la guía
          </Link>
        </div>
      </Container>
    </>);

}