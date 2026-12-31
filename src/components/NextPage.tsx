import { Link } from 'react-router-dom';
import { ArrowRight } from './Icons';

type NextPageProps = {
  to: string;
  index: string;
  label: string;
};

/** A full-width link at the end of a page that leads to the next page. */
export function NextPage({ to, index, label }: NextPageProps) {
  return (
    <Link to={to} className="next-page" data-cursor="link">
      <span className="next-page__inner container">
        <span className="next-page__text">
          <span className="eyebrow next-page__eyebrow">Next — {index}</span>
          <span className="next-page__label">{label}</span>
        </span>
        <span className="next-page__arrow" aria-hidden="true">
          <ArrowRight className="h-5 w-5" />
        </span>
      </span>
    </Link>
  );
}
