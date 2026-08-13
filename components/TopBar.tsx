import Clock from "./Clock";
import ListenerCount from "./ListenerCount";

// Replace these with real profile URLs — left as "#" for now.
const SOCIAL_LINKS = [
  { label: "Instagram", href: "#" },
  { label: "YouTube", href: "#" },
];

export default function TopBar() {
  return (
    <div className="fixed inset-x-0 top-0 z-10 flex items-start justify-between px-4 pt-[max(1rem,env(safe-area-inset-top))] sm:px-6">
      <div className="pl-[max(0px,env(safe-area-inset-left))]">
        <Clock />
      </div>
      <div className="absolute left-1/2 top-[max(1rem,env(safe-area-inset-top))] -translate-x-1/2">
        <ListenerCount />
      </div>
      <div className="flex items-center gap-3 pr-[max(0px,env(safe-area-inset-right))]">
        {SOCIAL_LINKS.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className="text-xs text-parchment/70 underline-offset-4 hover:text-brass hover:underline sm:text-sm"
          >
            {link.label}
          </a>
        ))}
      </div>
    </div>
  );
}
