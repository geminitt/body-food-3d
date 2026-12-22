{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const LV=['','Còn yếu','Khá','Rõ'],still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const F=Object.fromEntries(FOODS.map(f=>[f[0],{id:f[0],t:f[1],g:f[2],c:f[3],use:[]}])),P=Object.fromEntries(PARTS.map(p=>[p.id,p]));
PARTS.forEach(p=>p.n.forEach(n=>n[3].split(' ').forEach(id=>F[id].use.push([p.id,n[0],n[2]]))));
const st={sel:null,food:null,tab:'part',q:''};

// ---------- biểu tượng theo nhóm thực phẩm ----------
const D='#2b1024',leaf='<path d="M16 9c1-4 4-6 8-5-1 4-4 6-8 5z" fill="#7dbb57"/>';
const ICON={
qua:c=>`<circle cx="16" cy="19" r="10" fill="${c}"/><path d="M9 18a7 7 0 0 1 5-6" stroke="#fff" stroke-opacity=".6" stroke-width="2" fill="none" stroke-linecap="round"/>${leaf}`,
rau:c=>`<path d="M16 29C5 24 5 11 16 3c11 8 11 21 0 26z" fill="${c}"/><path d="M16 30V9m0 8 5-4m-5 9 6-4m-6-1-5-4m5 9-6-4" stroke="${D}" stroke-opacity=".45" stroke-width="1.6" fill="none"/>`,
cu:c=>`<path d="M8 11c5-4 12-2 14 2 2 5-5 13-14 16-3-6-4-14 0-18z" transform="rotate(-8 16 18)" fill="${c}"/><path d="M11 17l4 1m-4 5 3 0" stroke="${D}" stroke-opacity=".4" stroke-width="1.6"/><path d="M15 10c-2-4 0-7 1-8 2 2 2 5 1 8zm2 0c1-4 4-5 6-5 0 3-2 5-6 6z" fill="#7dbb57"/>`,
ngucoc:c=>`<path d="M16 30V8" stroke="${c}" stroke-width="2"/><g fill="${c}"><ellipse cx="16" cy="6" rx="3" ry="5"/>${[11,17,23].map(y=>`<ellipse cx="11" cy="${y}" rx="2.8" ry="4.6" transform="rotate(-35 11 ${y})"/><ellipse cx="21" cy="${y}" rx="2.8" ry="4.6" transform="rotate(35 21 ${y})"/>`).join('')}</g>`,
dau:c=>`<path d="M4 22C5 12 14 5 27 5c1 12-8 21-19 21-3 0-4-2-4-4z" fill="#7dbb57"/><g fill="${c}"><circle cx="11" cy="20" r="3.6"/><circle cx="17" cy="15.5" r="3.6"/><circle cx="22.500" cy="10" r="3.1"/></g>`,
hat:c=>`<path d="M16 3c9 9 10 26 0 26S7 12 16 3z" fill="${c}"/><path d="M16 9v15M12 15c-1 4-1 7 0 9m8-9c1 4 1 7 0 9" stroke="${D}" stroke-opacity=".4" stroke-width="1.6" fill="none"/>`,
ca:c=>`<path d="M3 16c5-9 15-9 20-1l6-5v13l-6-5c-5 8-15 7-20-2z" fill="${c}"/><circle cx="9" cy="14.500" r="1.7" fill="${D}"/><path d="M14 11c2 3 2 7 0 10" stroke="${D}" stroke-opacity=".4" stroke-width="1.6" fill="none"/>`,
thit:c=>`<path d="M5 13C8 4 24 3 27 12c2 8-6 9-10 12-5 4-15 1-12-11z" fill="${c}"/><path d="M8 14C11 8 21 7 24 12" stroke="#fff" stroke-opacity=".65" stroke-width="2" fill="none"/><circle cx="13" cy="19" r="3" fill="#fff3ea"/>`,
trung:c=>`<path d="M16 3c7 0 11 11 11 16a11 10 0 0 1-22 0C5 14 9 3 16 3z" fill="#fff3ea"/><circle cx="16" cy="19" r="5.500" fill="${c}"/>`,
sua:c=>`<path d="M9 4h14l-1 5 2 4v14a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2V13l2-4z" fill="${c}"/><path d="M8 17h16v7H8z" fill="#f0708f"/>`,
nam:c=>`<path d="M12 17h8l1 10a3 3 0 0 1-3 3h-4a3 3 0 0 1-3-3z" fill="#fff3ea"/><path d="M3 18C3 8 9 4 16 4s13 4 13 14z" fill="${c}"/>`,
giavi:c=>`<path d="M10 11h12l3 5v11a3 3 0 0 1-3 3H10a3 3 0 0 1-3-3V16z" fill="#ffffff38"/><path d="M7 19h18v8a3 3 0 0 1-3 3H10a3 3 0 0 1-3-3z" fill="${c}"/><path d="M10 4h12v6H10z" fill="#f0708f"/>`,
uong:c=>`<path d="M6 6h20l-3 22a2 2 0 0 1-2 2H11a2 2 0 0 1-2-2z" fill="#ffffff38"/><path d="M7 12h18l-2 16a2 2 0 0 1-2 2H11a2 2 0 0 1-2-2z" fill="${c}"/>`};
// hình riêng cho món khác hẳn nhóm của nó
Object.assign(ICON,{i_tom:c=>`<path d="M25 7C12 3 4 11 6 20c1 5 6 8 11 7l-1-5c-3 0-5-2-5-5 0-4 5-6 13-4z" fill="${c}"/><path d="M17 27l6 3-1-6z" fill="${c}"/><path d="M25 8c3 0 4 2 5 4M8 12l5 2m-6 5 5-1m6-12-1 5" stroke="${D}" stroke-opacity=".5" stroke-width="1.6" fill="none"/>`,
i_ngao:c=>`<path d="M16 28C5 25 2 16 5 10c6-7 16-7 22 0 3 6 0 15-11 18z" fill="${c}"/><path d="M16 27V6m-1 21L8 9m9 18 7-18" stroke="${D}" stroke-opacity=".4" stroke-width="1.6" fill="none"/>`,
i_chuoi:c=>`<path d="M9 4c0 11 5 17 18 18 1 2 0 4-2 5C12 30 3 19 6 5z" fill="${c}"/><path d="M6 3h4v4H6z" fill="${D}" fill-opacity=".55"/>`,
i_dauphu:c=>`<path d="M4 12l12-6 12 6v10l-12 6-12-6z" fill="${c}"/><path d="M4 12l12 6v10L4 22z" fill="#cdbb93"/>`,
i_duahau:c=>`<path d="M3 11h26a13 13 0 0 1-26 0z" fill="#6fae4d"/><path d="M6 11h20a10 10 0 0 1-20 0z" fill="${c}"/><path d="M12 14v2m4 0v2m4-4v2" stroke="${D}" stroke-width="1.8" stroke-linecap="round"/>`});
ICON.i_hau=ICON.i_ngao;ICON.i_rongbien=ICON.rau;
const ico=f=>`<svg viewBox="0 0 32 32" aria-hidden="true">${(ICON['i_'+f.id]||ICON[f.g])(f.c)}</svg>`;
const chip=id=>`<button class="f${st.food===id&&st.tab==='food'?' on':''}" data-food="${id}">${ico(F[id])}${F[id].t}</button>`;
const lv=(n,w=1)=>`<div class="lv" title="Bằng chứng: ${LV[n]}">${w?`<span>${LV[n]}</span>`:''}${[1,2,3].map(i=>`<i class="${i<=n?'k':''}"></i>`).join('')}</div>`;
const plain=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d');

// ---------- bảng bên ----------
// thứ tự cột theo độ cao trên cơ thể để dây không chéo nhau
$('.call.l').innerHTML=['toc','nao','giap','co','gan','than','tieuhoa','da'].map(i=>b(P[i])).join('');$('.call.r').innerHTML=['mat','rang','phoi','tim','miendich','tuy','mau','xuong'].map(i=>b(P[i])).join('');$('#chips').innerHTML=PARTS.map(b).join('');
function b(p){return `<button data-part="${p.id}">${p.t}</button>`}
$('#evr').innerHTML=[[3,'Rõ','Vai trò của chất đã được xác lập, thiếu thì cơ thể gặp vấn đề.'],[2,'Khá','Nhiều nghiên cứu ủng hộ, nhưng tác dụng nhỏ hoặc chủ yếu từ quan sát.'],[1,'Còn yếu','Nghiên cứu ít, nhỏ hoặc kết quả chưa thống nhất.']].map(e=>`<div>${lv(e[0],0)}<h3>${e[1]}</h3><p>${e[2]}</p></div>`).join('');
function pane(keep){
  const B=$('#body');
  $('#t-part').setAttribute('aria-selected',st.tab==='part');$('#t-food').setAttribute('aria-selected',st.tab==='food');
  const hit=new Set(st.tab==='food'&&st.food?F[st.food].use.map(u=>u[0]):[]);
  $$('[data-part]').forEach(e=>{if(!e.closest('#body')){const on=st.tab==='part'&&st.sel===e.dataset.part;e.classList.toggle('on',on);e.classList.toggle('hit',hit.has(e.dataset.part));e.setAttribute('aria-pressed',on)}});
  if(st.tab==='part'){
    const p=P[st.sel];
    if(!p)B.innerHTML=`<h2>Chọn một bộ phận</h2><p class="role">${PARTS.length} bộ phận, ${FOODS.length} món quen thuộc. Kéo để xoay, bấm để xem.</p><div class="fs start">${PARTS.map(p=>`<button class="f" style="padding-left:14px" data-part="${p.id}">${p.t}</button>`).join('')}</div>`;
    else{const i=PARTS.indexOf(p),a=PARTS[(i+PARTS.length-1)%PARTS.length],z=PARTS[(i+1)%PARTS.length];
      B.innerHTML=`<h2>${p.t}</h2><p class="role">${p.r}</p><ul class="nut">${p.n.map(n=>`<li><div class="top"><strong>${n[0]}</strong>${lv(n[2])}</div><p>${n[1]}</p><div class="fs">${n[3].split(' ').map(chip).join('')}</div></li>`).join('')}</ul><p class="note">${p.w}</p><div class="nav"><button data-part="${a.id}">Trước: ${a.t}</button><button data-part="${z.id}" style="text-align:right">Tiếp: ${z.t}</button></div>`}
  }else{
    B.innerHTML=`<input id="q" type="search" placeholder="Tìm món, ví dụ: trứng" aria-label="Tìm món ăn" autocomplete="off"><div id="pick" hidden></div><div id="list"></div>`;
    $('#q').value=st.q;$('#q').oninput=e=>{st.q=e.target.value;list()};list();
    const f=F[st.food];if(f){const by={};f.use.forEach(u=>(by[u[0]]??=[]).push(u));
      $('#pick').hidden=false;$('#pick').innerHTML=`<h3>${ico(f)}${f.t}</h3><ul>${Object.entries(by).map(([k,u])=>`<li><button data-part="${k}"><span><b>${P[k].t}</b><small>${u.map(x=>x[1]).join('; ')}</small></span>${lv(Math.max(...u.map(x=>x[2])),0)}</button></li>`).join('')}</ul>`}
  }
  if(!keep)B.scrollTop=0;
}
function list(){const q=plain(st.q.trim()),h=Object.entries(GROUPS).map(([g,t])=>{const l=FOODS.filter(f=>f[2]===g&&(!q||plain(f[1]).includes(q)||plain(t).includes(q)));return l.length?`<div class="grp"><h3>${t}</h3><div class="fs">${l.map(f=>chip(f[0])).join('')}</div></div>`:''}).join('');$('#list').innerHTML=h||'<p class="role" style="margin-top:20px">Chưa có món này trong danh sách.</p>'}
const small=()=>innerWidth<=940;
function part(id,from){st.tab='part';st.sel=id;pane();show();try{history.replaceState(null,'',id?'#'+id:'#toan-than')}catch{}
  $('#chips .on')?.scrollIntoView({block:'nearest',inline:'center'});if(from==='body'&&small())$('#stage').scrollIntoView({behavior:still?'auto':'smooth'})}
function food(id){st.tab='food';st.food=id;pane();show();if(small())$('#stage').scrollIntoView({behavior:still?'auto':'smooth'})}
document.addEventListener('click',e=>{const a=e.target.closest('[data-part]'),f=e.target.closest('[data-food]');if(a)part(a.dataset.part===st.sel&&!a.closest('#body')&&st.tab==='part'?null:a.dataset.part,a.closest('#body')?'body':'');else if(f)food(f.dataset.food)});
$('#t-part').onclick=()=>part(st.sel);$('#t-food').onclick=()=>{st.tab='food';pane();show()};

// ---------- 3D ----------
const COL={da:'#e8ae8a',toc:'#8f5a3a',mong:'#ffd9c9',xuong:'#f3e4c8',rang:'#fff8ea',co:'#cf4a40',nao:'#f2a5a6',mat:'#f4f7f5',tim:'#de3b36',mau:'#f05a4c',phoi:'#f3a99f',gan:'#ad4530',tieuhoa:'#ee9f6d',tuy:'#f5cb6c',than:'#c2503f',miendich:'#b574d8',giap:'#f6bd3a'};
let show=()=>{},T=self.THREE;
const stage=$('#stage'),wires=$('#wires');
if(!T||!T.OrbitControls){$('#load').innerHTML='Không tải được thư viện 3D. Danh sách bên cạnh vẫn dùng được.'}else boot().catch(e=>{console.error(e);$('#load').hidden=false;$('#load').textContent='Thiết bị này không hiển thị được mô hình 3D. Danh sách vẫn dùng được.'});

async function boot(){
  T.ColorManagement.legacyMode=false;
  const R=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance'});R.setPixelRatio(Math.min(devicePixelRatio||1,2));R.outputEncoding=T.sRGBEncoding;
  stage.prepend(R.domElement);R.domElement.setAttribute('aria-hidden','true');
  const scene=new T.Scene(),cam=new T.PerspectiveCamera(28,1,.05,30),root=new T.Group();scene.add(root);
  scene.add(new T.HemisphereLight('#fff1e6','#7a4a66',.62));
  const key=new T.DirectionalLight('#fff4e4',.78),rim=new T.DirectionalLight('#ff9dbb',.7),rig=new T.Group();key.position.set(-2,2.4,3);rim.position.set(2.5,1,-3);rig.add(key,rim,key.target,rim.target);scene.add(rig);
  const oc=new T.OrbitControls(cam,R.domElement);Object.assign(oc,{enableDamping:true,dampingFactor:.09,enablePan:false,minDistance:.35,maxDistance:7,enableZoom:false,rotateSpeed:.7});
  R.domElement.style.touchAction='pan-y';
  // tải lưới, có tiến độ
  const res=await fetch('body.json');if(!res.ok)throw Error(res.status);const total=6523000,rd=res.body.getReader(),buf=[];let got=0;
  for(;;){const{done,value}=await rd.read();if(done)break;buf.push(value);got+=value.length;$('#load b').style.width=Math.min(100,got/total*100)+'%'}
  const J=JSON.parse(await new Blob(buf).text()),bin=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)).buffer;
  const O={},ghostMat=c=>new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{c:{value:new T.Color(c).convertLinearToSRGB()},a:{value:0},p:{value:2.2},b:{value:.05}},
    vertexShader:'varying vec3 n,v;void main(){vec4 m=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;v=-m.xyz;gl_Position=projectionMatrix*m;}',
    fragmentShader:'uniform vec3 c;uniform float a,p,b;varying vec3 n,v;void main(){float f=pow(1.-abs(dot(normalize(n),normalize(v))),p);gl_FragColor=vec4(c*(.75+.6*f),a*(b+f));}'});
  for(const k in J){const d=J[k],q=new Uint16Array(bin(d.v)),n=q.length/3,V=new Float32Array(n*3),s=[0,1,2].map(i=>(d.hi[i]-d.lo[i])/65535);
    for(let i=0;i<n;i++){V[i*3]=(q[i*3]*s[0]+d.lo[0])/1000;V[i*3+1]=(q[i*3+2]*s[2]+d.lo[2])/1000-.82;V[i*3+2]=-(q[i*3+1]*s[1]+d.lo[1])/1000-.095}
    const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(V,3));g.setIndex(new T.BufferAttribute(d.w===2?new Uint16Array(bin(d.f)):new Uint32Array(bin(d.f)),1));g.computeVertexNormals();g.computeBoundingBox();g.computeBoundingSphere();
    const solid=new T.Mesh(g,new T.MeshStandardMaterial({color:COL[k],roughness:k==='da'||k==='xuong'?.62:.42,metalness:0,side:T.DoubleSide})),ghost=new T.Mesh(g,ghostMat(COL[k]));
    ghost.renderOrder=k==='da'?9:3;solid.visible=ghost.visible=false;root.add(solid,ghost);const c=g.boundingBox.getCenter(new T.Vector3());
    O[k]={solid,ghost,c,box:g.boundingBox,a:0,to:0};solid.userData.k=k}
  // tim đập, phổi thở quanh tâm của chúng
  const anchor={nao:[-.03,.755,.03],mat:[.032,.712,.075],toc:[-.04,.815,.0],rang:[.012,.65,.075],giap:[-.012,.572,.02],phoi:[.085,.44,.02],tim:[.012,.42,.055],mau:[.03,.075,-.03],miendich:[.09,.29,-.03],gan:[-.06,.31,.03],tuy:[.02,.235,.03],tieuhoa:[-.05,.1,.07],than:[-.055,.21,-.03],xuong:[.09,-.42,.0],co:[-.19,.33,.0],da:[-.13,-.2,.06]};
  const A=Object.fromEntries(Object.entries(anchor).map(([k,v])=>[k,new T.Vector3(...v)]));
  let tw=null,dirty=2,idle=!still,W=1,H=1,t0=performance.now();
  const kick=()=>{dirty=Math.max(dirty,2)};
  const home=()=>{const tall=(W>620?1.98:2.06)/(2*Math.tan(14*Math.PI/180)),wide=(W>620?1.5:.86)/(2*Math.tan(14*Math.PI/180)*cam.aspect);return Math.max(tall,wide)};
  function fly(c,dist,az,el=4){const S=new T.Spherical().setFromVector3(cam.position.clone().sub(oc.target)),to=az*Math.PI/180;let d=(to-S.theta)%(2*Math.PI);if(d>Math.PI)d-=2*Math.PI;if(d<-Math.PI)d+=2*Math.PI;
    tw={t:0,c0:oc.target.clone(),c1:c.clone(),r0:S.radius,r1:dist,h0:S.theta,h1:S.theta+d,p0:S.phi,p1:(90-el)*Math.PI/180};if(still)tw.t=.999;kick()}
  function frame(ks,min=.42){const bx=new T.Box3();ks.forEach(k=>bx.union(O[k].box));const s=bx.getSize(new T.Vector3()),f=2*Math.tan(14*Math.PI/180),free=W>620?Math.max(.45,1-300/W):.86;
    return[bx.getCenter(new T.Vector3()),Math.min(home(),Math.max(min,s.y*1.55/f,Math.max(s.x,s.z)*1.15/(f*cam.aspect*free))+s.z/2)]}
  show=()=>{const p=st.tab==='part'?P[st.sel]:null,f=st.tab==='food'&&st.food?F[st.food]:null,set=(k,mode,a=0,bb=.05)=>{O[k].solid.visible=mode==='s';O[k].to=mode==='g'?a:0;O[k].ghost.material.uniforms.b.value=bb};
    for(const k in O){
      if(p){const on=p.id==='tim'?k==='tim'||k==='mau':p.id==='mau'?k==='mau':p.m.includes(k);
        if(on)set(k,'s');else if(k==='da')p.id==='toc'?set(k,'s'):set(k,'g',p.id==='co'?.28:.62);
        else if(k==='xuong'&&!['da','toc','co'].includes(p.id))set(k,'g',.2);
        else if(k==='tim'&&p.id==='mau')set(k,'g',.7,.15);
        else if(k==='rang'&&['xuong','co'].includes(p.id))set(k,'s');else if(k==='mat'&&p.id==='co')set(k,'s');else if(k==='toc'&&p.id==='da')set(k,'s');
        else set(k,'g',0)}
      else if(f){const use=new Set(f.use.map(u=>u[0])),own=PARTS.filter(q=>use.has(q.id)).some(q=>q.m.includes(k)&&(k!=='tim'||use.has('tim')));
        if(k==='da')set(k,'g',own?1.15:.6,own?.16:.05);else if(k==='xuong')set(k,'g',own?.95:.2,own?.16:.05);else if(k==='co')set(k,'g',own?.42:0,.1);
        else if(k==='mong')set(k,own?'s':'g',0);else set(k,own?'s':'g',.05)}
      else if(k==='da')set(k,'g',.62);else if(k==='xuong')set(k,'g',.34);else if(k==='co')set(k,'g',0);else if(k==='toc')set(k,'g',.3);else set(k,'s')}
    O.da.solid.material.color.set(p?.id==='toc'?'#c98f75':COL.da);
    idle=!p&&!f&&!still&&st.tab==='part';
    if(p){const ks=p.id==='toc'?['toc']:p.id==='mau'?['mau']:p.id==='tim'?['tim']:p.m;const[c,d]=frame(ks,p.id==='giap'||p.id==='mat'||p.id==='rang'?.5:.8);fly(c,d,p.az,p.id==='toc'?14:4)}
    else fly(new T.Vector3(0,W>620?-.045:-.09,0),home(),f?18:0,3);
    wire();kick()};
  // chú thích nối dây
  const line={};
  function wire(){wires.innerHTML='';const hit=new Set(st.tab==='food'&&st.food?F[st.food].use.map(u=>u[0]):[]);
    PARTS.forEach(p=>{const on=st.tab==='part'?st.sel===p.id:hit.has(p.id);if((st.sel&&st.tab==='part'||hit.size)&&!on){line[p.id]=null;return}
      const l=document.createElementNS('http://www.w3.org/2000/svg','line'),c=document.createElementNS('http://www.w3.org/2000/svg','circle');c.setAttribute('r',on?4:2.5);[l,c].forEach(e=>{e.setAttribute('class',on?'on':'off');wires.append(e)});line[p.id]={l,c}})}
  const v=new T.Vector3();let spots=[];
  function measure(){const s=stage.getBoundingClientRect();spots=Object.fromEntries($$('.call button').map(e=>{const r=e.getBoundingClientRect();return[e.dataset.part,[(e.closest('.l')?r.right:r.left)-s.left,r.top+r.height/2-s.top]]}))}
  function wires_(){PARTS.forEach(p=>{const w=line[p.id];if(!w)return;v.copy(A[p.id]).project(cam);const x=(v.x+1)/2*W,y=(1-v.y)/2*H,s=spots[p.id];w.c.setAttribute('cx',x);w.c.setAttribute('cy',y);if(W>620&&s){w.l.setAttribute('x1',s[0]);w.l.setAttribute('y1',s[1]);w.l.setAttribute('x2',x);w.l.setAttribute('y2',y)}})}
  const ro=new ResizeObserver(()=>{W=stage.clientWidth;H=stage.clientHeight;R.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix();measure();show()});
  cam.position.set(0,.2,4.6);oc.target.set(0,0,0);pane();ro.observe(stage);
  oc.addEventListener('start',()=>{tw=null;idle=false});oc.addEventListener('change',kick);
  const zoom=k=>{const d=cam.position.clone().sub(oc.target),r=Math.min(7,Math.max(.35,d.length()*k));const S=new T.Spherical().setFromVector3(d);tw={t:0,c0:oc.target.clone(),c1:oc.target.clone(),r0:S.radius,r1:r,h0:S.theta,h1:S.theta,p0:S.phi,p1:S.phi};if(still)tw.t=.999;idle=false;kick()};
  $('#zin').onclick=()=>zoom(.75);$('#zout').onclick=()=>zoom(1.33);$('#reset').onclick=()=>{if(st.tab==='food'){st.food=null;pane();show()}else part(null)};
  $('#flip').onclick=()=>{const d=cam.position.clone().sub(oc.target),S=new T.Spherical().setFromVector3(d);idle=false;fly(oc.target,d.length(),S.theta*180/Math.PI+179.9,90-S.phi*180/Math.PI)};
  R.domElement.addEventListener('wheel',e=>{if(!e.ctrlKey&&!e.metaKey&&small())return;e.preventDefault();tw=null;idle=false;const d=cam.position.clone().sub(oc.target);d.setLength(Math.min(7,Math.max(.35,d.length()*Math.exp(e.deltaY*.0012))));cam.position.copy(oc.target).add(d);kick()},{passive:false});
  // bấm thẳng vào mô hình: ưu tiên nội tạng, rồi xương, cơ, da
  let dn=null;const ray=new T.Raycaster();
  R.domElement.addEventListener('pointerdown',e=>dn=[e.clientX,e.clientY]);
  R.domElement.addEventListener('pointerup',e=>{if(!dn||Math.hypot(e.clientX-dn[0],e.clientY-dn[1])>6)return;const r=R.domElement.getBoundingClientRect();ray.setFromCamera({x:(e.clientX-r.left)/W*2-1,y:1-(e.clientY-r.top)/H*2},cam);
    const seen=Object.values(O).filter(o=>o.solid.visible).map(o=>o.solid).filter(m=>m.userData.k!=='da');
    const h=seen.map(m=>{const q=[];T.Mesh.prototype.raycast.call(m,ray,q);return q.sort((a,b)=>a.distance-b.distance)[0]}).filter(Boolean).sort((a,b)=>a.distance-b.distance)[0];
    let k=h?.object.userData.k;if(!k)for(const c of['xuong','da']){const q=[];O[c].solid.raycast(ray,q);if(q.length){k=c;break}}
    if(k){const id=k==='mong'?'toc':k;if(id!==st.sel||st.tab!=='part')part(id)}});
  let vis=true;const io=new IntersectionObserver(e=>{vis=e[0].isIntersecting;kick()});io.observe(stage);
  $('#load').hidden=true;
  let last=0;
  function tick(now){requestAnimationFrame(tick);if(!vis||document.hidden)return;const dt=Math.min(.05,(now-last)/1000);last=now;
    if(tw){tw.t=Math.min(1,tw.t+dt/1.1);const e=tw.t<.5?4*tw.t**3:1-((-2*tw.t+2)**3)/2,m=(a,z)=>a+(z-a)*e;oc.target.lerpVectors(tw.c0,tw.c1,e);cam.position.setFromSpherical(new T.Spherical(m(tw.r0,tw.r1),m(tw.p0,tw.p1),m(tw.h0,tw.h1))).add(oc.target);if(tw.t>=1){tw=null;t0=now}kick()}
    else if(idle){const a=Math.sin((now-t0)/3800)*.5,d=cam.position.clone().sub(oc.target),S=new T.Spherical().setFromVector3(d);S.theta=a;cam.position.setFromSpherical(S).add(oc.target);kick()}
    for(const k in O){const o=O[k];if(Math.abs(o.a-o.to)>.002){o.a=still?o.to:o.a+(o.to-o.a)*Math.min(1,dt*7);kick()}else o.a=o.to;o.ghost.material.uniforms.a.value=o.a;o.ghost.visible=o.a>.004}
    if(!still)for(const[k,on]of[['tim',st.tab==='part'&&st.sel==='tim'],['phoi',st.tab==='part'&&st.sel==='phoi']]){const m=O[k].solid,q=now/1000,s=!on?1:k==='tim'?1+.035*Math.max(0,Math.sin(q*7.2))**4+.02*Math.max(0,Math.sin(q*7.2-1.1))**4:1+.022*(1+Math.sin(q*1.5));if(m.scale.x!==s){m.scale.setScalar(s);m.position.copy(O[k].c).multiplyScalar(1-s);kick()}}
    oc.update();if(dirty>0){dirty--;rig.quaternion.copy(cam.quaternion);R.render(scene,cam);wires_()}}
  requestAnimationFrame(tick);
}
const go=()=>{const h=location.hash.slice(1);if(P[h]&&h!==st.sel){st.sel=h;st.tab='part'}else if(h==='toan-than')st.sel=null;pane();show()};
addEventListener('hashchange',go);
const hot=self.claude?.hot,start=d=>{Object.assign(st,d?.sel!==undefined?d:{});go()};hot?.snapshot?.(()=>({...st}));hot?.ready?hot.ready(start):start(hot?.data);
addEventListener('claude:export',e=>e.detail.setRows('#body',PARTS.flatMap(p=>p.n.map(n=>({'Bộ phận':p.t,'Chất':n[0],'Vai trò':n[1],'Bằng chứng':LV[n[2]],'Thực phẩm':n[3].split(' ').map(i=>F[i].t).join(', ')})))));
}
