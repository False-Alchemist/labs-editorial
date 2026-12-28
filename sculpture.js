(()=>{
const $=id=>document.getElementById(id), canvas=$('art'),{sin,cos,PI}=Math;
const gl=canvas.getContext('webgl',{alpha:true,antialias:false,premultipliedAlpha:true});
const count=gl?960:380, strands=gl?146:70;
const forms=['Synaptic knot','Pulse lattice','Phase shift'];
function center(t,i){
  if(!i)return [(2+cos(3*t))*cos(2*t),(2+cos(3*t))*sin(2*t),1.38*sin(3*t)];
  if(i===1)return [2.25*cos(t),2.25*sin(t),1.45*sin(4*t)];
  return [2.2*cos(3*t),2*sin(2*t),1.75*cos(t)];
}
function cross([a,b,c],[x,y,z]){
  const v=[b*z-c*y,c*x-a*z,a*y-b*x],m=Math.hypot(...v);
  return v.map(x=>x/m)
}
function create(i){
 const data=new Float32Array(count*strands*4);
 for(let n=0;n<count;n++){
  let t=n*PI*2/count,p=center(t,i),d=center(t+.0001,i).map((x,j)=>x-p[j]),u=cross(d,[0,0,1]),v=cross(d,u);
  for(let s=0;s<strands;s++){
   const o=(s*count+n)*4, f=s/strands*2*PI,a=f+(i===1?2:3)*t+.44*sin(5*t+f);
   const r=(i===0?.735:i===1?.94:.68)*(1+.21*sin(5*f+2*t)+.08*cos(3*t-f));
   const fuzz=s%11===0? .45 : .014;
   for(let j=0;j<3;j++)data[o+j]=p[j]+r*(cos(a)*u[j]+sin(a)*v[j])+(Math.random()-.5)*fuzz;
   data[o+3]=(s%11===0?.23:s%9===0?1:.42+.21*sin(f*6))*(.64+.36*Math.random())
  }
 }
 return data
}
let draw;
if(gl){
 const vs='attribute vec4 a,b; uniform vec4 pose;uniform vec2 res; uniform float phase; varying float light;'+
 'void main(){vec4 q=mix(a,b,pose.w);vec3 p=q.xyz;float t=pose.x;float s=sin(pose.y), c=cos(pose.y);'+
 'p.yz=mat2(c,s,-s,c)*p.yz;c=cos(pose.z);s=sin(pose.z);p.xz=mat2(c,s,-s,c)*p.xz;'+
 'float r=.58+.27*sin(t*.29);c=cos(r);s=sin(r);p.xy=mat2(c,s,-s,c)*p.xy;'+
 'float z=1.+p.z*.065; p.xy*=z*(1.+.023*sin(t+p.z)); gl_Position=vec4((p.xy*res+vec2(.018,.04)),0.,1.);'+
 'float shine=pow(max(0.,cos(p.x*1.7+p.y*.83+p.z+t*.8)),10.);'+
 'light=(.47+shine*.62)*q.w*clamp(1.+p.z*.32,.1,2.);gl_PointSize=phase*(.87+q.w*.47)*z;}';
 const fs='precision mediump float;varying float light;uniform vec3 tone;void main(){float d=distance(gl_PointCoord,vec2(.5));float f=light*(1.-smoothstep(.21,.51,d));gl_FragColor=vec4(tone*f+vec3(.42,.15,.02)*f*f,min(1.,f*2.));}';
 const program=gl.createProgram();
 for(const [type,src] of [[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){
  const sh=gl.createShader(type);gl.shaderSource(sh,src);gl.compileShader(sh);gl.attachShader(program,sh)
 }
 gl.linkProgram(program);gl.useProgram(program);
 const buffers=forms.map((_,i)=>{const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,create(i),gl.STATIC_DRAW);return b});
 const attrs=['a','b'].map(k=>gl.getAttribLocation(program,k));
 const [pose,res,phase,tone]=['pose','res','phase','tone'].map(k=>gl.getUniformLocation(program,k));
 gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);
 const colors=[[.32,.68,1.24],[1.2,.43,.28],[.54,1.07,.6]];
 draw=(a,b,m,t,x,y,w,h,scale,dpr)=>{
  gl.viewport(0,0,w,h);gl.clear(gl.COLOR_BUFFER_BIT);
  attrs.forEach((loc,j)=>{gl.bindBuffer(gl.ARRAY_BUFFER,buffers[j?b:a]);gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,4,gl.FLOAT,false,0,0)});
  gl.uniform4f(pose,t,x,y,m);gl.uniform2f(res,scale/w,scale/h);gl.uniform1f(phase,Math.max(1.15,scale/89+dpr*.48));
  gl.uniform3fv(tone,colors[a].map((c,j)=>c+(colors[b][j]-c)*m));
  gl.drawArrays(gl.POINTS,0,count*strands)
 }
}else{
 const ctx=canvas.getContext('2d'),pts=forms.map((_,i)=>create(i));
 draw=(a,b,m,t,x,y,w,h,scale,dpr)=>{
  ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,w,h);ctx.translate(w*.509,h*.48);ctx.rotate(-.58-.27*sin(t*.29));
  ctx.globalCompositeOperation='lighter';ctx.fillStyle=['#62acff','#ff7252','#a3ffad'][m>.5?b:a];
  const u=pts[a],v=pts[b],sx=sin(x),cx=cos(x),sy=sin(y),cy=cos(y);
  for(let j=0;j<u.length;j+=4){
   let X=u[j]+(v[j]-u[j])*m,Y=u[j+1]+(v[j+1]-u[j+1])*m,Z=u[j+2]+(v[j+2]-u[j+2])*m;
   let z=Y*sx+Z*cx,D=z*cy+X*sy,s=scale*.5*(1+D*.065);
   ctx.globalAlpha=Math.min(1,u[j+3]*Math.max(.1,1+D*.32));ctx.fillRect((X*cy-z*sy)*s,-(Y*cx-Z*sx)*s,dpr*1.36,dpr*1.36)
  }
 }
}
const prefers=matchMedia('(prefers-reduced-motion: reduce)');
let stop=prefers.matches,active=false,raf=0,prior=0,time=0,x=0,y=0,tx=0,ty=0,hand=null,from=0,to=0,mix=1,dpr=1;
function schedule(){if(!raf&&active&&!document.hidden)raf=requestAnimationFrame(frame)}
function frame(now){
 raf=0;if(!active||document.hidden)return;
 const dt=Math.min(.05,(now-prior)/1000);prior=now;
 if(!stop)time+=dt;
 const ease=stop?1:1-Math.exp(-11*dt);
 x+=(tx-x)*ease;y+=(ty-y)*ease;
 mix=stop?1:Math.min(1,mix+dt*.86);
 const {width:w,height:h}=canvas;
 draw(from,to,mix*mix*(3-2*mix),time,x+.28+.27*sin(time*.32),y-.26+.48*sin(time*.21),w,h,Math.min(h*.211,w*.224),dpr);
 if(!stop)schedule()
}
function resize(){
 dpr=Math.min(2,devicePixelRatio||1);canvas.width=Math.round(canvas.clientWidth*dpr);canvas.height=Math.round(canvas.clientHeight*dpr);schedule()
}
new ResizeObserver(resize).observe(canvas);
new IntersectionObserver(([e])=>{active=e.isIntersecting;prior=performance.now();schedule()}).observe(canvas);
document.addEventListener('visibilitychange',schedule);
function label(){
 $('fig').innerHTML='<em>FIG. 0'+(to+1)+'</em>'+forms[to];
 $('pause').classList.toggle('stopped',stop);$('pause').setAttribute('aria-label',stop?'Play motion':'Pause motion');schedule()
}
function step(k){from=mix>.5?to:from;to=(to+k+3)%3;mix=0;tx=ty=0;label()}
$('next').onclick=()=>step(1);$('prev').onclick=()=>step(-1);
$('pause').onclick=()=>{stop=!stop;label()};
prefers.onchange=()=>{stop=prefers.matches;label()};
canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);hand=[e.clientX,e.clientY,tx,ty]};
canvas.onlostpointercapture=()=>hand=null;
canvas.onpointermove=e=>{if(hand){ty=hand[3]-(e.clientX-hand[0])*.009;tx=hand[2]+(e.clientY-hand[1])*.009;schedule()}};
canvas.onkeydown=e=>{if(e.key.startsWith('Arrow')){e.preventDefault();tx+=.16*((e.key==='ArrowDown')-(e.key==='ArrowUp'));ty+=.16*((e.key==='ArrowLeft')-(e.key==='ArrowRight'));schedule()}};
resize();label()
})();
