var TC=(function(){
var SB_URL="https://fzbmzennyfttttnfwzuv.supabase.co";
var SB_KEY="sb_publishable_5HzB2N1DflTxUl2Al5GmvA_w22FnvHu";
var SK="fk_sess";
var DOW=["일","월","화","수","목","금","토"];
var COUNTRY={
 jp:{code:"jp",name:"일본",tz:"Asia/Tokyo",lang:"ja",voice:"ja-JP",phraseTab:"⛩️ 일본어",langName:"일본어",osmLang:"ko,ja",cc:"jp"},
 kr:{code:"kr",name:"국내",tz:"Asia/Seoul",lang:"ko",voice:"ko-KR",phraseTab:"",langName:"한국어",osmLang:"ko",cc:"kr"},
 th:{code:"th",name:"태국",tz:"Asia/Bangkok",lang:"th",voice:"th-TH",phraseTab:"🛕 태국어",langName:"태국어",osmLang:"ko,th",cc:"th"},
 vn:{code:"vn",name:"베트남",tz:"Asia/Ho_Chi_Minh",lang:"vi",voice:"vi-VN",phraseTab:"🍜 베트남어",langName:"베트남어",osmLang:"ko,vi",cc:"vn"}
};
var COUNTRY_ORDER=["jp","kr","th","vn"];
function country(h){
 var c=h&&h.country;
 return COUNTRY[c]||COUNTRY.jp;
}

function normalizeSchedule(s){
 var o={};Object.keys(s).forEach(function(k){if(["PINS","SUBMAP","ALT","MOVES"].indexOf(k)<0)o[k]=s[k]});
 o.DAYS=(s.DAYS||[]).map(function(d,di){
  var nd={};Object.keys(d).forEach(function(k){nd[k]=d[k]});
  nd.items=(d.items||[]).map(function(it,j){
   if(!Array.isArray(it)){var c={};Object.keys(it).forEach(function(k){c[k]=it[k]});if(!c.id)c.id="n"+di+"-"+j+"-"+Math.random().toString(36).slice(2,6);if(!c.lk)c.lk="L"+c.id;if(!c.tags)c.tags=[];return c}
   var g=function(m){var x=s[m]&&s[m][di];return x&&(x[j]!==undefined?x[j]:x[String(j)])};
   var n={id:"d"+d.n+"-"+j,lk:"i"+di+"-"+j,t:it[0],title:it[1],desc:it[2]||"",tags:it[3]||[]};
   if(it[4]&&it[4].length)n.link=it[4];
   if(it[5]&&it[5].length)n.cafes=it[5];
   if(g("PINS"))n.pin=g("PINS");
   if(g("SUBMAP"))n.sub=g("SUBMAP");
   if(g("ALT"))n.alt=g("ALT");
   if(g("MOVES"))n.move=g("MOVES");
   return n;
  });
  return nd;
 });
 o.PL=o.PL||{};o.ROUTES=o.ROUTES||[];o.FOODK=o.FOODK||{};o.COORDS=o.COORDS||{};
 o.v=2;
 return o;
}

function getSess(){try{return JSON.parse(localStorage.getItem(SK)||"null")}catch(e){return null}}
function setSess(s){try{if(s)localStorage.setItem(SK,JSON.stringify(s));else localStorage.removeItem(SK)}catch(e){}}
function mkErr(msg,p){var e=new Error(msg);Object.keys(p||{}).forEach(function(k){e[k]=p[k]});return e}
function toSess(d,email){return{access_token:d.access_token,refresh_token:d.refresh_token,expires_at:Math.floor(Date.now()/1000)+(d.expires_in||3600),email:String(d.user&&d.user.email||email||"").toLowerCase()}}
function authPost(grant,body){
 return fetch(SB_URL+"/auth/v1/token?grant_type="+grant,{method:"POST",headers:{apikey:SB_KEY,"Content-Type":"application/json"},body:JSON.stringify(body)})
  .catch(function(){throw mkErr("인터넷 연결을 확인하세요",{net:true})});
}
function login(email,pw){
 return authPost("password",{email:email,password:pw}).then(function(r){
  return r.json().then(function(d){
   if(!r.ok)throw mkErr(d.error_description||d.msg||"이메일 또는 비밀번호를 확인하세요",{auth:true,status:r.status});
   var s=toSess(d,email);setSess(s);return s;
  });
 });
}
var refreshing=null;
function refresh(){
 if(refreshing)return refreshing;
 var s=getSess();
 if(!s||!s.refresh_token)return Promise.reject(mkErr("로그인이 필요해요",{auth:true}));
 refreshing=authPost("refresh_token",{refresh_token:s.refresh_token}).then(function(r){
  if(!r.ok)throw mkErr("세션이 만료됐어요",{auth:true,status:r.status});
  return r.json().then(function(d){var n=toSess(d,s.email);setSess(n);return n});
 }).then(function(n){refreshing=null;return n},function(e){refreshing=null;throw e});
 return refreshing;
}
function token(force){
 var s=getSess();
 if(!s)return Promise.reject(mkErr("로그인이 필요해요",{auth:true}));
 if(!force&&s.expires_at&&Date.now()/1000<s.expires_at-60)return Promise.resolve(s.access_token);
 return refresh().then(function(n){return n.access_token});
}
function logout(){
 setSess(null);
 ["fk_cache","fk_secret","fk_me","fk_trip","fk_admin_sess"].forEach(function(k){try{localStorage.removeItem(k)}catch(e){}});
 try{Object.keys(localStorage).forEach(function(k){if(k.indexOf("fk_day")===0)localStorage.removeItem(k)})}catch(e){}
}
function api(path,opt,retried){
 opt=opt||{};
 return token(!!retried).then(function(tok){
  var o={method:opt.method||"GET",body:opt.body,headers:Object.assign({apikey:SB_KEY,"Content-Type":"application/json",Authorization:"Bearer "+tok},opt.headers||{})};
  return fetch(SB_URL+"/rest/v1/"+path,o).catch(function(){throw mkErr("인터넷 연결을 확인하세요",{net:true})});
 }).then(function(r){
  if(r.status===401&&!retried)return api(path,opt,true);
  if(!r.ok)return r.text().then(function(t){throw mkErr("HTTP "+r.status+(t?": "+t:""),{status:r.status,auth:r.status===401})});
  if(r.status===204)return null;
  return r.text().then(function(t){return t?JSON.parse(t):null});
 });
}
function fn(name,body){
 return token().then(function(tok){
  return fetch(SB_URL+"/functions/v1/"+name,{method:"POST",headers:{apikey:SB_KEY,"Content-Type":"application/json",Authorization:"Bearer "+tok},body:JSON.stringify(body)});
 });
}

function pad(n){return (n<10?"0":"")+n}
function ymdParts(s){var m=/^(\d{4})-(\d{2})-(\d{2})/.exec(s||"");return m?{y:+m[1],m:+m[2],d:+m[3]}:null}
function addDays(ymd,n){var p=ymdParts(ymd);if(!p)return "";var t=new Date(Date.UTC(p.y,p.m-1,p.d+n));return t.getUTCFullYear()+"-"+pad(t.getUTCMonth()+1)+"-"+pad(t.getUTCDate())}
function dayDiff(a,b){var x=ymdParts(a),y=ymdParts(b);if(!x||!y)return NaN;return Math.round((Date.UTC(y.y,y.m-1,y.d)-Date.UTC(x.y,x.m-1,x.d))/86400000)}
function dow(ymd){var p=ymdParts(ymd);return p?DOW[new Date(Date.UTC(p.y,p.m-1,p.d)).getUTCDay()]:""}
function mdLabel(ymd){var p=ymdParts(ymd);return p?p.m+"/"+p.d+" ("+dow(ymd)+")":""}
function fmtRange(a,b){var p=ymdParts(a),q=ymdParts(b);if(!p)return "";var s=p.y+"."+pad(p.m)+"."+pad(p.d)+"("+dow(a)+")";if(q)s+=" ~ "+(q.y!==p.y?q.y+".":"")+pad(q.m)+"."+pad(q.d)+"("+dow(b)+")";return s}
function nowIn(tz){
 var p={};
 new Intl.DateTimeFormat("en-GB",{timeZone:tz||"Asia/Seoul",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(new Date()).forEach(function(x){p[x.type]=x.value});
 return{ymd:p.year+"-"+p.month+"-"+p.day,min:(+p.hour)*60+(+p.minute)};
}
function nightsDays(a,b){var n=dayDiff(a,b);if(isNaN(n)||n<0)return "";return n===0?"당일":n+"박 "+(n+1)+"일"}
function dayLabel(start,i){return mdLabel(addDays(start,i))}
var KNUM={"한":1,"두":2,"세":3,"네":4,"다섯":5,"여섯":6,"일곱":7,"여덟":8,"아홉":9,"열":10};
function migrateHeader(h){
 var o={};Object.keys(h||{}).forEach(function(k){o[k]=h[k]});
 if(o.badge_city===undefined&&typeof o.badge==="string")o.badge_city=o.badge.replace(/\s*(\d+박\s*\d+일|당일)\s*$/,"").trim();
 if(o.people===undefined&&typeof o.who==="string"){var m=/(\d+)\s*(명|사람)/.exec(o.who)||/(한|두|세|네|다섯|여섯|일곱|여덟|아홉|열)\s*(명|사람)/.exec(o.who);if(m)o.people=KNUM[m[1]]||+m[1]}
 delete o.badge;delete o.who;
 return o;
}
function headerView(h,t){
 var x=migrateHeader(h),s=t&&t.start_date,e=t&&t.end_date,p=+x.people||0;
 return{badge:[x.badge_city||"",s&&e?nightsDays(s,e):""].filter(Boolean).join(" "),who:(s?fmtRange(s,e):"")+(p?(s?" · ":"")+p+"명":"")};
}
function tripDays(t){var n=dayDiff(t.start_date,t.end_date);return isNaN(n)?0:n+1}
function pickTrip(trips,today){
 if(!trips.length)return null;
 var cur=trips.filter(function(t){return t.start_date&&t.end_date&&t.start_date<=today&&today<=t.end_date});
 if(cur.length)return cur[0];
 return trips.slice().sort(function(a,b){return String(b.start_date||"").localeCompare(String(a.start_date||""))})[0];
}
function emptyDay(i,start){return{n:i+1,wx:"",sub:"",date:mdLabel(addDays(start,i)),title:"",items:[]}}
function emptySchedule(start,count){
 var d=[],r=[];for(var i=0;i<count;i++){d.push(emptyDay(i,start));r.push({m:"walking",s:[]})}
 return{DAYS:d,PL:{},ROUTES:r,FOODK:{},COORDS:{},v:2};
}
return{SB_URL:SB_URL,SB_KEY:SB_KEY,COUNTRY:COUNTRY,COUNTRY_ORDER:COUNTRY_ORDER,country:country,normalizeSchedule:normalizeSchedule,getSess:getSess,login:login,logout:logout,token:token,api:api,fn:fn,
 addDays:addDays,dayDiff:dayDiff,dow:dow,mdLabel:mdLabel,fmtRange:fmtRange,nowIn:nowIn,tripDays:tripDays,pickTrip:pickTrip,emptyDay:emptyDay,emptySchedule:emptySchedule,nightsDays:nightsDays,dayLabel:dayLabel,migrateHeader:migrateHeader,headerView:headerView};
})();
if(typeof module!=="undefined")module.exports=TC;
