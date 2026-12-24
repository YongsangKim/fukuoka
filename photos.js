/* 여행 사진(#photo): 파일은 관리자의 구글 드라이브에 있고 trip-photos 서버 함수를 거쳐 올리고 본다 */
var photos=[],photoOn=false;
var PHOTO=(function(){
var up=[],busy=0,urls={},wait=[],loading=0,bad={},last="",view=null,back=null,lg={};
var FN=TC.SB_URL+"/functions/v1/trip-photos",CN="fk-photos",MAXB=30*1048576;
function uid(){return Date.now().toString(36)+Math.random().toString(36).slice(2,10)}
function mySub(){try{return JSON.parse(atob(TC.getSess().access_token.split(".")[1].replace(/-/g,"+").replace(/_/g,"/"))).sub}catch(e){return ""}}
function call(q,opt,again){
 return TC.token(!!again).then(function(t){
  return fetch(FN+q,Object.assign({},opt,{headers:Object.assign({apikey:TC.SB_KEY,Authorization:"Bearer "+t},opt&&opt.headers)})).catch(function(){throw new Error("인터넷 연결을 확인하세요")});
 }).then(function(r){
  if(r.status===401&&!again)return call(q,opt,true);
  if(r.ok)return r;
  return r.json().catch(function(){return{}}).then(function(d){var e=new Error(d.error||"사진 서버가 응답하지 않아요 ("+r.status+")");e.status=r.status;throw e});
 });
}

/* 찍은 날짜: 사진 속 기록(EXIF) → 파일 날짜(여행 기간 안일 때만) → 모름 */
function exif(buf){
 var v=new DataView(buf),p=2,n=v.byteLength;
 if(n<4||v.getUint16(0)!==0xFFD8)return "";
 while(p+4<n){
  var m=v.getUint16(p),len=v.getUint16(p+2);if((m&0xFF00)!==0xFF00||m===0xFFDA)return "";
  if(m===0xFFE1&&v.getUint32(p+4)===0x45786966){
   var b=p+10,le=v.getUint16(b)===0x4949,u2=function(o){return v.getUint16(o,le)},u4=function(o){return v.getUint32(o,le)};
   var find=function(d,tag){for(var i=0,c=u2(d);i<c;i++)if(u2(d+2+i*12)===tag)return d+2+i*12;return 0};
   var e=find(b+u4(b+4),0x8769),t=e&&find(b+u4(e+8),0x9003);if(!t)return "";
   var s="",o=b+u4(t+8);for(var i=0;i<19;i++)s+=String.fromCharCode(v.getUint8(o+i));
   var q=/^(\d{4}):(\d\d):(\d\d) (\d\d:\d\d:\d\d)$/.exec(s);return q&&+q[1]>1990?q[1]+"-"+q[2]+"-"+q[3]+"T"+q[4]:"";
  }
  p+=2+len;
 }
 return "";
}
function takenOf(f,t){
 return new Response(f.slice(0,262144)).arrayBuffer().then(function(b){try{return exif(b)}catch(e){return ""}}).then(function(x){
  if(x||!f.lastModified||!t.start_date)return x;
  var d=new Date(f.lastModified),z=function(n){return ("0"+n).slice(-2)},s=d.getFullYear()+"-"+z(d.getMonth()+1)+"-"+z(d.getDate());
  return s>=t.start_date&&s<=(t.end_date||t.start_date)?s+"T"+z(d.getHours())+":"+z(d.getMinutes())+":"+z(d.getSeconds()):"";
 });
}

function add(files){
 var skip=0;
 [].forEach.call(files,function(f){
  if(!/^image\/(jpeg|png|webp|gif|heic|heif)$/.test(f.type)||f.size>MAXB){skip++;return}
  up.push({id:uid(),f:f,trip:trip,st:"wait"});
 });
 if(skip)HOME.toast(skip+"개는 뺐어요. 사진만, 한 장에 30MB까지 올릴 수 있어요");
 pump();draw();
}
function pump(){
 while(busy<2){
  var u=up.filter(function(x){return x.st==="wait"})[0];if(!u)return;
  busy++;u.st="go";send(u);
 }
}
function send(u){
 var ab=window.AbortController?new AbortController():null,t=setTimeout(function(){if(ab)ab.abort()},180000);
 takenOf(u.f,u.trip).then(function(k){
  return call("?"+new URLSearchParams({a:"up",id:u.id,trip:u.trip.id,name:u.f.name||"",day:k.slice(0,10),taken:k,by:prepMe||""}),{method:"POST",headers:{"Content-Type":u.f.type},body:u.f,signal:ab?ab.signal:undefined});
 }).then(function(r){return r.json()}).then(function(d){
  u.st="ok";
  if(trip&&trip.id===u.trip.id&&!photos.some(function(p){return p.id===d.photo.id})){photos.push(d.photo);cachePut()}
 },function(e){u.st="bad";u.err=e.message}).then(function(){
  clearTimeout(t);busy=Math.max(0,busy-1);
  if(up.length&&up.every(function(x){return x.st==="ok"})){HOME.toast("사진 "+up.length+"장을 올렸어요");up=[]}
  pump();draw();
 });
}
function status(){
 if(!up.length)return "";
 var ok=up.filter(function(x){return x.st==="ok"}).length,b=up.filter(function(x){return x.st==="bad"}),run=up.length-ok-b.length;
 return (run?'<div class="hm"><i style="width:'+Math.round(ok/up.length*100)+'%"></i></div><p class="small" style="margin:6px 0 10px" role="status">'+ok+' / '+up.length+'장 올림. 끝날 때까지 이 화면을 닫지 마세요.</p>':'')
  +(b.length?'<p class="small" style="margin:6px 0 8px">'+b.length+'장을 못 올렸어요. '+esc(b[0].err)+'</p><div class="hbs" style="margin-bottom:10px"><button type="button" class="ebtn pri" data-p="retry">다시 올리기</button><button type="button" class="ebtn" data-p="drop">그만두기</button></div>':'');
}

function sorted(){return photos.slice().sort(function(a,b){var x=(a.day||"9")+(a.taken||"")+a.created_at,y=(b.day||"9")+(b.taken||"")+b.created_at;return x<y?-1:x>y?1:0})}
function dayName(d){
 if(!d)return "날짜를 모르는 사진";
 var i=trip.start_date?TC.dayDiff(trip.start_date,d):-1;
 return (i>=0&&i<DAYS.length?(i+1)+"일차 · ":"")+TC.mdLabel(d);
}
function grid(l){return '<div class="pgrid">'+l.map(function(p){return '<button type="button" data-p="open:'+esc(p.id)+'" aria-label="'+esc(dayName(p.day)+(p.by_name?" "+p.by_name:"")+" 사진 크게 보기")+'"><img alt="" data-th="'+esc(p.id)+'"></button>'}).join("")+'</div>'}
function addBtn(){return '<button type="button" class="ebtn pri hgo" data-p="add">사진 올리기</button>'}
function box(t,sub,b){return '<div class="card"><h3 class="hh">'+t+(sub?'<span>'+sub+'</span>':'')+'</h3>'+b+'</div>'}
function pageView(){
 var by={},ks=[];sorted().forEach(function(p){var k=p.day||"";if(!by[k]){by[k]=[];ks.push(k)}by[k].push(p)});
 return box("여행 사진",photos.length?photos.length+"장":"",status()+(photos.length?"":'<p class="small" style="margin:0 0 8px">올린 사진은 여행 멤버만 볼 수 있어요.</p>')+addBtn())
  +ks.map(function(k){return box(esc(dayName(k)),by[k].length+"장",grid(by[k]))}).join("");
}
function render(){
 var m=document.querySelector('#more [data-tab="photo"]');if(m)m.hidden=!photoOn;
 var b=$("photo");
 if(!trip||!b.classList.contains("on")){if(last){b.innerHTML="";last=""}return fill()}
 var h=photoOn?pageView():box("여행 사진","",'<p class="small" style="margin:0">구글 드라이브가 연결되면 여기에서 사진을 올리고 볼 수 있어요.</p>');
 if(h!==last){last=h;var f=document.activeElement,k=f&&b.contains(f)&&f.dataset.p;b.innerHTML=h;
  if(k)[].some.call(b.querySelectorAll("[data-p]"),function(e){if(e.dataset.p===k){e.focus({preventScroll:true});return true}})}
 fill();
}
function draw(){HOME.render();render()}

/* 작은 사진: 화면 가까이 온 것만 한 번에 4장씩 받고, 받은 것은 이 기기에 저장해 다시 받지 않는다 */
var io=window.IntersectionObserver?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){io.unobserve(e.target);want(e.target.dataset.th)}})},{rootMargin:"300px"}):null;
function fill(){
 [].forEach.call(document.querySelectorAll("img[data-th]"),function(i){
  var id=i.dataset.th;
  if(urls[id]){if(i.getAttribute("src")!==urls[id])i.src=urls[id]}
  else if(io)io.observe(i);else want(id);
 });
}
function want(id){if(urls[id]||wait.indexOf(id)>=0||bad[id]>Date.now())return;wait.push(id);next()}
function store(){return window.caches?caches.open(CN).catch(function(){return null}):Promise.resolve(null)}
var gen=0;
function next(){
 while(loading<4&&wait.length){(function(id){
  loading++;var g=gen;
  store().then(function(c){
   var key="photo-"+id;
   return (c?c.match(key):Promise.resolve(null)).then(function(r){
    return r||call("?s=th&id="+encodeURIComponent(id),{}).then(function(n){if(c&&g===gen)c.put(key,n.clone()).catch(function(){});return n});
   });
  }).then(function(r){return r.blob()}).then(function(b){if(g===gen)urls[id]=URL.createObjectURL(b)},function(){bad[id]=Date.now()+20000}).then(function(){loading--;fill2(id);next()});
 })(wait.shift())}
}
function fill2(id){if(urls[id])[].forEach.call(document.querySelectorAll('img[data-th="'+id+'"]'),function(i){i.src=urls[id]})}

/* 크게 보기 */
function open(id){
 var l=sorted(),i=l.map(function(p){return p.id}).indexOf(id),v=$("phv");if(i<0)return close();
 if(!view)back=document.activeElement;
 view=id;var p=l[i];v.hidden=false;document.body.style.overflow="hidden";
 v.innerHTML='<div class="phb"><span>'+esc(dayName(p.day)+(p.by_name?" · "+p.by_name:""))+'</span><button type="button" data-p="close">닫기</button></div><img alt="'+esc(dayName(p.day))+' 사진"><p role="status"></p><div class="phb"><button type="button" data-p="open:'+(l[i-1]?esc(l[i-1].id):"")+'"'+(l[i-1]?"":" disabled")+'>이전</button><button type="button" data-p="save">원본 받기</button>'+(p.uid===mySub()||(me&&me.is_admin)?'<button type="button" data-p="del">삭제</button>':'')+'<button type="button" data-p="open:'+(l[i+1]?esc(l[i+1].id):"")+'"'+(l[i+1]?"":" disabled")+'>다음</button></div>';
 v.querySelector("[data-p=close]").focus({preventScroll:true});
 var im=v.querySelector("img"),say=v.querySelector("p");if(urls[id])im.src=urls[id];
 if(lg[id]){im.src=lg[id];return}
 say.textContent="불러오는 중…";
 call("?s=lg&id="+encodeURIComponent(id),{}).then(function(r){return r.blob()}).then(function(b){
  var ks=Object.keys(lg);if(ks.length>8){URL.revokeObjectURL(lg[ks[0]]);delete lg[ks[0]]}
  lg[id]=URL.createObjectURL(b);if(view===id){im.src=lg[id];say.textContent=""}
 },function(e){if(view===id)say.textContent=e.message});
}
function close(){var v=$("phv");view=null;v.hidden=true;v.innerHTML="";document.body.style.overflow="";if(back&&back.isConnected)back.focus({preventScroll:true});back=null}
function save(){
 var p=photos.filter(function(x){return x.id===view})[0],say=$("phv").querySelector("p");if(!p)return;
 say.textContent="원본을 받는 중…";
 call("?s=full&id="+encodeURIComponent(p.id),{}).then(function(r){return r.blob()}).then(function(b){
  var a=document.createElement("a");a.href=URL.createObjectURL(b);a.download=p.name||"사진.jpg";document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(a.href)},60000);
  if(view===p.id)say.textContent="";
 },function(e){if(view===p.id)say.textContent=e.message});
}
function del(){
 var id=view,say=$("phv").querySelector("p");if(!id||!confirm("이 사진을 지울까요? 구글 드라이브 휴지통으로 옮겨져요."))return;
 say.textContent="지우는 중…";
 call("",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({a:"del",id:id})}).then(function(){
  photos=photos.filter(function(p){return p.id!==id});if(urls[id]){URL.revokeObjectURL(urls[id]);delete urls[id]}
  store().then(function(c){if(c)c.delete("photo-"+id)});if(view===id)close();cachePut();draw();HOME.toast("사진을 지웠어요");
 },function(e){if(view===id)say.textContent=e.message});
}
document.addEventListener("click",function(e){
 var b=e.target.closest("[data-p]");if(!b||b.disabled)return;
 var i=b.dataset.p.indexOf(":"),a=i<0?b.dataset.p:b.dataset.p.slice(0,i),v=b.dataset.p.slice(i+1);
 if(a==="add")$("phfile").click();
 else if(a==="open")open(v);
 else if(a==="close")close();
 else if(a==="save")save();
 else if(a==="del")del();
 else if(a==="retry"){up.forEach(function(x){if(x.st==="bad")x.st="wait"});pump();draw()}
 else if(a==="drop"){up=up.filter(function(x){return x.st!=="bad"&&x.st!=="ok"});draw()}
});
document.addEventListener("keydown",function(e){
 if(!view)return;
 if(e.key==="Escape")return close();
 var b=$("phv").querySelectorAll('[data-p^="open:"]');
 if(e.key==="ArrowLeft"&&!b[0].disabled)b[0].click();else if(e.key==="ArrowRight"&&!b[1].disabled)b[1].click();
 else if(e.key==="Tab"){var f=$("phv").querySelectorAll("button:not([disabled])"),x=e.shiftKey?f[0]:f[f.length-1];if(document.activeElement===x){e.preventDefault();(e.shiftKey?f[f.length-1]:f[0]).focus()}}
});
var tx=null,box0=document.getElementById("phv");
box0.addEventListener("touchstart",function(e){tx=e.touches.length===1?e.touches[0].clientX:null},{passive:true});
box0.addEventListener("touchend",function(e){if(tx===null)return;var d=e.changedTouches[0].clientX-tx,b=$("phv").querySelectorAll('[data-p^="open:"]')[d>0?0:1];tx=null;if(Math.abs(d)>60&&b&&!b.disabled)b.click()});
document.getElementById("phfile").addEventListener("change",function(){if(trip)add(this.files);this.value=""});
window.addEventListener("beforeunload",function(e){if(up.some(function(x){return x.st==="wait"||x.st==="go"})){e.preventDefault();e.returnValue=""}});

return{render:render,exif:exif,
 card:function(day){
  if(!photoOn)return "";
  var l=sorted();if(day)l=l.filter(function(p){return p.day===day});
  return box(day?"오늘 사진":"여행 사진",l.length?l.length+"장":"",status()+(l.length?grid(l.slice(-6)):"")+addBtn()+(photos.length?'<button type="button" class="ebtn hgo" data-h="tab:photo">사진 모두 보기</button>':""));
 },
 load:function(d){photos=d&&d.photos||[];photoOn=lget("fk_photo_on",0)===1},
 pull:function(){
  if(!trip)return Promise.resolve();
  var id=trip.id;
  return Promise.all([api("rpc/fk_drive_ready",{method:"POST",body:"{}"}),api("fk_photo?select=*&"+tq())]).then(function(r){
   if(!trip||trip.id!==id)return;
   photoOn=r[0]===true;photos=r[1]||[];lset("fk_photo_on",photoOn?1:0);draw();
  }).catch(function(e){if(e&&(e.auth||e.net))throw e});
 },
 reset:function(){gen++;up=[];wait=[];photos=[];photoOn=false;bad={};[urls,lg].forEach(function(m){Object.keys(m).forEach(function(k){URL.revokeObjectURL(m[k]);delete m[k]})});if(view)close();last=""}};
})();
