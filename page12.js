(()=>{
const finalPage=document.querySelector('#p12');
const glints=document.createElement('div');
glints.className='final-sparkle-glints';
[[64,28],[71,35],[77,27],[83,33],[89,26],[69,48],[86,60],[76,72]].forEach(([x,y],index)=>{
  const glint=document.createElement('span');
  glint.className='final-sparkle';
  Object.assign(glint.style,{left:x+'%',top:y+'%','--sparkle-delay':index*.11+'s'});
  glints.append(glint);
});
finalPage.append(glints);

const trigger=document.createElement('button');
trigger.type='button';
trigger.className='hot final-sparkle-trigger';
trigger.setAttribute('aria-label','그림 반짝임 보기');
Object.assign(trigger.style,{left:'3%',top:'7%',width:'94%',height:'91%',zIndex:'3'});
trigger.onclick=()=>{
  finalPage.classList.remove('final-sparkle-active');
  void finalPage.offsetWidth;
  finalPage.classList.add('final-sparkle-active');
};
finalPage.append(trigger);
})();
