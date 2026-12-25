import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Container } from '../shared/Container';
import { ComparisonTable } from '../definition/ComparisonTable';
import { brand } from '../../brand';

export function Hero() {
  const { hero } = brand.home;
  const comparison = brand.definition.sections.find(section => section.id === 'comparativa');
  if (!comparison) throw new Error('Missing comparison section');
  return (
    <Container as="section" className="pb-9">
      <div className="intro">
        <div>
          <p className="eyebrow">{hero.eyebrow}</p>
          <h1>{brand.definition.h1}</h1>
          <p className="hero-description mt-5 text-text-secondary">{hero.definitionLine}</p>
        </div>
        <img src="/consulta.svg" alt={hero.illustrationAlt} width="640" height="420" />
      </div>
      <h2 className="text-2xl md:text-3xl">{comparison.h2}</h2>
      <ComparisonTable {...comparison.comparisonTable} />
      <div className="flex flex-wrap gap-5 justify-between items-center">
        <p className="font-semibold">{comparison.paragraphs[0]}</p>
        <div className="flex gap-4 items-center flex-wrap">
          <Link className="font-bold underline underline-offset-4" to={hero.primaryCta.href}>{hero.primaryCta.label}</Link>
          <Link className="action" to={hero.secondaryCta.href}>{hero.secondaryCta.label}<ArrowRight aria-hidden size={20}/></Link>
        </div>
      </div>
    </Container>
  );
}
