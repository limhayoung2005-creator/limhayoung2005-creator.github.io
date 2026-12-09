(()=>{
const page4=document.querySelector('#p4');

hot(page4,8.5,71.8,26.8,19.5,'촬영 방식',()=>show(
  '촬영 방식',
  '1. 밝고 고른 조명에서 촬영해 주세요.\n2. 필터를 끄고 얼굴을 가리는 안경이나 앞머리를 정리해 주세요.\n3. 정면을 바라보고 얼굴 전체가 나오도록 촬영해 주세요.'
));

hot(page4,36.8,71.8,26.8,19.5,'분석 항목',()=>show(
  '분석 항목',
  '주름 · 모공 · 색소 · 수분 · 피부톤을 살펴보는 예시입니다.\n이 화면은 안내용 시안이며 실제 피부 진단 결과는 아닙니다.'
));

hot(page4,64.6,71.8,26.5,19.5,'추천 방식',()=>show(
  '추천 제품 루틴',
  '아침: 세안 → 보습제 → 닥터지 선크림\n저녁: 닥터지 클렌저 → 세럼 → 레드 블레미쉬 수딩 크림\n\n제품 사용 전 성분을 확인하고, 처음에는 소량으로 테스트해 주세요.'
));

const productShapes=[
  {name:'sunscreen',path:'M 690 156 L 873 221 Q 882 225 875 246 L 758 575 Q 748 600 725 620 L 669 655 Q 647 660 623 646 L 581 618 Q 570 610 578 590 Z'},
  {name:'cleanser',path:'M 1010 123 Q 1030 118 1054 124 L 1167 136 Q 1174 138 1173 145 L 1100 157 L 1097 174 L 1126 181 L 1135 260 L 1155 270 Q 1164 275 1164 292 L 1160 622 Q 1157 661 1126 667 L 993 664 Q 956 661 955 631 L 955 281 Q 956 268 971 263 L 994 255 L 997 182 L 1012 174 Z'},
  {name:'serum',path:'M 1177 246 Q 1200 240 1226 246 L 1273 250 Q 1287 254 1292 271 L 1301 410 L 1325 411 Q 1339 414 1343 432 L 1357 627 Q 1358 657 1335 668 L 1192 676 Q 1165 672 1161 651 L 1164 442 Q 1165 423 1184 418 L 1188 268 Q 1188 250 1177 246 Z'},
  {name:'cream',path:'M 751 445 Q 753 420 781 421 L 951 421 Q 986 423 990 452 L 995 609 Q 995 653 960 671 Q 932 683 780 672 Q 741 669 738 641 L 738 472 Q 738 451 751 445 Z'}
];
const productReveal=document.createElement('div');
productReveal.className='diagnosis-product-reveal';
productReveal.setAttribute('aria-hidden','true');
const revealSvg=document.createElementNS('http://www.w3.org/2000/svg','svg');
revealSvg.setAttribute('viewBox','0 0 1492 1055');
revealSvg.setAttribute('preserveAspectRatio','none');
const defs=document.createElementNS('http://www.w3.org/2000/svg','defs');
const masks=document.createElementNS('http://www.w3.org/2000/svg','g');
masks.classList.add('diagnosis-product-reveal__masks');
const images=document.createElementNS('http://www.w3.org/2000/svg','g');
images.classList.add('diagnosis-product-reveal__images');
productShapes.forEach(product=>{
  const mask=document.createElementNS('http://www.w3.org/2000/svg','path');
  mask.setAttribute('d',product.path);
  mask.setAttribute('fill','#fff');
  masks.append(mask);

  const clip=document.createElementNS('http://www.w3.org/2000/svg','clipPath');
  clip.setAttribute('id','p4-reveal-'+product.name);
  clip.setAttribute('clipPathUnits','userSpaceOnUse');
  const clipShape=document.createElementNS('http://www.w3.org/2000/svg','path');
  clipShape.setAttribute('d',product.path);
  clip.append(clipShape);
  defs.append(clip);

  const image=document.createElementNS('http://www.w3.org/2000/svg','image');
  image.setAttribute('href','images/04.png');
  image.setAttributeNS('http://www.w3.org/1999/xlink','xlink:href','images/04.png');
  image.setAttribute('width','1492');
  image.setAttribute('height','1055');
  image.setAttribute('clip-path','url(#p4-reveal-'+product.name+')');
  images.append(image);
});
revealSvg.append(defs,masks,images);
productReveal.append(revealSvg);
page4.append(productReveal);
})();
