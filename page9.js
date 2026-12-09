(()=>{
const page9=document.querySelector('#p9');
const cardButtons=[
  page9.querySelector('.hot[aria-label="첫 번째 항목"]'),
  page9.querySelector('.hot[aria-label="두 번째 항목"]'),
  page9.querySelector('.hot[aria-label="세 번째 항목"]'),
  page9.querySelector('.hot[aria-label="네 번째 항목"]')
];

cardButtons[0].setAttribute('aria-label','맞춤 제품 구매');
cardButtons[0].onclick=()=>go(8);
cardButtons[1].setAttribute('aria-label','스킨케어 루틴');
cardButtons[1].onclick=()=>show(
  '스킨케어 루틴 가이드',
  '아침: 세안 → 보습제 → 자외선 차단제\n저녁: 세안 → 세럼 → 보습제\n\n피부가 민감하면 제품을 한 가지씩 천천히 추가해 보세요.'
);
cardButtons[2].setAttribute('aria-label','전문가 상담');
cardButtons[2].onclick=()=>show(
  '전문가 상담 안내',
  '피부 고민이 지속되거나 자극이 있다면 피부과 전문의와 상담해 주세요.\n현재 화면은 상담 예약이 아닌 안내용 예시입니다.'
);
cardButtons[3].setAttribute('aria-label','리뷰 및 변화 기록');
cardButtons[3].onclick=()=>show(
  '리뷰 및 변화 기록',
  '주 1회 같은 조명과 각도에서 피부 상태를 기록해 보세요.\n사용 제품, 건조함이나 자극 여부, 느낀 변화를 함께 적으면 비교하기 쉽습니다.\n현재 기록 저장 기능은 제공하지 않는 안내 예시입니다.'
);

const arrowSvg=document.createElementNS('http://www.w3.org/2000/svg','svg');
arrowSvg.setAttribute('viewBox','0 0 1492 1055');
arrowSvg.setAttribute('preserveAspectRatio','none');
arrowSvg.classList.add('service-arrow-svg');
const cover=document.createElementNS('http://www.w3.org/2000/svg','path');
cover.setAttribute('d','M 798 415 C 892 416 949 378 1017 320 C 1042 299 1065 286 1084 291 C 1105 297 1090 345 1124 355 C 1150 364 1192 332 1230 303 C 1272 271 1305 232 1334 192 M 1266 200 L 1334 192 L 1326 265');
cover.setAttribute('class','service-arrow-cover');
const arrow=document.createElementNS('http://www.w3.org/2000/svg','path');
arrow.setAttribute('d','M 798 415 C 892 416 949 378 1017 320 C 1042 299 1065 286 1084 291 C 1105 297 1090 345 1124 355 C 1150 364 1192 332 1230 303 C 1272 271 1305 232 1334 192');
arrow.setAttribute('pathLength','1000');
arrow.classList.add('service-arrow-line');
const arrowHead=document.createElementNS('http://www.w3.org/2000/svg','path');
arrowHead.setAttribute('d','M 1266 200 L 1334 192 L 1326 265');
arrowHead.setAttribute('pathLength','100');
arrowHead.classList.add('service-arrow-head');
arrowSvg.append(cover,arrow,arrowHead);
page9.append(arrowSvg);

const glints=document.createElement('div');
glints.className='service-glints';
[[58.8,17.5],[63.5,23.1],[69.5,40],[82.5,43.2],[90.5,39]].forEach(([x,y],index)=>{
  const glint=document.createElement('span');
  glint.className='service-glint';
  Object.assign(glint.style,{left:x+'%',top:y+'%','--glint-delay':index*.14+'s'});
  glints.append(glint);
});
page9.append(glints);

const trigger=document.createElement('button');
trigger.type='button';
trigger.className='hot service-arrow-trigger';
trigger.setAttribute('aria-label','화살표 애니메이션 보기');
trigger.title='화살표 그리기';
Object.assign(trigger.style,{left:'52%',top:'14%',width:'41%',height:'31%',zIndex:'3'});
trigger.onclick=()=>{
  page9.classList.remove('service-active');
  void page9.offsetWidth;
  page9.classList.add('service-active');
};
page9.append(trigger);
})();
