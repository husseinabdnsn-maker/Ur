// مشهد البيت ثلاثي الأبعاد. المحاور: x شرق، y للأعلى، z جنوب. الوحدة متر.
function makeScene(box,onPick){
 const T3=THREE,R=Math.PI/180,rd=new T3.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
 rd.setPixelRatio(Math.min(2,devicePixelRatio||1));rd.shadowMap.enabled=true;rd.shadowMap.type=T3.PCFSoftShadowMap;rd.outputEncoding=T3.sRGBEncoding;
 const cv=rd.domElement;cv.tabIndex=0;cv.setAttribute('role','img');cv.setAttribute('aria-label','مجسم البيت والألواح، دوّره بالسحب أو بالأسهم');box.append(cv);
 const sc=new T3.Scene(),cam=new T3.PerspectiveCamera(38,1.6,.1,400),sky=new T3.HemisphereLight(0xdcebff,0xb9a27e,.62),sun=new T3.DirectionalLight(0xffffff,1);
 sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.03;sun.shadow.bias=-.0004;sc.add(sky,sun,sun.target);
 const M=(c,o={})=>new T3.MeshStandardMaterial({color:c,roughness:.85,...o}),mt={wall:M(0xefece5),cap:M(0xcfc9bd),roof:M(0xc9bfae),black:M(0x0c0d0f,{roughness:.6}),glass:M(0x4d6b85,{roughness:.12,metalness:.5}),steel:M(0x9aa4ae,{metalness:.55,roughness:.4}),alu:M(0xdfe3e8,{metalness:.5,roughness:.35}),conc:M(0xa6a199),sand:M(0xd8c39a),yard:M(0xcabda6),road:M(0x54575b),walk:M(0xb8b2a6),line:M(0xf4f1e6),tank:M(0xf5f7f8,{roughness:.4}),trunk:M(0x8a6a47),leaf:M(0x4f7a35,{side:T3.DoubleSide}),sheet:M(0xd9dee2,{metalness:.3,roughness:.5}),back:M(0xe8eaec)};
 const cube=new T3.BoxGeometry(1,1,1),up=new T3.Vector3(0,1,0);
 const cells=wide=>{const c=document.createElement('canvas'),w=c.width=wide?512:256,h=c.height=wide?256:512,g=c.getContext('2d');g.fillStyle='#0f2350';g.fillRect(0,0,w,h);
  g.strokeStyle='#5673ad';g.lineWidth=1.3;const nx=wide?24:6,ny=wide?6:24;g.beginPath();for(let i=1;i<nx;i++){g.moveTo(w*i/nx,0);g.lineTo(w*i/nx,h)}for(let i=1;i<ny;i++){g.moveTo(0,h*i/ny);g.lineTo(w,h*i/ny)}g.stroke();
  g.strokeStyle='#dfe5ef';g.lineWidth=8;g.strokeRect(0,0,w,h);const t=new T3.CanvasTexture(c);t.encoding=T3.sRGBEncoding;t.anisotropy=8;return M(0xffffff,{map:t,roughness:.18,metalness:.25})};
 const face={P:cells(false),L:cells(true)};
 let G=null,own=[],pans=[],occ=[],S=null,Q=null,opt={floors:1,hour:10,dec:-23.45},H=0,sunv=new T3.Vector3(0,1,0);
 let th=-.62,ph=1.02,dist=26,tgt=new T3.Vector3(),raf=0;
 const add=(m,p=G)=>{m.castShadow=m.receiveShadow=true;p.add(m);return m};
 const bx=(w,h,d,x,y,z,mat,p)=>{const m=new T3.Mesh(cube,mat);m.scale.set(w,h,d);m.position.set(x,y+h/2,z);return add(m,p)};
 const bar=(a,b,w,mat,p,w2=w)=>{const A=new T3.Vector3(...a),B=new T3.Vector3(...b),d=B.clone().sub(A),m=new T3.Mesh(cube,mat);m.scale.set(w,d.length(),w2);m.position.copy(A).add(B).multiplyScalar(.5);m.quaternion.setFromUnitVectors(up,d.normalize());return add(m,p)};
 const geom=g=>{own.push(g);return g};
 function palm(x,z,h){const t=add(new T3.Mesh(geom(new T3.CylinderGeometry(.13,.2,h,9)),mt.trunk));t.position.set(x,h/2,z);
  const sh=new T3.PlaneGeometry(.34,1.7,2,6);sh.translate(0,.85,0);const p=sh.attributes.position;for(let i=0;i<p.count;i++){const v=p.getY(i)/1.7,e=Math.abs(p.getX(i))/.17;p.setXYZ(i,p.getX(i)*Math.sin(Math.PI*Math.min(.97,v*.85+.12)),v*.55-v*v*1.15-e*.08,v*1.5)}sh.computeVertexNormals();geom(sh);
  for(let i=0;i<16;i++){const l=add(new T3.Mesh(sh,mt.leaf));l.position.set(x,h-.04,z);l.rotation.set(i%2?-.35:.05,i*Math.PI/8,0,'YXZ')}}
 const win=(x,y,z,w,h,ax)=>{const s=ax==='z';bx(s?w:.12,h,s?.12:w,x,y,z,mt.black);bx(s?w-.16:.16,h-.16,s?.16:w-.16,x,y+.08,z,mt.glass);bx(s?.06:.18,h,s?.18:.06,x,y,z,mt.black)};
 function house(s){
  const {X,Y,P}=s,n=opt.floors,fh=3.3,zf=Y/2;H=n*fh;
  bx(X,H,Y,0,0,0,mt.wall);bx(X-.02,.03,Y-.02,0,H,0,mt.roof);bx(X+.12,.25,Y+.12,0,0,0,mt.cap);
  if(P>0){for(const [w,d,x,z] of [[X,.15,0,zf-.075],[X,.15,0,-zf+.075],[.15,Y,X/2-.075,0],[.15,Y,-X/2+.075,0]]){occ.push(bx(w,P,d,x,H,z,mt.wall));occ.push(bx(w+.04,.07,d+.04,x,H+P-.065,z,mt.cap))}}
  const k=Math.max(1,Math.floor(X/3.1)),dr=k>1?Math.floor(k/2):0,ks=Math.max(1,Math.floor(Y/3.8));
  for(let f=0;f<n;f++){const y=f*fh;
   for(let i=0;i<k;i++){const x=-X/2+X*(i+.5)/k;
    if(i===dr){if(f){win(x,y+.12,zf,1.7,2.4,'z');bx(2.7,.18,1.2,x,y-.05,zf+.6,mt.wall);for(const u of [-1.3,1.3])bx(.05,.95,1.15,x+u,y+.13,zf+.6,mt.black);bx(2.65,.05,.05,x,y+1.05,zf+1.17,mt.black);for(let j=0;j<=12;j++)bx(.025,.92,.025,x-1.3+j*2.6/12,y+.13,zf+1.17,mt.black)}
     else{bx(1.3,2.4,.12,x,.1,zf,mt.black);bx(.06,1,.1,x+.45,.8,zf+.08,mt.alu);if(n<2)bx(2.7,.16,1.2,x,2.75,zf+.6,mt.wall)}}
    else win(x,y+1,zf,Math.min(1.7,X/k-.7),1.55,'z');win(x,y+1.2,-zf,Math.min(1.2,X/k-.7),1.1,'z')}
   for(let i=0;i<ks;i++)for(const u of [-1,1])win(u*X/2,y+1.1,-zf+Y*(i+.5)/ks,1.3,1.3,'x')}
  const g=zf+4.2,gw=Math.min(3.4,X*.4),sd=(X+2-gw)/2;bx(X+2,.04,4.2,0,0,zf+2.1,mt.yard);
  for(const u of [-1,1]){bx(sd,1.7,.18,u*(gw+sd)/2,0,g,mt.wall);bx(sd+.05,.07,.26,u*(gw+sd)/2,1.7,g,mt.cap);bx(.16,1.7,4.2,u*(X/2+.92),0,zf+2.1,mt.wall)}
  for(let i=0;i<11;i++)bx(gw/11-.03,1.75,.06,-gw/2+gw*(i+.5)/11,.08,g,mt.black);
  for(const u of [-1,1])palm(u*(X/2+.05),zf+2.3,2.7);street(g)}
 function street(g){bx(90,.08,1.6,0,-.02,g+1,mt.walk);bx(90,.03,7,0,0,g+5.3,mt.road);for(let i=-14;i<15;i++)bx(1.6,.02,.13,i*3.2,.025,g+5.3,mt.line)}
 function shed(s){ // سقف سندويج مائل للجنوب 10 درجات
  const c=Math.cos(10*R),d=s.Y*c,r=s.Y*Math.sin(10*R),h=3.4;H=h+r/2;const sh=new T3.Shape();sh.moveTo(-d/2,0);sh.lineTo(d/2,0);sh.lineTo(d/2,h+r);sh.lineTo(-d/2,h);
  const g=geom(new T3.ExtrudeGeometry(sh,{depth:s.X,bevelEnabled:false}));const m=add(new T3.Mesh(g,mt.wall));m.rotation.y=Math.PI/2;m.position.x=-s.X/2;
  bx(Math.min(4,s.X*.45),2.8,.12,0,0,d/2,mt.black);for(const u of [-1,1])if(s.X>7)win(u*s.X*.36,1.3,d/2,1.5,1.1,'z');
  const t=new T3.Group();t.position.set(0,H,0);t.rotation.x=10*R;G.add(t);bx(s.X+.3,.08,s.Y+.3,0,0,0,mt.sheet,t);const nr=Math.floor(s.X/.33);for(let i=0;i<=nr;i++)bx(.05,.035,s.Y+.3,-s.X/2+i*s.X/nr,.08,0,mt.sheet,t);
  street(d/2+4);return t}
 function build(s,q){
  S=s;Q=q;if(G)sc.remove(G);own.forEach(g=>g.dispose());own=[];pans=[];occ=[];G=new T3.Group();sc.add(G);H=0;
  const e=s.e,metal=s.T==='metal',ground=s.T==='ground',{X,Y}=s;let P=G,base=0;
  bx(300,.2,300,0,-.22,0,mt.sand).castShadow=false;
  if(metal){P=shed(s);base=.115}else if(ground){bx(X,.05,Y,0,-.02,0,mt.yard);street(Y/2+3);palm(-X/2-1.5,-Y/2-1.5,4);palm(X/2+2,-Y/2-2.2,4.6)}else{house(s);base=H+.03}
  const tw=e.cols*(e.w+.02)-.02,xs=-tw/2,Z=y=>Y/2-y,ry=r=>s.front+r*(e.D+e.gap),pt=(x,y,h)=>[xs+x,base+h,Z(y)];
  // الألواح
  const t=metal?0:s.t*R;for(const p of s.pan){if(q.off[p.k])continue;const m=new T3.Mesh(cube,[mt.alu,mt.alu,face[e.o],mt.back,mt.alu,mt.alu]);
   m.scale.set(e.w,.035,e.s1);const u=(p.s*(e.s1+.02)+e.s1/2)/e.sl;m.position.set(...pt(p.q*(e.w+.02)+e.w/2,ry(p.r)+e.D*u,(metal?.12:s.hF)+e.rise*u));m.rotation.x=t;m.userData.k=p.k;add(m,P);pans.push(m)}
  // الهيكل
  const c=q.c;for(const b of q.tabs){const x0=b.q0*(e.w+.02),y0=ry(b.r),D=e.D,bt=c.bt;
   if(metal){const yy=e.o==='P'?[.25,.75].map(u=>y0+D*u):null;if(yy)for(const y of yy)bar(pt(x0-.05,y,.06),pt(x0+b.w+.05,y,.06),.05,mt.alu,P);else for(const f of b.fr)bar(pt(x0+f,y0-.05,.06),pt(x0+f,y0+D+.05,.06),.05,mt.alu,P);continue}
   const rail=e.o==='P'?.04:0,cb=c.el?.08:e.sl>3?.08:.06,top=y=>s.hF+e.rise*(y/D)-.02/Math.cos(t),beam=y=>top(y)-(rail+cb/2)/Math.cos(t),lw=c.el?.1:.04,g=bt+c.A;
   for(const f of b.fr)bar(pt(x0+f,y0-.04*Math.cos(t),beam(-.04)),pt(x0+f,y0+D+.04,beam(D+.04)),.04,mt.steel,P,cb);
   if(rail)for(let k=0;k<e.st;k++)for(const u of [.25,.75]){const y=(k+u)*D/e.st;bar(pt(x0-.05,y0+y,top(y)-.03),pt(x0+b.w+.05,y0+y,top(y)-.03),.04,mt.alu,P)}
   for(const l of b.leg){const x=x0+l;
    for(const [y,h] of [[0,c.A],[D,c.B]]){bar(pt(x,y0+y,bt),pt(x,y0+y,bt+h),lw,mt.steel,P);const w=s.T==='low'?q.sd:s.T==='ground'?.5:.2,hh=s.T==='low'?.25:s.T==='ground'?.06:.02,a=pt(x,y0+y,0);bx(w,hh,w,a[0],a[1],a[2],s.T==='elev'?mt.steel:mt.conc,P)}
    const dy=c.el?g-.05:bt+.03;bar(pt(x,y0,dy),pt(x,y0+D,dy),c.el?.05:.04,mt.steel,P);if(c.br)bar(pt(x,y0+D,bt+c.z0),pt(x,y0+.45*D,beam(.45*D)),.035,mt.steel,P)}
   const tb=bt+c.B+(c.el?.05:-.03),tf=g+(c.el?.05:-.03);bar(pt(x0,y0+D,tb),pt(x0+b.w,y0+D,tb),c.el?.08:.04,mt.steel,P);if(c.el||e.o==='L')bar(pt(x0,y0,tf),pt(x0+b.w,y0,tf),c.el?.08:.04,mt.steel,P);
   const nx=Math.ceil(b.w/6),bays=b.leg.length-1;for(let i=0;i<nx;i++){let k=nx<2?0:Math.round(i*(bays-1)/(nx-1));if(e.o==='L'&&!c.el&&k%2)k--;const a=x0+b.leg[k],d=x0+b.leg[k+1],h=bt+(c.el?c.A:c.B);for(const y of c.el?[y0,y0+D]:[y0+D]){bar(pt(a,y,bt),pt(d,y,h),.03,mt.steel,P);bar(pt(d,y,bt),pt(a,y,h),.03,mt.steel,P)}}}
  // تانكي بمكان الألواح المشالة، وبيتونة الدرج
  if(!metal){const runs=[];for(const p of s.pan)if(q.off[p.k]&&!p.s){const l=runs[runs.length-1];if(l&&l.r===p.r&&l.b===p.q-1)l.b=p.q;else runs.push({r:p.r,a:p.q,b:p.q})}
   for(const r of runs.slice(0,6)){const a=pt((r.a+r.b)/2*(e.w+.02)+e.w/2,ry(r.r)+e.D/2,0),m=add(new T3.Mesh(geom(new T3.CylinderGeometry(.5,.5,1.3,28)),mt.tank));m.position.set(a[0],a[1]+.35+.65,a[2]);occ.push(m);const l=add(new T3.Mesh(geom(new T3.CylinderGeometry(.2,.5,.18,28)),mt.tank));l.position.set(a[0],a[1]+1.74,a[2]);for(const u of [-.32,.32])bx(.12,.35,.8,a[0]+u,a[1],a[2],mt.conc)}}
  if(s.hut){const x=(s.hut[0]+1.5)-X/2;occ.push(bx(3,2.6,3,x,H,Z(s.hut[1]+1.5),mt.wall));occ.push(bx(3.2,.14,3.2,x,H+2.6,Z(s.hut[1]+1.5),mt.cap));bx(.95,2.05,.1,x,H+.05,Z(s.hut[1]),mt.black)}
  occ.push(...pans);light();if(!build.done){build.done=1;view('all')}else paint()}
 function light(){
  if(!S)return;const la=31.05*R,d=opt.dec*R,h=(opt.hour-12)*15*R,e=-Math.cos(d)*Math.sin(h),so=Math.sin(la)*Math.cos(d)*Math.cos(h)-Math.cos(la)*Math.sin(d),u=Math.sin(la)*Math.sin(d)+Math.cos(la)*Math.cos(d)*Math.cos(h),r=S.rot*R;
  // السطح مدوّر عن الجنوب، فندوّر الشمس بدله
  sunv.set(e*Math.cos(r)+so*Math.sin(r),u,so*Math.cos(r)-e*Math.sin(r)).normalize();
  const day=Math.max(0,Math.min(1,u/.45)),rad=Math.hypot(S.X,S.Y)/2+6;sun.target.position.set(0,H,0);sun.position.copy(sunv).multiplyScalar(rad*3).add(sun.target.position);
  const sh=sun.shadow.camera;sh.left=sh.bottom=-rad;sh.right=sh.top=rad;sh.near=1;sh.far=rad*7;sh.updateProjectionMatrix();
  sun.color.setHSL(.09+.03*day,.9-.5*day,.62+.3*day);sun.intensity=u>0?.45+.4*day:0;sky.intensity=.3+.16*day;sc.background=new T3.Color(0xe9b98a).lerp(new T3.Color(0xa9cff0),day);sc.fog=new T3.Fog(sc.background,70,190)}
 function shaded(){ // عدد الألواح اللي يوصلها ظل: 35 نقطة على كل لوح
  sc.updateMatrixWorld(true);if(sunv.y<=.02)return -1;const rc=new T3.Raycaster(),v=new T3.Vector3();let n=0;
  for(const p of pans){let hit=false;const others=occ.filter(o=>o!==p);for(const a of [-.46,-.23,0,.23,.46])for(const b of [-.46,-.31,-.15,0,.15,.31,.46]){if(hit)break;v.set(a,.5,b).applyMatrix4(p.matrixWorld).addScaledVector(sunv,.02);rc.set(v,sunv);hit=rc.intersectObjects(others,false).length>0}if(hit)n++}return n}
 function render(){cam.position.set(tgt.x+dist*Math.sin(ph)*Math.sin(th),Math.max(.6,tgt.y+dist*Math.cos(ph)),tgt.z+dist*Math.sin(ph)*Math.cos(th));cam.lookAt(tgt);rd.render(sc,cam)}
 const paint=()=>{if(!raf)raf=requestAnimationFrame(()=>{raf=0;render()})};
 const fit=()=>{const w=box.clientWidth,h=box.clientHeight;if(!w||!h)return;rd.setSize(w,h);cam.aspect=w/h;cam.updateProjectionMatrix();paint()};
 function view(k){const b=Math.max(S.X,S.Y),z=Math.max(1,1.35/cam.aspect);
  if(k==='top'){th=0;ph=.06;dist=(b*1.55+3)*z;tgt.set(0,H,0)}else if(k==='street'){th=-.38;ph=1.42;dist=(b*1.5+11)*z;tgt.set(0,H*.6+.5,1)}
  else if(k==='steel'){th=S.T==='elev'?-.75:S.v.hut==='w'&&S.hut?2.55:-2.55;ph=S.T==='elev'?1.36:.98;dist=(b*.75+4)*z;tgt.set(0,H+(S.T==='elev'?1.6:.5),0)}else{th=-.62;ph=.98;dist=(b*1.5+9)*z;tgt.set(0,H*.62,1.2)}paint()}
 const zoom=k=>{dist=Math.max(4,Math.min(90,dist*k));paint()};
 const pt=new Map();let moved=0,gap0=0;cv.style.touchAction='pan-y';
 cv.addEventListener('pointerdown',e=>{pt.set(e.pointerId,[e.clientX,e.clientY]);cv.setPointerCapture(e.pointerId);if(pt.size===1)moved=0;gap0=0});
 cv.addEventListener('pointermove',e=>{const o=pt.get(e.pointerId);if(!o)return;const dx=e.clientX-o[0],dy=e.clientY-o[1];pt.set(e.pointerId,[e.clientX,e.clientY]);moved+=Math.abs(dx)+Math.abs(dy);
  if(pt.size>1){const [a,b]=[...pt.values()],g=Math.hypot(a[0]-b[0],a[1]-b[1]);if(gap0)zoom(gap0/g);gap0=g;return}th-=dx*.008;ph=Math.max(.05,Math.min(1.5,ph-dy*.006));paint()});
 const drop=e=>{const had=pt.delete(e.pointerId);if(e.type==='pointerup'&&had&&!pt.size&&moved<6){const b=cv.getBoundingClientRect(),rc=new T3.Raycaster();rc.setFromCamera({x:(e.clientX-b.left)/b.width*2-1,y:1-(e.clientY-b.top)/b.height*2},cam);const h=rc.intersectObjects(occ,false)[0];if(h&&h.object.userData.k)onPick(h.object.userData.k)}};
 cv.addEventListener('pointerup',drop);cv.addEventListener('pointercancel',drop);
 cv.addEventListener('keydown',e=>{const k={ArrowLeft:[.12,0],ArrowRight:[-.12,0],ArrowUp:[0,-.08],ArrowDown:[0,.08]}[e.key];if(k){e.preventDefault();th+=k[0];ph=Math.max(.05,Math.min(1.5,ph+k[1]));paint()}else if(e.key==='+')zoom(.85);else if(e.key==='-')zoom(1.18)});
 const ro3=new ResizeObserver(fit);ro3.observe(box);fit();
 return{build,view,zoom,shaded,set(o){const f=o.floors!==opt.floors;Object.assign(opt,o);if(S){if(f&&G)build(S,Q);else{light();paint()}}},
  shot(){const w=box.clientWidth,h=box.clientHeight,r=rd.getPixelRatio();rd.setPixelRatio(Math.max(2,1800/w));rd.setSize(w,h);render();return new Promise(k=>cv.toBlob(b=>{rd.setPixelRatio(r);rd.setSize(w,h);paint();k(b)},'image/png'))}}}
