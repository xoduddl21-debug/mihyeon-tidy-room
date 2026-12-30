// 인터넷 없이 하기: 파일을 저장하고, 설정 화면에 저장 상태를 알려 준다
(()=>{const S=navigator.serviceWorker,O=window.offline={text:'인터넷 없이 하기: 이 브라우저에서는 지원하지 않습니다.'};if(!S)return;
const set=(t,say)=>{O.text='인터넷 없이 하기: '+t;dispatchEvent(new CustomEvent('game-offline',{detail:say}))};
const had=S.controller;set(had?'준비 완료':'게임 파일을 저장할 준비를 하고 있습니다.');
S.addEventListener('message',e=>{const m=e.data;if(m.t=='load'&&!had)set(`저장하는 중 ${Math.round(m.n/m.all*100)}%`);if(m.t=='ready'){set('준비 완료',had?'':'이제 인터넷 없이도 게임을 할 수 있습니다.');navigator.storage?.persist?.().catch(()=>{})}});
let turn=false;S.addEventListener('controllerchange',()=>{if(turn)location.reload()});
addEventListener('load',()=>setTimeout(async()=>{try{const r=await S.register('sw.js',{updateViaCache:'none'});if(r.installing&&!had)r.installing.addEventListener('statechange',e=>{if(e.target.state=='redundant')set('저장하지 못했습니다. 인터넷에 연결한 뒤 게임을 다시 열어 주세요.')})}catch(e){if(!had)set('저장하지 못했습니다. 인터넷에 연결한 뒤 게임을 다시 열어 주세요.')}},had?300:1500));
// 지난번에 새 버전을 받아 두었으면 게임을 시작하기 전에 바꾼다
S.getRegistration().then(r=>{if(r?.waiting&&had){turn=true;r.waiting.postMessage('go')}}).catch(()=>{})})();
