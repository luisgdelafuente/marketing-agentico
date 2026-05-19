import React from 'react';
import {
  SendIcon,
  FilterIcon,
  SparklesIcon,
  BarChart3Icon,
  MessageSquareIcon,
  PenSquareIcon,
  BoxIcon } from
'lucide-react';
const REGISTRY: Record<string, BoxIcon> = {
  send: SendIcon,
  filter: FilterIcon,
  sparkles: SparklesIcon,
  'bar-chart': BarChart3Icon,
  'message-square': MessageSquareIcon,
  'pen-square': PenSquareIcon
};
type IconProps = {
  name: string;
  className?: string;
  'aria-hidden'?: boolean;
};
export function Icon({
  name,
  className = 'h-5 w-5',
  'aria-hidden': ariaHidden = true
}: IconProps) {
  const Cmp = REGISTRY[name] ?? SendIcon;
  return <Cmp className={className} aria-hidden={ariaHidden} />;
}