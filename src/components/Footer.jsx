export default function Footer() {
  return (
    <footer className="pixel-footer">
      <details className="signal-updates" onClick={(event) => event.stopPropagation()}>
        <summary>업데이트 내역 · <time dateTime="2026-12-02">2026.12.02</time></summary>
        <ul>
          <li>첫 화면에서 마지막 업데이트 날짜와 내역을 볼 수 있어요.</li>
          <li><time dateTime="2026-05-16">2026.05.16</time> · 신호등의 픽셀 화면과 모바일 배치를 다듬었어요.</li>
        </ul>
      </details>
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
