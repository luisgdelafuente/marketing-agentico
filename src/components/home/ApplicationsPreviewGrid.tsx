import { Link } from 'react-router-dom';
import { ArrowRight, Plus } from 'lucide-react';
import { Container } from '../shared/Container';
import { brand } from '../../brand';

export function ApplicationsPreviewGrid() {
  const { heading, intro, cards, footerLink } = brand.home.applicationsPreview;
  return (
    <section className="border-b border-border" aria-labelledby="applications-heading">
      <Container className="split py-14">
        <div>
          <h2 id="applications-heading" className="text-4xl">{heading}</h2>
          <p className="my-5 text-text-secondary text-lg">{intro}</p>
          <Link className="action" to={footerLink.href}>{footerLink.label}<ArrowRight aria-hidden size={20}/></Link>
        </div>
        <div>
          {brand.applications.items.map((item, index) => (
            <details className="case" key={item.title} open={index === 1}>
              <summary>
                <span className="text-accent text-sm">0{index + 1}</span>
                {item.title}
                <Plus aria-hidden className="ml-auto shrink-0" />
              </summary>
              <p>{cards.find(card => card.title === item.title)?.body ?? item.summary}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
