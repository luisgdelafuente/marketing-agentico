import React from 'react';
type ContainerProps = {
  children: React.ReactNode;
  className?: string;
  as?: keyof JSX.IntrinsicElements;
};
/**
 * Width-constrained wrapper. Intentionally a thin utility — NOT a generic
 * BaseLayout. Each page composes its own layout from raw sections.
 */
export function Container({
  children,
  className = '',
  as = 'div'
}: ContainerProps) {
  const Tag = as as keyof JSX.IntrinsicElements;
  return (
    <Tag className={`w-full mx-auto max-w-6xl px-6 md:px-8 ${className}`}>
      {children}
    </Tag>);

}