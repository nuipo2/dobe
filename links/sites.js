/*
 * 하늘스킬도배 — 현장별 시공 후기 데이터
 *
 * 새 현장 글을 추가하려면 아래 SITES 배열 맨 위에 항목 하나를 복사해서 넣고
 * 제목·설명·태그·날짜·링크만 바꾸면 됩니다. (index.html 은 건드리지 않아도 됩니다.)
 *
 * - category : "skill"   → '스킬도배' 탭에 표시
 *              "general" → '일반·벽면도배' 탭에 표시
 * - tag      : 카드에 보여 줄 태그 (예: "스킬도배", "일반도배", "벽면도배")
 * - links    : 없는 링크는 null 로 두면 해당 버튼이 자동으로 숨겨집니다.
 */
window.HANEUL_SITES = [
  {
    title: "평택 죽백동 단독주택",
    desc: "25평 전체 도배·장판, 아트월부터 무몰딩 천장까지",
    tag: "일반도배",
    category: "general",
    date: "2026.12",
    links: {
      blog: "https://blog.naver.com/nuipo/224517255432",
      clip: "https://naver.me/xEX4MtYl",
      instagram: "https://www.instagram.com/p/DhKnyATCjuH/",
      youtube: "https://youtube.com/shorts/y6TtNO74MFk"
    }
  },
  {
    title: "오산 세교 e편한세상",
    desc: "천장은 살리고 벽면만 깔끔하게 습식 초배 도배",
    tag: "벽면도배",
    category: "general",
    date: "2026.12",
    links: {
      blog: "https://blog.naver.com/nuipo/224517351541",
      clip: "https://naver.me/GEdE5cNi",
      instagram: "https://www.instagram.com/p/DhKnl-liOE4/",
      youtube: "https://youtube.com/shorts/_RqeP_7BeVw"
    }
  },
  {
    title: "시흥 배곧 SK뷰",
    desc: "시스템에어컨 설치 후 티 안 나는 천장 스킬도배",
    tag: "스킬도배",
    category: "skill",
    date: "2026.12",
    links: {
      blog: "https://blog.naver.com/nuipo/224517176293",
      clip: "https://naver.me/58qo5s0L",
      instagram: "https://www.instagram.com/p/DhKnaoxibF7/",
      youtube: "https://youtube.com/shorts/KRVrIgjsR_c"
    }
  },
  {
    title: "구로 개봉루브루",
    desc: "시스템에어컨 설치, 티 안 나는 천장 스킬도배 전·후",
    tag: "스킬도배",
    category: "skill",
    date: "2026.12",
    links: {
      blog: "https://blog.naver.com/nuipo/224520533183",
      clip: "https://naver.me/5Yo3vwA1",
      instagram: "https://www.instagram.com/p/DhKfjDdCChN/",
      youtube: "https://www.youtube.com/shorts/8hUdytatdvY"
    }
  }
];
