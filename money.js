/* 지출·예산·정산(#money)과 예약 모음(#book). 홈 화면의 카드도 여기서 만든다 */
var spends=[],books=[],money={budget:0,rate:0,grp:[]};
var MONEY=(function(){
var CATS=["식비","교통","쇼핑","입장료","숙소","항공","기타"],KINDS=["항공","숙소","식당","입장권","교통","기타"];
var sf=null,bf=null,last={};
function cur(){return curCountry().cur}
function unit(c){return c==="KRW"?"원":c===cur().code?cur().name:c}
function fmt(v,c){return (Math.round(v*100)/100).toLocaleString("ko-KR",{maximumFractionDigits:c==="KRW"?0:2})+unit(c)}
function uid(){return Date.now().toString(36)+Math.random().toString(36).slice(2,9)}
function nm(i){return members[i]||"멤버 "+(i+1)}
function rateOf(c){return c==="KRW"?1:c===cur().code&&+money.rate>0?+money.rate/cur().per:0}
function canSum(l){return l.every(function(x){return rateOf(x.cur)})}
function won(l){return l.reduce(function(a,x){return a+x.amount*rateOf(x.cur)},0)}
function total(l){
 if(!l.length)return "0원";
 if(canSum(l))return (l.some(function(x){return x.cur!=="KRW"})?"약 ":"")+fmt(won(l),"KRW");
 var by={};l.forEach(function(x){by[x.cur]=(by[x.cur]||0)+x.amount});
 return Object.keys(by).map(function(c){return fmt(by[c],c)}).join(" + ");
}
function dateOf(i){return trip.start_date?TC.addDays(trip.start_date,i):""}
function dayName(ymd){if(!ymd||!trip.start_date)return "여행 전";var i=TC.dayDiff(trip.start_date,ymd);return i<0?"여행 전":(i+1)+"일차"}
function today(){
 var t=nowLocal().ymd;if(!trip.start_date||t<trip.start_date)return "";
 return trip.end_date&&t>trip.end_date?trip.end_date:t;
}
function blank(){return{id:null,amt:"",title:"",cat:"식비",cur:cur().code,payer:null,share:null,day:null,more:false}}
/* 고르지 않은 값은 그때의 총무·멤버로 채운다 */
function payerOf(s){return s.payer===null?(role.money>=0?role.money:mineIdx()):s.payer}
function shareOf(s){return s.share||members.map(function(_,i){return i})}
function form(){if(!sf||sf.trip!==trip.id){sf=blank();sf.trip=trip.id}return sf}
function chips(a,list,on){return '<div class="hch">'+list.map(function(x){return '<button type="button" data-m="'+a+":"+esc(x[0])+'" aria-pressed="'+!!on(x[0])+'">'+esc(x[1])+'</button>'}).join("")+'</div>'}
function sel(k,list,v){return '<select data-s="'+k+'">'+list.map(function(x){return '<option value="'+esc(x[0])+'"'+(String(x[0])===String(v)?' selected':'')+'>'+esc(x[1])+'</option>'}).join("")+'</select>'}
function idx(){return members.map(function(n,i){return [i,n]})}
function spendForm(){
 var s=form(),d=s.day===null?today():s.day,pay=payerOf(s),sh=shareOf(s),all=sh.length===members.length;
 var h='<form data-mform="spend" class="mform"><div class="mrow"><label>금액('+unit(s.cur)+')<input data-s="amt" inputmode="decimal" autocomplete="off" value="'+esc(s.amt)+'" placeholder="'+(s.cur==="KRW"?"12000":"1200")+'"></label><label>어디에 썼나요<input data-s="title" maxlength="60" autocomplete="off" value="'+esc(s.title)+'" placeholder="편의점"></label></div>';
 if(cur().code!=="KRW")h+=chips("cur",[[cur().code,cur().name],["KRW","원"]],function(x){return x===s.cur});
 h+='<p>종류</p>'+chips("cat",CATS.map(function(c){return [c,c]}),function(x){return x===s.cat});
 if(members.length>1)h+='<p>낸 사람</p>'+chips("payer",idx(),function(x){return x===pay});
 h+='<details'+(s.more?" open":"")+'><summary data-m="more">'+esc(dayName(d))+(members.length>1?" · "+(all?"모두 나눠 냄":sh.map(nm).join(", ")+" 몫"):"")+' <span>바꾸기</span></summary><label>날짜'+sel("day",[["","여행 전"]].concat(DAYS.map(function(x,i){return [dateOf(i),(i+1)+"일차 "+dLabel(x)]}).filter(function(x){return x[0]})),d)+'</label>'
  +(members.length>1?'<p>나눠 낼 사람</p>'+chips("share",idx(),function(x){return sh.indexOf(x)>=0}):'')+'</details>';
 return h+'<div class="hbs"><button class="ebtn pri">'+(s.id?"고친 내용 저장":"지출 추가")+'</button>'+(s.id?'<button type="button" class="ebtn" data-m="cancel">취소</button><button type="button" class="ebtn" data-m="del">삭제</button>':'')+'</div></form>';
}
function spendRow(x){return '<button type="button" class="hr hday" data-m="edit:'+esc(x.id)+'"><div><b>'+esc(x.title||x.cat)+'</b><small>'+esc(x.cat+(members.length>1?" · "+nm(x.payer)+" 냄"+(x.share.length&&x.share.length<members.length?" · "+x.share.map(nm).join(", ")+" 몫":""):""))+'</small></div><strong>'+fmt(x.amount,x.cur)+'</strong></button>'}
function settle(){
 var sets=canSum(spends)?[["KRW",spends.map(function(x){return Object.assign({},x,{amount:x.amount*rateOf(x.cur)})})]]:null;
 if(!sets){var by={};spends.forEach(function(x){(by[x.cur]=by[x.cur]||[]).push(x)});sets=Object.keys(by).map(function(c){return [c,by[c]]})}
 var out=[];
 sets.forEach(function(s){TC.settle(s[1],money.grp,members.length).forEach(function(p){out.push([p.from.map(nm).join("·"),p.to.map(nm).join("·"),fmt(p.v,s[0])])})});
 return out;
}
function settleHtml(){
 var p=settle();
 return p.map(function(x){return '<div class="mpay"><span>'+esc(x[0])+' → '+esc(x[1])+'</span><b>'+x[2]+'</b></div>'}).join("")||'<div class="small" style="margin:0">'+(spends.length?"서로 보낼 돈이 없어요.":"지출을 적으면 누가 누구에게 보낼지 계산해요.")+'</div>';
}
function meter(v,m){return '<div class="hm"><i style="width:'+(m?Math.min(100,Math.round(v/m*100)):0)+'%"></i></div>'}
function budgetHtml(){
 var b=+money.budget,ok=canSum(spends),v=ok?won(spends):0;
 if(!b)return '<div class="mbig">'+total(spends)+'</div><div class="small" style="margin:0">예산은 아직 정하지 않았어요.</div>';
 return '<div class="mbig">'+total(spends)+'<small> / '+fmt(b,"KRW")+'</small></div>'+meter(v,b)+'<div class="small" style="margin:6px 0 0">'+(ok?(v>b?fmt(v-b,"KRW")+" 넘었어요":fmt(b-v,"KRW")+" 남았어요"):"환율을 적으면 원화로 합쳐서 남은 예산을 보여 줘요")+'</div>';
}
function setHtml(){
 var c=cur(),g=money.grp||[],opt=[[0,"따로"],[1,"묶음 1"],[2,"묶음 2"],[3,"묶음 3"],[4,"묶음 4"]];
 return '<form data-mform="set" class="mform"><div class="mrow"><label>전체 예산(원)<input data-set="budget" inputmode="numeric" autocomplete="off" value="'+(+money.budget||"")+'" placeholder="2400000"></label>'
  +(c.code!=="KRW"?'<label>'+(c.per>1?c.per:"1")+c.name+'은 몇 원<input data-set="rate" inputmode="decimal" autocomplete="off" value="'+(+money.rate||"")+'"></label>':'')+'</div>'
  +(members.length>2?'<p>부부처럼 한 번에 정산할 사람은 같은 묶음으로 골라 주세요</p><div class="mrow">'+members.map(function(n,i){return '<label>'+esc(n)+'<select data-grp="'+i+'">'+opt.map(function(o){return '<option value="'+o[0]+'"'+(o[0]===(+g[i]||0)?' selected':'')+'>'+o[1]+'</option>'}).join("")+'</select></label>'}).join("")+'</div>':'')
  +'<div class="hbs"><button class="ebtn">저장</button></div></form>';
}
function box(t,sub,b){return '<div class="card"><h3 class="hh">'+t+(sub?'<span>'+sub+'</span>':'')+'</h3>'+b+'</div>'}
function moneyView(){
 var h=box("쓴 돈",members.length>1&&spends.length&&canSum(spends)?"1인 "+fmt(won(spends)/members.length,"KRW"):"",budgetHtml());
 h+=box(sf&&sf.id?"지출 고치기":"지출 적기","",spendForm());
 if(members.length>1)h+=box("정산","",settleHtml());
 var by={};spends.forEach(function(x){var k=x.day||"";(by[k]=by[k]||[]).push(x)});
 h+=Object.keys(by).sort().reverse().map(function(k){return box(esc(dayName(k))+(k?" · "+esc(TC.mdLabel(k)):""),total(by[k]),by[k].map(spendRow).join(""))}).join("");
 if(spends.length&&canSum(spends)){
  var cs=CATS.map(function(c){return [c,won(spends.filter(function(x){return x.cat===c}))]}).filter(function(x){return x[1]}).sort(function(a,b){return b[1]-a[1]});
  h+=box("어디에 썼나","",cs.map(function(x){return '<div class="mcat"><div><span>'+x[0]+'</span><b>'+fmt(x[1],"KRW")+'</b></div>'+meter(x[1],cs[0][1])+'</div>'}).join(""));
 }
 return h+box("예산 · 환율"+(members.length>2?" · 정산 묶음":""),"",setHtml());
}

function sorted(){return books.slice().sort(function(a,b){return (a.day||"9")<(b.day||"9")?-1:(a.day||"9")>(b.day||"9")?1:(a.at||"")<(b.at||"")?-1:1})}
function bookRow(b,edit){
 return '<div class="hr mbook"><div><b>'+esc(b.title)+'</b><small>'+esc([b.kind,b.day?TC.mdLabel(b.day):"",b.at].filter(Boolean).join(" · "))+'</small>'+(b.memo?'<small>'+esc(b.memo)+'</small>':'')
  +(b.code||b.link?'<div class="mlk">'+(b.code?'<button type="button" class="cpy" data-copy="'+esc(b.code)+'">'+esc(b.code)+' 복사</button>':'')+(/^https?:\/\//i.test(b.link)?'<a href="'+esc(b.link)+'" target="_blank" rel="noopener">예약 열기 ↗</a>':'')+'</div>':'')+'</div>'
  +(edit?'<button type="button" class="pedt" data-m="bedit:'+esc(b.id)+'" aria-label="'+esc(b.title)+' 고치기">'+ico("edit")+'</button>':'')+'</div>';
}
function bookForm(){
 if(!bf||bf.trip!==trip.id)bf={trip:trip.id,id:null,kind:"숙소",title:"",day:"",at:"",code:"",link:"",memo:""};
 var f=function(k,t,a){return '<label>'+t+'<input data-b="'+k+'" value="'+esc(bf[k])+'" autocomplete="off" '+(a||"")+'></label>'};
 return '<form data-mform="book" class="mform"><p>종류</p>'+chips("kind",KINDS.map(function(c){return [c,c]}),function(x){return x===bf.kind})+f("title","이름",'maxlength="80" placeholder="호텔·식당·항공편 이름"')
  +'<div class="mrow">'+f("day","날짜",'type="date"')+f("at","시간",'type="time"')+'</div>'+f("code","예약 번호",'maxlength="60"')+f("link","예약 주소",'type="url" inputmode="url" maxlength="500" placeholder="https://"')+f("memo","메모",'maxlength="200"')
  +'<div class="hbs"><button class="ebtn pri">'+(bf.id?"고친 내용 저장":"예약 추가")+'</button>'+(bf.id?'<button type="button" class="ebtn" data-m="bcancel">취소</button><button type="button" class="ebtn" data-m="bdel">삭제</button>':'')+'</div></form>';
}
function bookView(){return box("예약 모음",books.length?books.length+"건":"",sorted().map(function(b){return bookRow(b,true)}).join("")||'<div class="small" style="margin:0">항공·숙소·식당 예약을 한곳에 모아 두세요.</div>')+box(bf&&bf.id?"예약 고치기":"예약 추가","",bookForm())}

function typing(b){var f=document.activeElement;return f&&b.contains(f)&&/^(INPUT|SELECT|TEXTAREA)$/.test(f.tagName)}
function render(){
 [["money",moneyView],["book",bookView]].forEach(function(v){
  var b=$(v[0]);
  if(!trip||!b.classList.contains("on")){if(last[v[0]]){b.innerHTML="";last[v[0]]=""}return}
  if(typing(b))return;
  var h=v[1]();if(h===last[v[0]])return;last[v[0]]=h;
  var f=document.activeElement,k=f&&b.contains(f)&&f.dataset.m;b.innerHTML=h;
  if(k)[].some.call(b.querySelectorAll("[data-m]"),function(e){if(e.dataset.m===k){e.focus({preventScroll:true});return true}});
 });
}
function draw(){var f=document.activeElement;if(f&&f.blur&&/^(INPUT|SELECT)$/.test(f.tagName))f.blur();HOME.render();render()}
function put(tb,row,k){
 row.trip_id=trip.id;row.updated_by=prepMe;row.updated_at=new Date().toISOString();
 save({k:tb+"|"+row[k],m:"POST",p:tb+"?on_conflict="+k,pf:"resolution=merge-duplicates,return=minimal",b:Object.assign({},row)});
}
function upsert(list,row){for(var i=0;i<list.length;i++)if(list[i].id===row.id){list[i]=row;return}list.push(row)}
function remove(tb,id){
 var l=tb==="fk_spend"?spends:books,row=l.filter(function(x){return x.id===id})[0];if(!row)return;
 l.splice(l.indexOf(row),1);save({m:"DELETE",p:tb+"?id=eq."+encodeURIComponent(id)});
 HOME.toast((row.title||row.cat)+" 삭제했어요",function(){upsert(l,row);put(tb,row,"id");draw()});
}
function num(v){var n=parseFloat(String(v).replace(/[,\s]/g,""));return isFinite(n)?n:0}
function submit(e){
 var f=e.target.closest("form[data-mform]");if(!f)return;e.preventDefault();
 var t=f.dataset.mform;
 if(t==="spend"){
  var s=form(),n=num(s.amt);
  if(!(n>0&&n<1e11)){f.querySelector("[data-s=amt]").focus();HOME.toast("금액을 숫자로 적어 주세요");return}
  if(!shareOf(s).length){HOME.toast("나눠 낼 사람을 한 명 이상 골라 주세요");return}
  var old=spends.filter(function(x){return x.id===s.id})[0],row={id:s.id||uid(),day:(s.day===null?today():s.day)||null,title:s.title.trim(),cat:s.cat,amount:Math.round(n*100)/100,cur:s.cur,payer:payerOf(s),share:shareOf(s).slice(),created_at:old&&old.created_at||new Date().toISOString()};
  upsert(spends,row);put("fk_spend",row,"id");
  var keep=s;sf=null;form();if(!keep.id){sf.payer=keep.payer;sf.cur=keep.cur;sf.day=keep.day}
  draw();HOME.toast((row.title||row.cat)+" "+fmt(row.amount,row.cur)+(keep.id?" 고쳤어요":" 적었어요"),keep.id?null:function(){spends=spends.filter(function(x){return x.id!==row.id});save({m:"DELETE",p:"fk_spend?id=eq."+encodeURIComponent(row.id)});draw()});
 }else if(t==="book"){
  if(!bf.title.trim()){f.querySelector("[data-b=title]").focus();HOME.toast("예약 이름을 적어 주세요");return}
  if(bf.link.trim()&&!/^https?:\/\/\S+$/i.test(bf.link.trim())){f.querySelector("[data-b=link]").focus();HOME.toast("주소는 http 또는 https로 시작해야 해요");return}
  var b={id:bf.id||uid(),kind:bf.kind,title:bf.title.trim(),day:bf.day||null,at:bf.at,code:bf.code.trim(),link:bf.link.trim(),memo:bf.memo.trim()};
  upsert(books,b);put("fk_book",b,"id");bf=null;draw();HOME.toast(b.title+" 저장했어요");
 }else{
  var r=f.querySelector("[data-set=rate]"),g=members.map(function(_,i){return +(money.grp||[])[i]||0});
  [].forEach.call(f.querySelectorAll("[data-grp]"),function(x){g[+x.dataset.grp]=+x.value});
  money={trip_id:trip.id,budget:Math.max(0,num(f.querySelector("[data-set=budget]").value)),rate:r?Math.max(0,num(r.value)):+money.rate||0,grp:g};
  put("fk_money",money,"trip_id");draw();HOME.toast("저장했어요");
 }
}
function input(e){var d=e.target.dataset||{};if(d.s)form()[d.s]=e.target.value;else if(d.b&&bf)bf[d.b]=e.target.value}
function click(e){
 var b=e.target.closest("[data-m]");if(!b)return;
 var i=b.dataset.m.indexOf(":"),a=i<0?b.dataset.m:b.dataset.m.slice(0,i),v=i<0?"":b.dataset.m.slice(i+1),s=form();
 if(a==="more"){e.preventDefault();s.more=!s.more}
 else if(a==="cur"||a==="cat")s[a]=v;
 else if(a==="payer")s.payer=+v;
 else if(a==="share"){var sh=shareOf(s),j=sh.indexOf(+v);if(j<0)s.share=sh.concat(+v).sort(function(x,y){return x-y});else s.share=sh.filter(function(x){return x!==+v})}
 else if(a==="edit"){var x=spends.filter(function(y){return y.id===v})[0];if(x){sf={trip:trip.id,id:x.id,amt:String(x.amount),title:x.title,cat:x.cat,cur:x.cur,payer:x.payer,share:x.share.slice(),day:x.day||"",more:true};if(!$("money").classList.contains("on"))showTab("money");draw();var fm=document.querySelector("#money form");if(fm)fm.scrollIntoView({block:"center"});return}}
 else if(a==="cancel")sf=null;
 else if(a==="del"){var id=s.id;sf=null;remove("fk_spend",id)}
 else if(a==="kind")bf.kind=v;
 else if(a==="bedit"){var k=books.filter(function(y){return y.id===v})[0];if(k){bf=Object.assign({},k,{trip:trip.id,day:k.day||""});draw();document.querySelector("#book form").scrollIntoView({block:"start"});return}}
 else if(a==="bcancel")bf=null;
 else if(a==="bdel"){var q=bf.id;bf=null;remove("fk_book",q)}
 draw();
}
function pull(){
 if(!trip||TC.Q.size())return Promise.resolve();
 var id=trip.id,s=seq,q="&"+tq();
 return Promise.all([api("fk_spend?select=*&order=created_at.asc"+q),api("fk_book?select=*"+q),api("fk_money?select=*"+q)]).then(function(r){
  if(!trip||trip.id!==id||s!==seq)return;
  spends=r[0]||[];books=r[1]||[];money=(r[2]||[])[0]||{budget:0,rate:0,grp:[]};
  spends.forEach(function(x){x.amount=+x.amount;if(!Array.isArray(x.share))x.share=[]});
  render();
 }).catch(function(e){if(e&&(e.auth||e.net))throw e});
}
function goto(t,x){return '<button type="button" class="ebtn hgo" data-h="tab:'+t+'">'+x+'</button>'}
document.addEventListener("click",click);document.addEventListener("submit",submit);
document.addEventListener("input",input);document.addEventListener("change",input);
return{render:render,pull:pull,
 load:function(d){spends=d&&d.spends||[];books=d&&d.books||[];money=d&&d.money||{budget:0,rate:0,grp:[]};sf=bf=null},
 has:function(k){return books.some(function(b){return b.kind===k})},
 bookCard:function(day){
  var l=sorted();if(day)l=l.filter(function(b){return b.day===day});if(day&&!l.length)return "";
  return box(day?"오늘 예약":"예약",l.length?l.length+"건":"",(l.slice(0,day?9:4).map(function(b){return bookRow(b)}).join("")||'<div class="small" style="margin:0">항공·숙소·식당 예약을 한곳에 모아 둘 수 있어요.</div>')+(day?"":goto("book",l.length>4?"예약 모두 보기":l.length?"예약 고치기":"예약 추가하기")));
 },
 budgetCard:function(){return box("예산","",budgetHtml()+goto("money",+money.budget?"지출 보기":"예산 정하기"))},
 quickCard:function(){var t=today(),l=spends.filter(function(x){return x.day===t});return box("지출 적기","오늘 "+total(l),(sf&&sf.id?"":spendForm())+goto("money","지출 모두 보기"))},
 afterCard:function(){return box("쓴 돈과 정산",members.length>1&&spends.length&&canSum(spends)?"1인 "+fmt(won(spends)/members.length,"KRW"):"",'<div class="mbig">'+total(spends)+'</div>'+(members.length>1?settleHtml():"")+goto("money","지출 자세히 보기"))},
 typing:typing};
})();
