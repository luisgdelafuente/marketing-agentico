import { brand } from '../../brand';

export function Wordmark() {
  return (
    <span className="wordmark inline-flex items-center gap-2">
      <img src={brand.site.logo} alt="" width="32" height="32" />
      {brand.site.title}
    </span>
  );
}
