# 하늘스킬도배 — 무료 링크 모음 페이지

시스템에어컨 천장 스킬도배·부분복원·일반도배 **하늘스킬도배(도배사 이영규)** 의 공식 링크 모음 페이지입니다.

- 주소: https://nuipo2.github.io/dobe/links/
- 구성: `index.html`(화면·디자인·검색/필터), `sites.js`(현장별 시공 후기 데이터), `favicon.svg`(아이콘)

## 새 현장 글 추가하는 방법

1. GitHub에서 `links/sites.js` 파일을 엽니다.
2. `window.HANEUL_SITES = [` 바로 아래에 항목 하나를 복사해 붙여넣고, 맨 위(또는 원하는 위치)에 둡니다.

```js
  {
    title: "지역 + 현장 이름",            // 예: "수원 영통 아파트"
    desc: "한 줄 시공 설명",               // 예: "거실 천장만 티 안 나게 스킬도배"
    tag: "스킬도배",                       // 카드 위쪽에 보이는 태그
    category: "skill",                     // "skill" = 스킬도배 탭 / "general" = 일반·벽면도배 탭
    date: "2026.12",                       // 시공 연·월
    links: {
      blog: "https://blog.naver.com/nuipo/글번호",
      clip: "https://naver.me/xxxx",       // 없으면 null
      instagram: "https://www.instagram.com/p/xxxx/",  // 없으면 null
      youtube: "https://youtube.com/shorts/xxxx"       // 없으면 null
    }
  },
```

3. 오른쪽 위 **Commit changes** 를 누르면 1분 안에 홈페이지에 자동 반영됩니다.

### 메모
- `index.html` 은 수정할 필요가 없습니다. 모든 현장 내용은 `sites.js` 에만 들어 있습니다.
- `links` 안의 주소를 `null` 로 두면 해당 버튼(클립·인스타·유튜브)은 자동으로 숨겨집니다.
- 검색창은 현장 이름·설명·태그·날짜를 모두 찾습니다.
