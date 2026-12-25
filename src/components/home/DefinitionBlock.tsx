import { Container } from '../shared/Container';
import { brand } from '../../brand';
export function DefinitionBlock() {
  const { definition } = brand.home;
  return (
    <section
      aria-labelledby="definition-heading"
      className="w-full bg-surface2 border-y border-border">
      
      <Container className="py-12 md:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <h2 id="definition-heading" className="text-4xl">
              {definition.heading}
            </h2>
            <p className="mt-4 text-text-secondary">{brand.home.hero.supportingLine}</p>
          </div>
          <div className="md:col-span-8 max-w-prose">
            <p className="text-xl md:text-2xl leading-relaxed text-text-primary font-medium">
              {definition.body}
            </p>
            <p className="mt-6 text-base md:text-lg text-text-secondary leading-relaxed">
              {definition.extended}
            </p>
          </div>
        </div>
      </Container>
    </section>);

}