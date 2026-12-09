(()=>{
const page11=document.querySelector('#p11');
const glow=document.createElement('span');
glow.className='page11-heart-glow';
glow.setAttribute('aria-hidden','true');
page11.append(glow);

const svgNS='http://www.w3.org/2000/svg';
const reveal=document.createElementNS(svgNS,'svg');
reveal.setAttribute('viewBox','0 0 1492 1055');
reveal.setAttribute('preserveAspectRatio','none');
reveal.setAttribute('aria-hidden','true');
reveal.classList.add('page11-title-reveal');

const lines=[
  {text:'일상 속에서도',x:105,y:222,width:520,height:105,color:'#111'},
  {text:'손쉽게 관리하는',x:96,y:324,width:610,height:133,color:'#f20c72'},
  {text:'스마트한 스킨케어',x:91,y:449,width:660,height:105,color:'#111'}
];
const defs=document.createElementNS(svgNS,'defs');
const clip=document.createElementNS(svgNS,'clipPath');
clip.setAttribute('id','page11-title-clip');
clip.setAttribute('clipPathUnits','userSpaceOnUse');
const mask=document.createElementNS(svgNS,'mask');
mask.setAttribute('id','page11-title-mask');
mask.setAttribute('maskUnits','userSpaceOnUse');
mask.setAttribute('maskContentUnits','userSpaceOnUse');
mask.setAttribute('x','0');
mask.setAttribute('y','0');
mask.setAttribute('width','1492');
mask.setAttribute('height','1055');

lines.forEach(line=>{
  const band={x:line.x-8,y:line.y,width:line.width+16,height:line.height};
  const clipBand=document.createElementNS(svgNS,'rect');
  Object.entries(band).forEach(([name,value])=>clipBand.setAttribute(name,value));
  clip.append(clipBand);

  const hiddenBand=document.createElementNS(svgNS,'rect');
  Object.entries(band).forEach(([name,value])=>hiddenBand.setAttribute(name,value));
  hiddenBand.setAttribute('fill','#000');
  mask.append(hiddenBand);

  line.revealBand=document.createElementNS(svgNS,'rect');
  line.revealBand.setAttribute('x',line.x);
  line.revealBand.setAttribute('y',line.y);
  line.revealBand.setAttribute('width','0');
  line.revealBand.setAttribute('height',line.height);
  line.revealBand.setAttribute('fill','#fff');
  mask.append(line.revealBand);

  line.caret=document.createElementNS(svgNS,'rect');
  line.caret.setAttribute('x',line.x);
  line.caret.setAttribute('y',line.y+12);
  line.caret.setAttribute('width','4');
  line.caret.setAttribute('height',line.height-24);
  line.caret.setAttribute('fill',line.color);
  line.caret.setAttribute('class','page11-title-reveal__caret');
  line.caret.style.display='none';
});
defs.append(clip,mask);
reveal.append(defs);

const cover=document.createElementNS(svgNS,'g');
cover.setAttribute('class','page11-title-reveal__cover');
lines.forEach(line=>{
  const band=document.createElementNS(svgNS,'rect');
  Object.entries({x:line.x-8,y:line.y,width:line.width+16,height:line.height}).forEach(([name,value])=>band.setAttribute(name,value));
  band.setAttribute('fill','#fff');
  cover.append(band);
});
reveal.append(cover);

const image=document.createElementNS(svgNS,'image');
image.setAttribute('href','images/11.png');
image.setAttributeNS('http://www.w3.org/1999/xlink','xlink:href','images/11.png');
image.setAttribute('width','1492');
image.setAttribute('height','1055');
image.setAttribute('clip-path','url(#page11-title-clip)');
image.setAttribute('mask','url(#page11-title-mask)');
reveal.append(image);
lines.forEach(line=>reveal.append(line.caret));
page11.append(reveal);

const typeLine=index=>{
  if(index>=lines.length)return;
  const line=lines[index];
  const characterCount=Array.from(line.text).length;
  line.caret.style.display='block';
  const start=performance.now();
  const update=now=>{
    const progress=Math.min(1,(now-start)/(characterCount*70));
    const typed=Math.floor(progress*characterCount);
    const width=line.width*typed/characterCount;
    line.revealBand.setAttribute('width',String(width));
    line.caret.setAttribute('x',String(line.x+width));
    if(progress<1){
      requestAnimationFrame(update);
    }else{
      line.caret.style.display='none';
      setTimeout(()=>typeLine(index+1),220);
    }
  };
  requestAnimationFrame(update);
};

const titleObserver=new IntersectionObserver(entries=>{
  if(!entries.some(entry=>entry.isIntersecting))return;
  titleObserver.unobserve(page11);
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  reveal.classList.add('is-active');
  typeLine(0);
},{threshold:.2});
titleObserver.observe(page11);
})();
