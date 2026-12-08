/**
 * Templates re-mount on every navigation, so the CSS entrance animation
 * replays for each page — a soft transition that needs no client JavaScript
 * and does not hide server-rendered content before hydration.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="animate-page-in">{children}</div>;
}
