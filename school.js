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
 {"id": "gate", "kind": "gate", "style": "parts", "at": [-545, 37], "name": ["강원대학교 정문", "KNU Main Gate"], "plate": ["강원대학교", "KANGWON NATIONAL UNIVERSITY"], "about": ["길 양쪽에 넓은 갓을 얹은 화강석 기둥이 서 있고, 바깥으로 둥근 흰 구슬등을 올린 낮은 돌담이 이어져요.", "Granite pillars with broad cornice caps stand on both sides of the road, with low stone walls topped by round white lamps running outward."], "w": 14, "parts": [{"t": "box", "s": [1.4, 7.5, 1.4], "p": [7.6, 3.75, 0], "c": "#cfcdc7", "m": 1}, {"t": "box", "s": [2.0, 0.5, 2.0], "p": [7.6, 7.75, 0], "c": "#bab8b2", "m": 1}, {"t": "box", "s": [1.7, 0.3, 1.7], "p": [7.6, 8.1, 0], "c": "#bab8b2", "m": 1}, {"t": "box", "s": [1.4, 7.5, 1.4], "p": [12.6, 3.75, 0], "c": "#cfcdc7"}, {"t": "box", "s": [2.0, 0.5, 2.0], "p": [12.6, 7.75, 0], "c": "#bab8b2"}, {"t": "box", "s": [10, 1.2, 0.8], "p": [13.5, 0.6, 0], "c": "#bdb9b0", "m": 1}, {"t": "ball", "s": [0.3, 1], "p": [10, 1.5, 0], "c": "#f6f4ec", "m": 1, "rep": [5, 2.0, 0, 0]}, {"t": "plate", "s": [5, 0.7], "p": [-7.6, 4.2, 0.72], "vert": true, "bg": "#cfcdc7", "fg": "#1c3b6e"}]},
 {"id": "future", "kind": "sculpture", "at": [-105.5, -392.4], "name": ["미래창조상", "Future Creation Statue"], "about": ["학생들이 지나다니는 길목의 조형물 미래창조상.", "The Future Creation sculpture on a path students walk every day."], "style": "wing", "h": 6},
 {"id": "mascot", "kind": "animal", "at": [-480, 70]},
 {"id": "sesimjeong", "kind": "gate", "style": "parts", "rot": 45, "fit": false, "w": 6, "at": [-173, -217], "name": ["연적지 세심정", "Yeonjeokji Sesimjeong Pavilion"], "plate": ["세심정", "SESIMJEONG"], "about": ["연적지 연못가에 세워진 전통 정자예요. 봄이면 벚꽃과 연못 풍경이 어우러지는 강원대 대표 명소예요.", "A traditional pavilion on the shore of Yeonjeokji Pond, famous for spring cherry blossoms and lakeside views."], "parts": [
  {"t": "box", "s": [6.0, 0.4, 6.0], "p": [0, 0.15, 0], "c": "#9e988c"},
  {"t": "box", "s": [5.4, 0.7, 5.4], "p": [0, 0.55, 0], "c": "#b8b2a6"},
  {"t": "box", "s": [5.0, 0.2, 5.0], "p": [0, 0.95, 0], "c": "#9c6b43"},
  {"t": "box", "s": [0.55, 0.3, 0.55], "p": [2.0, 1.15, 2.0], "c": "#c2bcb0", "m": 1},
  {"t": "box", "s": [0.55, 0.3, 0.55], "p": [2.0, 1.15, -2.0], "c": "#c2bcb0", "m": 1},
  {"t": "cyl", "s": [0.22, 0.24, 3.0, 10], "p": [2.0, 2.55, 2.0], "c": "#7a3522", "m": 1},
  {"t": "cyl", "s": [0.22, 0.24, 3.0, 10], "p": [2.0, 2.55, -2.0], "c": "#7a3522", "m": 1},
  {"t": "box", "s": [4.6, 0.32, 0.28], "p": [0, 3.95, 2.0], "c": "#2e6953"},
  {"t": "box", "s": [4.6, 0.32, 0.28], "p": [0, 3.95, -2.0], "c": "#2e6953"},
  {"t": "box", "s": [0.28, 0.32, 4.6], "p": [2.0, 3.95, 0], "c": "#2e6953", "m": 1},
  {"t": "roof", "p": [0, 5.1, 0], "k": [7.4, 2.0, 7.4], "c": "#3b4046"},
  {"t": "box", "s": [2.2, 0.3, 0.35], "p": [0, 6.15, 0], "c": "#26292e"},
  {"t": "plate", "s": [2.2, 0.55], "p": [0, 3.45, 2.18], "bg": "#1f2e2b", "fg": "#ebd07a"}
 ]},
 {"id": "haminseop", "kind": "statue", "pose": "stand", "size": 1.4, "ph": 2.6, "rot": 180, "at": [0, -254], "name": ["함인섭광장", "Ham In-seop Plaza"], "plate": ["함인섭광장", "HAM IN-SEOP PLAZA"], "about": ["대학본부 앞 중심 광장 함인섭광장이에요. 강원대학교 초대 총장 함인섭 박사의 뜻을 기리는 공간이에요.", "Ham In-seop Plaza in front of the Administration Building, honoring KNU's founding president."]},
 {"id": "mirae_plaza", "kind": "fountain", "r": 4.5, "at": [-86, -392], "name": ["미래광장 분수대", "Mirae Plaza Fountain"], "about": ["중앙도서관과 천지관 사이 미래광장의 분수대예요. 학생들이 모여 쉬어가는 캠퍼스 중심 광장이에요.", "The fountain at Mirae Plaza between the Central Library and Cheonji Hall."]}
];

/* shuttle-route: 교내 셔틀 노선(실제 노선을 따른 정류장). shuttle 고리는 campus.json 차길 마디를 이은 것(school-routes.js가 CampusTraffic[loop]로 읽는다) */
window.CampusTraffic = Object.assign(window.CampusTraffic || {}, { shuttle: [[-512.1,47],[-459.1,9.3],[-466.2,-1.1],[-473.5,-9.2],[-403.4,-59],[-409.5,-67.5],[-357.3,-105.8],[-325.7,-132.2],[-303,-148.5],[-227.5,-194.9],[-208.8,-210.5],[-194.6,-242.2],[-189.9,-254.9],[-162.4,-355.6],[-154.7,-371.1],[-70.3,-348.9],[-65.7,-348.4],[-46.9,-293.5],[-43.8,-282.9],[-34.6,-277.9],[-28.7,-273.2],[37.9,-268.7],[41.2,-268.5],[44.8,-301.6],[52,-335.3],[56.9,-348.9],[61.4,-390.8],[105.8,-387.5],[143.4,-441.3],[180.1,-464.7],[180.7,-475.6],[190.2,-479.6],[207.9,-482.8],[228.3,-491.4],[199.6,-536.9],[150.5,-556.5],[89.6,-575.8],[26.3,-594.6],[-1.5,-603.3],[-17.8,-608.2],[-28.6,-613.6],[-118.8,-665.7],[-91.1,-712.6],[-80.9,-731.1],[-171,-796.4],[-164.7,-807.1],[-139.5,-848.8],[-238.3,-903.3],[-262.4,-862.6],[-284.9,-821.3],[-312.8,-775.8],[-376,-666.3],[-396.2,-630.2],[-441.6,-624.4],[-511.9,-614.3],[-519.3,-613.2],[-512.6,-574.3],[-558.7,-596.4],[-577.9,-560.3],[-591.8,-536.8],[-603.7,-516],[-626.7,-474.3],[-647.3,-437],[-676.4,-439.7],[-709.8,-382.8],[-747.2,-328.3],[-754.5,-270],[-765.5,-222.4],[-773.1,-169],[-723.3,-85],[-716.1,-73.4],[-689.9,-31.3],[-613.1,86.2],[-571.4,54.9],[-532.1,29.1],[-473.5,-9.2],[-466.2,-1.1],[-459.1,9.3],[-512.1,47]] });
window.SCHOOL.shuttle = Object.assign({ name: ["300번 청춘노선", "Bus 300 Cheongchun line"], loop: "shuttle", stops: [
  ["gate", "강원대정문", "Main Gate", null, [-524, 41], 3.5],
  ["baekrok", "백록관", "Baengnok Hall", "백록관", null, 3.5],
  ["lib", "중앙도서관", "Central Library", "중앙도서관", null, 3.5],
  ["back", "강원대후문", "Back Gate", null, [-52, -622], 3.5],
  ["hosp", "강원대학병원", "Kangwon National University Hospital", null, [-156, -833], 3.5]
] }, window.SCHOOL.shuttle || {});
// 지역 메뉴(학식 버프 메뉴에 더해짐): [한국어, English, 아이콘, 속도 배수, 초]
window.SCHOOL.menu = [["닭갈비", "Spicy stir-fried chicken", "🍗", 1.17, 140], ["막국수", "Buckwheat noodles", "🍜", 1.18, 100]];
// school-facades: 건물 외벽 종류(campus-facades.js가 읽는다). 근거: 언론 기사에 미래도서관(지상 5층) 신축, 나머지는 외관 설명이 거의 없어 본부와 고층 신축만 정하고 섞기(자료 적음) 로드뷰(2026-12-04): 중앙도서관은 흰 판석과 열주, 대학본부는 화강석, 공학관 쪽은 짙은 갈색 벽돌과 밝은 회색 판넬 건물이 섞임.
window.SCHOOL.facades = { mix: {brick:.4, stone:.3, ribbon:.2, glass:.1}, names: [["대학본부","stone"], ["미래도서관","glass"], ["60주년 기념관","glass"], ["^중앙도서관$","stone"], ["의생명과학대학 B동","glass"], ["중앙박물관","stone"]], tint: {brick:"#d9c4bc", stone:"#f2f0ec"} };
