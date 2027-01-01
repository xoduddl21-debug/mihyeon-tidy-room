// 인터넷 없이 하기와 업데이트: 파일을 저장하고, 설정 화면에 상태와 버전을 알려 준다
(()=>{const S=navigator.serviceWorker,O=window.offline={ver:window.VERSION,text:'인터넷 없이 하기: 이 브라우저에서는 지원하지 않습니다.',fresh:false,label:'업데이트 확인'};
const tell=say=>dispatchEvent(new CustomEvent('game-offline',{detail:say})),set=(t,say)=>{O.text='인터넷 없이 하기: '+t;tell(say)};
if(!S){O.act=()=>location.reload();return}
const had=S.controller,FAIL='저장하지 못했습니다. 인터넷에 연결한 뒤 게임을 다시 열어 주세요.';let reg,turn=false,busy=false;set(had?'준비 완료':'게임 파일을 저장할 준비를 하고 있습니다.');
const label=(t,say)=>{O.label=t;tell(say)},found=say=>{busy=false;const n=!O.fresh;O.fresh=true;label('새 버전으로 업데이트',n||say?'새 버전이 있습니다. 설정에서 업데이트를 눌러 주세요.':'')};
const turnOver=()=>{if(!reg?.waiting)return false;turn=true;label('업데이트하는 중...');reg.waiting.postMessage('go');return true};
S.addEventListener('message',e=>{const m=e.data;if(m.t=='load'&&!had&&!reg?.active)set(`저장하는 중 ${Math.round(m.n/m.all*100)}%`);if(m.t=='ready'){set('준비 완료',had||turn?'':'이제 인터넷 없이도 게임을 할 수 있습니다.');navigator.storage?.persist?.().catch(()=>{})}});
S.addEventListener('controllerchange',()=>{if(turn)location.reload()});
// 받는 중인 새 버전이 다 저장되면 단추를 바꾼다
const follow=w=>{if(!w||w.seen)return;w.seen=1;const first=!reg.active;w.addEventListener('statechange',()=>{if(w.state=='installed'&&!first)found();if(w.state=='redundant'&&!turn){if(first)set(FAIL);else if(busy&&!O.fresh){busy=false;label('업데이트 확인','새 버전을 받지 못했습니다. 잠시 뒤 다시 눌러 주세요.')}}})};
O.act=async()=>{if(busy||turnOver())return;if(!reg)return tell('잠시 뒤 다시 눌러 주세요.');if(!reg.active)return tell('게임 파일을 저장하는 중입니다.');busy=true;label('확인하는 중...');
 try{await reg.update();if(reg.waiting)return found(1);if(reg.installing){follow(reg.installing);return label('새 버전을 받는 중...')}busy=false;label('업데이트 확인','지금 최신 버전입니다.')}catch(e){busy=false;label('업데이트 확인','확인하지 못했습니다. 인터넷 연결을 확인해 주세요.')}};
addEventListener('load',()=>setTimeout(async()=>{try{reg=await S.register('sw.js',{updateViaCache:'none'});reg.addEventListener('updatefound',()=>follow(reg.installing));follow(reg.installing);if(reg.waiting&&!turn)found()}catch(e){if(!had)set(FAIL)}},had?300:1500));
// 홈 화면 앱은 오래 켜져 있으므로, 다시 볼 때 새 버전이 있는지 한 시간에 한 번 살핀다
let last=Date.now();document.addEventListener('visibilitychange',()=>{if(!document.hidden&&reg?.active&&Date.now()-last>36e5){last=Date.now();reg.update().catch(()=>{})}});
// 지난번에 새 버전을 받아 두었으면 게임을 시작하기 전에 바꾼다
S.getRegistration().then(r=>{if(r?.waiting&&had){reg??=r;turn=true;r.waiting.postMessage('go')}}).catch(()=>{})})();
