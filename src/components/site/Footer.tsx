export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10">
      <div className="wrap flex flex-wrap items-center justify-between gap-4 py-8 text-sm text-fog">
        <p>© {new Date().getFullYear()} Faizan Saleh</p>
        <p>The background is a single WebGL point cloud that re-forms for each section.</p>
      </div>
    </footer>
  );
}
