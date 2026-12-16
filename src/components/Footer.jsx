export default function Footer() {
  return (
    <footer className="footer">
      <p>© {new Date().getFullYear()} Lumen Studio</p>
      <nav aria-label="Social">
        <a href="https://instagram.com">Instagram</a>
        <a href="https://dribbble.com">Dribbble</a>
        <a href="https://linkedin.com">LinkedIn</a>
      </nav>
    </footer>
  );
}
