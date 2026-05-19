import React from 'react';
import { brand } from '../../brand';
type WordmarkProps = {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
};
/**
 * Plain text wordmark for "Marketing Agéntico".
 */
export function Wordmark({ size = 'md', className = '' }: WordmarkProps) {
  const sizeClasses =
  size === 'lg' ?
  'text-2xl md:text-3xl' :
  size === 'sm' ?
  'text-sm' :
  'text-base md:text-lg';
  return (
    <span
      className={`inline-block font-bold tracking-tight ${sizeClasses} ${className}`}>
      
      {brand.site.title}
    </span>);

}