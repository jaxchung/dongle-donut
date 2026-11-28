(function(){
  /* ---------- donut illustration ---------- */
  var SPR=["#FF9EBB","#8FDCC0","#FFD97A","#9CC8FF","#FFB98A","#FFFFFF","#C9B2F2"];
  var uid=0;
  function rng(seed){return function(){seed=(seed*9301+49297)%233280;return seed/233280}}
  function donut(o){
    o=o||{};var id="d"+(uid++);var r=rng(o.seed||7);
    var glaze=o.glaze||"#FF8FB5",dough=o.dough||"#E9AE62",spr="";
    var n=o.sprinkles===0?0:(o.sprinkles||26);
    var cols=o.colors||SPR;
    for(var i=0;i<n;i++){
      var a=r()*Math.PI*2,d=22+r()*17,x=50+Math.cos(a)*d,y=50+Math.sin(a)*d,rot=Math.floor(r()*180);
      spr+='<rect x="'+(x-3.5).toFixed(1)+'" y="'+(y-1.1).toFixed(1)+'" width="7" height="2.2" rx="1.1" fill="'+cols[i%cols.length]+'" transform="rotate('+rot+' '+x.toFixed(1)+' '+y.toFixed(1)+')"/>';
    }
    var dust="";
    if(o.dust){for(var j=0;j<70;j++){var a2=r()*Math.PI*2,d2=15+r()*29;dust+='<circle cx="'+(50+Math.cos(a2)*d2).toFixed(1)+'" cy="'+(50+Math.sin(a2)*d2).toFixed(1)+'" r="'+(0.6+r()*0.9).toFixed(1)+'" fill="'+o.dust+'"/>';}}
    var drizzle=o.drizzle?'<path d="M22 42 Q34 30 46 44 T70 40 T82 52" fill="none" stroke="'+o.drizzle+'" stroke-width="3" stroke-linecap="round"/>':"";
    var g=o.glaze===null?"":'<path d="M50 12 C66 11 80 20 86 34 C90 40 86 44 88 50 C91 60 84 66 80 74 C72 86 58 89 46 88 C36 88 28 84 22 76 C16 70 12 62 13 52 C12 44 16 40 15 34 C20 20 34 12 50 12Z" fill="'+glaze+'"/>';
    return '<svg viewBox="0 0 100 100" aria-hidden="true"><defs><mask id="'+id+'"><rect width="100" height="100" fill="#fff"/><circle cx="50" cy="50" r="13" fill="#000"/></mask></defs><g mask="url(#'+id+')"><circle cx="50" cy="51.5" r="45" fill="'+dough+'" opacity=".55"/><circle cx="50" cy="50" r="45" fill="'+dough+'"/>'+g+drizzle+spr+dust+'<circle cx="50" cy="50" r="15.5" fill="none" stroke="rgba(0,0,0,.08)" stroke-width="3"/></g></svg>';
  }

  /* ---------- data ---------- */
  var MENU=[
    {cat:"glaze",name:"오리지널 글레이즈",desc:"얇게 입힌 바닐라 글레이즈. 가장 처음 만든 도넛이에요.",price:2500,sweet:2,al:["밀","우유","계란"],art:{glaze:"#FFF3DA",sprinkles:0,seed:3}},
    {cat:"glaze",name:"딸기 스프링클",desc:"생딸기로 색을 낸 핑크 글레이즈에 무지개 스프링클.",price:3200,sweet:3,al:["밀","우유","계란"],img:"img/3.png",tag:"best"},
    {cat:"glaze",name:"레몬 슈가",desc:"새콤한 레몬 글레이즈에 레몬 제스트를 솔솔.",price:3000,sweet:2,al:["밀","우유","계란"],art:{glaze:"#FFE36E",sprinkles:10,colors:["#FFFFFF","#FFF7B0"],seed:11}},
    {cat:"choco",name:"초코 무지개",desc:"진한 초콜릿 글레이즈에 알록달록 스프링클 듬뿍.",price:3300,sweet:3,al:["밀","우유","계란"],img:"img/1.png",tag:"best"},
    {cat:"choco",name:"더블 초코",desc:"초코 반죽에 초코 글레이즈, 화이트 초코 드리즐까지.",price:3500,sweet:3,al:["밀","우유","계란"],art:{glaze:"#5A3825",dough:"#8A5A3C",sprinkles:0,drizzle:"#FFF3DA",seed:5}},
    {cat:"choco",name:"초코 헤이즐넛",desc:"고소한 헤이즐넛 크런치를 올린 밀크 초코.",price:3600,sweet:2,al:["밀","우유","계란","견과"],art:{glaze:"#7B4A2E",sprinkles:22,colors:["#D9A066","#C08850","#F0C89A"],seed:21}},
    {cat:"filled",name:"바닐라 커스터드",desc:"슈가 파우더를 뿌린 빵 속에 바닐라빈 커스터드가 가득.",price:3800,sweet:2,al:["밀","우유","계란"],art:{glaze:null,dust:"#FFFFFF",seed:9},tag:"new"},
    {cat:"filled",name:"라즈베리 잼",desc:"새콤달콤한 라즈베리 잼을 넣은 동그란 필링 도넛.",price:3600,sweet:2,al:["밀","우유","계란"],art:{glaze:"#FF8FB5",sprinkles:0,drizzle:"#D2275B",seed:13}},
    {cat:"sugar",name:"시나몬 슈가",desc:"갓 튀긴 도넛에 시나몬 설탕을 듬뿍 굴렸어요.",price:2800,sweet:1,al:["밀","우유","계란"],img:"img/5.png"},
    {cat:"sugar",name:"키즈 미니 도넛",desc:"한 입 크기 도넛 4개. 설탕을 반만 넣어 덜 달아요.",price:3000,sweet:1,al:["밀","우유","계란"],art:{glaze:null,dust:"#FFF3DA",seed:17}},
    {cat:"season",name:"눈송이 도넛",desc:"화이트 초콜릿에 코코넛 눈을 소복이. 12월 한정.",price:3800,sweet:3,al:["밀","우유","계란"],art:{glaze:"#FFFFFF",sprinkles:0,dust:"#E8EEF5",seed:29},tag:"limited"},
    {cat:"season",name:"꽃밭 모둠 박스",desc:"그날 가장 예쁜 도넛 6개를 골라 담은 시즌 박스.",price:18000,sweet:2,al:["밀","우유","계란"],img:"img/4.png",tag:"limited"},
    {cat:"drink",name:"딸기 우유",desc:"생딸기를 갈아 넣은 분홍 우유.",price:4500,sweet:2,al:["우유"],art:{glaze:"#FFC2D6",dough:"#FFDCE7",sprinkles:0,seed:2}},
    {cat:"drink",name:"핫초코",desc:"진한 초콜릿에 마시멜로를 띄웠어요.",price:4800,sweet:3,al:["우유"],art:{glaze:"#6B412A",dough:"#8A5A3C",sprinkles:8,colors:["#FFFFFF"],seed:8}},
    {cat:"drink",name:"아메리카노",desc:"도넛과 잘 어울리는 고소한 블렌드.",price:3500,sweet:1,al:[],art:{glaze:"#3B2417",dough:"#5A3825",sprinkles:0,seed:4}}
  ];
  var CATS=[["all","전체"],["glaze","글레이즈"],["choco","초코"],["filled","필링"],["sugar","시나몬·슈가"],["season","시즌 한정"],["drink","음료"]];
  var TAGS={best:["tag","BEST"],new:["tag new","NEW"],limited:["tag limited","한정"]};
  function won(n){return n.toLocaleString("ko-KR")+"원"}
  function pic(m){return m.img?'<img src="'+m.img+'" alt="'+m.name+'" loading="lazy">':donut(m.art)}
  function tag(m){return m.tag?'<span class="'+TAGS[m.tag][0]+'">'+TAGS[m.tag][1]+'</span>':""}

  /* best cards on home */
  var best=["초코 무지개","딸기 스프링클","바닐라 커스터드","시나몬 슈가"].map(function(n){return MENU.filter(function(m){return m.name===n})[0]});
  document.getElementById("bestCards").innerHTML=best.map(function(m){
    return '<article class="card">'+tag(m)+'<div class="pic">'+pic(m)+'</div><div class="body"><h3>'+m.name+'</h3><p class="desc">'+m.desc+'</p><span class="price">'+won(m.price)+'</span></div></article>';
  }).join("");

  /* menu page */
  var tabsEl=document.getElementById("menuTabs"),listEl=document.getElementById("menuList");
  tabsEl.innerHTML=CATS.map(function(c,i){return '<button role="tab" id="tab-'+c[0]+'" aria-selected="'+(i===0)+'" data-cat="'+c[0]+'">'+c[1]+'</button>'}).join("");
  function renderMenu(cat){
    listEl.setAttribute("aria-labelledby","tab-"+cat);
    listEl.innerHTML=MENU.filter(function(m){return cat==="all"||m.cat===cat}).map(function(m){
      var dots="";for(var i=0;i<3;i++)dots+=i<m.sweet?"●":"○";
      return '<article class="card">'+tag(m)+'<div class="pic">'+pic(m)+'</div><div class="body"><h3>'+m.name+'</h3><p class="desc">'+m.desc+'</p><span class="price">'+won(m.price)+'</span><div class="meta-row"><span class="sweet">달달 지수 <b>'+dots+'</b></span><span class="allergens">'+m.al.map(function(a){return "<span>"+a+"</span>"}).join("")+'</span></div></div></article>';
    }).join("");
  }
  tabsEl.addEventListener("click",function(e){
    var b=e.target.closest("button");if(!b)return;
    [].forEach.call(tabsEl.children,function(x){x.setAttribute("aria-selected",x===b)});
    renderMenu(b.dataset.cat);
  });
  renderMenu("all");

  var SETS=[
    {name:"반 더즌",count:6,price:17000,desc:"원하는 도넛 6개. 둘이서 나눠 먹기 좋아요."},
    {name:"더즌",count:12,price:32000,desc:"원하는 도넛 12개. 사무실 간식, 모임 선물로 인기예요."},
    {name:"키즈 세트",count:4,price:8000,desc:"덜 단 미니 도넛 4개와 딸기 우유 1잔."}
  ];
  var glz=["#FF8FB5","#5A3825","#FFE36E","#FFF3DA","#8FD9C4","#9CCBFF"];
  document.getElementById("setList").innerHTML=SETS.map(function(s,k){
    var minis="";for(var i=0;i<Math.min(s.count,6);i++)minis+=donut({glaze:glz[(i+k)%glz.length],sprinkles:8,seed:i+k*7+1});
    return '<div class="set"><div class="mini-donuts">'+minis+'</div><h3>'+s.name+' · '+s.count+'개</h3><p>'+s.desc+'</p><span class="price">'+won(s.price)+'</span></div>';
  }).join("");

  /* gallery illustrations */
  var mas=document.getElementById("masonry");
  [{glaze:"#9CCBFF",seed:41,c:"하늘색 소다 글레이즈 (12월 신메뉴 시안)"},{glaze:"#8FD9C4",seed:44,c:"민트 초코 글레이즈 (봄 시즌 준비 중)"}].forEach(function(x){
    var f=document.createElement("figure");
    f.innerHTML='<div class="ill" style="background:var(--cream)">'+donut({glaze:x.glaze,seed:x.seed})+'</div><figcaption>'+x.c+'</figcaption>';
    mas.appendChild(f);
  });

  /* ---------- quiz ---------- */
  var QS=[
    {q:"오늘 하루, 어떤 기분이에요?",a:[["신나요! 뭐든 할 수 있을 것 같아요","fun"],["조금 지쳤어요. 위로가 필요해요","cozy"],["평온해요. 딱 기분 좋은 정도","calm"]]},
    {q:"좋아하는 맛을 골라주세요",a:[["진하고 꾸덕한 초콜릿","fun"],["새콤달콤한 과일","calm"],["따뜻하고 고소한 향","cozy"]]},
    {q:"도넛은 누구랑 먹을 거예요?",a:[["친구들이랑 사진 찍고 먹을래요","fun"],["가족이랑 나눠 먹을래요","calm"],["혼자 조용히, 나를 위해","cozy"]]}
  ];
  var RES={
    fun:{name:"초코 무지개",why:"오늘 같은 날엔 알록달록 스프링클이 정답이에요. 사진도 잘 나오고 기분은 두 배!",art:{glaze:"#5A3825",seed:31}},
    cozy:{name:"시나몬 슈가",why:"따뜻한 시나몬 향이 지친 하루를 포근하게 감싸줄 거예요. 커피 한 잔과 함께 드세요.",art:{glaze:null,dust:"#C98B4A",seed:33}},
    calm:{name:"딸기 스프링클",why:"새콤달콤한 딸기 글레이즈처럼 오늘 하루도 산뜻하게 마무리해요.",art:{glaze:"#FF8FB5",seed:35}}
  };
  var box=document.getElementById("quizBox"),step=0,score={fun:0,cozy:0,calm:0};
  function bar(){var s="";for(var i=0;i<QS.length;i++)s+='<span class="'+(i<=step?"on":"")+'"></span>';return '<div class="quiz-progress" aria-hidden="true">'+s+'</div>'}
  function renderQuiz(){
    if(step<QS.length){
      var q=QS[step];
      box.innerHTML=bar()+'<p class="quiz-q">Q'+(step+1)+'. '+q.q+'</p><div class="quiz-opts">'+q.a.map(function(a){return '<button type="button" data-k="'+a[1]+'">'+a[0]+'</button>'}).join("")+'</div>';
    }else{
      var top=Object.keys(score).sort(function(a,b){return score[b]-score[a]})[0],r=RES[top];
      box.innerHTML='<div class="quiz-result">'+donut(r.art)+'<div><p style="font-weight:700;color:var(--ink-soft)">오늘 나의 도넛은</p><h3>'+r.name+'</h3></div></div><p style="color:var(--ink-soft)">'+r.why+'</p><div style="display:flex;flex-wrap:wrap;gap:14px;align-items:center"><a class="btn" href="#menu">메뉴에서 보기</a><button type="button" class="link-btn" id="quizAgain">다시 해보기</button></div>';
    }
  }
  box.addEventListener("click",function(e){
    if(e.target.id==="quizAgain"){step=0;score={fun:0,cozy:0,calm:0};renderQuiz();return}
    var b=e.target.closest("button[data-k]");if(!b)return;
    score[b.dataset.k]++;step++;renderQuiz();
  });
  renderQuiz();

  /* ---------- map illustration ---------- */
  var mapSVG='<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-label="매장 주변 약도"><rect width="400" height="300" fill="#D3F6EA"/>'+
    '<rect x="0" y="128" width="400" height="34" fill="#FFFFFF"/><rect x="232" y="0" width="30" height="300" fill="#FFFFFF"/>'+
    '<path d="M0 145 H400 M247 0 V300" stroke="#F1DCC6" stroke-width="2" stroke-dasharray="10 8"/>'+
    '<rect x="24" y="28" width="90" height="70" rx="14" fill="#FFF1BF"/><rect x="130" y="22" width="78" height="80" rx="14" fill="#DCEEFF"/>'+
    '<rect x="282" y="26" width="96" height="76" rx="14" fill="#FFF1BF"/><rect x="24" y="186" width="120" height="80" rx="14" fill="#DCEEFF"/>'+
    '<rect x="282" y="190" width="96" height="76" rx="14" fill="#FFDCE7"/><circle cx="185" cy="225" r="34" fill="#A8E8D2"/><circle cx="168" cy="214" r="12" fill="#3CCFA6"/><circle cx="198" cy="236" r="10" fill="#3CCFA6"/>'+
    '<g transform="translate(300 108)"><path d="M30 64 C30 64 0 36 0 22 A30 30 0 0 1 60 22 C60 36 30 64 30 64Z" fill="#F28DAE"/><circle cx="30" cy="22" r="14" fill="#FFFFFF"/><circle cx="30" cy="22" r="5" fill="#F28DAE"/></g>'+
    '<rect x="270" y="72" width="120" height="28" rx="14" fill="#FFAFC8"/><text x="330" y="91" text-anchor="middle" font-family="Jua, sans-serif" font-size="15" fill="#6A4A3F">동글 동글 도넛</text>'+
    '<g transform="translate(36 112)"><rect width="74" height="28" rx="14" fill="#B4D7FF"/><text x="37" y="19" text-anchor="middle" font-family="Noto Sans KR, sans-serif" font-weight="700" font-size="12" fill="#2F5F94">동글역 2번</text></g>'+
    '<path d="M110 126 C160 110 220 110 296 150" fill="none" stroke="#F5A66B" stroke-width="3" stroke-linecap="round" stroke-dasharray="2 8"/>'+
    '<text x="186" y="112" text-anchor="middle" font-family="Noto Sans KR, sans-serif" font-weight="700" font-size="11" fill="#B8683A">도보 4분</text>'+
    '<text x="70" y="290" font-family="Noto Sans KR, sans-serif" font-size="10" fill="#86707B">약도는 예시예요</text></svg>';
  [].forEach.call(document.querySelectorAll("[data-map]"),function(m){m.innerHTML=mapSVG});

  /* ---------- hours ---------- */
  var DAYS=["일","월","화","수","목","금","토"],today=new Date().getDay(),rows="";
  [2,3,4,5,6,0,1].forEach(function(d){
    var off=d===1;
    rows+='<tr class="'+(off?"off ":"")+(d===today?"today":"")+'"><td>'+DAYS[d]+'요일'+(d===today?" (오늘)":"")+'</td><td>'+(off?"휴무":(d===0||d===6?"10:00 – 21:00":"10:00 – 20:00"))+'</td></tr>';
  });
  document.getElementById("hours").innerHTML=rows;
  (function(){
    var now=new Date(),d=now.getDay(),h=now.getHours()+now.getMinutes()/60,close=(d===0||d===6)?21:20,el=document.getElementById("openState");
    if(d===1)el.textContent="오늘은 쉬어요 · 화요일 10:00에 만나요";
    else if(h<10)el.textContent="오늘 10:00 오픈 · "+close+":00까지";
    else if(h>=close)el.textContent="오늘 영업 마감 · 내일 10:00 오픈";
    else el.textContent="지금 영업 중 · "+close+":00까지";
  })();

  /* ---------- copy helpers ---------- */
  function copyText(text,onDone,fallbackEl){
    function sel(){if(!fallbackEl)return;var r=document.createRange();r.selectNodeContents(fallbackEl);var s=getSelection();s.removeAllRanges();s.addRange(r)}
    try{navigator.clipboard.writeText(text).then(onDone,sel)}catch(e){sel()}
  }
  document.addEventListener("click",function(e){
    var b=e.target.closest("[data-copy]");if(!b)return;
    var el=document.getElementById(b.dataset.copy);
    copyText(el.textContent,function(){b.textContent="복사됨";setTimeout(function(){b.textContent="복사"},1600)},el);
  });

  /* ---------- order form ---------- */
  var form=document.getElementById("orderForm"),dateIn=document.getElementById("oDate");
  function iso(d){return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")}
  var minD=new Date();minD.setDate(minD.getDate()+3);dateIn.min=iso(minD);
  var defD=new Date();defD.setDate(defD.getDate()+7);dateIn.value=iso(defD);
  form.addEventListener("submit",function(e){
    e.preventDefault();
    var f=form.elements,ok=true;
    function check(k,bad){var er=form.querySelector('[data-err="'+k+'"]');er.hidden=!bad;if(bad)ok=false}
    check("name",!f.name.value.trim());
    check("phone",f.phone.value.replace(/\D/g,"").length<9);
    check("qty",!(+f.qty.value>=20));
    check("date",!f.date.value||f.date.value<dateIn.min);
    if(!ok)return;
    var t="[동글 동글 도넛 단체·선물 주문 문의]\n"+
      "주문자: "+f.name.value.trim()+"\n연락처: "+f.phone.value.trim()+"\n"+
      "종류: "+f.type.value+"\n수량: "+f.qty.value+"개\n받는 날: "+f.date.value+"\n받는 방법: "+f.way.value+
      (f.msg.value.trim()?"\n요청 사항: "+f.msg.value.trim():"");
    document.getElementById("orderText").textContent=t;
    document.getElementById("orderResult").hidden=false;
    document.getElementById("copiedMsg").hidden=true;
  });
  document.getElementById("copyOrder").addEventListener("click",function(){
    var pre=document.getElementById("orderText");
    copyText(pre.textContent,function(){document.getElementById("copiedMsg").hidden=false},pre);
  });

  /* ---------- router ---------- */
  var views=document.querySelectorAll("[data-view]"),navLinks=document.querySelectorAll("[data-route]");
  var nav=document.getElementById("siteNav"),tog=document.getElementById("menuToggle");
  function route(){
    var h=(location.hash||"").slice(1),name="home";
    [].forEach.call(views,function(v){if(v.dataset.view===h)name=h});
    [].forEach.call(views,function(v){var on=v.dataset.view===name;v.hidden=!on;if(on){v.classList.remove("reveal");void v.offsetWidth;v.classList.add("reveal")}});
    [].forEach.call(navLinks,function(a){if(a.dataset.route===name)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")});
    nav.classList.remove("open");tog.setAttribute("aria-expanded","false");
    window.scrollTo(0,0);
    document.title=name==="home"?"동글 동글 도넛":({menu:"메뉴",story:"우리 이야기",order:"단체·선물 주문",gallery:"갤러리·이벤트",visit:"매장 안내"})[name]+" | 동글 동글 도넛";
  }
  window.addEventListener("hashchange",route);
  tog.addEventListener("click",function(){var o=nav.classList.toggle("open");tog.setAttribute("aria-expanded",o);tog.setAttribute("aria-label",o?"메뉴 닫기":"메뉴 열기")});
  route();

  /* ---------- falling sprinkles ---------- */
  var cv=document.getElementById("sprinkleCanvas"),ctx=cv.getContext("2d");
  var reduce=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
  var parts=[],W=0,H=0,dpr=Math.min(window.devicePixelRatio||1,2);
  function size(){var r=cv.getBoundingClientRect();W=r.width;H=r.height;cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0)}
  function mk(y){return{x:Math.random()*W,y:y==null?Math.random()*H:y,v:.35+Math.random()*.7,a:Math.random()*6.28,s:(Math.random()-.5)*.04,c:SPR[Math.floor(Math.random()*5)]}}
  function draw(){
    ctx.clearRect(0,0,W,H);
    parts.forEach(function(p){
      ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.a);ctx.fillStyle=p.c;ctx.globalAlpha=.7;
      ctx.beginPath();if(ctx.roundRect)ctx.roundRect(-6,-2,12,4,2);else ctx.rect(-6,-2,12,4);ctx.fill();ctx.restore();
    });
  }
  function tick(){
    if(!document.querySelector('[data-view="home"]').hidden){
      parts.forEach(function(p){p.y+=p.v;p.a+=p.s;if(p.y>H+10){p.y=-10;p.x=Math.random()*W}});
      draw();
    }
    requestAnimationFrame(tick);
  }
  size();
  var count=Math.round(Math.min(60,W/18));for(var i=0;i<count;i++)parts.push(mk());
  draw();
  window.addEventListener("resize",function(){size();draw()});
  if(!reduce)requestAnimationFrame(tick);
})();
