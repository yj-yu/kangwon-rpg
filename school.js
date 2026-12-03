/* school.js: 이 저장소의 학교 설정. 엔진 파일(world, player, rpg, ui, roles, main, i18n)은 모든 지거국 *-rpg 저장소가 같고,
   학교마다 다른 것은 이 파일, content/*.json, tools/site.json, campus.json 뿐이다.
   start: 정문 안쪽 시작 자리(site.json origin 기준 미터, x 동쪽 z 남쪽), yaw: 바라보는 쪽.
   quests: {id, t:[한국어, English], rx(건물 이름 정규식) 또는 kind, goal, xp} */
window.SCHOOL = {
 "id": "kangwon",
 "short": [
  "강원대",
  "KNU"
 ],
 "full": [
  "강원대학교",
  "Kangwon National University"
 ],
 "campus": [
  "춘천캠퍼스",
  "Chuncheon campus"
 ],
 "start": [
  -524,
  41
 ],
 "yaw": 1.92,
 "titles": [
  [
   1,
   "새내기",
   "Freshman"
  ],
  [
   3,
   "효자동 산책러",
   "Hyoja-dong Stroller"
  ],
  [
   5,
   "캠퍼스 지도 장인",
   "Campus Cartographer"
  ],
  [
   8,
   "연적지 벤치 단골",
   "Yeonjeokji Bench Regular"
  ],
  [
   12,
   "중도 단골",
   "Library Regular"
  ],
  [
   16,
   "춘천 닭갈비 원정대",
   "Chuncheon Dakgalbi Squad"
  ],
  [
   20,
   "졸업 프로젝트 생존자",
   "Capstone Survivor"
  ],
  [
   25,
   "구름다리 건너는 사람",
   "Cloud Bridge Crosser"
  ],
  [
   30,
   "강대 전설",
   "KNU Legend"
  ]
 ],
 "quests": [
  {
   "id": "lib",
   "t": [
    "중앙도서관과 제2도서관 찾기",
    "Find the Central Library and Library 2"
   ],
   "rx": "^중앙도서관$|^제2도서관$",
   "goal": 2,
   "xp": 80
  },
  {
   "id": "eng",
   "t": [
    "공과대학 호관 다섯 곳",
    "Five engineering halls"
   ],
   "rx": "^공과대학 [0-9]호관$",
   "goal": 5,
   "xp": 120
  },
  {
   "id": "sci",
   "t": [
    "자연과학대학 호관 세 곳",
    "Three natural science halls"
   ],
   "rx": "^자연과학대학 [0-9]호관$",
   "goal": 3,
   "xp": 90
  },
  {
   "id": "forest",
   "t": [
    "산림대 1호관, 2호관과 구름다리",
    "Forestry halls 1 and 2 and the Cloud Bridge"
   ],
   "rx": "산림대1호관|산림대2호관|산림대 구름다리",
   "goal": 3,
   "xp": 100
  },
  {
   "id": "dorm",
   "t": [
    "생활관 네 곳 둘러보기",
    "Tour four dorms"
   ],
   "kind": "dorm",
   "goal": 4,
   "xp": 100
  },
  {
   "id": "labs",
   "t": [
    "연구동 4곳 들여다보기",
    "Peek into 4 research buildings"
   ],
   "kind": "lab",
   "goal": 4,
   "xp": 120
  },
  {
   "id": "clubs",
   "t": [
    "동아리방과 체육 시설 2곳",
    "2 club rooms and sports spots"
   ],
   "kind": "club",
   "goal": 2,
   "xp": 50
  },
  {
   "id": "libs",
   "t": [
    "도서관 4곳 모두 들르기",
    "Stop by all 4 libraries"
   ],
   "kind": "library",
   "goal": 4,
   "xp": 160
  },
  {
   "id": "office",
   "t": [
    "본부와 행정 건물 2곳",
    "2 admin buildings"
   ],
   "kind": "admin",
   "goal": 2,
   "xp": 60
  },
  {
   "id": "meals",
   "t": [
    "밥 먹는 곳 3곳 찾기",
    "Find 3 places to eat"
   ],
   "kind": "food",
   "goal": 3,
   "xp": 90
  },
  {
   "id": "qarts",
   "t": [
    "예술, 체육 건물 3곳",
    "3 arts and sports buildings"
   ],
   "rx": "예술|음악|미술|디자인|체육관",
   "goal": 3,
   "xp": 75
  }
 ],
 "testBuilding": "강원대학교 대학본부"
};
document.documentElement.style.setProperty("--c1", "#00539f");
document.documentElement.style.setProperty("--c2", "#2c8fd6");
/* school-mascot: 학교 색과 상징물(mascot.js, loading.js가 읽는다). 출처는 mascot.source */
Object.assign(window.SCHOOL, {
 "colors": {
  "main": "#00539f",
  "accent": "#f39200"
 },
 "mascot": {
  "kind": "bear",
  "body": "#2e2724",
  "belly": "#f2e6cf",
  "name": [
   "곰두리",
   "Gomduri"
  ],
  "about": [
   "강원대 마스코트 곰두리는 학교 상징동물 반달곰을 닮은 곰이에요.",
   "Gomduri, Kangwon's mascot, is modeled on the school's symbol animal, the Asiatic moon bear."
  ],
  "lines": [
   [
    "연적지 벚꽃 필 때 꼭 다시 와요.",
    "Come back when the Yeonjeokji cherries bloom."
   ]
  ],
  "source": "https://kangwon.ac.kr/ko/conts/921/web.do",
  "emoji": "🐻"
 }
});

/* school-landmarks: 대표 랜드마크(campus-landmarks.js가 읽는다). 자리는 OSM 노드와 길, 모양은 공개 자료 설명을 보고 단순화한 것 */
window.SCHOOL.landmarks = [
 {"id": "gate", "kind": "gate", "style": "pylon", "at": [-522, 29], "name": ["강원대학교 정문", "KNU Main Gate"], "plate": ["강원대학교", "KANGWON NATIONAL UNIVERSITY"], "about": ["정문 기둥이 길 양쪽으로 줄지어 선 춘천캠퍼스 입구예요.", "The Chuncheon campus entrance, with gate pillars lined up on both sides of the road."]},
 {"id": "future", "kind": "sculpture", "at": [-105.5, -392.4], "name": ["미래창조상", "Future Creation Statue"], "about": ["학생들이 지나다니는 길목의 조형물 미래창조상.", "The Future Creation sculpture on a path students walk every day."], "style": "wing", "h": 6},
 {"id": "mascot", "kind": "animal", "at": [-480, 70]}
];
