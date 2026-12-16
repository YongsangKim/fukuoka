// 일정 데이터. 항목 번호(인덱스)로 PINS·SUBMAP·ALT 가 연결돼 있으니 항목 개수·순서를 바꾸면 표도 같이 고친다
var DAYS=[
{n:1,date:"12/15 (화)",wx:"흐림 40%",title:"출발 · 하카타 · 야키토리",sub:"흐림 · 비 확률 40% (일본 기상청)",items:[
  ["10:20","후쿠오카공항 도착","입국심사 · 수하물 찾기",["진에어 예약 완료"]],
  ["11:00","하카타역으로 이동","공항 국제선 6·7번 승강장에서 버스 · 약 18분 · 어른 1인 400엔(2명 800엔). 차 안에서 카드나 교통카드로 내면 1인 380엔(2명 760엔). 현금을 안 받는 시험 운행 중이라 카드를 꼭 챙기세요."],
  ["13:00","다이치노 우동 (하카타역 근처 아사히 빌딩 지하 2층, 약 280m)","점심 · 고보텐 우동 = 바삭하게 튀긴 우엉튀김을 올린 따뜻한 우동 · 10:30~16:00, 17:00~21:00 연중무휴 · 카드가 안 돼서 현금이 필요해요"],
  ["14:00","알이씨 커피 하카타 마루이점","하카타역 빌딩 6층 · 매일 10:00~21:00 · 관광객이 많아 붐빈다는 후기가 있어요"],
  ["15:00","야마토 하카타역앞 1초메 영업소","택배 수령 · 4번 출구에서 걸어서 약 5분 · 평일 08:00~19:00, 토·일·공휴일은 쉬어요(12/15는 화요일이라 가능) · 송장번호와 여권(신분증) 지참 · 기내용 캐리어와 받은 택배를 함께 들고 호텔로 가요"],
  ["15:40","택시로 호텔 이동 (짐이 많아서)","야마토에서 택배·보냉백을 받고 캐리어까지 있으니 하카타역 쪽에서 택시로 바로 가요 · 약 10~15분 · 요금은 차 한 대에 약 1,500~2,000엔(2명 합계)으로 추정이에요(확인된 요금은 아니에요) · 비교: 지하철은 2명 420엔이지만 짐을 들고 계단·개찰구를 지나야 해요 · 카드 결제 가능한 택시인지 타기 전에 확인"],
  ["16:30","호텔 체크인","체크인 시간에 맞춰 들어가요 · 받은 택배는 냉장 보관 요청"],
  ["18:30","야키토리 센쇼 텐진점","저녁 · 닭꼬치 구이집 · 텐진 3-2-20 1층 · 화요일 17:00~23:30 (마지막 주문 23:00)",["예약 완료"]]
 ]},
{n:2,date:"12/16 (수)",wx:"16시쯤 비",title:"다이묘 · 스시 · 철판구이",sub:"16시쯤부터 비 · 그 전에 야외 구경, 오후는 숙소 휴식",items:[
  ["10:17","숙소 출발","10:17에 나서서 신텐초 상점가를 구경하며 블루보틀로 이동해요 · 오호리 공원과 앤드 로컬즈, 우오키치는 뺐어요"],
  ["10:30","신텐초 상점가 구경 (우에시마 앞)","지붕이 있어 비가 와도 괜찮아요 · 10:55까지 구경하며 이동 · 우에시마 커피점이 상점가 안에 있어요(내일 아침은 우오키치로 바꿨어요)",[],["네이버 후기 보기 · 후쿠오카 텐진 쇼핑","https://m.search.naver.com/search.naver?ssc=tab.m_blog.all&sm=mtb_jum&query=%ED%9B%84%EC%BF%A0%EC%98%A4%EC%B9%B4+%ED%85%90%EC%A7%84+%EC%87%BC%ED%95%91"]],
  ["10:55","블루보틀 (모닝 커피 & 와플)","블루보틀 후쿠오카 텐진(케고 신사 경내, 텐진 2-2-20, 08:00~20:00) · 10:55~11:45 · 인기라 앉을 자리 대기가 있을 수 있어요"],
  ["11:45","타카미 스시로 이동","블루보틀(케고 신사)에서 도보 약 9분(700m, 피클 계산이라 지도 앱에서 확인) · 12:00 도착"],
  ["12:00","타카미 스시","스시 점심 · 게이고 1-6-5 · 화~토 12:00~14:00, 18:00~22:00 (월·일 휴무)",["예약 완료"]],
  ["13:00","다이묘 거리 구경","타카미 스시에서 도보 약 8분(피클 계산, 지도 앱에서 확인) · 슈프림과 다이묘 카페거리를 구경했어요 · 빠르게 걸으며 둘러봤어요",[],["네이버 후기 보기 · 다이묘 빈티지샵","https://m.search.naver.com/search.naver?ssc=tab.m_blog.all&sm=mtb_sug.top&query=%ED%9B%84%EC%BF%A0%EC%98%A4%EC%B9%B4+%EB%8B%A4%EC%9D%B4%EB%AC%98%EA%B1%B0%EB%A6%AC+%EB%B9%88%ED%8B%B0%EC%A7%80%EC%83%B5"]],
  ["13:15","돈키호테 텐진 니시도리점","본점이 아니라 니시도리 쪽 작은 매장이에요 · 다이묘 1-15-41 · 영업시간은 확인 못 했어요"],
  ["13:30","ABC-MART GRAND STAGE 텐진 니시도리점","다이묘 1-12-56, 11:00~21:00 · 크록스는 이 매장에 없었어요 · 같은 매장 5,000엔(세금 제외) 미만이면 면세가 안 돼요(블로그 기준, '여행 정보'의 면세 카드 참고)"],
  ["13:45","마누커피 다이묘점","다이묘 1-1-3 1F, 09:00~24:00, 예약 불가 · 치즈케이크와 커피로 쉬다가 15:30에 일어나 숙소로 가요"],
  ["15:30","숙소 복귀 · 휴식","마누커피에서 15:30에 출발해 숙소로 돌아와 18:20까지 쉬어요 · 비는 16시쯤부터예요(tenki.jp 시간별 예보 기준) · 저녁 예약 시간에 맞춰 나가요"],
  ["18:30","데판야끼 텐 후쿠오카 (TEPPANYAKI 10 FUKUOKA)","다이묘 2-6-50 가든시티·비오스퀘어 2F · 숙소에서 도보 4~5분(지도 앱에서 확인) · 2명 테이블석, 별도 자리세 없음, 한국어 메뉴판 있음 · 코스(1인 9,800엔~) 대신 아라카르트(단품) 주문으로 예약했어요 · 소량 나눠 먹는 구성: 규슈 등심 스테이크(120g, 약 6,000엔~) 1개 + 해산물 1개(갈릭 쉬림프 1,980엔 또는 전복 철판구이 3,300엔) + 곁들임(갈릭 라이스 1,650엔 등) · 영업 11:00~15:30, 17:00~22:30 · 카드·모바일 결제 가능(구글 기준) · 가오가오 예약은 취소했어요",["예약 완료 (전화, 18:30)"]],
  ["20:00","유지칸 텐진본점 (癒磁館 天神本店)","전신 지압(모미호구시) 60분 × 2명 · 여성 1명·남성 1명 관리사, 각자 개별 개인실 동시 진행 · 1인 5,700엔 (2인 합계 11,400엔) · Maizuru 1-9-4 라그스퀘어 텐진 201 (데판야끼 텐에서 도보 5~6분, 숙소 건너편 3분 거리)",["예약 완료 (20:00)"],["구글 지도 보기 · 유지칸 텐진본점","https://maps.google.com/?cid=543217062500187049"]]
 ],tip:"비는 16시쯤부터예요(tenki.jp 시간별 예보 기준, 15시 40%→16시 60%). 저녁 18~19시에는 더 세져서 19시쯤 시간당 2mm가 예보돼 있어요. 저녁 식당은 숙소에서 도보 4~5분이라 우산을 챙기세요."},
{n:3,date:"12/17 (목)",wx:"오전 비 70%",title:"신텐초 · 라멘 · 레가넷",sub:"비 뒤 흐림 70% · 일부 예보는 오전에 몰리고 오후에 그친다고 해요",items:[
  ["09:00","우오키치 (솔라리아스테이지 지하 2층)","해산물 아침 식사, 점심이 라멘이라 가볍게 · 지하라 비가 와도 안 젖어요 · 아침 07:30~10:30 (11시부터는 점심 메뉴) · 사시미 정식 1,390엔(생선회 모둠 정식) / 참치 깍둑썰기회 정식 1,190엔(깍둑 썬 참치회 덮밥식 정식) / 은연어 명란절임 구이 정식 1,890엔(명란 양념에 재워 구운 은연어) · 메뉴는 가서 고르기"],
  ["10:30","신텐초 상점가","지붕 있는 상점가라 비가 와도 괜찮음 · 솔라리아 스테이지 쪽에서 걸어서 이동(지도 앱에서 확인)"],
  ["13:00","하카타야 케고점","돈코츠 라멘 점심 · 식권을 뽑아 카운터에서 직접 받는 셀프 방식이라 회전이 빨라 줄이 짧아요 · 게이고(警固) 2-11-10 · 11:00~23:00 연중무휴 · 결제 수단 확인 안 됨, 현금 준비 권장 · 신텐초에서 직선으로 약 1km라 지하철이나 택시로 이동 · 가격은 현장 확인"],
  ["16:00","텐진 지하상가 카페","휴식 · 1순위 로쿠메이 커피(동1번가 333호, 08:00~21:00, 카드·교통카드·QR 가능, 2026년 10월에 연 새 가게, 구글 정보로 약 25석이라 작아요) · 차선책도 모두 지하상가 안이라 비에 안 젖고 옮길 수 있어요"],
  ["17:30","레가넷 텐진 (지하 1층 마트)","저녁 초밥·회 + 다음 날 아침 도시락 · 평일 08:00~23:00 · 저녁 할인 시간은 현장 확인 · 도시락은 익힌 것만"],
  ["19:00","숙소에서 초밥 저녁","호텔 객실 냉장고를 이용하세요(호텔 공식 FAQ에 냉장고가 있다고 적혀 있어요)"]
 ],tip:"마트는 이날 저녁 한 번만 갑니다. 오전에 비가 올 수 있으니 접이식 우산을 챙기세요."},
{n:4,date:"12/18 (금)",wx:"흐린 뒤 맑음 30%",title:"돈카츠 · 디저트 · 귀국",sub:"흐린 뒤 때때로 맑음 · 나흘 중 가장 맑음",items:[
  ["09:00","숙소 아침","전날 레가넷에서 사 둔 도시락"],
  ["10:00","호텔 체크아웃","기내용 캐리어와 함께 나와요"],
  ["10:20","지하철 텐진역 코인로커","캐리어 2개를 대(큰 칸) 2칸에 옆으로 돌려서 넣어요 · 한 칸 900엔, 합계 1,800엔 · 개찰구 밖에 있고 5:15~24:00에 쓸 수 있어요(3일 이내) · 가방이 대 칸에 들어가는지 미리 재 보세요"],
  ["11:00","아카리 (소라리아플라자 7층)","돈카츠 점심 · 텐진 2-2-43 · 예약을 걸면 1인 2,200엔 이상이 붙어서 예약 없이 11:00 오픈 시간에 맞춰 가요 · 평일 점심 로스카츠 정식 1,298엔(평일 한정, 세금 포함), 상히레카츠 정식(110g) 1,903엔 · 카드·교통카드·QR 결제 가능 · 만석이면 같은 층의 다른 식당으로"],
  ["13:00","메종 케이크 (소라리아스테이지 1층)","디저트 · 아카리와 같은 블록이라 걸어서 이동 · 텐진역에서 약 127m · 10:00~20:30 연중무휴 · 카드·전자머니·QR 가능, 예약 불가 · 점심 직후 가볍게 먹는 키비사토·비트사탕 같은 스위츠 · 매장에서 먹을 수 있다고 하지만 좌석 수는 미확인이고 포장 위주일 수 있어요(구글 정보) · 줄이 길면 차선책으로"],
  ["15:00","텐진 카페에서 여유 시간","소라리아플라자 안 · 1순위 호시노 커피점(6층, 11:00~22:00, 112석, 카드·교통카드·QR 가능) · 일부 흡연석이 있어서(소라리아 공식) 금연석을 요청하세요 · 차선책은 같은 건물이라 엘리베이터로 옮겨요 · 플라자가 쉬는 날이면 텐진 지하상가 카페로"],
  ["16:30","텐진역에서 캐리어 찾기 → 하카타역","지하철로 약 5분(1인 210엔, 2명 420엔) · 공항행 버스는 1인 400엔(카드 380엔), 2명 760~800엔 · 공항행 버스는 하카타역 치쿠시구치에서 약 17:30 출발, 18:00쯤 도착 · 비행기 20:05 (정확한 시각표는 니시테쓰 버스에서 한 번 더 확인)"]
 ],tip:"아카리는 예약 없이 가는 거라 11:00 오픈에 맞춰 가세요. 캐리어는 텐진역 로커에 맡기고 홀가분하게 움직이세요. 13:00 디저트는 아카리 바로 옆 메종 케이크라서 이동이 거의 없어요."}
];
var PL={
air:["Fukuoka Airport","ChIJrQFpQhaQQTURtx9OWEZ_5hY","공항"],
hakata:["Hakata Station","ChIJdbP55seRQTURkIu5RT0r4i4","하카타역"],
yamato:["Yamato Transport Hakata Ekimae 1-chome","ChIJISXakdqRQTURvuod0esrGZw","야마토 영업소"],
hotel:["Hotel Reference Tenjin III","ChIJyWW9bpKRQTURlC77CK9pwGg","호텔"],
sensho:["Yakitori Sensho Tenjin","ChIJObVwlY6RQTURIEVYLc2VmBk","센쇼"],
uokichi:["Uokichi Solaria Stage","ChIJM7ESsI-RQTURBvDZtmcUCUg","우오키치"],
ohori:["Ohori Park","ChIJx6TbjMyTQTURmPdN7915780","오호리 공원"],
takami:["Takami Sushi","ChIJ2bpLV4GRQTURrF26ELqUF_Q","타카미 스시"],
locals:["&LOCALS Ohori Park Shop","ChIJb5gaI1OTQTUR0uH4QHD9yu4","앤드 로컬즈"],
tenjinwalk:["SOLARIA PLAZA","ChIJkTl0ho-RQTUR71VA2jf-iSk","솔라리아 플라자 (텐진 구경)"],
daimyowalk:["THE SHOPS DAIMYO","ChIJp0jm5oWRQTUR05HX_boqQUI","더 숍스 다이묘 (다이묘 구경)"],
bluebottle:["Blue Bottle Coffee Fukuoka Tenjin Cafe","ChIJkxg5WGKRQTUR6ajIGgYhE_w","블루보틀 텐진"],
gather:["UNPLAN Fukuoka","ChIJMbD7rmWTQTURqhaRkee5VKQ","게더 (UNPLAN)"],
kurumi:["Kurumi Arato","ChIJK0eYmzOSQTURZQ0PF3cYojc","쿠루미"],
manu:["Manu Coffee","ChIJXzP-SoSRQTURjz7KafrNNBo","마누커피"],
donki:["Don Quijote Tenjin Nishidori","ChIJlcsUZwCRQTURafjK0vi6CxE","돈키호테 텐진 니시도리점"],
abcmart:["ABC-MART GRANDSTAGE Fukuoka Nishi-dori Store","ChIJ3SP744WRQTUR-wKM8nmJrcE","ABC-MART 그랜드 스테이지"],
teppan10:["TEPPANYAKI 10 FUKUOKA","ChIJkxYSwh-RQTURNhfsvGkv22I","데판야끼 텐 후쿠오카"],
gaogao:["Gaogao Ohori","ChIJoSm2hfKTQTURHuL_8Oxc_rw","가오가오"],
ueshima:["Ueshima Coffee Tenjin","ChIJ1-sgDI-RQTURClTlVXAWhvw","우에시마"],
shinten:["Shintencho shopping district","ChIJ17SOCI-RQTURJlkruvOsJb0","신텐초"],
saigo:["Saigonoitteki","ChIJJVFGb1mRQTUR8HfFmJ4FhC4","사이고노 잇테키"],
reganet:["Reganet Tenjin","ChIJ04qgsI-RQTURbdEz8IEX3NM","레가넷"],
kuromatsu:["Kuromatsu Daimyo","ChIJW_lTOG2RQTUR3P6F9-Q_LD0","쿠로마츠"],
akari:["Tonkatsu Akari Solaria Plaza","ChIJ-UcQp6KRQTURM38FbvEI-sA","아카리"],
hakataya:["Hakataya Kego","ChIJrZ8TGQCTQTURUfbNXNKjLZQ","하카타야"],
tenjinst:["Tenjin Station","ChIJd5DjRI6RQTURMDt50eAUgg4","텐진역"],
maison:["maison cake Solaria Stage","ChIJ30X5966RQTURV_Y9cF4PCiY","메종 케이크"],
sanmarc:["Saint Marc Cafe Tenjin Chikagai","ChIJT3rYGpCRQTUR719eRxjtPwA","산마르크 카페"],
udon:["Daichi no udon","ChIJAQBAd8eRQTURYeZOcgaSIGY","다이치노 우동"],
rec:["REC COFFEE Hakata Marui Shop","ChIJeZlKbriRQTURAQXYUFRfj4k","알이씨 커피"],
rokumei:["ROKUMEI COFFEE Tenjinchikagai","ChIJlUSetviRQTURyo1HEQje5o4","로쿠메이 커피"],
hoshino:["Hoshino Coffee","ChIJo-IIvI-RQTURuHwmmo0ughA","호시노 커피"],
ospitale:["Cafe Ospitale","ChIJZSZR0ceRQTURovG2d_eeTjc","오스피타레"],
parkshop:["Oohori Park Shop","ChIJVZUKaTOSQTURibohaNB342Q","파크 숍"],
apetito:["APETITO Cafe Metro","ChIJoWwdZ46RQTURpF2xlMi2HSY","아페티토"],
chunsui:["Chun Sui Tang Tenjin underground mall","ChIJpcOIxo-RQTURT2l5tdhHVto","춘수이탕"],
petitjour:["Petit Jour Yakuin","ChIJV4BesIORQTURizhKMXX4ezE","프티 주르"],
salut:["Patisserie Salut Hirao","ChIJcYBEz2SRQTURqWBCuxqnBKg","파티세리 살뤼"],
otto:["CAFFE OTTO.Piu","ChIJ4SePkI-RQTUREPGb7iOzBfE","카페 오토 피우"],
noda:["Coffee-sya Noda Solaria Plaza","ChIJ_41HkI-RQTURt2fhftftm08","커피점 노다"],
tullys:["Tully's Coffee Shintencho","ChIJu08Oa4-RQTURM3iakRYOjIo","타리즈 커피"]
};
var ROUTES=[
{m:"driving",s:["air","hakata","udon","rec","yamato","hotel","sensho"]},
{m:"driving",s:["hotel","bluebottle","takami","daimyowalk","donki","abcmart","manu","hotel","teppan10","hotel"]},
{m:"walking",s:["hotel","uokichi","shinten","hakataya","rokumei","reganet","hotel"]},
{m:"walking",s:["hotel","tenjinst","akari","maison","hoshino","tenjinst","hakata"]}
];
var PINS=[
{0:"air",1:"hakata",2:"udon",3:"rec",4:"yamato",6:"hotel",7:"sensho"},
{1:"shinten",2:"bluebottle",4:"takami",5:"daimyowalk",6:"donki",7:"abcmart",8:"manu",10:"teppan10"},
{0:"uokichi",1:"shinten",2:"hakataya",3:"rokumei",4:"reganet"},
{2:"tenjinst",3:"akari",4:"maison",5:"hoshino",6:"hakata"}
];
var SUBMAP=[{1:["버스"],4:["택배"],5:["지하철"],6:["호텔"]},{1:["산책"],2:["산책"],5:["산책","비"]},{1:["비"],2:["현금"],5:["호텔"]},{1:["호텔"],2:["로커"],6:["로커","귀국","버스"]}];
var ALT=[
{3:{l:"☕ 붐비면 (2곳)",i:[["카페 오스피타레","ospitale","마이잉 하카타 안, 하카타역에서 약 76m · 10:00~22:00 연중무휴 · 32석, 전 좌석 금연 · 카드·전자머니·QR 가능"],["후지칸 하카타역점","","마이잉 요코초 안, 하카타역에서 약 44m · 07:00~22:00 연중무휴 · 48석, 전 좌석 금연 · 1960년 창업 노포 찻집 · QR 가능, 카드는 미확인"]]}},
{},
{0:{l:"☕ 만석이면 (2곳)",i:[["우에시마 커피점 신텐초점","ueshima","텐진 2-8-221 · 08:00~20:00 연중무휴 · 토스트 모닝 세트 · 공식 기준 전 좌석 금연 · 카드·QR 결제는 현장 확인"],["산 후카야 신텐초 본점","","텐진 2-8-216 · 8시 넘으면 붐벼요 · 영업시간·결제는 현장 확인"]]},2:{l:"🍜 붐비면 (1곳)",i:[["아카노렌 셋짱 천신본점","","다이묘 2-6-4 · 화요일 휴무 · 카드 불가, 페이페이만 · 점심 피크가 지난 13:30 이후에"]]},3:{l:"☕ 만석이면 (3곳)",i:[["아페티토 카페 메트로","apetito","1번가 330호 · 07:30~21:00 · 약 70석 · 카드·교통카드·QR 가능"],["춘수이탕 텐진 지하상가점","chunsui","서6번가 · 10:00~22:00 · 약 34석 · 대만 밀크티·면 요리 · 카드·교통카드·QR 가능"],["산마르크 카페 텐진 지하상가점","sanmarc","서11번가 · 07:00~22:00 · 38석, 전 좌석 금연(공식) · 카드·전자결제·QR 가능"]]}},
{0:{l:"🍳 아침을 밖에서 먹는다면 (후보 1곳)",i:[["THE ONO MARKET (에토와스 텐진 1층)","","텐진 3-5-18, 호텔 에토와스 텐진 1층 · 조식 07:00~10:00 · 주문식 해산물덮밥·초밥 리필에 뷔페(호텔 조식 안내 기준) · 호텔 공식 안내는 조식을 숙박자 한정으로 적고 있어요. 비투숙객 이용 여부와 가격은 확인 불가라 전화나 현장에서 먼저 확인하세요(4일차 아침 후보로만 둬요)"]]},4:{l:"🍰 줄이 길면 (1곳)",i:[["카페 오토 피우","otto","소라리아플라자 2층 · 평일 11:00~21:00 · 예약 가능 · 식사 메뉴 비중이 커서 디저트만 주문되는지는 미확인"]]},5:{l:"☕ 만석이면 (2곳)",i:[["카페 오토 피우","otto","같은 건물 2층 · 평일 11:00~21:00 · 예약 가능 · 좌석 수·카드·흡연석은 자료마다 달라 현장 확인"],["커피점 노다","noda","같은 건물 3층 · 11:00~20:00 · 조용한 사이폰 커피 · 좌석 수는 현장 확인, 카드 가능·교통카드 불가"]]}}
];
var FOODK={udon:1,rec:1,sensho:1,uokichi:1,locals:1,takami:1,gather:1,kurumi:1,gaogao:1,teppan10:1,ueshima:1,hakataya:1,rokumei:1,reganet:1,akari:1,maison:1,hoshino:1};
