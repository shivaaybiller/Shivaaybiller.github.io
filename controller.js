(()=>{const T=window.Biller3D;
const hero=document.getElementById('home'), layer=document.querySelector('.pad-stage');
const renderer=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'});
layer.append(renderer.domElement);
const scene=new T.Scene(),camera=new T.PerspectiveCamera(34,1,.1,60),pad=new T.Group();
scene.add(pad);camera.position.z=12.6;
const mat=(color,roughness=.34,metalness=.32)=>new T.MeshStandardMaterial({color,roughness,metalness});
const body=mat(0x252c3a,.31),black=mat(0x090d14,.39),slate=mat(0x424a59,.28),rubber=mat(0x171d25,.65),glass=mat(0x141b25,.2);
const light=color=>new T.MeshBasicMaterial({color}),mint=light(0xbcff62),ice=light(0xb2efff);
function part(geometry,material,x=0,y=0,z=0,parent=pad){
 const m=new T.Mesh(geometry,material);m.position.set(x,y,z);parent.add(m);return m;
}
function disc(x,y,z,r,h,m){
 const d=part(new T.CylinderGeometry(r,r*1.02,h,48),m,x,y,z);d.rotation.x=Math.PI/2;return d
}
function ring(x,y,z,r,t,m){return part(new T.TorusGeometry(r,t,8,56),m,x,y,z)}
function line(points,z,width,m){
 const curve=new T.CurvePath();
 for(let i=1;i<points.length;i++)curve.add(new T.LineCurve3(new T.Vector3(...points[i-1],z),new T.Vector3(...points[i],z)));
 return part(new T.TubeGeometry(curve,points.length*10,width,7,false),m)
}
function plate(points,z,depth,bevel,m){
 const shape=new T.Shape(points.map(([x,y])=>new T.Vector2(x,y)));
 return part(new T.ExtrudeGeometry(shape,{depth,bevelSize:bevel,bevelThickness:bevel,bevelSegments:5,curveSegments:24}),m,0,0,z)
}
// The central bridge and contoured grips share a recessed lower edge.
const shell=new T.Shape();
shell.moveTo(-1.52,1.17);shell.quadraticCurveTo(0,1.32,1.52,1.17);
shell.bezierCurveTo(2.4,1.05,2.4,-.47,1.38,-.64);
shell.quadraticCurveTo(0,-.51,-1.38,-.64);shell.bezierCurveTo(-2.4,-.47,-2.4,1.05,-1.52,1.17);
part(new T.ExtrudeGeometry(shell,{depth:.47,bevelSize:.17,bevelThickness:.17,bevelSegments:7}),black,0,0,-.27);
const panel=[[-.99,1.19],[.99,1.19],[.84,.46],[.72,.35],[-.72,.35],[-.84,.46]];
plate(panel,.39,.02,.055,mint);plate(panel,.43,.025,.046,body);
for(let j=0;j<3;j++)for(let i=-3+j;i<=3-j;i++)disc(i*.097,.18-j*.08,.387,.022,.02,black);
for(const side of [-1,1]){
 // Smooth loft through the handle profile. Cross sections taper toward each tip.
 const knots=[[1.34,1.55,.035,.03,-.09],[1.27,1.62,.48,.3,-.05],[1.05,1.67,.76,.44,.01],[.62,1.75,.88,.55,.025],[.08,1.89,.91,.57,0],[-.48,2.11,.85,.54,-.13],[-1.05,2.39,.68,.51,-.3],[-1.63,2.61,.49,.39,-.39],[-1.88,2.72,.27,.23,-.43],[-1.97,2.74,.008,.01,-.45]];
 const profiles=[1,2,3,4].map(k=>new T.CatmullRomCurve3(knots.map(v=>new T.Vector3(v[0],v[k],0))));
 const verts=[],idx=[],N=56,M=54;
 for(let i=0;i<=M;i++){
  const [cx,rx,rz,cz]=profiles.map(c=>c.getPoint(i/M));
  for(let j=0;j<N;j++){
   const a=Math.PI*2*j/N,u=Math.cos(a),v=Math.sin(a);
   verts.push(side*cx.y+rx.y*u,cx.x,cz.y+rz.y*Math.sign(v)*Math.pow(Math.abs(v),.72));
   if(i<M){const k=i*N+j,l=i*N+(j+1)%N;idx.push(k,k+N,l,l,k+N,l+N)}
  }
 }
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(verts,3));geo.setIndex(idx);geo.computeVertexNormals();part(geo,body);
 const x=side*1.77;
 const shoulder=part(new T.SphereGeometry(1,36,20),slate,x,1.24,-.14);shoulder.scale.set(.55,.21,.38);
 const trigger=part(shoulder.geometry,black,x,1.12,-.44);trigger.scale.set(.48,.3,.43);
 const k=side*.96;
 disc(k,-.34,.46,.575,.32,black);ring(k,-.34,.61,.47,.045,slate);disc(k,-.34,.67,.435,.1,glass);
 ring(k,-.34,.735,.394,.014,mint);disc(k,-.34,.79,.265,.19,black);disc(k,-.34,.94,.365,.15,rubber);ring(k,-.34,1.01,.325,.047,black);ring(k,-.34,1.019,.258,.009,slate);
 const pill=part(shoulder.geometry,black,side*1.24,.91,.47);pill.scale.set(.082,.171,.068);
 for(let i=0;i<4;i++){
  const a=i*Math.PI/2,X=x+Math.cos(a)*.395,Y=.47+Math.sin(a)*.395;
  if(side>0){
   disc(X,Y,.556,.216,.12,black);disc(X,Y,.646,.184,.095,slate);ring(X,Y,.692,.165,.014,glass);
   if(i===0)ring(X,Y,.7,.091,.011,ice);
   if(i===1||i===2){const count=i+2;line(Array.from({length:count+1},(_,q)=>[X+.113*Math.cos(q*2*Math.PI/count+(i===1?Math.PI/2:Math.PI/4)),Y+.113*Math.sin(q*2*Math.PI/count+(i===1?Math.PI/2:Math.PI/4))]),.702,.012,ice)}
   if(i===3)for(const f of [-1,1])line([[X-.073,Y-.073*f],[X+.073,Y+.073*f]],.702,.013,ice)
  }else{
   const key=plate([[.12,0],[.25,-.115],[.5,-.115],[.5,.115],[.25,.115]],.52,.11,.034,black);
   key.position.set(x,.47,.52);key.rotation.z=a;
   const mark=plate([[.43,0],[.36,.045],[.36,-.045]],.67,.003,.003,slate);mark.position.set(x,.47,.67);mark.rotation.z=a
  }
 }
}
disc(0,-.31,.398,.195,.07,glass);plate([[.03,.117],[-.077,-.012],[0,-.012],[-.03,-.12],[.079,.023],[.01,.023]],.44,.01,.003,mint).position.y=-.31;
part(new T.BoxGeometry(.26,.026,.01),mint,0,-.57,.365);
function lamp(color,x,y,z,intensity){const l=new T.DirectionalLight(color,intensity);l.position.set(x,y,z);scene.add(l);return l}
scene.add(new T.HemisphereLight(0xc5dcff,0x514793,1.08));
lamp(0xd5e5ff,1,5,3,2.1);lamp(0xaaff30,-4,1,-2,7);lamp(0x9041ff,5,1,-2,8);
const edge=lamp(0x36bdff,2,-3,1,2.5);
const motion=matchMedia('(prefers-reduced-motion: reduce)');
let mx=0,my=0,last=0,progress=0,w=0,h=0,active=true;
function resize(){
 const size=layer.clientWidth;renderer.setPixelRatio(Math.min(devicePixelRatio,1.6,1100/size));renderer.setSize(size,size,false);
 w=innerWidth;h=hero.offsetHeight;last=0;
}
motion.addEventListener("change",resize);resize();window.addEventListener('resize',resize);
new ResizeObserver(resize).observe(hero);
addEventListener('pointermove',e=>{mx=e.clientX/w-.5;my=e.clientY/innerHeight-.5},{passive:true});
function draw(ms){
 if(!active)return;
 requestAnimationFrame(draw);
 if(ms-last<(progress>1.1&&Math.abs(scrollY/h-progress)<.001?100:32))return;
 const still=motion.matches, target=still?0:scrollY/h;
 if(still&&last)return;
 last=ms;progress+=(target-progress)*.14;
 
 const t=still?0:ms/1000,phase=Math.min(progress,1.3);
 const top=hero.getBoundingClientRect().top, mobile=w<=760;
 const center=mobile?document.querySelector('.pad-space').getBoundingClientRect().top+document.querySelector('.pad-space').offsetHeight/2:top+Math.min(395,h*.46);
 const blend=still?0:Math.min(1,Math.max(0,(progress-(mobile ? .38:0))*1.7));
 layer.style.top=((still?scrollY:0)+center*(1-blend)+innerHeight*.53*blend)+'px';
 layer.style.left=(50+(mobile?0:Math.min(24,32400/w))*Math.cos(phase*2.7+Math.max(0,progress-1.3)*1.4))+'%';
 layer.style.opacity=1-.89*Math.min(1,Math.max(0,progress-(mobile ? .16:0))*2.15);
 pad.rotation.set(-.15+.10*Math.sin(t*.84)+(still?0:my*.32),-.53+.19*Math.sin(t*.69)+(still?0:mx*.43)+progress*3.1,.22+.047*Math.sin(t*1.13)-phase*.33);
 pad.position.y=.25+.105*Math.sin(t*1.3);edge.position.x=2+Math.sin(t)*2;
 renderer.render(scene,camera);
}
document.addEventListener('visibilitychange',()=>{if(active===!document.hidden)return;active=!document.hidden;if(active)requestAnimationFrame(draw)});
requestAnimationFrame(draw);

})();