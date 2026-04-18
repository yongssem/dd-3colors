export default function Footer() {
  return (
    <footer className="pixel-footer">
      © 2026 무궁무진클래스 · 용쌤 →{' '}
      <a
        href="https://mumuclass.kr"
        target="_blank"
        rel="noopener noreferrer"
        onClick={(e) => e.stopPropagation()}
      >
        mumuclass.kr
      </a>
    </footer>
  );
}
