// R731 independent coherent-coordinate/direct alternating-sector replay B.
const h=(v,j,s)=>6*v+2*j+s,v=x=>Math.floor(x/6),j=x=>Math.floor((x%6)/2),s=x=>x%2;
const parity=v=>(v^(v>>1)^(v>>2))&1,sgn=v=>parity(v)?-1:1,mod=x=>(x+3)%3;
const can=x=>h(v(x),mod(sgn(v(x))*j(x)),s(x)); // self-inverse coherent↔canonical
const cmp=(a,b)=>can(a)-can(b),sort=A=>A.slice().sort(cmp),S=A=>sort(A).map(can);
const h0=x=>h(v(x)^(1<<j(x)),j(x),0);
const adv=(x,dir,lev)=>h(v(x),mod(j(x)+dir*sgn(v(x))),lev);
const cw=x=>adv(x,1,1-s(x)),ccw=x=>adv(x,-1,s(x));
function rotate(a){let i=a.indexOf(Math.min(...a));return a.slice(i).concat(a.slice(0,i))}
const Fdata=[];
for(let axis=0;axis<3;axis++)for(let bit=0;bit<2;bit++){
 let start=sort(Array.from({length:8},(_,i)=>i).filter(w=>((w>>axis)&1)===bit).flatMap(w=>[0,1,2].filter(k=>k!==axis).map(k=>h(w,k,0))))[0];
 // choose directed initial edge whose successor remains in this fixed-axis face.
 if(j(ccw(h0(start)))===axis)start=sort(Array.from({length:8},(_,i)=>i).filter(w=>((w>>axis)&1)===bit).flatMap(w=>[0,1,2].filter(k=>k!==axis).map(k=>h(w,k,0))).filter(x=>j(ccw(h0(x)))!==axis))[0];
 let q=[],x=start;do{q.push(x);x=ccw(h0(x));}while(x!==start&&q.length<5);
 if(q.length!==4||q.some(x=>((v(x)>>axis)&1)!==bit)||q.some(x=>j(x)===axis))throw Error("cube");
 let ring=rotate(q.map(can)),ports=ring.map(x=>h(v(x),axis,1));
 Fdata.push({axis,bit,ring,ports});
}
Fdata.sort((a,b)=>a.ring[0]-b.ring[0]);
const F=Fdata.map(f=>f.ring),X=Fdata.map(f=>f.ports.map(can)),L=Array.from({length:48},(_,x)=>s(x)?-1:can(h0(can(x))));
const em=x=>Math.min(can(x),can(h0(x))),contains=(A,x)=>A.includes(x),minus=(A,B)=>A.filter(x=>!contains(B,x));
function perm(a){if(!a.length)return [[]];return a.flatMap((x,i)=>perm(a.filter((_,k)=>i!==k)).map(r=>[x,...r]))}
function pairs(a){if(!a.length)return [[]];return a.slice(1).flatMap((x,i)=>pairs(a.filter((_,k)=>k!==0&&k!==i+1)).map(r=>[[a[0],x],...r]))}
function orbit(start,step){let q=[],x=start;while(x!=null&&!q.includes(x)){q.push(x);x=step(x)}return x===start?q:null}
function upper(m,starts){let seen=new Set,F=[];for(let x of starts)if(!seen.has(x)){let q=orbit(x,y=>m.has(y)?ccw(m.get(y)):null);if(!q||q.some(y=>seen.has(y)))return null;q.forEach(y=>seen.add(y));F.push(rotate(q.map(can)))}return F.sort((a,b)=>a[0]-b[0])}
let out=[];
for(let i=0;i<6;i++)for(let l=i+1;l<6;l++){
 const sel=Array.from({length:6},(_,k)=>k).filter(k=>k!==i&&k!==l);
 // Direct selected coherent face sets. Both endpoints of a lower edge are in the cube, and its two fixed coordinates name incident faces.
 let selected=(axis,bit)=>sel.some(k=>Fdata[k].axis===axis&&Fdata[k].bit===bit);
 let D0=sort(Array.from({length:8},(_,w)=>w).flatMap(w=>[0,1,2].filter(axis=>[0,1,2].filter(k=>k!==axis).every(k=>selected(k,(w>>k)&1))).map(axis=>h(w,axis,0))));
 if(D0.length!==10)continue;
 // D20 h1 outgoing slots follow crossing an h0 side then taking next corner; incoming mates precede h0 side in the oriented disk traversal.
 let A=sort(D0.map(x=>cw(h0(x)))),B=sort(D0.map(x=>adv(x,-1,1))),I=sort(A.filter(x=>B.includes(x))),AA=minus(A,I),BB=minus(B,I),T=sort(sel.flatMap(k=>Fdata[k].ports)),C=minus(T,[...A,...B]);
 if(I.length!==6||AA.length!==4||BB.length!==4||C.length!==2)throw Error("coherent groups");
 let counts=[0,0,0,0,0],raw=[],pass=[];
 for(let match of pairs(I))for(let target of perm(BB)){
   let m=new Map();for(let [a,b] of [...match,...AA.map((x,i)=>[x,target[i]]),C]){if(m.has(a)||m.has(b)||a===b)throw Error("bad involution");m.set(a,b);m.set(b,a)}
   let key=T.map(x=>can(m.get(x))).join(","),stage=0;counts[0]++;
   // Trace native disk alternating through h0 and h1 by a two-step map on the real negative half-sides.
   let next0=x=>{let pos=cw(h0(x));return m.has(pos)?cw(m.get(pos)):null}, dcycle=orbit(D0[0],next0);
   if(dcycle&&dcycle.length===10&&S(dcycle).join()===S(D0).join()){stage=1;counts[1]++;
      // Separate native cycles from all selected positive slots: y→cw(h0(cw(m(y)))).
      let next1=y=>m.has(y)?cw(h0(cw(m.get(y)))):null, seen=new Set(),MF=[];
      for(let x of T)if(!seen.has(x)){let q=orbit(x,next1);if(!q||q.some(y=>seen.has(y)||!T.includes(y)))throw Error("unclosed T");q.forEach(y=>seen.add(y));let f=q.flatMap(y=>[can(y),can(cw(m.get(y)))]);MF.push(rotate(f))}
      MF.sort((a,b)=>a[0]-b[0]);
      if(MF.map(f=>f.length).sort((a,b)=>a-b).join()==="4,4,4,20"){stage=2;counts[2]++;
        let UF=upper(m,I);if(UF&&UF.map(f=>f.length).sort((a,b)=>a-b).join()==="1,1,4"){stage=3;counts[3]++;
          let U=upper(m,AA);if(U&&U.length===1&&U[0].length===4&&U[0].slice().sort((a,b)=>a-b).join()===S(AA).join()){stage=4;counts[4]++;
             let cap=[...UF,...U], lab=x=>cap.findIndex(f=>f.includes(can(x))),dual=[];
             // At h0 edge x, its two end cap walks follow the two native corners, namely cw(x) and cw(h0(x)).
             // Opposite end relation is obtained without reading the native face cycle.
             for(let x of D0)if(can(x)<can(h0(x))){
               let end=[lab(cw(x)),lab(cw(h0(x)))].sort((a,b)=>a-b),e=em(x),caps=sel.filter(k=>Fdata[k].axis!==j(x)&&((v(x)>>Fdata[k].axis)&1)===Fdata[k].bit);
               if(end[0]<0||caps.length!==2)throw Error("bad physical edge");
               dual.push([e,end,caps,j(x)]);
             }
             dual.sort((a,b)=>a[0]-b[0]);pass.push({key,MF,UF,U,dual});
          }
        }
      }
   }
   raw.push([key,stage]);
 }
 raw.sort((a,b)=>a[0].localeCompare(b[0]));pass.sort((a,b)=>a.key.localeCompare(b.key));out.push({sel,D0:S(D0),A:S(A),B:S(B),I:S(I),C:S(C),T:S(T),counts,raw,pass});
}
return {L,F,X,out};