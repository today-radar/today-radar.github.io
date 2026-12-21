/*
  오늘의 공짜 레이더 — 쿠팡 파트너스 링크 설정 (이 파일 한 곳만 고치면 됩니다)

  · url 이 빈 문자열("")인 항목은 화면에 표시되지 않습니다. (자리만 예약된 상태)
  · url 은 반드시 https://link.coupang.com/ 로 시작하는 쿠팡 파트너스 링크만 넣으세요.
    (다른 주소나 http 주소는 표시되지 않습니다.)
  · picks     : 홈 목록 아래 EDITOR'S PICK — 최대 6개
  · donePicks : 홈에서 '오늘 몫'을 전부 체크했을 때만 보이는 자리 — 최대 2개
  · 문구(라벨·설명)도 이 파일에서 바꾸면 홈 화면에 바로 반영됩니다.
*/
window.RADAR_PARTNERS = {
  notice: "이 포스팅은 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다.",

  picks: [
    { id: "sweetpotato", icon: "🍠", name: "한울 매일 아침 든든한 가뿐 고구마", desc: "560g · 로켓배송, 아침 대용으로",      url: "https://link.coupang.com/a/jFUVzdIAOO" },
    { id: "jjintbbang",  icon: "🥟", name: "무꼬뭐꼬 야채 모양 친구들 찐빵",  desc: "냉동 280g · 로켓프레시, 쪄먹는 간식", url: "https://link.coupang.com/a/jFUYEjajNA" },
    { id: "pizzaseolgi", icon: "🍕", name: "수라당 콤비네이션 피자설기",     desc: "80g×6개입 · 평점 4.5, 리뷰 212개",   url: "https://link.coupang.com/a/jFU0ftTVLM" },
    { id: "coffee",      icon: "☕", name: "데일리 커피 특가",               desc: "집·사무실 쟁여두기 좋은 커피",         url: "https://link.coupang.com/a/juw3o2HkNo" },
    { id: "wipes",       icon: "🧻", name: "대용량 물티슈 특가",              desc: "떨어지기 전에 미리 챙기는 필수템",     url: "https://link.coupang.com/a/juw4MRWgsC" },
    { id: "hotpack",     icon: "🔥", name: "겨울 핫팩 모아보기",              desc: "출퇴근길 손이 시릴 때 챙기기",         url: "https://link.coupang.com/re/AFFSRP?lptag=AF7541341&pageKey=%ED%95%AB%ED%8C%A9" }
  ],

  donePicks: [
    // 응모를 전부 체크했을 때만 보이는 자리. 링크가 하나도 없으면 자리 자체가 나타나지 않습니다.
    { id: "sweetpotato_done", icon: "🍠", name: "한울 매일 아침 든든한 가뿐 고구마", desc: "응모 끝낸 김에, 내일 아침 챙겨두기", url: "https://link.coupang.com/a/jFUVzdIAOO" },
    { id: "pizzaseolgi_done", icon: "🍕", name: "수라당 콤비네이션 피자설기",    desc: "따끈하게 데워 먹는 겨울 간식",       url: "https://link.coupang.com/a/jFU0ftTVLM" }
  ]
};
