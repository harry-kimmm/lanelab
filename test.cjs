// Logic-only harness: no external dependencies. Rendering is stubbed.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const noop=()=>{},elements={};
const ctx=new Proxy({createRadialGradient:()=>({addColorStop:noop})},{get:(o,k)=>o[k]||noop});
const canvas={clientWidth:1760,clientHeight:900,getContext:()=>ctx,getBoundingClientRect:()=>({left:0,top:0})};
const document={querySelector:()=>canvas,getElementById:k=>elements[k]??={checked:true,insertAdjacentHTML:noop},activeElement:{blur:noop}};
const src=fs.readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0];
vm.runInNewContext(src+`
$('defaults').onclick();draw();
function advance(n){while(n--)tick(1/120)}
function click(clientX,clientY){canvas.onpointerdown({clientX,clientY,button:2})}
click(1120,320);advance(8);click(400,500);advance(10);assert.equal(cancel,1);assert(p.x<650);
reset();window.onkeydown({code:'KeyQ'});click(1120,320);advance(32);assert(shots[0].fast);advance(80);assert.equal(hit,1);
stop();cursor={x:850,y:420};window.onkeydown({code:'KeyE'});cursor=target;window.onkeyup({code:'KeyE'});advance(3);assert.equal(hit,2);draw();
reset();$('mode').selectedIndex=1;advance(420);assert.equal(taken,1);
reset();advance(185);click(650,100);advance(240);assert.equal(avoided,1);
reset();params.delay=100;click(200,200);advance(8);assert.equal(p.x,650);advance(10);assert(p.x<650);
pause(true);const before=t;frame(last+20);assert.equal(t,before);draw()
`,{document,assert,devicePixelRatio:1,window:{},performance,requestAnimationFrame:noop,ResizeObserver:class{observe(){}}})
console.log('LaneLab logic checks passed')
