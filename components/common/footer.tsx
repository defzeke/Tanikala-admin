export function Footer() {
  return (
    <footer className="flex items-center justify-between border-t border-outline-variant bg-surface-container-low px-lg py-sm">
      <span className="text-body-sm text-on-surface-variant">
        © Agriculture Administrative Systems
      </span>
      <div className="flex gap-md">
        <a href="#" className="text-body-sm text-on-surface-variant hover:text-on-surface transition-colors">
          Privacy
        </a>
        <a href="#" className="text-body-sm text-on-surface-variant hover:text-on-surface transition-colors">
          Terms
        </a>
        <a href="#" className="text-body-sm text-on-surface-variant hover:text-on-surface transition-colors">
          Support
        </a>
      </div>
    </footer>
  );
}
