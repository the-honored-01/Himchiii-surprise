import * as THREE from './vendor/three.module.min.js';

// Everything is modeled from geometry. No rendered video, model downloads or external textures.
export function mountMoonflower(host,initial){
  const renderer=new THREE.WebGLRenderer({antialias:true,alpha:true,powerPreference:'low-power'});
  renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.6));
  renderer.setClearColor(0x000000,0);
  renderer.outputColorSpace=THREE.SRGBColorSpace;
  renderer.toneMapping=THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure=1.22;
  renderer.domElement.setAttribute('aria-hidden','true');
  host.append(renderer.domElement);
  const scene=new THREE.Scene();
  const camera=new THREE.OrthographicCamera(-4,4,3.6,-3.6,.1,60);
  const target=new THREE.Vector3(0,1.18,0);
  camera.position.set(5.4,4.1,10.5);camera.lookAt(target);
  scene.add(new THREE.HemisphereLight(0xc4cfff,0x554136,2.35));
  const key=new THREE.DirectionalLight(0xffdfc1,3.2);key.position.set(-4,7,5);scene.add(key);
  const rim=new THREE.DirectionalLight(0x94dbff,2.45);rim.position.set(5,3,-5);scene.add(rim);
  const lavender=new THREE.PointLight(0xdac3ff,9,10,2);lavender.position.set(-2.6,2.4,1.9);scene.add(lavender);
  const world=new THREE.Group();scene.add(world);
  const mat=(color,roughness=.73,metalness=0)=>new THREE.MeshStandardMaterial({color,roughness,metalness});
  const sphereGeometry=new THREE.SphereGeometry(1,24,16);
  const leafMat=mat(0x549b72,.72),stemMat=mat(0x387955,.87),grassMat=mat(0x547d62,.92), paleGrass=mat(0x9ab480);
  const mesh=(geometry,material,parent=world)=>{
    const m=new THREE.Mesh(geometry,material);parent.add(m);return m;
  };
  function ellipsoid(parent,material,x,y,z,sx,sy,sz){
    const m=mesh(sphereGeometry,material,parent);m.position.set(x,y,z);m.scale.set(sx,sy,sz);return m;
  }
  function tube(parent,material,points,radius=.035,segments=24){
    return mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map(p=>new THREE.Vector3(...p))),segments,radius,8,false),material,parent);
  }
  function cylinder(parent,material,a,b,ra,rb=ra,n=12){
    const start=new THREE.Vector3(...a),end=new THREE.Vector3(...b),d=end.clone().sub(start);
    const m=mesh(new THREE.CylinderGeometry(rb,ra,d.length(),n),material,parent);
    m.position.copy(start.add(end).multiplyScalar(.5));m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());return m;
  }
  let seedNum=618;
  const rand=()=>{seedNum=(seedNum*1664525+1013904223)>>>0;return seedNum/4294967296;};
  // A jewel-like floating island with a soft moss surface and layers of rock.
  const base=mesh(new THREE.CylinderGeometry(2.42,1.65,.5,64),mat(0x554a63));base.position.y=-.45;
  const rock=mesh(new THREE.CylinderGeometry(1.95,.72,.68,12),mat(0x463a55));rock.position.y=-.93;rock.rotation.y=.1;
  const under=mesh(new THREE.CylinderGeometry(.8,.26,.48,8),mat(0x302d48));under.position.y=-1.46;
  const moss=mesh(new THREE.CylinderGeometry(2.47,2.38,.24,64),mat(0x638b71));moss.position.y=-.12;
  const soil=mesh(new THREE.CylinderGeometry(.91,1,.08,48),mat(0x76584e));soil.position.y=.035;
  // Mossy pebbles, grasses and tiny wildflowers frame the central flower.
  for(let i=0;i<46;i++){
    const a=rand()*Math.PI*2,r=1.25+rand()*1.05;
    const x=Math.cos(a)*r,z=Math.sin(a)*r;
    if(i%4===0){const p=ellipsoid(world,mat([0xb9a899,0xa693b2,0x8b9f9b][i%3]),x,.048,z,.11+rand()*.08,.07+rand()*.045,.1+rand()*.1);p.rotation.y=a;}
    else{
      const tuft=new THREE.Group();tuft.position.set(x,.01,z);tuft.rotation.y=a;world.add(tuft);
      for(let j=0;j<3;j++){
        const blade=mesh(new THREE.ConeGeometry(.035,.13+rand()*.23,5),j===1?paleGrass:grassMat,tuft);blade.position.set((j-1)*.045,.1,0);blade.rotation.z=(j-1)*.27;
      }
      if(i%5===0){
        const y=.28+rand()*.17;cylinder(tuft,stemMat,[0,.08,0],[0,y,0],.014);
        const small=mat(i%2?0xfbc6d1:0xf1dfb0);for(let k=0;k<5;k++){const a=k*Math.PI*2/5;ellipsoid(tuft,small,Math.cos(a)*.065,y,Math.sin(a)*.065,.06,.035,.06);}
        ellipsoid(tuft,mat(0xe5b45d),0,y+.025,0,.04,.035,.04);
      }
    }
  }
  // Tiny seated bunny, sculpted from rounded forms.
  const bunny=new THREE.Group();world.add(bunny);bunny.position.set(-1.31,.035,.76);bunny.rotation.y=-.5;
  const fur=mat(0xfff0df,.96),inner=mat(0xe2a9b8),noseMat=mat(0xb77c90),eyeMat=mat(0x352b43,.36),cheekMat=mat(0xf1c0c6,.95);
  ellipsoid(bunny,fur,0,.35,0,.37,.43,.31);
  ellipsoid(bunny,fur,0,.79,.035,.32,.29,.29);
  const ears=[];
  for(const sign of [-1,1]){
    const ear=new THREE.Group();ear.position.set(sign*.145,.99,0);ear.rotation.z=sign*-.16;bunny.add(ear);ears.push(ear);
    ellipsoid(ear,fur,0,.28,0,.105,.33,.1);
    ellipsoid(ear,inner,0,.29,.079,.056,.235,.025);
    ellipsoid(bunny,fur,sign*.22,.12,.17,.18,.125,.2);
    ellipsoid(bunny,fur,sign*.12,.36,.25,.095,.15,.11);
    ellipsoid(bunny,eyeMat,sign*.135,.82,.282,.043,.058,.029);
    ellipsoid(bunny,cheekMat,sign*.195,.715,.253,.062,.036,.02);
  }
  ellipsoid(bunny,noseMat,0,.744,.318,.045,.031,.022);
  ellipsoid(bunny,fur,0,.3,-.31,.17,.16,.17);
  // Seed and a real growing stem, tendrils and curved leaves.
  const seed=ellipsoid(world,mat(0xd9a96b,.42,.12),0,.12,0,.2,.11,.15);seed.rotation.z=-.27;
  const plant=new THREE.Group();world.add(plant);plant.position.y=.08;
  tube(plant,stemMat,[[0,0,0],[-.11,.6,.04],[-.04,1.22,0],[.11,1.86,-.01],[.04,2.43,0]],.052,36);
  const leaves=[];
  for(const [y,sign,z] of [[.6,-1,.02],[1.02,1,-.06],[1.48,-1,-.03],[1.91,1,.02]]){
    const group=new THREE.Group();group.position.set(sign*.03,y,z);group.rotation.z=sign*-.57;plant.add(group);
    cylinder(group,stemMat,[0,0,0],[sign*.27,.27,0],.022,.012);
    const leaf=ellipsoid(group,leafMat,sign*.39,.39,0,.16,.38,.064);leaf.rotation.z=sign*-.83;
    tube(group,mat(0xabc49a),[[sign*.16,.17,.025],[sign*.37,.39,.065],[sign*.61,.55,.02]],.009,14);
    leaves.push(group);
  }
  const flower=new THREE.Group();flower.position.set(.04,2.42,0);plant.add(flower);
  // Flower petals are double-sided curved surfaces: the joints actually unfold.
  function petalGeometry(length,width,bend){
    const vertices=[],indices=[],u=16,v=12;
    for(let j=0;j<=u;j++){
      const t=j/u,span=Math.pow(Math.sin(Math.PI*t),.72)*width;
      for(let i=0;i<=v;i++){
        const q=i/v*2-1;
        vertices.push(q*span,t*length,bend*t*t+.19*q*q*Math.sin(t*Math.PI)+.055*Math.sin(q*3.8+t*5)*t);
      }
    }
    for(let j=0;j<u;j++)for(let i=0;i<v;i++){const k=j*(v+1)+i;indices.push(k,k+1,k+v+1,k+1,k+v+2,k+v+1);}
    const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));geo.setIndex(indices);geo.computeVertexNormals();return geo;
  }
  const petalMats=[0xeca49c,0xffd1ad,0xffe4c1].map(c=>new THREE.MeshStandardMaterial({color:c,roughness:.53,metalness:0,side:THREE.DoubleSide}));
  const petals=[];
  for(let layer=0;layer<3;layer++){
    const count=[8,7,5][layer],len=[1.02,.78,.57][layer],width=[.335,.25,.16][layer];
    for(let k=0;k<count;k++){
      const radial=new THREE.Group();radial.rotation.y=k*Math.PI*2/count+layer*.27;flower.add(radial);
      const joint=new THREE.Group();joint.position.z=.035+(.025*(2-layer));radial.add(joint);joint.position.y=layer*.035;
      mesh(petalGeometry(len,width,.17),petalMats[layer],joint);
      petals.push({joint,layer,k});
    }
  }
  const center=new THREE.Group();flower.add(center);
  ellipsoid(center,mat(0xecc373,.45),0,.18,0,.19,.16,.19);
  for(let i=0;i<10;i++){
    const a=i*Math.PI*2/10,x=Math.cos(a)*.15,z=Math.sin(a)*.15;
    cylinder(center,mat(0xecc06b),[x*.5,.13,z*.5],[x,.32,z],.013);
    ellipsoid(center,mat(0xffe2a0,.45),x,.33,z,.041,.04,.041);
  }
  const collar=ellipsoid(flower,stemMat,0,-.035,0,.19,.1,.19);
  // Brass watering vessel with handle, tilted spout, and falling droplets.
  const watering=new THREE.Group();world.add(watering);watering.position.set(1.7,.48,.5);
  const canMat=mat(0xa9c7c0,.34,.38),goldMat=mat(0xf3c790,.39,.34);
  const can=mesh(new THREE.CylinderGeometry(.39,.31,.55,32),canMat,watering);
  const lid=mesh(new THREE.CylinderGeometry(.38,.38,.04,32),goldMat,watering);lid.position.y=.28;
  const handle=mesh(new THREE.TorusGeometry(.28,.035,9,32),canMat,watering);handle.position.set(.4,.07,0);
  cylinder(watering,canMat,[-.29,-.1,0],[-.83,.22,0],.12,.052);
  cylinder(watering,goldMat,[-.83,.22,0],[-.91,.26,0],.08,.1);
  const droplets=new THREE.Group();world.add(droplets);const dropMat=new THREE.MeshBasicMaterial({color:0x9be1f3,transparent:true,opacity:.86});
  for(let i=0;i<16;i++)ellipsoid(droplets,dropMat,0,0,0,.035,.08,.035);
  // Airborne sparkles, rendered with a generated radial alpha texture.
  const textureCanvas=document.createElement('canvas');textureCanvas.width=64;textureCanvas.height=64;const ctx=textureCanvas.getContext('2d');
  const glow=ctx.createRadialGradient(32,32,1,32,32,32);glow.addColorStop(0,'#fff');glow.addColorStop(.28,'#fff');glow.addColorStop(.52,'#ffffff75');glow.addColorStop(1,'#ffffff00');ctx.fillStyle=glow;ctx.fillRect(0,0,64,64);
  const tex=new THREE.CanvasTexture(textureCanvas);
  const particleData=[],particlePositions=new Float32Array(105*3);
  for(let i=0;i<105;i++)particleData.push({radius:1.1+rand()*3,angle:rand()*Math.PI*2,y:-.5+rand()*4.5,pace:.07+rand()*.1,offset:rand()*Math.PI*2});
  const particleGeo=new THREE.BufferGeometry();particleGeo.setAttribute('position',new THREE.BufferAttribute(particlePositions,3));
  const points=new THREE.Points(particleGeo,new THREE.PointsMaterial({color:0xffe3b3,size:.12,map:tex,transparent:true,opacity:.75,depthWrite:false,blending:THREE.AdditiveBlending}));scene.add(points);
  const halo=new THREE.Group();world.add(halo);halo.position.set(0,.09,0);const ringMat=new THREE.MeshBasicMaterial({color:0xf9d8a5,transparent:true,opacity:.7});
  const ring=mesh(new THREE.TorusGeometry(2.68,.012,6,100),ringMat,halo);ring.rotation.x=Math.PI/2;
  const orbitStars=[];for(let i=0;i<6;i++){const star=mesh(new THREE.OctahedronGeometry(.08),ringMat,halo);orbitStars.push(star);}
  let desired={...initial},growth=initial.water/3,opening=initial.bloomed?1:0,pourTime=-100,hold=0,visible=true,frame=0,last=performance.now(),mouseX=0,mouseY=0;
  const mq=matchMedia('(prefers-reduced-motion: reduce)');
  const palettes={peach:[0xeca49c,0xffc6ad,0xffe1ad],lilac:[0xb49ce3,0xd4baf4,0xeee0ff],rose:[0xd66b91,0xf79ab4,0xffc4c9]};
  function setState(next){
    if(next.water>desired.water)pourTime=performance.now();
    desired={...next};const palette=palettes[desired.color]||palettes.peach;petalMats.forEach((material,i)=>material.color.setHex(palette[i]));
    wake();
  }
  function size(){
    const w=Math.max(1,host.clientWidth),h=Math.max(1,host.clientHeight),aspect=w/h;
    const halfH=Math.max(3.05,3.05/aspect);
    camera.left=-halfH*aspect;camera.right=halfH*aspect;camera.top=halfH;camera.bottom=-halfH;camera.updateProjectionMatrix();renderer.setSize(w,h,false);wake();
  }
  function draw(now){
    frame=0;const dt=Math.min((now-last)/1000,.08);last=now;const t=now/1000;
    const ease=mq.matches?1:1-Math.exp(-dt*4.6);
    growth+=(desired.water/3-growth)*ease;
    opening+=((desired.bloomed?1:hold*.92)-opening)*ease;
    const grow=Math.max(.015,growth);plant.visible=growth>.012;plant.scale.set(.7+.3*grow,grow,.7+.3*grow);seed.scale.setScalar(Math.max(.02,1-growth)*.15);seed.visible=growth<.98;
    leaves.forEach((leaf,i)=>{const z=Math.max(.001,Math.min(1,growth*3.9-.48*i));leaf.scale.setScalar(z);});
    flower.scale.setScalar(Math.max(.001,Math.min(1,(growth-.56)*2.5)));
    petals.forEach(({joint,layer,k})=>{const closed=[-.19,-.27,-.36][layer],open=[1.23,.94,.56][layer];joint.rotation.x=closed+(open-closed)*opening;});
    center.scale.setScalar(Math.max(.01,opening));center.visible=opening>.08;
    const pouring=(now-pourTime)/1000;
    watering.visible=!desired.bloomed&&(desired.water<3||pouring<1.6);
    const wave=pouring>=0&&pouring<=1.6?Math.sin(Math.PI*Math.min(1,pouring/1.6)):0;
    watering.position.set(1.67-.46*wave,.55+1.52*wave,.65);watering.rotation.z=.86*wave;
    droplets.visible=pouring>.18&&pouring<1.23;
    if(droplets.visible)droplets.children.forEach((d,i)=>{const p=(pouring*3+i/16)%1;d.position.set(.65-p*.67+(i%3-.8)*.035,1.62-p*1.55,.58-p*.48);});
    const motion=mq.matches?0:1;
    bunny.position.y=.035+Math.sin(t*1.9)*.019*motion;ears.forEach((e,i)=>e.rotation.z=(i===0?1:-1)*.16+Math.sin(t*1.4+i)*.04*motion);
    plant.rotation.z=Math.sin(t*.9)*.017*motion;
    world.rotation.y+=(mouseX*.16-world.rotation.y)*.045;
    camera.position.y+=(4.1+mouseY*.24-camera.position.y)*.036;camera.lookAt(target);
    halo.visible=desired.kept;halo.rotation.y=t*.15*motion;
    orbitStars.forEach((s,i)=>{const a=i*Math.PI/3;s.position.set(Math.cos(a)*2.68,.01,Math.sin(a)*2.68);s.rotation.y=t*motion;});
    for(let i=0;i<particleData.length;i++){const p=particleData[i],a=p.angle+t*p.pace*motion;particlePositions[i*3]=Math.cos(a)*p.radius;particlePositions[i*3+1]=p.y+Math.sin(t*.8+p.offset)*.17*motion;particlePositions[i*3+2]=Math.sin(a)*p.radius;}
    particleGeo.attributes.position.needsUpdate=true;
    renderer.render(scene,camera);
    if(visible&&!document.hidden&&(!mq.matches||(pouring>=0&&pouring<1.6)))frame=requestAnimationFrame(draw);
  }
  function wake(){if(!frame&&visible&&!document.hidden){last=performance.now();frame=requestAnimationFrame(draw);}}
  const resize=new ResizeObserver(size);resize.observe(host);
  const observer=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible)wake();else if(frame){cancelAnimationFrame(frame);frame=0;}},{rootMargin:'80px'});observer.observe(host);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)wake();});
  host.addEventListener('pointermove',e=>{const r=host.getBoundingClientRect();mouseX=(e.clientX-r.left)/r.width*2-1;mouseY=(e.clientY-r.top)/r.height*2-1;wake();});
  host.addEventListener('pointerleave',()=>{mouseX=mouseY=0;});
  renderer.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();host.parentElement.dataset.renderer='fallback';renderer.domElement.hidden=true;if(frame){cancelAnimationFrame(frame);frame=0;}});
  renderer.domElement.addEventListener('webglcontextrestored',()=>{renderer.domElement.hidden=false;host.parentElement.dataset.renderer='three';wake();});
  setState(initial);size();if(frame){cancelAnimationFrame(frame);frame=0;}draw(performance.now());host.parentElement.dataset.renderer='three';
  return {setState,setHold(value){hold=value;wake();}};
}
