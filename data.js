// 일정 데이터. 항목 번호(인덱스)로 PINS·SUBMAP·ALT·MOVES 가 연결돼 있으니 항목 개수·순서를 바꾸면 표도 같이 고친다
var DAYS=[
 {
  "n": 1,
  "wx": "흐림 40%",
  "sub": "흐림 · 비 확률 40% (일본 기상청)",
  "date": "12/15 (화)",
  "items": [
   [
    "10:20",
    "후쿠오카공항 도착",
    "입국심사 · 수하물 찾기",
    [
     "진에어 예약 완료"
    ]
   ],
   [
    "11:00",
    "하카타역으로 이동",
    "공항 국제선 6·7번 승강장에서 버스 · 약 18분 · 어른 1인 400엔(2명 800엔). 차 안에서 카드나 교통카드로 내면 1인 380엔(2명 760엔). 현금을 안 받는 시험 운행 중이라 카드를 꼭 챙기세요."
   ],
   [
    "13:00",
    "다이치노 우동 (하카타역 근처 아사히 빌딩 지하 2층, 약 280m)",
    "점심 · 고보텐 우동 = 바삭하게 튀긴 우엉튀김을 올린 따뜻한 우동 · 10:30~16:00, 17:00~21:00 연중무휴 · 카드가 안 돼서 현금이 필요해요"
   ],
   [
    "14:00",
    "알이씨 커피 하카타 마루이점",
    "하카타역 빌딩 6층 · 매일 10:00~21:00 · 관광객이 많아 붐빈다는 후기가 있어요"
   ],
   [
    "15:00",
    "야마토 하카타역앞 1초메 영업소",
    "택배 수령 · 4번 출구에서 걸어서 약 5분 · 평일 08:00~19:00, 토·일·공휴일은 쉬어요(12/15는 화요일이라 가능) · 송장번호와 여권(신분증) 지참 · 기내용 캐리어와 받은 택배를 함께 들고 호텔로 가요"
   ],
   [
    "15:40",
    "택시로 호텔 이동 (짐이 많아서)",
    "야마토에서 택배·보냉백을 받고 캐리어까지 있으니 하카타역 쪽에서 택시로 바로 가요 · 약 10~15분 · 요금은 차 한 대에 약 1,500~2,000엔(2명 합계)으로 추정이에요(확인된 요금은 아니에요) · 비교: 지하철은 2명 420엔이지만 짐을 들고 계단·개찰구를 지나야 해요 · 카드 결제 가능한 택시인지 타기 전에 확인"
   ],
   [
    "16:30",
    "호텔 체크인",
    "체크인 시간에 맞춰 들어가요 · 받은 택배는 냉장 보관 요청"
   ],
   [
    "18:30",
    "야키토리 센쇼 텐진점",
    "저녁 · 닭꼬치 구이집 · 텐진 3-2-20 1층 · 화요일 17:00~23:30 (마지막 주문 23:00)",
    [
     "예약 완료"
    ]
   ]
  ],
  "title": "출발 · 하카타 · 야키토리"
 },
 {
  "n": 2,
  "wx": "16시쯤 비",
  "sub": "16시쯤부터 비 · 그 전에 야외 구경, 오후는 숙소 휴식",
  "tip": "비는 16시쯤부터예요(tenki.jp 시간별 예보 기준, 15시 40%→16시 60%). 저녁 18~19시에는 더 세져서 19시쯤 시간당 2mm가 예보돼 있어요. 저녁 식당은 숙소에서 도보 4~5분이라 우산을 챙기세요.",
  "date": "12/16 (수)",
  "items": [
   [
    "10:17",
    "숙소 출발",
    "10:17에 나서서 신텐초 상점가를 구경하며 블루보틀로 이동해요 · 오호리 공원과 앤드 로컬즈, 우오키치는 뺐어요"
   ],
   [
    "10:30",
    "신텐초 상점가 구경 (우에시마 앞)",
    "지붕이 있어 비가 와도 괜찮아요 · 10:55까지 구경하며 이동 · 우에시마 커피점이 상점가 안에 있어요(내일 아침은 우오키치로 바꿨어요)",
    [],
    [
     "네이버 후기 보기 · 후쿠오카 텐진 쇼핑",
     "https://m.search.naver.com/search.naver?ssc=tab.m_blog.all&sm=mtb_jum&query=%ED%9B%84%EC%BF%A0%EC%98%A4%EC%B9%B4+%ED%85%90%EC%A7%84+%EC%87%BC%ED%95%91"
    ]
   ],
   [
    "10:55",
    "블루보틀 (모닝 커피 & 와플)",
    "블루보틀 후쿠오카 텐진(케고 신사 경내, 텐진 2-2-20, 08:00~20:00) · 10:55~11:45 · 인기라 앉을 자리 대기가 있을 수 있어요"
   ],
   [
    "12:00",
    "타카미 스시",
    "스시 점심 · 게이고 1-6-5 · 화~토 12:00~14:00, 18:00~22:00 (월·일 휴무)",
    [
     "예약 완료"
    ]
   ],
   [
    "13:00",
    "다이묘 거리 구경",
    "타카미 스시에서 도보 약 8분(피클 계산, 지도 앱에서 확인) · 슈프림과 다이묘 카페거리를 구경했어요 · 빠르게 걸으며 둘러봤어요",
    [],
    [
     "네이버 후기 보기 · 다이묘 빈티지샵",
     "https://m.search.naver.com/search.naver?ssc=tab.m_blog.all&sm=mtb_sug.top&query=%ED%9B%84%EC%BF%A0%EC%98%A4%EC%B9%B4+%EB%8B%A4%EC%9D%B4%EB%AC%98%EA%B1%B0%EB%A6%AC+%EB%B9%88%ED%8B%B0%EC%A7%80%EC%83%B5"
    ]
   ],
   [
    "13:15",
    "돈키호테 텐진 니시도리점",
    "본점이 아니라 니시도리 쪽 작은 매장이에요 · 다이묘 1-15-41 · 영업시간은 확인 못 했어요"
   ],
   [
    "13:30",
    "ABC-MART GRAND STAGE 텐진 니시도리점",
    "다이묘 1-12-56, 11:00~21:00 · 크록스는 이 매장에 없었어요 · 같은 매장 5,000엔(세금 제외) 미만이면 면세가 안 돼요(블로그 기준, '여행 정보'의 면세 카드 참고)"
   ],
   [
    "13:45",
    "마누커피 다이묘점",
    "다이묘 1-1-3 1F, 09:00~24:00, 예약 불가 · 치즈케이크와 커피로 쉬다가 15:30에 일어나 숙소로 가요"
   ],
   [
    "15:30",
    "숙소 복귀 · 휴식",
    "마누커피에서 15:30에 출발해 숙소로 돌아와 18:20까지 쉬어요 · 비는 16시쯤부터예요(tenki.jp 시간별 예보 기준) · 저녁 예약 시간에 맞춰 나가요"
   ],
   [
    "18:30",
    "데판야끼 텐 후쿠오카 (TEPPANYAKI 10 FUKUOKA)",
    "다이묘 2-6-50 가든시티·비오스퀘어 2F · 숙소에서 도보 4~5분(지도 앱에서 확인) · 2명 테이블석, 별도 자리세 없음, 한국어 메뉴판 있음 · 코스(1인 9,800엔~) 대신 아라카르트(단품) 주문으로 예약했어요 · 소량 나눠 먹는 구성: 규슈 등심 스테이크(120g, 약 6,000엔~) 1개 + 해산물 1개(갈릭 쉬림프 1,980엔 또는 전복 철판구이 3,300엔) + 곁들임(갈릭 라이스 1,650엔 등) · 영업 11:00~15:30, 17:00~22:30 · 카드·모바일 결제 가능(구글 기준) · 가오가오 예약은 취소했어요",
    [
     "예약 완료 (전화, 18:30)"
    ]
   ],
   [
    "20:00",
    "유지칸 텐진본점 (癒磁館 天神本店)",
    "전신 지압(모미호구시) 60분 × 2명 · 여성 1명·남성 1명 관리사, 각자 개별 개인실 동시 진행 · 1인 5,700엔 (2인 합계 11,400엔) · Maizuru 1-9-4 라그스퀘어 텐진 201 (데판야끼 텐에서 도보 5~6분, 숙소 건너편 3분 거리)",
    [
     "예약 완료 (20:00)"
    ],
    [
     "구글 지도 보기 · 유지칸 텐진본점",
     "https://maps.google.com/?cid=543217062500187049"
    ]
   ],
   [
    "21:30",
    "이치란라멘 니시도리점",
    ""
   ]
  ],
  "title": "다이묘 · 스시 · 철판구이"
 },
 {
  "n": 3,
  "wx": "오전 비 70%",
  "sub": "12:00 출발 ~ 16:00 휴식 → 19:00 마루타마 오코노미야끼 · 실제 도보 약 3.1km (약 43분)",
  "tip": "실제 이동 기준 약 2.9km(순수 도보 약 40분, 실내 이동 포함 약 3.2~3.5km). 이모야 킨지로 → RINGO → 로쿠메이 → 파르코 쇼핑 → 레가넷 장보기까지 알차게 완료!",
  "date": "12/17 (목)",
  "items": [
   [
    "12:00",
    "숙소 출발",
    "도보 약 11분 (800m) · 호시노 커피점 솔라리아플라자점으로 이동"
   ],
   [
    "12:15",
    "호시노 커피점 솔라리아플라자점 (6층)",
    "커피 & 가츠샌드 · 11:00~22:00, 112석, 카드·교통카드·QR 가능"
   ],
   [
    "13:30",
    "이모야 킨지로 (텐진 지하상가 동11번가)",
    "호시노에서 도보 약 5분 (350m) · 고구마 스틱 포장"
   ],
   [
    "13:45",
    "RINGO (텐진 지하상가)",
    "갓 구운 애플파이 · 이모야 킨지로 → RINGO → 로쿠메이 지하상가 이동 (총 750m, 약 10분)"
   ],
   [
    "14:00",
    "ROKUMEI COFFEE (텐진 지하상가)",
    "동1번가 333호 · 하카타 블렌드 커피 타임 · 08:00~21:00, 카드·교통카드·QR 가능"
   ],
   [
    "14:50",
    "무라사키 스포츠 & ABC-MART (후쿠오카 파르코 본관 6F·7F)",
    "로쿠메이에서 도보 약 2분 (130m) · 본관 6F 무라사키 스포츠 + 7F ABC-MART 후쿠오카 파르코점 (실내 층간 이동)"
   ],
   [
    "15:30",
    "효탄 노 카이텐 스시 (솔라리아 스테이지 B2F)",
    "파르코에서 도보 약 2분 (160m) · 솔라리아 스테이지 지하 2층 회전초밥"
   ],
   [
    "15:45",
    "레가넷 텐진 (솔라리아 스테이지 B1F)",
    "마트 초밥 등 장보기 · 평일 08:00~23:00"
   ],
   [
    "16:00",
    "숙소 복귀 & 마트 초밥 식사 · 휴식",
    "솔라리아 스테이지에서 도보 약 10분 (700~750m) · 16:00 숙소 도착 후 초밥 식사 완료 · 19:00까지 푹 쉬기"
   ],
   [
    "20:00",
    "오코노미야끼 마루타마 텐진점",
    "20:00부터 50분 대기 후 식사 완료 · 맛있었음! · 마이지루 1-9-23 에스테이트모아 2F · 다찌(카운터)석 · 신용카드 가능, 한국어 메뉴판 · 히로시마풍 오코노미야끼 + 치즈감자(명란마요) + 생맥주 1 + 하이볼 1"
   ]
  ],
  "title": "카페 · 디저트 · 파르코 투어"
 },
 {
  "n": 4,
  "wx": "흐린 뒤 맑음 30%",
  "sub": "체크아웃 → 카페 미엘 → 카고패스 완료 → HOKA 구매 → 카야시나 2F → 공항 택스리펀 · 귀국",
  "tip": "캐리어 2개 공항 배송 완료 & HOKA 신발 구매 완료! 후라우 아츠코 카야시나 2층에서 밤파르페·라떼로 쉬고, 공항 도착하면 ① 1층 카고패스 캐리어 수령 → ② 3층 체크인 전 세관 키오스크 택스리펀 확인 → ③ 진에어 수속 순서로 진행하세요.",
  "date": "12/18 (금)",
  "items": [
   [
    "09:30",
    "호텔 리파렌스 텐진 III 체크아웃",
    "기내용 캐리어 들고 도보 약 3분(210m) · 바로 옆 카페 미엘 TENJIN BASE점으로 이동"
   ],
   [
    "09:35",
    "카페 미엘 TENJIN BASE점 (아침 · 09:35~10:30)",
    "하니커피 계열 스페셜티 커피 & 샌드위치 (2026.12.15 리뉴얼 오픈 · 매장 취식 전용, 입구 오른쪽 유리문 '入口 ENTRANCE →') · 텐진 3-6-31 1F · 09:00 오픈, 휴무 없음 · 추천: 머스터드 에그 & 햄치즈 샌드(1,400엔) 쉐어 + 미엘 블렌드 HOT(900엔) / 카페오레(900엔) · 디저트: 치즈케이크(900엔), 티라미수(950엔) · 10:30 가게 앞에서 우버 호출·이동",
    [
     "도보 3분"
    ],
    [
     "공식 페이지 · 카페 미엘",
     "https://www.honeycoffee.com/shop/miel"
    ]
   ],
   [
    "10:40",
    "다이마루 본관 B1F 카고패스 (캐리어 2개 접수 완료)",
    "캐리어 2개 공항 국제선 당일 배송 접수 완료! · 공항 1층 도착 로비 카고패스 카운터에서 수령 (~19:30 운영)",
    [
     "접수 완료"
    ]
   ],
   [
    "11:05",
    "스즈카케 이와타야점 (딸기 다이후쿠 · 11:05~11:30)",
    "다이마루에서 도보 약 3분(300m) · 이와타야 본관 B2F(텐진 2-5-35) · 10:00 오픈 · 후쿠오카 1티어 겨울 한정 아마오우 딸기 다이후쿠 & 스즈노 오모치 추천 · 오전이라 품절 걱정 적고 줄이 있어도 회전율 빠름"
   ],
   [
    "11:35",
    "HOKA 후쿠오카 텐진점 (신발 구매 완료)",
    "휴릭 스퀘어 후쿠오카 텐진 1F(텐진 2-8-49) · 신발 구매 완료! 공항 3층 체크인 전에 세관 확인 키오스크에서 택스리펀 필수 (여권·영수증·신발 실물 지참)",
    [
     "구매 완료",
     "택스리펀"
    ]
   ],
   [
    "12:30",
    "노코우동 텐진빌딩점 (점심 · 12:30~13:30)",
    "HOKA에서 바로 옆 · 텐진빌딩 B1F(텐진 2-12-1 · 지하철 텐진역 도보 1분) · 11:00~21:00 (L.O. 20:30) · 쫄깃한 노코우동 점심 · 결제 수단은 현장 확인"
   ],
   [
    "13:15",
    "후라우 아츠코 카야시나 텐진본점 (2층 카페)",
    "텐진 2-10-15 (니시테츠 텐진역 북쪽 출구 도보 1~2분) · 2층 조용한 카페 좌석 · 시그니처 밤파르페 & 라떼 · 영업 ~19:00 · 한국어 메뉴판 있음",
    [
     "2층 카페"
    ]
   ],
   [
    "14:15",
    "레가넷 텐진 (과자 쇼핑 · 14:15~14:45)",
    "솔라리아 스테이지 B1F · 일본 한정 과자, 초콜릿, 쿠키, 캔디 쇼핑 · 평일 08:00~23:00"
   ],
   [
    "14:50",
    "차노마 (chano-ma · 마지막 휴식 14:50~16:25)",
    "후쿠오카 파르코 신관 3F · 공항 출발 전까지 여유롭게 휴식 및 체력 충전 · 10:00~20:30 (드링크 L.O. 20:00) · 지하철 텐진역 서쪽 7번 출구 직결"
   ],
   [
    "16:30",
    "텐진역 지하철 공항선 탑승 → 국제선 셔틀",
    "파르코 신관에서 바로 내려가 16:30~16:40 탑승 → 후쿠오카공항역 (11분 · 1인 260엔 · 신용카드 터치 결제 가능) · 국내선 도착 후 '국제선행 무료 셔틀버스' 환승 (대기 포함 약 15~20분)"
   ],
   [
    "17:15",
    "후쿠오카공항 국제선 도착 · 캐리어 수령 · 택스리펀 · 출국",
    "17:15~17:25 도착 · ① 1층 도착 로비 카고패스 카운터에서 캐리어 2개 수령 (~19:30) → ② 3층 출발 로비(체크인 전!) 세관 확인 키오스크(J~M 카운터 부근)에서 여권 스캔(호카 신발 택스리펀: GREEN 통과 시 캐리어에 넣고 위탁 / RED 시 옆 세관 검사장에서 여권·영수증·신발 실물 확인) → ③ 진에어 수속·위탁 → ④ 현금 환급은 출국심사 후 면세 구역(하카타 푸드홀 옆), 카드/계좌는 자동 입금 → 20:05 진에어 LJ462 탑승 ✈️",
    [
     "택스리펀 필수",
     "진에어 20:05"
    ]
   ]
  ],
  "title": "카페 미엘 · HOKA · 노코우동 · 귀국"
 }
];
var PL={
 "air": [
  "Fukuoka Airport",
  "ChIJrQFpQhaQQTURtx9OWEZ_5hY",
  "공항"
 ],
 "rec": [
  "REC COFFEE Hakata Marui Shop",
  "ChIJeZlKbriRQTURAQXYUFRfj4k",
  "알이씨 커피"
 ],
 "hoka": [
  "HOKA Fukuoka Tenjin",
  "",
  "HOKA 텐진점"
 ],
 "manu": [
  "Manu Coffee",
  "ChIJXzP-SoSRQTURjz7KafrNNBo",
  "마누커피"
 ],
 "miel": [
  "Cafe Miel TENJIN BASE Fukuoka",
  "https://maps.google.com/maps?cid=15741023259051139858",
  "카페 미엘"
 ],
 "noda": [
  "Coffee-sya Noda Solaria Plaza",
  "ChIJ_41HkI-RQTURt2fhftftm08",
  "커피점 노다"
 ],
 "otto": [
  "CAFFE OTTO.Piu",
  "ChIJ4SePkI-RQTUREPGb7iOzBfE",
  "카페 오토 피우"
 ],
 "udon": [
  "Daichi no udon",
  "ChIJAQBAd8eRQTURYeZOcgaSIGY",
  "다이치노 우동"
 ],
 "akari": [
  "Tonkatsu Akari Solaria Plaza",
  "ChIJ-UcQp6KRQTURM38FbvEI-sA",
  "아카리"
 ],
 "donki": [
  "Don Quijote Tenjin Nishidori",
  "ChIJlcsUZwCRQTURafjK0vi6CxE",
  "돈키호테 텐진 니시도리점"
 ],
 "hotel": [
  "Hotel Reference Tenjin III",
  "ChIJyWW9bpKRQTURlC77CK9pwGg",
  "호텔"
 ],
 "imoya": [
  "Imoya Kinjiro Tenjin Chikagai Fukuoka",
  "",
  "이모야 킨지로"
 ],
 "ohori": [
  "Ohori Park",
  "ChIJx6TbjMyTQTURmPdN7915780",
  "오호리 공원"
 ],
 "parco": [
  "Fukuoka PARCO",
  "",
  "후쿠오카 파르코"
 ],
 "ringo": [
  "RINGO Tenjin Chikagai Fukuoka",
  "",
  "RINGO 애플파이"
 ],
 "saigo": [
  "Saigonoitteki",
  "ChIJJVFGb1mRQTUR8HfFmJ4FhC4",
  "사이고노 잇테키"
 ],
 "salut": [
  "Patisserie Salut Hirao",
  "ChIJcYBEz2SRQTURqWBCuxqnBKg",
  "파티세리 살뤼"
 ],
 "uptou": [
  "Up to U Coffee Kego Fukuoka",
  "",
  "Up to U Coffee"
 ],
 "gaogao": [
  "Gaogao Ohori",
  "ChIJoSm2hfKTQTURHuL_8Oxc_rw",
  "가오가오"
 ],
 "gather": [
  "UNPLAN Fukuoka",
  "ChIJMbD7rmWTQTURqhaRkee5VKQ",
  "게더 (UNPLAN)"
 ],
 "hakata": [
  "Hakata Station",
  "ChIJdbP55seRQTURkIu5RT0r4i4",
  "하카타역"
 ],
 "hyotan": [
  "Hyotan Kaiten Sushi Solaria Stage Fukuoka",
  "",
  "효탄 회전초밥"
 ],
 "kurumi": [
  "Kurumi Arato",
  "ChIJK0eYmzOSQTURZQ0PF3cYojc",
  "쿠루미"
 ],
 "locals": [
  "&LOCALS Ohori Park Shop",
  "ChIJb5gaI1OTQTUR0uH4QHD9yu4",
  "앤드 로컬즈"
 ],
 "maison": [
  "maison cake Solaria Stage",
  "ChIJ30X5966RQTURV_Y9cF4PCiY",
  "메종 케이크"
 ],
 "nooice": [
  "NOOICE tenjin Fukuoka",
  "",
  "NOOICE tenjin"
 ],
 "sensho": [
  "Yakitori Sensho Tenjin",
  "ChIJObVwlY6RQTURIEVYLc2VmBk",
  "센쇼"
 ],
 "takami": [
  "Takami Sushi",
  "ChIJ2bpLV4GRQTURrF26ELqUF_Q",
  "타카미 스시"
 ],
 "tullys": [
  "Tully's Coffee Shintencho",
  "ChIJu08Oa4-RQTURM3iakRYOjIo",
  "타리즈 커피"
 ],
 "yamato": [
  "Yamato Transport Hakata Ekimae 1-chome",
  "ChIJISXakdqRQTURvuod0esrGZw",
  "야마토 영업소"
 ],
 "abcmart": [
  "ABC-MART GRANDSTAGE Fukuoka Nishi-dori Store",
  "ChIJ3SP744WRQTUR-wKM8nmJrcE",
  "ABC-MART 그랜드 스테이지"
 ],
 "apetito": [
  "APETITO Cafe Metro",
  "ChIJoWwdZ46RQTURpF2xlMi2HSY",
  "아페티토"
 ],
 "chanoma": [
  "chano-ma Fukuoka PARCO",
  "",
  "차노마 (파르코 신관 3F)"
 ],
 "chunsui": [
  "Chun Sui Tang Tenjin underground mall",
  "ChIJpcOIxo-RQTURT2l5tdhHVto",
  "춘수이탕"
 ],
 "daimaru": [
  "Daimaru Fukuoka Tenjin",
  "",
  "다이마루 텐진"
 ],
 "hoshino": [
  "Hoshino Coffee",
  "ChIJo-IIvI-RQTURuHwmmo0ughA",
  "호시노 커피"
 ],
 "reganet": [
  "Reganet Tenjin",
  "ChIJ04qgsI-RQTURbdEz8IEX3NM",
  "레가넷"
 ],
 "rokumei": [
  "ROKUMEI COFFEE Tenjinchikagai",
  "ChIJlUSetviRQTURyo1HEQje5o4",
  "로쿠메이 커피"
 ],
 "sanmarc": [
  "Saint Marc Cafe Tenjin Chikagai",
  "ChIJT3rYGpCRQTUR719eRxjtPwA",
  "산마르크 카페"
 ],
 "shinten": [
  "Shintencho shopping district",
  "ChIJ17SOCI-RQTURJlkruvOsJb0",
  "신텐초"
 ],
 "truffle": [
  "TruffleBAKERY Tenjin Chikagai Fukuoka",
  "",
  "트러플 베이커리"
 ],
 "ueshima": [
  "Ueshima Coffee Tenjin",
  "ChIJ1-sgDI-RQTURClTlVXAWhvw",
  "우에시마"
 ],
 "uokichi": [
  "Uokichi Solaria Stage",
  "ChIJM7ESsI-RQTURBvDZtmcUCUg",
  "우오키치"
 ],
 "flatnote": [
  "FLAT NOTE COFFEE Imaizumi Fukuoka",
  "",
  "FLAT NOTE COFFEE"
 ],
 "hakataya": [
  "Hakataya Kego",
  "ChIJrZ8TGQCTQTURUfbNXNKjLZQ",
  "하카타야"
 ],
 "marutama": [
  "Okonomiyaki Marutama Tenjin Fukuoka",
  "",
  "마루타마 텐진점"
 ],
 "nokoudon": [
  "Noko Udon Tenjin Building Fukuoka",
  "",
  "노코우동 텐진빌딩점"
 ],
 "ospitale": [
  "Cafe Ospitale",
  "ChIJZSZR0ceRQTURovG2d_eeTjc",
  "오스피타레"
 ],
 "parkshop": [
  "Oohori Park Shop",
  "ChIJVZUKaTOSQTURibohaNB342Q",
  "파크 숍"
 ],
 "suzukake": [
  "Suzukake Iwataya Fukuoka",
  "",
  "스즈카케 (이와타야 B2F)"
 ],
 "tenjinst": [
  "Tenjin Station",
  "ChIJd5DjRI6RQTURMDt50eAUgg4",
  "텐진역"
 ],
 "teppan10": [
  "TEPPANYAKI 10 FUKUOKA",
  "ChIJkxYSwh-RQTURNhfsvGkv22I",
  "데판야끼 텐 후쿠오카"
 ],
 "katsushin": [
  "Hakata Tonkatsu Katsushin Solaria Stage Fukuoka",
  "",
  "카츠신"
 ],
 "kuromatsu": [
  "Kuromatsu Daimyo",
  "ChIJW_lTOG2RQTUR3P6F9-Q_LD0",
  "쿠로마츠"
 ],
 "petitjour": [
  "Petit Jour Yakuin",
  "ChIJV4BesIORQTURizhKMXX4ezE",
  "프티 주르"
 ],
 "sunfukaya": [
  "Sun Fukaya Shintencho Fukuoka",
  "",
  "선 후카야"
 ],
 "tenjinbus": [
  "Nishitetsu Tenjin Expressway Bus Terminal",
  "",
  "텐진 고속버스터미널"
 ],
 "bluebottle": [
  "Blue Bottle Coffee Fukuoka Tenjin Cafe",
  "ChIJkxg5WGKRQTUR6ajIGgYhE_w",
  "블루보틀 텐진"
 ],
 "daimyowalk": [
  "THE SHOPS DAIMYO",
  "ChIJp0jm5oWRQTUR05HX_boqQUI",
  "더 숍스 다이묘 (다이묘 구경)"
 ],
 "p_mxq00e57": [
  "이치란라멘 니시도리점 후쿠오카",
  "https://maps.app.goo.gl/h9iQXY5wG7bcP3y9A?g_st=ac",
  "이치란라멘 니시도리점"
 ],
 "p_mxq7ku0k": [
  "이치란 텐진 니시도리점 후쿠오카",
  "",
  "이치란 텐진 니시도리점"
 ],
 "p_mxqsi3ex": [
  "우에시마커피 후쿠오카 후쿠오카",
  "",
  "우에시마커피 후쿠오카"
 ],
 "p_mxqt6fp2": [
  "키르훼봉 후쿠오카",
  "",
  "키르훼봉"
 ],
 "tenjinwalk": [
  "SOLARIA PLAZA",
  "ChIJkTl0ho-RQTUR71VA2jf-iSk",
  "솔라리아 플라자 (텐진 구경)"
 ],
 "quilfaitbon": [
  "Qu'il fait bon Fukuoka",
  "",
  "키르훼봉 후쿠오카"
 ],
 "kayashina": [
  "Frau Atsuko Kayashina Tenjin Fukuoka",
  "",
  "후라우 아츠코 카야시나"
 ]
};
var ROUTES=[{"m":"driving","s":["air","hakata","udon","rec","yamato","hotel","sensho"]},{"m":"driving","s":["hotel","bluebottle","takami","daimyowalk","donki","abcmart","manu","hotel","teppan10","p_mxq00e57"]},{"m":"walking","s":["hotel","hoshino","imoya","ringo","rokumei","parco","reganet","hotel","marutama"]},{"m":"walking","s":["hotel","miel","daimaru","suzukake","hoka","nokoudon","kayashina","reganet","chanoma","air"]}];
var PINS=[{"0":"air","1":"hakata","2":"udon","3":"rec","4":"yamato","6":"hotel","7":"sensho"},{"1":"shinten","2":"bluebottle","3":"takami","4":"daimyowalk","5":"donki","6":"abcmart","7":"manu","9":"teppan10","11":"p_mxq00e57"},{"0":"hotel","1":"hoshino","2":"imoya","3":"ringo","4":"rokumei","5":"parco","6":"hyotan","7":"reganet","8":"hotel","9":"marutama"},{"0":"hotel","1":"miel","2":"daimaru","3":"suzukake","4":"hoka","5":"nokoudon","6":"kayashina","7":"reganet","8":"chanoma","9":"tenjinst","10":"air"}];
var SUBMAP=[{"1":["버스"],"4":["택배"],"5":["지하철"],"6":["호텔"]},{"1":["산책"],"2":["산책"],"4":["산책","비"]},{"8":["호텔"]},{"0":["호텔"],"9":["귀국","지하철"],"10":["귀국"]}];
var ALT=[{"3":{"i":[["카페 오스피타레","ospitale","마이잉 하카타 안, 하카타역에서 약 76m · 10:00~22:00 연중무휴 · 32석, 전 좌석 금연 · 카드·전자머니·QR 가능"],["후지칸 하카타역점","","마이잉 요코초 안, 하카타역에서 약 44m · 07:00~22:00 연중무휴 · 48석, 전 좌석 금연 · 1960년 창업 노포 찻집 · QR 가능, 카드는 미확인"]],"l":"☕ 붐비면 (2곳)"}},{},{"4":{"i":[["아페티토 카페 메트로","apetito","1번가 330호 · 07:30~21:00 · 약 70석 · 카드·교통카드·QR 가능"],["춘수이탕 텐진 지하상가점","chunsui","서6번가 · 10:00~22:00 · 약 34석 · 대만 밀크티·면 요리 · 카드·교통카드·QR 가능"],["산마르크 카페 텐진 지하상가점","sanmarc","서11번가 · 07:00~22:00 · 38석, 전 좌석 금연(공식) · 카드·전자결제·QR 가능"]],"l":"☕ 만석이면 (3곳)"}},{"1":{"i":[["리틀허니 TENJIN BASE점","miel","바로 옆 문 · 08:00 오픈 · 테이크아웃 전용"],["선 후카야 (신텐초)","sunfukaya","모닝 11:00 마감 · 2층 금연석 · 커피 젤리 파르페 인기"]],"l":"☕ 대안 (테이크아웃 / 모닝)"},"3":{"i":[["TruffleBAKERY 텐진 지하상가점","truffle","텐진 지하상가 2번가 300호 · 평일 08:00~22:00 · 카페 병설 · 백트러플 소금빵"]],"l":"🥐 차선 (소금빵 · 1곳)"},"5":{"i":[["하카타 돈카츠도코로 카츠신","katsushin","솔라리아 스테이지 B2F(아지노 타운) · 11:00~22:00 · 로스카츠·히레카츠·겨울 제철 굴튀김(카키후라이) 정식 (1,000~2,000엔대) · 결제 수단은 현장 확인"]],"l":"🐷 차선 (돈카츠 · 1곳)"},"8":{"i":[["NOOICE tenjin (노이스 텐진)","nooice","이마이즈미 1초메 (도보 3~5분) · 멜버른 스타일 커피 & 4종 치즈 수제 푸딩·팬케이크"],["FLAT NOTE COFFEE (플랫노트 커피)","flatnote","이마이즈미 골목 2층 (도보 5분) · 2026년 1월 오픈 신상 숨은 카페 · 수제 디저트"],["Up to U Coffee (업 투 유 커피)","uptou","케고 1초메 (도보 약 5분) · 앤티크 분위기 · 바스크 치즈케이크 & 말차 바스크 치즈케이크"]],"l":"☕ 근처 카페 후보 (3곳)"}}];
var FOODK={"rec":1,"miel":1,"udon":1,"akari":1,"gaogao":1,"gather":1,"hyotan":1,"kurumi":1,"locals":1,"maison":1,"sensho":1,"takami":1,"chanoma":1,"hoshino":1,"reganet":1,"rokumei":1,"truffle":1,"ueshima":1,"uokichi":1,"hakataya":1,"marutama":1,"nokoudon":1,"suzukake":1,"teppan10":1,"katsushin":1,"sunfukaya":1,"p_mxq00e57":1,"p_mxqsi3ex":1,"p_mxqt6fp2":1,"quilfaitbon":1,"kayashina":1};
var MOVES=[{"1":{"m":"transit","t":"18분"},"4":{"m":"walking","t":"5분"},"5":{"m":"driving","t":"10~15분"}},{"3":{"m":"walking","t":"9분"},"5":{"m":"walking","t":"8분"},"10":{"m":"walking","t":"4~5분"},"11":{"m":"walking","t":"5~6분"}},{"1":{"m":"walking","t":"11분"},"2":{"m":"walking","t":"5분"},"4":{"m":"walking","t":"10분"},"5":{"m":"walking","t":"2분"},"6":{"m":"walking","t":"2분"},"8":{"m":"walking","t":"10분"},"9":{"m":"walking","t":"3분"}},{"1":{"m":"walking","t":"3분"},"2":{"m":"driving","t":"4분"},"3":{"d":"300m","m":"walking","t":"3분"},"4":{"m":"walking","t":""},"5":{"m":"walking","t":""},"6":{"m":"walking","t":""},"7":{"m":"walking","t":""},"8":{"m":"walking","t":""},"9":{"m":"walking","t":""},"10":{"m":"transit","t":"21~26분"}}];
var COORDS={"air":[33.597618,130.444122],"rec":[33.58884,130.419357],"hoka":[33.590679,130.397797],"manu":[33.586426,130.39711],"miel":[33.593525,130.396103],"udon":[33.59063,130.418579],"akari":[33.589344,130.398727],"donki":[33.587486,130.396988],"hotel":[33.593861,130.394989],"imoya":[33.587925,130.400894],"parco":[33.59042,130.398895],"ringo":[33.590149,130.398483],"hakata":[33.589912,130.420395],"hyotan":[33.59042,130.398895],"maison":[33.59042,130.398895],"sensho":[33.592785,130.396957],"takami":[33.584358,130.395294],"yamato":[33.592258,130.41893],"abcmart":[33.588497,130.395981],"chanoma":[33.59042,130.398895],"daimaru":[33.588455,130.401932],"hoshino":[33.589344,130.398727],"reganet":[33.59042,130.398895],"rokumei":[33.591782,130.398407],"truffle":[33.59042,130.398895],"ueshima":[33.590611,130.396896],"marutama":[33.59235,130.394211],"nokoudon":[33.591782,130.398407],"suzukake":[33.588985,130.396927],"tenjinst":[33.59042,130.398895],"teppan10":[33.589909,130.39473],"katsushin":[33.59042,130.398895],"sunfukaya":[33.590611,130.396896],"tenjinbus":[33.58891,130.39902],"bluebottle":[33.587593,130.399002],"daimyowalk":[33.588497,130.395981],"p_mxq00e57":[33.58889,130.396271],"kayashina":[33.590038,130.398499]};