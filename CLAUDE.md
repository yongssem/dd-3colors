## 디자인 톤 (픽셀 아트 스타일 통일)

### 폰트
- Galmuri11 (픽셀 한글 폰트) CDN 사용
```html
<link href="https://cdn.jsdelivr.net/gh/projectnoonnu/noonfonts_2107@1.1/Galmuri11.woff2" rel="stylesheet">
<style>
  @font-face {
    font-family: 'Galmuri11';
    src: url('https://cdn.jsdelivr.net/gh/projectnoonnu/noonfonts_2107@1.1/Galmuri11.woff2') format('woff2');
  }
  * { font-family: 'Galmuri11', monospace !important; }
</style>
```

### 신호등 색상 (상태별 배경 전체)
```css
.state-green {
  background: #22C55E;
}
.state-yellow {
  background: #FBBF24;
}
.state-red {
  background: #EF4444;
}
```

### 픽셀 스타일 CSS (필수 적용)
```css
:root {
  --pixel-dark: #1A2A4A;
  --pixel-shadow: #000000;
  --pixel-white: #FFFFFF;
}
* {
  font-family: 'Galmuri11', monospace !important;
  image-rendering: pixelated;
}
.pixel-btn {
  border: 3px solid var(--pixel-white);
  box-shadow: 4px 4px 0 var(--pixel-shadow);
  border-radius: 0 !important;
  transition: all 0.1s steps(2);
  cursor: pointer;
  padding: 12px 24px;
  background: var(--pixel-dark);
  color: var(--pixel-white);
  font-weight: bold;
}
.pixel-btn:hover {
  transform: translate(-2px, -2px);
  box-shadow: 6px 6px 0 var(--pixel-shadow);
}
.pixel-btn:active {
  transform: translate(2px, 2px);
  box-shadow: 2px 2px 0 var(--pixel-shadow);
}

/* 픽셀 신호등 (각진 원) */
.pixel-light {
  width: 200px;
  height: 200px;
  border: 5px solid var(--pixel-dark);
  box-shadow: 8px 8px 0 var(--pixel-shadow);
  border-radius: 0 !important;
  opacity: 0.3;
  transition: opacity 0.1s steps(2);
}
.pixel-light.active {
  opacity: 1;
  box-shadow: 
    8px 8px 0 var(--pixel-shadow),
    0 0 40px currentColor;
}
```

### 상태 전환 애니메이션 (픽셀 스타일)
```css
@keyframes pixel-blink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.3; }
}
.alert-blink {
  animation: pixel-blink 0.2s steps(2) 4;
}
```

### 메시지 디스플레이
- 상태 메시지: 6rem (초대형)
- 색상: 흰색 (모든 배경에 대비)
- 테두리: text-shadow로 각진 그림자 효과
```css
.state-message {
  color: white;
  text-shadow: 
    4px 4px 0 var(--pixel-dark),
    -2px -2px 0 var(--pixel-dark),
    2px -2px 0 var(--pixel-dark),
    -2px 2px 0 var(--pixel-dark);
}
```

### 금지 사항
❌ border-radius X (신호등 원도 사각형으로)
❌ smooth 애니메이션 X
❌ Pretendard X
❌ 그라디언트 X
❌ rounded 클래스 X