export default function Footer() {
  return (
    <footer className="border-t border-hairline bg-white py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <span className="font-serif text-2xl font-semibold text-ink">Vestra</span>
          {/* <p className="mt-1 text-xs text-muted">
            Profile-Driven Digital Trial Room · MongoDB, Express, React & Tailwind CSS.
          </p> */}
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-muted">
          <a href="#live-preview" className="hover:text-ink">
            Live Preview
          </a>
          <a href="#how-it-works" className="hover:text-ink">
            How It Works
          </a>
          <a href="#all-features" className="hover:text-ink">
            All Features
          </a>
          <a href="#privacy-tech" className="hover:text-ink">
            Privacy & Tech
          </a>
        </div>
      </div>
    </footer>
  );
}
