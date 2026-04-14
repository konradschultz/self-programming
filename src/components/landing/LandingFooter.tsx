const LandingFooter = () => (
  <footer className="border-t border-base-300 bg-base-100 py-10 px-4 sm:px-6">
    <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 text-sm">

      {/* Brand */}
      <div className="text-center sm:text-left">
        <p className="font-bold text-primary" style={{ fontFamily: 'Montserrat, sans-serif' }}>
          Self Programming
        </p>
        <p className="text-accent/50 text-xs mt-0.5">Rewire. Reprogram. Rise.</p>
      </div>

      {/* Links */}
      <div className="flex items-center gap-4 text-base-content/40 text-xs">
        <a href="#" className="hover:text-base-content transition-colors">Privacy Policy</a>
        <span>·</span>
        <a href="#" className="hover:text-base-content transition-colors">Terms</a>
        <span>·</span>
        <a href="#" className="hover:text-base-content transition-colors">Contact</a>
      </div>

      {/* Copyright */}
      <p className="text-base-content/30 text-xs">
        © 2026 Self Programming
      </p>
    </div>
  </footer>
);

export default LandingFooter;
