/*
 * 하루꿀템 — 번호별 꿀템 링크 데이터
 *
 * 앞으로 2번, 3번 제품을 추가할 때는 이 파일의 ITEMS 배열에 항목만 추가하면 됩니다.
 * (index.html 은 고칠 필요 없습니다.)
 *
 * 항목 작성 규칙
 * - no         : 번호 (문자열, 화면에는 두 자리로 표시: "1" → "01")
 * - category   : "뷰티" | "살림" | "겨울템"  → 위쪽 카테고리 탭과 자동으로 연결됩니다.
 * - title      : 상품 이름
 * - subtitle   : 구성·옵션 한 줄 설명
 * - tags       : 짧은 강조 포인트 배열 (최대 3개 권장)
 * - cta        : 카드 버튼에 보여 줄 문구
 * - url        : 쿠팡 파트너스 단축 링크 (link.coupang.com/...)
 * - updatedAt  : 링크 등록·수정 날짜 "YYYY-MM-DD"
 *
 * ※ 가격·할인율 숫자는 고정으로 적지 않습니다. (쿠팡 실시간 변동 및 파트너스 정책 준수)
 * ※ 새 항목은 배열 맨 위에 넣으면 최신 번호가 먼저 보입니다.
 */
window.HARUKULTEM_ITEMS = [
  {
    no: "3",
    category: "식품/건강",
    title: "칠레산 알이 큰 블루베리 125g",
    subtitle: "로켓프레시 · 알 큰 생블루베리 (요거트볼·간식 추천)",
    tags: ["로켓프레시", "생과일 125g", "요거트볼"],
    cta: "쿠팡에서 실시간 가격·구성 보기",
    url: "https://link.coupang.com/a/jEJ1q1dy4y",
    updatedAt: "2026-12-21"
  },
  {
    no: "2",
    category: "식품/건강",
    title: "그레인온 골드 카무트 브랜드밀 효소",
    subtitle: "카무트® 호라산밀 발효효소 · 1일 1회 1포 간편 식후 루틴 (90g/30포)",
    tags: ["카무트® 호라산밀", "발효효소", "1일 1포 · 30포"],
    cta: "쿠팡에서 실시간 가격·구성 보기",
    url: "https://link.coupang.com/a/jECXiEtyq4",
    updatedAt: "2026-12-21"
  },
  {
    no: "1",
    category: "뷰티",
    title: "에이지투웨니스 시그니처 에센스 커버 팩트 인텐스",
    subtitle: "케이스 1p + 리필 14g 2p (21호) · 로켓배송",
    tags: ["에센스 71%", "3 in 1 트리플 라떼", "SPF50+/PA++++"],
    cta: "쿠팡에서 실시간 가격·구성 보기",
    url: "https://link.coupang.com/a/jEsHvFFMlM",
    updatedAt: "2026-12-21"
  }
];

