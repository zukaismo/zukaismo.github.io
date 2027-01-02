# zukaismo.github.io

**zukaismo — SF Draft Archive** · `https://zukaismo.github.io`

SF 습작과 설정 노트를 모아 두는 공개 아카이브. 별도 빌드 도구 없이 정적 HTML/CSS로 GitHub Pages에 바로 서빙된다.

## 구조

```
index.html                 아카이브 목차 (연작별 목록, 초안 기록)
about.html                 About (한국어·English 소개)
entries/                   읽기 페이지
  the-breath-tag.html      단편 「숨 고르기 / The Breath Tag」
  nine-hundred-ninety-nine.html 단편 「구백아흔아홉 / Nine Hundred Ninety-Nine」
  angular-stone.html       단편 「모난 돌 / Angular Stone」
  slow-afternoon.html      단편 「느린 오후 / The Slow Afternoon」
  two-ledgers.html         단편 「두 개의 원장 / Two Ledgers」
  pattern.html             단편 「패턴 / Pattern」
  unaddressed.html         단편 「미상 / Unaddressed」
  unaddressed-honbul.html  단편 「미상 · 혼불 변주 / Unaddressed — A Honbul Variation」
  two-blues.html           단편 「두 개의 파랑」
  two-blues-variation.html 단편 「두 개의 파랑 · 변주」
  caves-of-steel.html      단편 스케치 「강철도시의 방송」
  six-hours.html           단편 「여섯 시간」
  twice-a-day.html         단편 「하루 두 번 (개정본)」
  twice-a-day-draft.html   단편 「하루 두 번 (초안)」
  fourth-law.html          설정 노트 「아시모프 3원칙과 제4조 초안」
drafts/                    각 글의 원본 마크다운 (버전 기록용)
assets/style.css           공용 스타일 (우주회색 다크 기본 + 종이색 라이트 토글)
assets/theme.js            라이트/다크 토글 (localStorage: zukaismo-theme)
404.html                   없는 주소 안내
.nojekyll                 Jekyll 처리 없이 정적 파일 그대로 서빙
```

## 글 추가 / 개정 방법

1. `drafts/`에 원본 마크다운을 둔다. (파일 첫 줄 `# 제목`, 다음 줄 `— 제4조 이야기. 2026-12-26.`, 이후 `## 1` 등)
2. `entries/<slug>.html`을 만든다. 기존 읽기 페이지의 머리·바닥 틀을 복사하고 본문만 바꾼다.
   - 소제목 번호는 `<h2 class="sec">1</h2>`, 본문 문단은 `<p>`, 기록 로그는 `<p class="terminal">`.
3. `index.html`의 해당 연작 목록에 항목을 추가한다. 초안·구버전은 `초안 기록` 섹션에 둔다.
4. 개정본에는 `.revision-note`로 초안 링크를, 초안에는 개정본 링크를 단다.
5. `main` 브랜치에 커밋·푸시하면 GitHub Pages가 자동 반영한다.

## 공개 원칙

- 공개 글에는 실명·연락처·이메일·근무처 등 개인 정보를 넣지 않는다. 이름은 `zukaismo` / `zukaism`만 쓴다.
- 내부 메모나 작성 경위 문구는 공개 문서에 남기지 않는다. `drafts/`의 원본도 공개되므로 동일하게 정리해서 둔다.
- 문학적 문장은 원문 그대로 옮긴다. 초안의 오탈자도 기록으로서 그대로 둔다.
