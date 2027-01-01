const R=s=>()=>{let t=s+=0x6D2B79F5;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296};
let T,EX;
window.AR3D={async build(o){
if(!T){T=await import('https://cdn.jsdelivr.net/npm/three@0.160.0/+esm');EX=(await import('https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/exporters/GLTFExporter.js/+esm')).GLTFExporter}
const rnd=R(7),H=o.h/100,type=o.type,{Vector3:V3,Matrix4:M4,Quaternion:Q,Euler:E}=T,scene=new T.Scene(),mats={},G={};
const mt=c=>mats[c]||(mats[c]=new T.MeshStandardMaterial({color:c,roughness:.75,side:T.DoubleSide}));
const add=(c,v,ix,m)=>{const g=G[c]||(G[c]={p:[],i:[]}),b0=g.p.length/3,t=new V3();for(let k=0;k<v.length;k+=3){t.set(v[k],v[k+1],v[k+2]).applyMatrix4(m);g.p.push(t.x,t.y,t.z)}for(const j of ix)g.i.push(b0+j)};
const sword=t=>Math.max(.04,t<.15?.6+t*2.7:1-Math.pow((t-.15)/.85,1.5)),leaf=t=>Math.max(.03,Math.sin(Math.PI*Math.pow(t,.7))),thin=t=>1-t*.6;
const blade=(L,w,bend,tw,pf,wz)=>{const S=8,v=[],ix=[];for(let i=0;i<=S;i++){const t=i/S,x=bend*L*t*t,y=L*t,h=w*pf(t)/2,a=tw*t;if(wz)v.push(x,y,-h,x,y,h);else v.push(x-Math.cos(a)*h,y,-Math.sin(a)*h,x+Math.cos(a)*h,y,Math.sin(a)*h)}for(let i=0;i<S;i++){const a=2*i;ix.push(a,a+2,a+1,a+1,a+2,a+3)}return[v,ix]};
const mx=(x,y,z,ry,rz)=>new M4().compose(new V3(x,y,z),new Q().setFromEuler(new E(0,ry,rz,'YXZ')),new V3(1,1,1));
const ph=Math.min(.38,Math.max(.12,H*.2)),pr=Math.min(.24,Math.max(.08,.07+H*.06)),Fh=H-ph,y0=ph*.95,gc='#2f7d4a',gc2='#25683c',col=i=>i%2?gc:gc2;
const pot=new T.Mesh(new T.LatheGeometry([[0,0],[.62,0],[.7,.06],[1,1],[1.06,1],[1.06,.96]].map(a=>new T.Vector2(a[0]*pr,a[1]*ph)),32),mt('#b5651d'));scene.add(pot);
const soil=new T.Mesh(new T.CylinderGeometry(pr*.98,pr*.98,.01,32),mt('#3b2a1d'));soil.position.y=ph*.94;scene.add(soil);
if(type=='snake'){for(let i=0;i<16;i++){const L=Fh*(.55+.45*rnd()),r=pr*.55*rnd(),a=rnd()*6.28,[v,ix]=blade(L,Math.min(.09,Math.max(.03,Fh*.1)),.12+.1*rnd(),1.2*rnd(),sword);add(col(i),v,ix,mx(Math.cos(a)*r,y0,Math.sin(a)*r,a,-.12*rnd()))}}
else if(type=='palm'){for(let i=0;i<9;i++){const a=i*2.4,ln=.15+.5*i/9,L=Fh*(.85-.25*rnd()*i/9),bx=.45,F=mx(Math.cos(a)*pr*.15,y0,Math.sin(a)*pr*.15,a,-ln);let[v,ix]=blade(L,.012,bx,0,thin);add(gc2,v,ix,F);
for(let k=2;k<=14;k++){const s=k/15,x=bx*L*s*s,y=L*s,tg=new V3(2*bx*s,1,0).normalize(),ll=L*.3*(Math.sin(Math.PI*s)*.6+.4);for(const sg of[-1,1]){const d=new V3(tg.x*.6,tg.y*.6-.3,sg*.8).normalize(),q=new Q().setFromUnitVectors(new V3(0,1,0),d);[v,ix]=blade(ll,Math.max(.012,Fh*.022),-.1,0,sword);add(gc,v,ix,F.clone().multiply(new M4().compose(new V3(x,y,0),q,new V3(1,1,1))))}}}}
else if(type=='tree'){const th=Fh*.8,tr=.012+Fh*.012,tk=new T.Mesh(new T.CylinderGeometry(tr*.6,tr,th,8),mt('#6b4a2b'));tk.position.y=y0+th/2;scene.add(tk);
for(let i=0;i<22;i++){const t=i/22,L=Fh*(.16+.1*rnd())*(1.15-.5*t),[v,ix]=blade(L,L*.7,.25,0,leaf,1);add(col(i),v,ix,mx(0,y0+th*(.25+.75*t),0,i*2.4,-(1.1-.4*t)))}}
else if(type=='clump'){for(let i=0;i<22;i++){const L=Fh*(.5+.5*rnd()),a=i*2.4,tl=.15+.8*rnd(),r=pr*.4*rnd(),F=mx(Math.cos(a)*r,y0,Math.sin(a)*r,a,-tl);let[v,ix]=blade(L*.7,.008,0,0,thin);add(gc2,v,ix,F);const tp=new V3(0,L*.7,0).applyMatrix4(F);[v,ix]=blade(L*.55,L*.45,.3,0,leaf,1);add(col(i),v,ix,mx(tp.x,tp.y,tp.z,a,-(tl+.5)))}}
else if(type=='flower'){const Rr=Fh*.42,ic=new T.IcosahedronGeometry(Fh*.045,0).attributes.position.array;
for(let i=0;i<70;i++){const a=rnd()*6.28,e=rnd()*1.3,c0=Math.cos(a)*Math.sin(e)*Rr,c1=y0+Fh*.45+Math.cos(e)*Rr*.9,c2=Math.sin(a)*Math.sin(e)*Rr,[v,ix]=blade(Fh*.16,Fh*.12,.2,0,leaf,1);add(col(i),v,ix,mx(c0,c1,c2,-a,-(.5+e*.6)));
if(i%3==0)add(o.fc,Array.from(ic),Array.from({length:ic.length/3},(_,k)=>k),new M4().makeTranslation(c0*1.05,c1+.01,c2*1.05))}
const tk=new T.Mesh(new T.CylinderGeometry(.01,.015,Fh*.45,6),mt('#6b4a2b'));tk.position.y=y0+Fh*.22;scene.add(tk)}
else{for(let r=0;r<3;r++){const n=8+r*3;for(let i=0;i<n;i++){const a=i*6.28/n+r,L=Fh*(.6-.12*r),[v,ix]=blade(L,L*.42,-.15,0,leaf,1);add(col(i+r),v,ix,mx(0,y0,0,a,-(.25+r*.45)))}}}
for(const c in G){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(G[c].p,3));g.setIndex(G[c].i);g.computeVertexNormals();scene.add(new T.Mesh(g,mt(c)))}
const buf=await new Promise((res,rej)=>new EX().parse(scene,res,rej,{binary:true}));
return URL.createObjectURL(new Blob([buf],{type:'model/gltf-binary'}))}};
