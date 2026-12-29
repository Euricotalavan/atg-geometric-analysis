function run(){
 const hh=(v,k,s)=>6*v+2*k+s, vh=h=>Math.floor(h/6), kh=h=>Math.floor(h%6/2), sh=h=>h%2;
 const pp=(v,i,k,s)=>18*v+6*i+2*k+s, vp=p=>Math.floor(p/18), ip=p=>Math.floor(p%18/6), kp=p=>Math.floor(p%6/2), sp=p=>p%2;
 const allL=Array.from({length:48},(_,i)=>i), neg=allL.filter(h=>sh(h)===0),pos=allL.filter(h=>sh(h)===1);
 const allP=[];for(let v=0;v<8;v++)for(let i=0;i<3;i++)for(let k=0;k<3;k++)if(k!==i)for(let s=0;s<2;s++)allP.push(pp(v,i,k,s));
 function permutations(a){const out=[];function rec(i){if(i===a.length){out.push(a.slice());return;}for(let j=i;j<a.length;j++){[a[i],a[j]]=[a[j],a[i]];rec(i+1);[a[i],a[j]]=[a[j],a[i]];}}rec(0);return out;}
 const perm=permutations([0,1,2,3,4,5]);
 function rotSet(prev,seq,reverse){
   if(reverse)seq=seq.slice().reverse();
   for(let j=0;j<seq.length;j++)prev[seq[j]]=seq[(j+seq.length-1)%seq.length];
 }
 function comps(H,mate,V,n){
    const parent=Array.from({length:n},(_,i)=>i);
    function root(v){while(parent[v]!==v){parent[v]=parent[parent[v]];v=parent[v];}return v;}
    for(const h of H){let a=root(V(h)),b=root(V(mate[h]));if(a!==b)parent[b]=a;}
    const lab=Array.from({length:n},(_,v)=>root(v));const vs={};for(let v=0;v<n;v++)(vs[lab[v]]??=[]).push(v);
    const es={};for(const h of H)if(h<mate[h])es[lab[V(h)]]=(es[lab[V(h)]]||0)+1;
    return {lab,vs,es};
 }
 function circles(H,mate,prev,V,cc){
    let seen=new Set(),list=[];
    for(const h of H)if(!seen.has(h)){
      let cur=h,a=[];while(!seen.has(cur)){if(cur===undefined||cur===-1)throw Error('missing face');seen.add(cur);a.push(cur);cur=prev[mate[cur]];}
      if(cur!==h)throw Error('face not closed');
      list.push({a,c:cc.lab[V(h)]});
    }return list;
 }
 function ribbon(H,mate,prev,V,n){
    const C=comps(H,mate,V,n),F=circles(H,mate,prev,V,C);
    const R={};for(const f of F)(R[f.c]??=[]).push(f);
    let stats=Object.keys(C.vs).map(key=>{let Vn=C.vs[key].length,En=C.es[key],rf=R[key]||[];return {c:Number(key),v:Vn,e:En,r:rf.length,g:(2-Vn+En-rf.length)/2,lens:rf.map(f=>f.a.length).sort((a,b)=>a-b)};});
    return {C,F,stats};
 }
 function keyCycle(a){let m=Math.min(...a),i=a.indexOf(m);return a.slice(i).concat(a.slice(0,i)).join(',');}
 function eq(a,b){return a.length===b.length&&a.every((x,i)=>x===b[i]);}

const mate=Array(48).fill(-1),r0=Array(48).fill(-1),r1=Array(48).fill(-1),r2=Array(48).fill(-1),rp=Array(144).fill(-1);
const eps=Array.from({length:8},(_,v)=>(((v&1)+((v>>1)&1)+((v>>2)&1))%2));
for(let v=0;v<8;v++){for(let i=0;i<3;i++)mate[hh(v,i,0)]=hh(v^(1<<i),i,0);
 const rev=eps[v];rotSet(r0,[hh(v,0,0),hh(v,1,0),hh(v,2,0)],rev);rotSet(r2,[hh(v,0,1),hh(v,1,1),hh(v,2,1)],rev);rotSet(r1,[hh(v,0,1),hh(v,2,0),hh(v,1,1),hh(v,0,0),hh(v,2,1),hh(v,1,0)],rev);
 for(let i=0;i<3;i++){let j=(i+1)%3,k=(i+2)%3;rotSet(rp,[pp(v,i,j,1),pp(v,i,k,1),pp(v,i,j,0),pp(v,i,k,0)],rev);}}
const R0=ribbon(neg,mate,r0,vh,8);
let faces=R0.F.map(f=>f.a.map(h=>vh(h)));
let faceI=faces.map(V=>[0,1,2].find(i=>V.every(v=>(v>>i&1)===(V[0]>>i&1))));
let stats={input:0,mid:0,projection:0,planar:0,markAlloc:0,fixed:0,exactPhysical:0};let registry={},surv=[],flags=[],planarRows=[];
function pairs(a){if(!a.length)return [[]];let [h,...t]=a;return t.flatMap((k,i)=>pairs(t.filter(x=>x!==k)).map(p=>[[h,k],...p]));}
function test(P,ms){stats.input++;flags.push(0);for(let z=0;z<3;z++){let [a,b]=P[z],i=faceI[a],j=faceI[b],A=faces[a],B=faces[b],f=ms[z];for(let k=0;k<4;k++){let u=hh(A[k],i,1),v=hh(B[(4+((f&4)?-k:k)+(f&3))%4],j,1);mate[u]=v;mate[v]=u;}}
 const R1=ribbon(allL,mate,r1,vh,8);if(R1.stats.some(s=>s.lens.some(n=>n!==4)||s.g!==1+s.v/4))return;stats.mid++;flags[flags.length-1]=1;
 const R2=ribbon(pos,mate,r2,vh,8);
 let pmate=Array(144).fill(-1);function frame(h){let i=kh(h),flip=eps[vh(h)],j=(i+1)%3,k=(i+2)%3;return flip?[j,k]:[k,j];}
 for(const h of allL)if(h<mate[h]){let m=mate[h],f=frame(h),g=frame(m);for(let z=0;z<2;z++){let a=pp(vh(h),f[z],kh(h),sh(h)),b=pp(vh(m),g[1-z],kh(m),sh(m));pmate[a]=b;pmate[b]=a;}}
 const R=ribbon(allP,pmate,rp,p=>3*vp(p)+ip(p),24);
 let low=[R0,R1,R2], maps=low.map(D=>new Map(D.F.map(f=>[keyCycle(f.a),f]))),seen=[new Set(),new Set(),new Set()];
 for(const f of R.F){let levels=f.a.map(p=>sp(pmate[p])+sp(rp[pmate[p]])),d=levels[0];if(levels.some(k=>k!==d))return;let key=keyCycle(f.a.map(p=>hh(vp(p),kp(p),sp(p))));if(!maps[d].has(key)||seen[d].has(key))return;seen[d].add(key);}
 if(seen.some((s,d)=>s.size!==maps[d].size))return;stats.projection++;flags[flags.length-1]=2;
 if(R.stats.some(s=>s.g!==0))return;stats.planar++;flags[flags.length-1]=3;
 let signature=R2.stats.map(s=>s.v+':g'+s.g+':'+s.lens.join(',')).sort().join('|');registry[signature]=(registry[signature]||0)+1;planarRows.push({P,ms,signature,h1stats:R2.stats,physicalStats:R.stats});
 if(R2.stats.length!==2||R2.stats.some(s=>s.g!==0||s.lens.filter(n=>n%2).length!==2))return;stats.markAlloc++;flags[flags.length-1]=4;
 let F1=R2.F,phys2=R.F.filter(f=>sp(pmate[f.a[0]])+sp(rp[pmate[f.a[0]]])===2);
 let pairs=[];
 for(let c of R2.stats){let vs=R2.C.vs[c.c],good=[];
 for(let x=0;x<3;x++){let X=new Map([[vs[0],x]]),queue=[vs[0]],bad=false;for(let q=0;q<queue.length;q++){let v=queue[q],i=X.get(v);for(let k=0;k<3;k++){let h=hh(v,k,1),m=mate[h],w=vh(m),j=i===k?kh(m):ip(pmate[pp(v,i,k,1)]);if(X.has(w)){if(X.get(w)!==j)bad=true;}else{X.set(w,j);queue.push(w);}}}if(bad)continue;
 for(let F of phys2){let h=F.a[0],v=vp(h);if(!vs.includes(v)||!(F.a.length%2))continue;if(F.a.some(p=>X.get(vp(p))!==ip(p)))bad=true;}
 if(!bad)good.push([...X]);}
 if(!good.length)return;pairs.push(good);}
 stats.fixed++;flags[flags.length-1]=5;
 // all h0+middle+upper true face disks; hence physical graph necessarily connected and all rims total appropriate.
 if(R.stats.length!==1) return;stats.exactPhysical++;flags[flags.length-1]=6;
 surv.push({P,ms,signature,fix:pairs,p:R.stats.map(s=>({v:s.v,g:s.g,l:s.lens})),h1:R2.F.map(f=>f.a),mid:R1.F.map(f=>f.a),physical:R.F.map(f=>f.a)});
}
for(const P of pairs([0,1,2,3,4,5]))for(let a=0;a<8;a++)for(let b=0;b<8;b++)for(let c=0;c<8;c++)test(P,[a,b,c]);
return {R0:R0.stats,faces,faceI,stats,registry,flags:flags.join(''),planarRows,surv}
}return run()