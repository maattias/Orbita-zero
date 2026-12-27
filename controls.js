(() => {
  const game=window.OrbitGame;
  const held=new Set();
  function hold(key,active){if(active){held.add(key);game.setInput(key,true)}else{held.delete(key);game.setInput(key,false)}}
  document.addEventListener('keydown',event=>{
    const keyMap={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right',Space:'fire'};
    if(keyMap[event.code]){event.preventDefault();hold(keyMap[event.code],true)}
    if(event.repeat)return;
    if(event.code==='Digit1')game.setWeapon('basic');
    if(event.code==='Digit2')game.setWeapon('parabolic');
    if(event.code==='Digit3')game.setWeapon('ellipse');
    if(event.code==='KeyP')document.querySelector('#pauseOverlay').classList.contains('hidden')?game.pause():game.resume();
    if(event.code==='KeyM')game.setSound();
    if(event.code==='Escape')game.goMenu();
    if(event.code==='Enter')game.start();
  });
  document.addEventListener('keyup',event=>{const keyMap={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right',Space:'fire'};if(keyMap[event.code])hold(keyMap[event.code],false)});
  window.addEventListener('blur',()=>{for(const key of held)game.setInput(key,false);held.clear()});
  document.querySelectorAll('[data-weapon]').forEach(button=>button.addEventListener('click',()=>game.setWeapon(button.dataset.weapon)));
  document.querySelectorAll('[data-hold]').forEach(button=>{
    const key=button.dataset.hold;
    button.addEventListener('pointerdown',event=>{event.preventDefault();hold(key,true);button.setPointerCapture?.(event.pointerId)});
    ['pointerup','pointercancel','lostpointercapture'].forEach(type=>button.addEventListener(type,()=>hold(key,false)));
  });
  document.querySelector('#startButton').addEventListener('click',game.start);
  document.querySelector('#restartButton').addEventListener('click',game.start);
  document.querySelector('#resumeButton').addEventListener('click',game.resume);
  document.querySelector('#menuButton').addEventListener('click',game.goMenu);
  document.querySelector('#endMenuButton').addEventListener('click',game.goMenu);
  document.querySelector('#soundToggle').addEventListener('click',game.setSound);
})();
