const scoreTrack=document.createElement('span');
scoreTrack.className='score-track';
Object.assign(scoreTrack.style,{
  left:'72.8%',
  top:'35.2%',
  width:'18.5%',
  height:'3.1%'
});
for(let i=0;i<10;i++){
  const segment=document.createElement('span');
  segment.className='score-segment';
  scoreTrack.append(segment);
}
document.querySelector('#p6').append(scoreTrack);
