// Egzersiz verisi + hareket eden manken
import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';

const QUAD=['rectus_femoris_muscle','vastus_lateralis_muscle','vastus_medialis_muscle','vastus_intermedius_muscle'];
const HAM=['semitendinosus_muscle','semimembranosus_muscle','long_head_of_biceps_femoris'];
const CALF=['soleus_muscle','lateral_head_of_gastrocnemius','medial_head_of_gastrocnemius'];
const ABS=['rectus_abdominis_muscle','external_abdominal_oblique_muscle','internal_abdominal_oblique_muscle','transversus_abdominis_muscle'];
const BEL=['iliocostalis_lumborum_muscle','longissimus_thoracis_muscle','multifidus_lumborum_muscle'];
const PEC=['sternocostal_head_of_pectoralis_major_muscle','clavicular_head_of_pectoralis_major_muscle','abdominal_part_of_pectoralis_major_muscle'];
const TRI=['lateral_head_of_triceps_brachii','long_head_of_triceps_brachii','medial_head_of_triceps_brachii'];
const RC=['supraspinatus_muscle','infraspinatus_muscle','teres_minor_muscle','subscapularis_muscle'];
const KAVRA=['flexor_digitorum_profundus','humero-ulnar_head_of_flexor_digitorum_superficialis','radial_head_of_flexor_digitorum_superficialis','flexor_carpi_radialis','humeral_head_of_flexor_carpi_ulnaris','ulnar_head_of_flexor_carpi_ulnaris','flexor_pollicis_longus'];

// a: ana, y: yardımcı, d: dengeleyici. tint: mankende bölge rengi
export const EGZ=[
 {id:'squat',ad:'Squat',alt:'Çömelme',
  anlat:'Kalça ve dizden bükülerek çömelip kalkma. Bacak ve kalçanın temel hareketi.',
  faz:['İniş: kaslar uzayarak frenler (eksantrik)','Kalkış: kaslar kısalarak iter (konsantrik)'],
  ipucu:['Topuklar yerden kalkmasın','Dizler ayak uçlarıyla aynı yöne baksın','Sırt düz, göğüs açık'],
  a:[...QUAD,'gluteus_maximus_muscle'],
  y:['adductor_magnus','soleus_muscle',...HAM],
  d:[...ABS,...BEL,'adductor_longus','adductor_brevis','lateral_head_of_gastrocnemius','medial_head_of_gastrocnemius','gluteus_medius_muscle','gluteus_minimus_muscle','tibialis_anterior_muscle'],
  tint:{thigh:'a',pel:'a',shin:'y',abd:'d',chest:'d'}},
 {id:'sinav',ad:'Şınav',alt:'Push-up',
  anlat:'Vücut düz bir tahta gibi, kollar bükülüp açılarak göğüs yere yaklaştırılır ve itilir.',
  faz:['İniş: göğüs ve arka kol frenler','İtiş: göğüs ve arka kol iter'],
  ipucu:['Kalça düşmesin, vücut tek çizgi','Dirsekler gövdeye 45° açıyla','Göğüs yere yaklaşana kadar in'],
  a:[...PEC,...TRI],
  y:['clavicular_part_of_deltoid_muscle','serratus_anterior_muscle','coracobrachialis_muscle','pectoralis_minor_muscle','anconeus_muscle'],
  d:[...ABS,...BEL,...RC,'gluteus_maximus_muscle','rectus_femoris_muscle','vastus_lateralis_muscle','vastus_medialis_muscle','transverse_part_of_trapezius_muscle','ascending_part_of_trapezius_muscle'],
  tint:{chest:'a',uarm:'a',farm:'y',abd:'d',pel:'d',thigh:'d'}},
 {id:'barfiks',ad:'Barfiks',alt:'Pull-up',
  anlat:'Bara asılıp çeneyi barın üstüne çıkaracak şekilde vücudu yukarı çekme. Sırtın en güçlü hareketi.',
  faz:['Çekiş: kanat kası dirseği aşağı çeker','İniş: kontrollü, kollar tam açılana kadar'],
  ipucu:['Sallanmadan, kontrollü çek','Kürek kemiklerini aşağı ve geriye topla','Altta kolları tam aç'],
  a:['latissimus_dorsi_muscle','teres_major_muscle'],
  y:['long_head_of_biceps_brachii','short_head_of_biceps_brachii','brachialis_muscle','brachioradialis_muscle','rhomboid_major_muscle','rhomboid_minor_muscle','ascending_part_of_trapezius_muscle','transverse_part_of_trapezius_muscle','scapular_spinal_part_of_deltoid_muscle','sternocostal_head_of_pectoralis_major_muscle','long_head_of_triceps_brachii',...KAVRA],
  d:[...ABS,...BEL,...RC],
  tint:{chest:'a',uarm:'y',farm:'y',abd:'d'}},
 {id:'lunge',ad:'Lunge',alt:'Öne hamle (split squat)',
  anlat:'Ayaklar önde-arkada açık, arka diz yere yaklaşana kadar inip kalkma. Tek bacak ağırlıklı çalışır.',
  faz:['İniş: öndeki bacak frenler','Kalkış: öndeki bacak iter'],
  ipucu:['Ön diz ayak ucunu çok geçmesin','Gövde dik','Arka diz yere değmeden dur'],
  a:[...QUAD,'gluteus_maximus_muscle'],
  y:['adductor_magnus',...HAM,...CALF],
  d:[...ABS,...BEL,'gluteus_medius_muscle','gluteus_minimus_muscle','tensor_fasciae_latae','tibialis_anterior_muscle','fibularis_longus_muscle','fibularis_brevis_muscle','quadratus_lumborum_muscle'],
  tint:{thigh:'a',pel:'a',shin:'y',abd:'d'}},
 {id:'mekik',ad:'Mekik',alt:'Sit-up',
  anlat:'Sırtüstü, dizler bükülü; gövde yerden kaldırılıp oturur pozisyona gelinir.',
  faz:['Kalkış: karın kası gövdeyi büker','İniş: kontrollü, sırt yere yavaşça'],
  ipucu:['Boynu ellerle çekme','Önce omuzlar, sonra bel kalksın','Ayaklar yerde sabit'],
  a:['rectus_abdominis_muscle','psoas_major','iliacus_muscle'],
  y:['external_abdominal_oblique_muscle','internal_abdominal_oblique_muscle','rectus_femoris_muscle','tensor_fasciae_latae','sartorius_muscle'],
  d:['transversus_abdominis_muscle','sternocleidomastoid_muscle'],
  tint:{abd:'a',pel:'y',thigh:'y',chest:'d'}},
 {id:'plank',ad:'Plank',alt:'Dirsek üstü durma',
  anlat:'Dirsekler omuz altında, vücut düz bir çizgide sabit tutulur. Hareket yok, kaslar sürekli kasılı.',
  faz:['Sabit tutuş (izometrik): kas boyu değişmeden çalışır','30–60 sn tut, nefesi tutma'],
  ipucu:['Kalça ne yukarıda ne aşağıda','Karnı içe çek, kalçayı sık','Boyun gövdeyle aynı hizada'],
  a:['rectus_abdominis_muscle','transversus_abdominis_muscle','external_abdominal_oblique_muscle','internal_abdominal_oblique_muscle'],
  y:['gluteus_maximus_muscle','serratus_anterior_muscle','clavicular_part_of_deltoid_muscle'],
  d:['psoas_major','iliacus_muscle','sternocostal_head_of_pectoralis_major_muscle','clavicular_head_of_pectoralis_major_muscle',...QUAD.slice(0,3),...BEL,'transverse_part_of_trapezius_muscle','ascending_part_of_trapezius_muscle','long_head_of_triceps_brachii'],
  tint:{abd:'a',pel:'y',uarm:'y',chest:'d',thigh:'d'}},
];
export const ROL={a:{ad:'Ana kas',renk:'#ff3b30'},y:{ad:'Yardımcı',renk:'#ff9f0a'},d:{ad:'Dengeleyici',renk:'#ffd60a'}};
// kas adı -> [{egz, rol}]
export const KAS_EGZ={};EGZ.forEach(e=>['a','y','d'].forEach(r=>e[r].forEach(k=>(KAS_EGZ[k]=KAS_EGZ[k]||[]).push({e,r}))));

// ---------- Pozlar ----------
// Açılar derece. Sagital düzlemde "dünya" açısı: gövde/boyun/baş için 0=dik, +=öne eğik;
// kol/bacak için 0=aşağı sarkık, +=uç öne gider; ayak için 0=düz, +=parmak aşağı.
// Pozlar tam döngü değil: p=0 başlangıç, p=1 en zor nokta.
const lerp=(a,b,t)=>a+(b-a)*t;
const sym=(o,k,v)=>{o['l'+k]=v;o['r'+k]=v};
const POZ={
 squat(p){const o={pel:lerp(0,38,p),abd:lerp(0,40,p),chest:lerp(0,42,p),neck:lerp(0,15,p),head:lerp(0,5,p)};
  sym(o,'thigh',lerp(0,95,p));sym(o,'shin',lerp(0,-32,p));sym(o,'foot',0);
  sym(o,'uarm',lerp(10,88,p));sym(o,'farm',lerp(12,90,p));return o},
 lunge(p){const o={pel:lerp(2,6,p),abd:lerp(2,6,p),chest:lerp(2,6,p),neck:0,head:0};
  o.lthigh=lerp(26,82,p);o.lshin=lerp(-6,-12,p);o.lfoot=0;
  o.rthigh=lerp(-26,-6,p);o.rshin=lerp(-38,-96,p);o.rfoot=lerp(30,42,p);
  sym(o,'uarm',8);sym(o,'farm',60);return o},
 sinav(p,R){const o={pel:R,abd:R,chest:R,neck:R-8,head:R-18};
  sym(o,'thigh',-R);sym(o,'shin',-R);sym(o,'foot',R-5);
  sym(o,'uarm',lerp(0,-95,p));sym(o,'farm',lerp(0,15,p));return o},
 plank(p,R){const o={pel:R,abd:R,chest:R,neck:R-8,head:R-15};
  sym(o,'thigh',-R);sym(o,'shin',-R);sym(o,'foot',R-5);
  sym(o,'uarm',0);sym(o,'farm',90);return o},
 mekik(p){const c=lerp(-88,-25,p);const o={pel:-90,abd:lerp(-90,-38,p),chest:c,neck:c+lerp(0,25,Math.min(1,p*3)),head:c+lerp(5,35,Math.min(1,p*3))};
  sym(o,'thigh',138);sym(o,'shin',22);sym(o,'foot',0);
  sym(o,'uarm',-c+12);sym(o,'farm',-c+168);return o},
 barfiks(p){const o={pel:lerp(-4,-10,p),abd:lerp(-4,-12,p),chest:lerp(-4,-16,p),neck:-8,head:-8};
  sym(o,'thigh',lerp(12,30,p));sym(o,'shin',lerp(-6,-35,p));sym(o,'foot',30);
  // kollar ön düzlemde: abd = omuzdan yana açı, elb = ön kol açısı; tutuş genişliği sabit
  const a=lerp(168,40,p)*Math.PI/180,w=16;
  const s=Math.max(-1,Math.min(1,(w-30*Math.sin(a))/26));const f=Math.PI-Math.asin(s);
  o.abd=a*180/Math.PI;o.elb=f*180/Math.PI;sym(o,'uarm',0);sym(o,'farm',0);return o},
};
// Hareket ritmi: p zaman içinde (iniş, bekle, çıkış, bekle)
const RITIM={squat:[1.4,.3,1.1,.6],lunge:[1.3,.3,1.1,.6],sinav:[1.2,.25,.9,.5],barfiks:[1.1,.4,1.4,.5],mekik:[1.0,.3,1.1,.5],plank:[2.5,.1,2.5,.1]};
const CEK={barfiks:1,mekik:1};// p yükselirken iş yapılanlar (konsantrik önce)

// ---------- Manken ----------
const SEG={pel:[0,0,0],abd:[0,0,0],chest:[0,25,0],neck:[0,24,0],head:[0,8,0],
 luarm:[19,20,0],ruarm:[-19,20,0],lfarm:[0,-30,0],rfarm:[0,-30,0],lhand:[0,-26,0],rhand:[0,-26,0],
 lthigh:[9,-4,0],rthigh:[-9,-4,0],lshin:[0,-43,0],rshin:[0,-43,0],lfoot:[0,-43,0],rfoot:[0,-43,0]};
const UP={pel:1,abd:1,chest:1,neck:1,head:1};// yukarı bakan parçalar
export class Manken{
 constructor(canvas){
  this.cv=canvas;this.ren=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true});
  this.ren.setPixelRatio(Math.min(devicePixelRatio,2));
  this.scene=new THREE.Scene();this.cam=new THREE.PerspectiveCamera(35,1,1,3000);
  this.ctl=new OrbitControls(this.cam,canvas);this.ctl.enableDamping=true;this.ctl.enablePan=false;
  this.scene.add(new THREE.HemisphereLight(0xffffff,0x334044,2));
  const d=new THREE.DirectionalLight(0xffffff,1.4);d.position.set(200,300,150);this.scene.add(d);
  const fl=new THREE.Mesh(new THREE.CircleGeometry(140,48),new THREE.MeshStandardMaterial({color:0x1a2629,roughness:1}));
  fl.rotation.x=-Math.PI/2;this.scene.add(fl);
  this.base=new THREE.MeshStandardMaterial({color:0xc9b79c,roughness:.6});
  this.mats={};for(const [k,c] of Object.entries(ROL))this.mats[k]=new THREE.MeshStandardMaterial({color:c.renk,roughness:.5,emissive:c.renk,emissiveIntensity:.15});
  this.j={};this.mesh={};this.build();
  this.bar=new THREE.Mesh(new THREE.CylinderGeometry(1.6,1.6,110,16),new THREE.MeshStandardMaterial({color:0x8899a0,metalness:.6,roughness:.3}));
  this.bar.rotation.z=Math.PI/2;this.bar.visible=false;this.scene.add(this.bar);
  this.t=0;this.hiz=1;this.oyna=true;this.ex=null;this.load=0;
 }
 cap(r,l){return new THREE.CapsuleGeometry(r,l,4,12)}
 build(){const J=this.j,M=this.mesh;
  const g=k=>{const o=new THREE.Group();o.position.set(...SEG[k]);J[k]=o;return o};
  const m=(k,geo,y,z=0,par)=>{const x=new THREE.Mesh(geo,this.base);x.position.set(0,y,z);(par||J[k]).add(x);(M[k]=M[k]||[]).push(x);return x};
  this.root=g('pel');this.scene.add(this.root);
  m('pel',this.cap(10,12),-2).rotation.z=Math.PI/2;
  J.pel.add(g('abd'));m('abd',this.cap(11,6),12);
  J.abd.add(g('chest'));m('chest',this.cap(13,10),11);m('chest',this.cap(5,30),21).rotation.z=Math.PI/2;
  J.chest.add(g('neck'));m('neck',this.cap(4,3),4);
  J.neck.add(g('head'));m('head',new THREE.SphereGeometry(10,20,14),11);m('head',new THREE.SphereGeometry(3,10,8),11,9).scale.set(1,.6,.6);
  for(const s of ['l','r']){
   J.chest.add(g(s+'uarm'));m(s+'uarm',this.cap(4.5,22),-15);
   J[s+'uarm'].add(g(s+'farm'));m(s+'farm',this.cap(3.8,19),-13);
   J[s+'farm'].add(g(s+'hand'));m(s+'farm',this.cap(3.2,8),-7,0,J[s+'hand']);
   J.pel.add(g(s+'thigh'));m(s+'thigh',this.cap(7,30),-21.5);
   J[s+'thigh'].add(g(s+'shin'));m(s+'shin',this.cap(5.2,32),-21.5);
   J[s+'shin'].add(g(s+'foot'));const f=m(s+'foot',new THREE.BoxGeometry(9,6,25,1,1,1),-5,7.5);}
  // eklem topları
  for(const k of ['luarm','ruarm','lfarm','rfarm','lthigh','rthigh','lshin','rshin','lfoot','rfoot','lhand','rhand']){
   const b=new THREE.Mesh(new THREE.SphereGeometry(k.includes('thigh')?7.5:k.includes('uarm')?5.5:4.5,14,10),this.base);J[k].add(b)}
 }
 pt(k,v){this.root.updateMatrixWorld(true);return this.j[k].localToWorld(new THREE.Vector3(...v))}
 pose(w){const J=this.j,D=Math.PI/180,W={};
  const par={pel:null,abd:'pel',chest:'abd',neck:'chest',head:'neck',luarm:'chest',ruarm:'chest',lfarm:'luarm',rfarm:'ruarm',lthigh:'pel',rthigh:'pel',lshin:'lthigh',rshin:'rthigh',lfoot:'lshin',rfoot:'rshin'};
  for(const k in par){const v=w[k]??(par[k]?null:0);const x=v==null?(W[par[k]]??0):(UP[k]||k.endsWith('foot')?1:-1)*v*D;W[k]=x;J[k].rotation.set(x-(par[k]?W[par[k]]:0),0,0)}
  if(w.abd!=null&&w.elb!=null){for(const [s,sg] of [['l',1],['r',-1]]){J[s+'uarm'].rotation.set(-W.chest,0,sg*w.abd*D);J[s+'farm'].rotation.set(0,0,sg*(w.elb-w.abd)*D)}}
  J.lhand.rotation.set(0,0,0);J.rhand.rotation.set(0,0,0)}
 coz(id,p){const f=POZ[id];this.root.position.set(0,0,0);this.root.rotation.set(0,0,0);
  if(id==='sinav'||id==='plank'){// gövde eğimini el/dirsek ile ayak ucu aynı yükseklikte olacak şekilde bul
   const el=id==='sinav'?['lhand',[0,-9,0],0]:['lfarm',[0,0,0],4.5];let lo=30,hi=100;
   for(let i=0;i<22;i++){const R=(lo+hi)/2;this.pose(f(p,R));const dy=this.pt(el[0],el[1]).y-el[2]-this.pt('lfoot',[0,-8,22]).y;if(dy>0)lo=R;else hi=R}
   this.pose(f(p,(lo+hi)/2));const t=this.pt('lfoot',[0,-8,22]);this.root.position.set(0,-t.y,-t.z-60);return}
  this.pose(f(p));
  if(id==='barfiks'){const h=this.pt('lhand',[0,-8,0]).add(this.pt('rhand',[0,-8,0])).multiplyScalar(.5);
   this.root.position.set(-h.x,215-h.y,-h.z);this.bar.position.set(0,215,0);return}
  let ys=['lfoot','rfoot'].flatMap(k=>[this.pt(k,[0,-8,20]).y,this.pt(k,[0,-8,-5]).y]);
  if(id==='mekik')ys.push(this.pt('pel',[0,0,-11]).y,this.pt('chest',[0,12,-12]).y);
  const zf=id==='lunge'?this.pt('lfoot',[0,-8,7]).z:id==='mekik'?this.pt('pel',[0,0,0]).z:(this.pt('lfoot',[0,-8,7]).z+this.pt('rfoot',[0,-8,7]).z)/2;
  this.root.position.set(0,-Math.min(...ys),-zf+(id==='lunge'?25:0))}
 sec(e){this.ex=e;this.t=0;this.bar.visible=e&&e.id==='barfiks';
  for(const k in this.mesh)for(const x of this.mesh[k])x.material=this.base;
  if(!e)return;
  for(const [k,r] of Object.entries(e.tint||{}))for(const s of (this.mesh[k]?[k]:['l'+k,'r'+k]))for(const x of this.mesh[s]||[])x.material=this.mats[r];
  // kadraj
  const b=new THREE.Box3();for(const p of [0,.5,1]){this.coz(e.id,p);this.root.updateMatrixWorld(true);b.expandByObject(this.root)}
  if(e.id==='barfiks')b.expandByObject(this.bar);
  const c=b.getCenter(new THREE.Vector3()),s=b.getSize(new THREE.Vector3()).length();
  this.ctl.target.copy(c);this.cam.position.copy(c).add(new THREE.Vector3(.95,.28,.55).normalize().multiplyScalar(s*1.35));}
 faz(dt){const e=this.ex;if(!e)return 0;const r=RITIM[e.id],T=r.reduce((a,b)=>a+b,0);if(this.oyna)this.t=(this.t+dt*this.hiz)%T;
  let t=this.t,p;const sm=x=>x*x*(3-2*x);
  if(t<r[0])p=sm(t/r[0]);else if((t-=r[0])<r[1])p=1;else if((t-=r[1])<r[2])p=1-sm(t/r[2]);else p=0;
  if(e.id==='plank')p=.5+.5*Math.sin(this.t/T*2*Math.PI)*.15;
  // yük: konsantrik fazda ve en zor noktada yüksek
  const kons=CEK[e.id]?(this.t<r[0]):(this.t>=r[0]+r[1]&&this.t<r[0]+r[1]+r[2]);
  this.load=e.id==='plank'?.7:Math.min(1,p*.7+(kons?.45:0));this.kons=kons;return p}
 boyut(){const w=this.cv.clientWidth,h=this.cv.clientHeight;if(!w||!h)return;if(this.cv.width!==Math.round(w*this.ren.getPixelRatio())){this.ren.setSize(w,h,false);this.cam.aspect=w/h;this.cam.updateProjectionMatrix()}}
 tick(dt){if(!this.ex)return;this.boyut();const p=this.faz(dt);this.coz(this.ex.id,p);
  for(const k in this.mats)this.mats[k].emissiveIntensity=.08+this.load*(k==='a'?.55:k==='y'?.35:.15);
  this.ctl.update();this.ren.render(this.scene,this.cam)}
}
// Egzersiz listesinde gösterilecek sade adlar (aynı ada düşenler tek düğme olur)
const ER='Sırt dikleştirici kaslar (erector spinae)',FL='Ön kol bükücüleri (kavrama kasları)',TRA='Trapez kası (orta ve alt lifler)';
export const AD={teres_major_muscle:'Büyük yuvarlak kas (teres major)',teres_minor_muscle:'Küçük yuvarlak kas (teres minor)',infraspinatus_muscle:'Kılçık altı kası (infraspinatus)',
 transverse_part_of_trapezius_muscle:TRA,ascending_part_of_trapezius_muscle:TRA,
 clavicular_part_of_deltoid_muscle:'Ön omuz (ön deltoid)',acromial_part_of_deltoid_muscle:'Yan omuz (orta deltoid)',scapular_spinal_part_of_deltoid_muscle:'Arka omuz (arka deltoid)',
 rhomboid_major_muscle:'Romboid kaslar',rhomboid_minor_muscle:'Romboid kaslar',
 iliocostalis_lumborum_muscle:ER,longissimus_thoracis_muscle:ER,multifidus_lumborum_muscle:ER,
 psoas_major:'Bel-kalça bükücüsü (psoas major)',iliacus_muscle:'İliak kas (iliacus)',pyramidalis_muscle:'Piramit kas (pyramidalis)',
 tensor_fasciae_latae:'Uyluk dış gergini (tensor fasciae latae)',sartorius_muscle:'Terzi kası (sartorius)',
 sternocleidomastoid_muscle:'Boyun kası (sternokleidomastoid)',quadratus_lumborum_muscle:'Kare bel kası (quadratus lumborum)',
 serratus_anterior_muscle:'Ön testere kası (serratus anterior)',pectoralis_minor_muscle:'Küçük göğüs kası (pectoralis minor)',coracobrachialis_muscle:'Karga-kol kası (coracobrachialis)',
 anconeus_muscle:'Dirsek kası (anconeus)',gluteus_medius_muscle:'Orta kalça kası (gluteus medius)',gluteus_minimus_muscle:'Küçük kalça kası (gluteus minimus)',
 fibularis_longus_muscle:'Kamış kemiği kasları (peroneus)',fibularis_brevis_muscle:'Kamış kemiği kasları (peroneus)',
 adductor_magnus:'İç bacak / yaklaştırıcı kaslar (adduktor)',adductor_longus:'İç bacak / yaklaştırıcı kaslar (adduktor)',adductor_brevis:'İç bacak / yaklaştırıcı kaslar (adduktor)',
 brachialis_muscle:'Kol bükücüsü (brachialis)',brachioradialis_muscle:'Ön kol kası (brachioradialis)',
 semitendinosus_muscle:'Arka bacak kasları (hamstring)',semimembranosus_muscle:'Arka bacak kasları (hamstring)',long_head_of_biceps_femoris:'Arka bacak kasları (hamstring)',
 soleus_muscle:'Baldır kasları (soleus, gastroknemius)',lateral_head_of_gastrocnemius:'Baldır kasları (soleus, gastroknemius)',medial_head_of_gastrocnemius:'Baldır kasları (soleus, gastroknemius)'};
['flexor_digitorum_profundus','humero-ulnar_head_of_flexor_digitorum_superficialis','radial_head_of_flexor_digitorum_superficialis','flexor_carpi_radialis','humeral_head_of_flexor_carpi_ulnaris','ulnar_head_of_flexor_carpi_ulnaris','flexor_pollicis_longus'].forEach(k=>AD[k]=FL);
Object.assign(AD,{supraspinatus_muscle:'Rotator manşet (omuz sabitleyicileri)',infraspinatus_muscle:'Rotator manşet (omuz sabitleyicileri)',teres_minor_muscle:'Rotator manşet (omuz sabitleyicileri)',subscapularis_muscle:'Rotator manşet (omuz sabitleyicileri)'});
