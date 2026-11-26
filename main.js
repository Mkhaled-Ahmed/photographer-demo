gsap.registerPlugin(ScrollTrigger);
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],AR=n=>Math.round(n).toLocaleString('ar-EG');
let n=0;const lc=$('#lc'),bar=$('#load i');
const t=setInterval(()=>{n+=Math.ceil(Math.random()*9);if(n>=100){n=100;clearInterval(t);gsap.to('#load',{yPercent:-100,duration:.9,ease:'power4.inOut',delay:.2,onComplete:()=>{$('#load').remove();intro()}})}lc.textContent=AR(n);bar.style.width=n+'%'},40);
function intro(){gsap.to('#dev',{opacity:0,duration:2.6,ease:'power2.inOut'});gsap.from('#base',{filter:'grayscale(1) contrast(.6) brightness(2.4) blur(14px)',duration:2.6,ease:'power2.out'});gsap.from('#big',{opacity:0,scale:.9,duration:2,delay:.5,ease:'expo.out'});gsap.from('#cap1 i',{yPercent:110,opacity:0,duration:1,stagger:.05,delay:1.2,ease:'expo.out'})}
const cur=$('#cur');addEventListener('mousemove',e=>gsap.to(cur,{x:e.clientX,y:e.clientY,duration:.25,ease:'power3.out'}));
$$('a,button,input,.pr').forEach(e=>{e.addEventListener('mouseenter',()=>cur.classList.add('big'));e.addEventListener('mouseleave',()=>cur.classList.remove('big'))});
const pin=(id,end)=>({trigger:id,start:'top top',end:end||'+=150%',scrub:.8,pin:true,anticipatePin:1});
// words
$$('.cap').forEach(el=>{const w=el.textContent.trim().split(/\s+/);el.innerHTML=w.map(x=>'<span class="wd"><i>'+x+'</i></span>').join(' ')});
// ch1: dolly into the title
gsap.timeline({scrollTrigger:pin('#s1 .pin','+=130%')}).to('#base,#lit',{scale:1.5,duration:1,ease:'none'},0).to('#big',{scale:4.5,opacity:0,duration:.8,ease:'power2.in'},0).to('#cap1,.hint',{opacity:0,duration:.15},0);
// colour trail
(function(){const L=$('#lit'),P=[{x:50,y:60},{x:50,y:60},{x:50,y:60}];let tx=50,ty=60,auto=true;const t0=performance.now();addEventListener('mousemove',e=>{auto=false;tx=e.clientX/innerWidth*100;ty=e.clientY/innerHeight*100});
 gsap.ticker.add(()=>{if(scrollY>innerHeight*2)return;const t=(performance.now()-t0)/1000;if(auto){tx=50+34*Math.sin(t*.8);ty=56+14*Math.sin(t*1.4)}[.14,.07,.035].forEach((k,i)=>{const p=P[i],s=i?P[i-1]:{x:tx,y:ty};p.x+=(s.x-p.x)*k*2;p.y+=(s.y-p.y)*k*2;L.style.setProperty('--x'+(i+1),p.x+'%');L.style.setProperty('--y'+(i+1),p.y+'%')})})})();
// ch2: film strip scrolls, frame in centre develops to colour
const fr=$$('.fm'),strip=$('#strip');
const sx=()=>-(strip.scrollWidth-innerWidth);
gsap.fromTo(strip,{x:()=>0},{x:()=>strip.scrollWidth-innerWidth,ease:'none',scrollTrigger:{trigger:'#s2 .pin',start:'top top',end:'+=300%',scrub:.8,pin:true,anticipatePin:1,invalidateOnRefresh:true,onUpdate:()=>{let best=0,bd=1e9;fr.forEach((f,i)=>{const r=f.getBoundingClientRect(),d=Math.abs(r.left+r.width/2-innerWidth/2);f.classList.toggle('on',d<r.width*.7);if(d<bd){bd=d;best=i}});$('#cnt').textContent='0'+(best+1)+' / 06'}}});
// ch3: prints fall onto the table
const t3=gsap.timeline({scrollTrigger:pin('#s3 .pin','+=170%')});
t3.from('#h3',{xPercent:40,opacity:0,duration:.3},0).to('#h3',{xPercent:-25,duration:1,ease:'none'},0)
 .from('.pr.a',{y:'-130vh',rotate:-28,duration:.35,ease:'power2.out'},0).from('.pr.b',{y:'-140vh',rotate:22,duration:.35,ease:'power2.out'},.12).from('.pr.c',{y:'-130vh',rotate:-18,duration:.35,ease:'power2.out'},.24)
 .to('.pr.a',{rotate:-5,y:10,duration:.5},.4).to('.pr.b',{rotate:3,y:-18,duration:.5},.4).to('.pr.c',{rotate:6,y:6,duration:.5},.4);
$$('.pr').forEach(p=>{p.addEventListener('mouseenter',()=>gsap.to(p,{scale:1.06,zIndex:9,duration:.4}));p.addEventListener('mouseleave',()=>gsap.to(p,{scale:1,zIndex:2,duration:.5}))});
// ch4: photos swap while text lines change, counter climbs
const t4=gsap.timeline({scrollTrigger:pin('#s4 .pin','+=240%')});
const cn={v:0};t4.to(cn,{v:180,duration:1,ease:'none',onUpdate:()=>{$('#num').textContent=AR(cn.v)}},0)
 .fromTo('.a1',{clipPath:'inset(0 0 0 0)'},{clipPath:'inset(0 0 100% 0)',duration:.2},.3).fromTo('.a2',{clipPath:'inset(0 0 0 0)'},{clipPath:'inset(0 0 100% 0)',duration:.2},.63)
 .fromTo('.l1',{opacity:0,y:40},{opacity:1,y:0,duration:.1},0).to('.l1',{opacity:0,y:-40,duration:.1},.28)
 .fromTo('.l2',{opacity:0,y:40},{opacity:1,y:0,duration:.1},.33).to('.l2',{opacity:0,y:-40,duration:.1},.61)
 .fromTo('.l3',{opacity:0,y:40},{opacity:1,y:0,duration:.1},.66);
$$('.stack .s').forEach((s,i)=>s.style.zIndex=3-i);
// ch5
gsap.timeline({scrollTrigger:{trigger:'#s5 .pin',start:'top 70%',end:'top 10%',scrub:.8}}).from('#card',{yPercent:-140,rotate:-14,opacity:0,duration:1}).from('#h5',{xPercent:-40,opacity:0,duration:1},0);
// rail
const R=$$('#rail a');['#s1','#s2','#s3','#s4','#s5'].forEach((s,i)=>ScrollTrigger.create({trigger:s,start:'top 55%',end:'bottom 45%',onToggle:x=>x.isActive&&R.forEach((a,k)=>a.classList.toggle('on',k===i))}));
const sw=document.createElement('div');sw.id='sw';document.body.appendChild(sw);
$$('#rail a,.lg').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const to=$(a.getAttribute('href'));gsap.timeline().set(sw,{xPercent:100,display:'block'}).to(sw,{xPercent:0,duration:.55,ease:'power4.inOut'}).add(()=>{window.scrollTo(0,to.getBoundingClientRect().top+scrollY);ScrollTrigger.update()}).to(sw,{xPercent:-100,duration:.55,ease:'power4.inOut'}).set(sw,{display:'none'})}));
$('#card').addEventListener('submit',e=>{e.preventDefault();const bad=[...e.target.querySelectorAll('[required]')].some(i=>!i.value);$('#msg').textContent=bad?'كمّلوا البيانات':'تم (نموذج تجريبي)'});
// WebGL: film grain + drifting light leaks
(function(){const cv=$('#gl'),gl=cv.getContext('webgl',{alpha:true,premultipliedAlpha:true});if(!gl){cv.remove();return}
 const vs='attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
 const fs=`precision mediump float;uniform vec2 r;uniform float t;
 float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
 float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
 void main(){vec2 uv=gl_FragCoord.xy/r;
  float g=h(uv*r*.5+floor(t*18.))-.5;
  float l1=smoothstep(.55,0.,distance(uv,vec2(.05+.08*sin(t*.3),.9+.05*cos(t*.4))));
  float l2=smoothstep(.5,0.,distance(uv,vec2(.95+.05*sin(t*.35),.1+.08*cos(t*.25))));
  vec3 leak=vec3(1.,.45,.25)*l1*.5+vec3(1.,.6,.7)*l2*.4;
  float a=abs(g)*.16+(l1*.5+l2*.4)*.35;
  gl_FragColor=vec4(leak*.35+vec3(g>0.?.9:0.)*abs(g)*.16,a);}`;
 const mk=(ty,s)=>{const o=gl.createShader(ty);gl.shaderSource(o,s);gl.compileShader(o);return o};
 const pr=gl.createProgram();gl.attachShader(pr,mk(gl.VERTEX_SHADER,vs));gl.attachShader(pr,mk(gl.FRAGMENT_SHADER,fs));gl.linkProgram(pr);gl.useProgram(pr);
 const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);const loc=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
 function rs(){cv.width=innerWidth>>2;cv.height=innerHeight>>2;gl.viewport(0,0,cv.width,cv.height)}rs();addEventListener('resize',rs);let on=true;document.addEventListener('visibilitychange',()=>{on=!document.hidden;if(on)f()});
 function f(){if(!on)return;gl.uniform2f(gl.getUniformLocation(pr,'r'),cv.width,cv.height);gl.uniform1f(gl.getUniformLocation(pr,'t'),performance.now()/1000);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);requestAnimationFrame(f)}f()})();
