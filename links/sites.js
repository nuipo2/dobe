/*
 * 하늘스킬도배 — 현장별 시공 후기 데이터
 *
 * 클립·인스타그램·유튜브 영상은 현장마다 내용이 같아서, 카드에는
 * '블로그 시공 후기' 링크 하나만 보여 줍니다. (SNS 채널 바로가기는
 * 페이지 위쪽 SNS 줄에 그대로 있습니다.)
 *
 * 새 현장 글을 추가하려면 아래 SITES 배열 맨 위에 항목 하나를 복사해서 넣고
 * 제목·설명·태그·날짜·링크만 바꾸면 됩니다. (index.html 은 건드리지 않아도 됩니다.)
 *
 * - category : "skill"   → '스킬도배' 탭에 표시
 *              "general" → '일반·벽면도배' 탭에 표시
 * - tag      : 카드에 보여 줄 태그 (예: "스킬도배", "일반도배", "벽면도배")
 * - links.blog : 현장 시공 후기 블로그 글 주소 (없으면 null → 버튼 없이 카드만 표시)
 */
window.HANEUL_SITES = [
  {
    title: "천장 석고보드 파손·도배지 찢어짐 복구",
    desc: "심하게 깨진 석고와 찢어진 기존 벽지를 감쪽같이 복원",
    tag: "스킬도배",
    category: "skill",
    date: "2026.12",
    links: {
      blog: "https://blog.naver.com/nuipo/224524347640"
    }
  },
  {
    title: "평택 죽백동 단독주택",
    desc: "25평 전체 도배·장판, 아트월부터 무몰딩 천장까지",
    tag: "일반도배",
    category: "general",
    date: "2026.12",
    links: {
      blog: "https://blog.naver.com/nuipo/224517255432"
    }
  },
  {
    title: "오산 세교 e편한세상",
    desc: "천장은 살리고 벽면만 깔끔하게 습식 초배 도배",
    tag: "벽면도배",
    category: "general",
    date: "2026.12",
    links: {
      blog: "https://blog.naver.com/nuipo/224517351541"
    }
  },
  {
    title: "시흥 배곧 SK뷰",
    desc: "시스템에어컨 설치 후 티 안 나는 천장 스킬도배",
    tag: "스킬도배",
    category: "skill",
    date: "2026.12",
    links: {
      blog: "https://blog.naver.com/nuipo/224517176293"
    }
  },
  {
    title: "구로 개봉루브루",
    desc: "시스템에어컨 설치, 티 안 나는 천장 스킬도배 전·후",
    tag: "스킬도배",
    category: "skill",
    date: "2026.12",
    links: {
      blog: "https://blog.naver.com/nuipo/224520533183"
    }
  }
];
