{
const $=s=>document.querySelector(s), view=$('#view'), name=document.title;
const SECTIONS={
 'ai-films':['AI-Based Films','생성형 AI 영상에 모션그래픽을 더한 브랜드 필름과 추상 영상입니다.'],
 '3d-animation':['3D Animation','캐릭터로 이야기를 풀어낸 3D 애니메이션입니다.'],
 '2d-motion':['2D Motion Graphics','일러스트와 타이포그래피로 만든 2D 모션그래픽입니다.'],
 'visual-design':['Visual Design','공공디자인 제안과 광고 포스터입니다.']};
const facts=o=>`<dl>${Object.entries(o).filter(e=>e[1]).map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
const back=w=>`<a class="back" href="#${w.section}">← ${SECTIONS[w.section][0]}</a>`;
const fig=(n,c,a)=>`<figure><img src="img/${n}.jpg" alt="${a||c.replace(/<[^>]+>/g,' ')}" loading="lazy"><figcaption>${c}</figcaption></figure>`;

const section=id=>{const [t,d]=SECTIONS[id];return `<div class="sec band"><div class="w"><div class="top"><h1>${t}</h1><p>${d}</p></div>${WORKS.filter(w=>w.section===id).map(w=>`
<a class="work" href="#${w.id}" ${w.scenes?`data-frames="${w.img}"`:''}><div class="thumb"><img src="img/${w.img}.jpg" alt="${w.title} 대표 이미지"></div>
<div><small>${w.kind}${w.length?`, ${w.length}`:''}</small><h2>${w.title}</h2><em>${w.en}</em><p>${w.concept}</p><b>작품 보기</b></div></a>`).join('')}</div></div>`};

const film=w=>`<div class="film band"><div class="w">${back(w)}
${w.video?`<div class="screen"><video src="${w.video}" poster="img/${w.img}.jpg" controls playsinline preload="metadata"></video></div>`
:`<a class="screen" href="${w.behance}" target="_blank" rel="noopener"><img src="img/${w.img}.jpg" alt="${w.title} 대표 장면"><span><svg viewBox="0 0 16 18" aria-hidden="true"><path d="M0 0l16 9L0 18z" fill="currentColor"/></svg>Behance에서 영상 보기</span></a>`}
<div class="facts"><div><span>${w.kind}</span><h1>${w.title}</h1><span>${w.en}</span><p>${w.concept}</p></div>
${facts({키워드:w.keywords,분량:w.length,규격:'1920 × 1080, 29.97 fps','제작 기간':w.made,기여도:'1인 100%',툴:w.tools})}</div></div></div>
<div class="scenes band"><div class="w"><h2>스케치에서 완성 장면까지</h2><p>무드 키워드: ${w.mood}</p><ol>${w.scenes.map((s,i)=>`
<li><button data-zoom="${w.img}-f${i+1}" aria-label="${s.title} 크게 보기"><img src="img/${w.img}-f${i+1}.jpg" width="1180" height="656" alt="${s.frame}" loading="lazy"></button>
<div class="note"><img src="img/${w.img}-s${i+1}.jpg" alt="${s.title} 스케치" loading="lazy"><div><strong>${s.step}</strong><h3>${s.title}</h3><p>${s.text}</p><small>${s.frame}<br>사운드: ${s.sound}</small></div></div></li>`).join('')}</ol></div></div>`;

const poster=w=>`<div class="film band"><div class="w">${back(w)}<div class="screen"><img src="img/${w.img}.jpg" alt="${w.title} 목업"></div>
<div class="facts"><div><span>${w.kind}</span><h1>${w.title}</h1><span>${w.en}</span><p>${w.concept}</p></div>
${facts({키워드:w.keywords,'작업 기간':w.made,기여도:'100% (개인 작업)',역할:w.role,프로그램:w.tools})}</div>
<div class="posters">${w.posters.map(([n,c,x,y])=>`<figure style="flex:${x/y} 1 0"><button data-zoom="${n}" aria-label="${c} 크게 보기"><img src="img/${n}.jpg" width="${x}" height="${y}" alt="${c}" loading="lazy"></button><figcaption>${c}</figcaption></figure>`).join('')}</div>
<p style="margin-top:32px;font-size:15px;color:var(--soft)">목업 이미지는 생성형 AI를 활용하여 연출하였습니다.</p></div></div>`;

const park=w=>`<div class="park"><img src="img/park.jpg" width="1600" height="463" style="width:100%" alt="엘리베이터 외벽에 그린 E3 방향 안내 벽면 페인팅">
<div class="band"><div class="w">${back(w)}<div class="two"><div><h1>북항친수공원<br>안내사인 개선</h1><p style="margin-top:20px;font-size:19px">부산역에서 공원까지 끊김 없이 이어지는 웨이파인딩 사인 시스템 제안</p></div>
${facts({프로젝트:'부산시설공단(BISCO) 시민디자인단 공통과제',기간:'2026. 07 – 2026. 08',팀:'3인',담당:'기여도 35% (기획·디자인 공동 진행)',제안물:'픽토그램 21종, 천장형 사인 1종, 벽면 페인팅'})}</div></div></div>
<div class="band sky2"><div class="w"><h2>관할이 나뉜 동선 위에서 서체, 컬러, 픽토그램 모두 달랐습니다</h2>
<div class="row r5">${fig('now1','<b>부산역 출구</b>코레일체')}${fig('now2','<b>크루즈터미널 방면</b>LINE Seed Sans')}${fig('now3','<b>공원 종합안내판</b>KoddiUD, 부산체')}${fig('now4','<b>야간 방향 안내</b>Wanted Sans 계열')}${fig('now5','<b>공원 안내사항</b>KoddiUD 온고딕')}</div>
<div class="two" style="margin-top:48px"><div><div class="big">142만명</div><b>2025년 연간 방문객</b><p style="font-size:14px;margin-top:6px">출처: 손형주, <a href="https://www.newstong.co.kr/view3.aspx?seq=14841765" target="_blank" rel="noopener">「북항친수공원 부캉이 떠나자 방문객 뚝…예전 수준으로」</a>, 연합뉴스, 2026.11.26 (부산시설공단 집계)</p></div>
<p><b>공통 문제는 안내체계의 단절.</b> 방문객이 가장 많이 들어오는 <b>하늘광장 하행 에스컬레이터</b>를 최우선 개선 지점으로 정하고, 내려가기 전부터 도착 후 정면까지 같은 사인이 이어지도록 계획했습니다.</p></div></div></div>
<div class="band cobalt"><div class="w two"><div><h2 style="font-size:clamp(48px,8vw,104px)">친수 <span lang="zh-Hant" style="font-size:.45em">親水</span></h2><h3 style="margin-top:12px;font-size:26px">공간과 사람을 가깝게 잇다</h3></div>
<div><p>물을 보여주는 장식이 아니라, 누구나 수변 공간을 쉽고 편안하게 경험하도록 돕는 안내로 해석했습니다. 부드러운 곡선과 표정이 있는 픽토그램으로 시설을 한눈에 알아보고 기억하게 합니다.</p><p style="margin-top:14px;font-weight:700">${w.keywords}</p>
<ul class="sw"><li style="background:#0046bf;box-shadow:inset 0 0 0 1px #fff">Cobalt Blue<br>#0046BF</li><li style="background:#063667">Navy<br>#063667</li><li style="background:#a8d4ef;color:#063667">Sky Blue<br>#A8D4EF</li><li style="background:#fcc143;color:#063667">Yellow<br>#FCC143</li><li style="background:#fff;color:#063667">White<br>#FFFFFF</li></ul></div></div></div>
<div class="band"><div class="w"><h2>픽토그램 21종</h2><button data-zoom="picto" aria-label="픽토그램 크게 보기" style="display:block;width:100%;margin-top:28px;padding:0;border:0;background:none;cursor:zoom-in"><img src="img/picto.jpg" width="2200" height="1020" alt="종합안내소, 화장실, 중앙광장 등 공원 시설 픽토그램 21종" loading="lazy"></button>
<div class="row r3">${fig('sk1','<b>천장형 1 · 진입 시점</b>목적지를 먼저 확인시키는 달대형 사인과 기둥 사인')}${fig('sk2','<b>천장형 1 · 도착 시점</b>약 2,600 × 420mm, 내부 LED 조명')}${fig('sk3','<b>벽면 페인팅 · 도착 정면</b>기존 벽면 활용, 바닥 매입등으로 야간 가독성 확보')}</div></div></div>
<div class="band sky2"><div class="w"><h2>내려가기 전에 확인하고, 내려가는 동안 방향을 고른다</h2><div class="two" style="margin-top:20px"><p><b>천장형 1.</b> 에스컬레이터 진입부 천장과 기둥에 공원 이름과 방향을 함께 표시해, 이동을 시작하는 순간 목적지를 알립니다.</p><p><b>천장형 2.</b> 하단 도착 구간에서 주요 시설을 픽토그램과 화살표로 나눠 안내합니다. 반대편에는 돌아가는 길을 표시합니다.</p></div>
<div class="row r2">${fig('c1d','천장형 1 · 주간')}${fig('c1n','천장형 1 · 야간')}${fig('ad','도착 방향 · 주간')}${fig('an','도착 방향 · 야간')}${fig('bd','부산역 방향 · 주간')}${fig('bn','부산역 방향 · 야간')}</div></div></div>
<div class="band"><div class="w"><h2>처음 온 사람도 이 사인만 따라가면 된다</h2><p style="margin-top:14px">도착하면 정면에 보이는 엘리베이터 1호기 외벽에 큰 화살표와 다섯 목적지를 배치해, 넓은 바닥분수 앞에서 헤매지 않게 했습니다.</p>
<ol class="route"><li><b>부산역 → 연결통로</b>천장형 1에서 공원 방향을 확신</li><li><b>하늘광장</b>천장형 2에서 목적지를 구별</li><li><b>에스컬레이터 하행 후</b>벽면 페인팅을 멀리서 먼저 인지</li><li><b>진입로, 바닥분수</b>지주형 안내판에서 방향을 다시 확인</li></ol>
<div class="row r3">${fig('down','하늘광장 하행')}${fig('wall','벽면 페인팅 · 야간')}${fig('pole','바닥분수 진입로')}</div>
<p style="margin-top:28px"><b>확장 계획.</b> 방향 안내와 디자인 통일을 즉시 실행하고, 실시간 현위치와 디지털 안내는 순차 도입합니다. 동선이 항만공사, 코레일 등 여러 관할에 걸쳐 있어 기관 간 협조가 필요합니다.</p></div></div>
<div class="band cobalt"><div class="w"><h2>비어 있던 첫 시야에 방향을 채웠다</h2>
${[['b1','a1','에스컬레이터 하단','내려와도 안내가 없던 자리에 네 곳의 방향을 한 번에 표시했습니다.'],['b2','bd','부산역 방향','공원에서 돌아갈 때도 입구에서 역, 주차장, 화장실을 확인합니다.'],['b3','a3','엘리베이터 외벽','비어 있던 흰 벽을 멀리서도 보이는 대형 안내로 활용했습니다.']].map(([b,a,t,p])=>`<div style="margin-top:44px"><h3>${t}</h3><p>${p}</p><div class="row r2" style="margin-top:16px">${fig(b,'개선 전',t+' 개선 전')}${fig(a,'개선 후 · 목업',t+' 개선 후 목업')}</div></div>`).join('')}</div></div></div>`;

const work=w=>{const i=WORKS.indexOf(w),n=WORKS.length,p=WORKS[(i+n-1)%n],q=WORKS[(i+1)%n];
 return (w.scenes?film:w.posters?poster:park)(w)+`<div class="turn"><a href="#${p.id}"><small>이전 작품</small>${p.title}</a><a href="#${q.id}"><small>다음 작품</small>${q.title}</a></div>`};

const seen={};let here;
const go=()=>{
 const h=location.hash.slice(1), w=WORKS.find(x=>x.id===h), s=SECTIONS[h]?h:w?.section;
 const page=s?h:h==='contact'?h:'home';
 if(here!==undefined&&here!==page) seen[here]=lastY;
 const changed=here!==page; here=page;
 $('#home-view').hidden=page!=='home';$('#contact-view').hidden=page!=='contact';view.hidden=!s;
 if(changed) view.innerHTML=w?work(w):s?section(s):'';
 document.title=(w?w.title+' - ':s?SECTIONS[s][0]+' - ':page==='contact'?'Contact - ':'')+name;
 document.querySelectorAll('header nav a').forEach(a=>{const on=a.hash.slice(1)===(s||page);on?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current');
  if(on){const r=a.parentNode;r.scrollLeft=a.offsetLeft-r.offsetLeft-(r.clientWidth-a.clientWidth)/2}});
 if(h==='about') $('#about').scrollIntoView(); else if(changed||h==='home') scrollTo(0,SECTIONS[h]&&fromWork?seen[h]||0:0);
 fromWork=!!w;
};
let lastY=0,fromWork=false;
/* 스크롤하거나 밝은 페이지에서는 메뉴 버튼을 흰색으로 채웁니다 */
const solid=()=>$('header').classList.toggle('solid',scrollY>24||here==='bukhang-park');
addEventListener('scroll',()=>{lastY=scrollY;solid()},{passive:true});
addEventListener('hashchange',()=>{go();solid()});go();solid();

/* 썸네일에 마우스를 올리면 장면이 차례로 넘어갑니다 */
const still=matchMedia('(prefers-reduced-motion:reduce)');let timer;
const stop=()=>{clearInterval(timer);timer=0};
view.addEventListener('pointerover',e=>{const a=e.target.closest('[data-frames]');if(!a||e.pointerType!=='mouse'||still.matches||a.contains(e.relatedTarget))return;
 stop();const im=a.querySelector('.thumb img'),k=a.dataset.frames;let i=0;
 for(let n=1;n<8;n++)new Image().src=`img/${k}-f${n}.jpg`;
 timer=setInterval(()=>{im.src=`img/${k}-f${i++%7+1}.jpg`},650);
 a.addEventListener('pointerleave',()=>{stop();im.src=`img/${k}.jpg`},{once:true})});

const z=$('#zoom');
addEventListener('click',async e=>{
 const b=e.target.closest('[data-zoom]');if(b){z.firstElementChild.src=`img/${b.dataset.zoom}.jpg`;z.firstElementChild.alt=b.querySelector('img').alt;z.showModal();return}
 if(e.target.closest('#zoom'))z.close();
 const c=e.target.closest('[data-copy]');if(c){try{await navigator.clipboard.writeText(c.dataset.copy);c.textContent='복사됨'}catch{c.textContent='복사 실패'}setTimeout(()=>c.textContent='복사',1600)}
});
}
