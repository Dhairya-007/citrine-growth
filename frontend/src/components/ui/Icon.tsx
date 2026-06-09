import * as Icons from 'lucide-react';
import type { LucideProps } from 'lucide-react';

const registry = Icons as unknown as Record<string, React.ComponentType<LucideProps>>;

/** Renders a Lucide icon by its string name (stored on each Service in the DB). */
export function Icon({ name, ...props }: { name: string } & LucideProps) {
  const Cmp = registry[name] || Icons.Sparkles;
  return <Cmp {...props} />;
}
