import { notFound } from 'next/navigation';

// The team section is temporarily hidden. Remove this layout (or set to true)
// to bring /team and /team/[slug] back.
const SHOW_TEAM = false;

export default function TeamLayout({ children }) {
  if (!SHOW_TEAM) notFound();
  return children;
}
