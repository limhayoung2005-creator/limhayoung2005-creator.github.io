const page5=document.querySelector('#p5');
const metrics=[
  {x:58.5,y:44.8,w:6,h:3,value:72,rotation:-6.3},
  {x:58.5,y:52.4,w:6,h:3,value:28,rotation:-6.3},
  {x:58.2,y:60,w:6,h:3,value:42,rotation:-6.3},
  {x:82,y:52.7,w:7,h:3,value:58,rotation:8},
  {x:82,y:60.2,w:7,h:3,value:46,rotation:8},
  {x:80.2,y:67.8,w:7,h:3.1,value:67,rotation:8}
];

metrics.forEach(metric=>{
  count(page5,metric.x,metric.y,metric.w,metric.h,metric.value,'%');
  page5.lastElementChild.classList.add('metric-number');
  page5.lastElementChild.style.setProperty('--metric-rotation',metric.rotation+'deg');
});
