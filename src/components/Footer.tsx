import { profile } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-[var(--border)] py-10">
      <p className="text-xs text-[var(--muted)]">
        built by {profile.name}, {new Date().getFullYear()}
      </p>
    </footer>
  );
}
