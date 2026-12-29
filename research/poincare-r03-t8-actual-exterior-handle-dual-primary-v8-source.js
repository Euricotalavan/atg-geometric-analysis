function ext(rows){ const hh=(v,k,s)=>6*v+2*k+s, vh=h=>Math.floor(h/6), kh=h=>Math.floor(h%6/2), sh=h=>h%2;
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
const out=[];
for(const row of rows){
let P=row.P,ms=row.ms;for(let z=0;z<3;z++){let [a,b]=P[z],i=faceI[a],j=faceI[b],A=faces[a],B=faces[b],f=ms[z];for(let k=0;k<4;k++){let u=hh(A[k],i,1),v=hh(B[(4+((f&4)?-k:k)+(f&3))%4],j,1);mate[u]=v;mate[v]=u;}}
function frame(h){let i=kh(h),flip=eps[vh(h)],j=(i+1)%3,k=(i+2)%3;return flip?[j,k,i]:[k,j,i];}
function perm(h){let F=frame(h),G=frame(mate[h]),p=[];p[F[0]]=G[1];p[F[1]]=G[0];p[F[2]]=G[2];return p;}
function moveMask(m,P){let n=0;for(let i=0;i<3;i++)if(m>>i&1)n|=1<<P[i];return n;}
const id=(v,m,l)=>24*v+3*m+l,vv=a=>Math.floor(a/24),mm=a=>Math.floor(a%24/3),ll=a=>a%3,bits=m=>(m&1)+(m>>1&1)+(m>>2&1);
let nodes=[];for(let v=0;v<8;v++)for(let m=0;m<8;m++)for(let l=0;l<3;l++)if(!(m>>l&1))nodes.push(id(v,m,l));
let par=Array.from({length:192},(_,i)=>i);
function root(x){while(par[x]!==x){par[x]=par[par[x]];x=par[x]}return x}
function join(x,y){x=root(x);y=root(y);if(x!==y){if(x<y)par[y]=x;else par[x]=y}}
for(let h of allL)if(h<mate[h]){
let v=vh(h),w=vh(mate[h]),i=kh(h),s=sh(h),P=perm(h);
for(let m=0;m<8;m++)if((m>>i&1)===s){let n=moveMask(m,P);for(let l=0;l<3;l++)if(!(m>>l&1))join(id(v,m,l),id(w,n,P[l]));}}
let gs=new Map();for(let u of nodes){let rt=root(u);if(!gs.has(rt))gs.set(rt,[]);gs.get(rt).push(u)}
let verts=[...gs.entries()].map(([key,ns])=>({key,occup:bits(mm(key)),nodes:ns}));
let ids=new Map(verts.map((v,i)=>[v.key,i]));
let pmate=Array(144).fill(-1);for(let h of allL){let P=perm(h);for(let l=0;l<3;l++)if(l!==kh(h))pmate[pp(vh(h),l,kh(h),sh(h))]=pp(vh(mate[h]),P[l],kh(mate[h]),sh(mate[h]));}
let E=[],L=new Map();
function key(v,i,m,l){return id(v,m&~(1<<i),l)+'/'+i;}
for(let f=0;f<row.physical.length;f++){
 let F=row.physical[f],emap=new Map();
 for(let p of F){let a=pmate[p],b=rp[a],v=vp(a),i=ip(a),m0=(sh(a)<<kp(a))|(sh(b)<<kp(b)),m1=m0|(1<<i);
 // sp and sh both parity; occupancy selected i bit omitted
 for(let l=0;l<3;l++)if(l!==i&&!(m0>>l&1)){
 let u=ids.get(root(id(v,m0,l))),w=ids.get(root(id(v,m1,l)));
 if(!emap.has(u)){let e=E.length;emap.set(u,e);E.push({f,u,w,occ:bits(m0),choices:[]});}
 let e=emap.get(u);if(E[e].w!==w)throw Error('mismatched edge');
 let k=key(v,i,m0,l);if(L.has(k)&&L.get(k)!==e)throw Error('bad corner incidence');L.set(k,e);E[e].choices.push(k);
 }}}
let cells=[];
for(let h of neg)if(h<mate[h]){
 let v=vh(h),i=kh(h),j=(i+1)%3,k=(i+2)%3,word=[];
 // (j,k) 00→10→11→01→00, sheet i outside
 for(let [a,m] of [[j,0],[k,1<<j],[j,1<<k],[k,0]]){let q=key(v,a,m,i);if(!L.has(q))throw Error('missing incidence '+q);word.push(L.get(q));}
 let path=word.map(i=>E[i]); // check boundary cycle mod2 end incidences
 let bit=Array(verts.length).fill(0);for(let e of path){bit[e.u]^=1;bit[e.w]^=1;}if(bit.some(x=>x))throw Error('non-cycle');
 cells.push({h,word});}
let T=[],N=[];let up=Array.from({length:verts.length},(_,i)=>i);function rt(i){while(up[i]!==i)i=up[i];return i;}
for(let i=0;i<E.length;i++){let e=E[i],u=rt(e.u),w=rt(e.w);if(u!==w){up[u]=w;T.push(i)}else N.push(i)}
let masks=cells.map(c=>{let x=0;for(let e of c.word){let j=N.indexOf(e);if(j>=0)x^=1<<j;}return x});
let rank=0,piv=[];for(let j=0;j<N.length;j++){let k=masks.findIndex((x,k)=>k>=rank&&(x>>j&1));if(k<0)continue;[masks[k],masks[rank]]=[masks[rank],masks[k]];for(let z=0;z<masks.length;z++)if(z!==rank&&(masks[z]>>j&1))masks[z]^=masks[rank];piv.push(j);rank++}
let free=Array.from({length:N.length},(_,i)=>i).find(j=>!piv.includes(j)),a=1<<free;for(let k=0;k<rank;k++)if(masks[k]>>free&1)a|=1<<piv[k];
let cocycle=N.filter((e,j)=>a>>j&1);
if(cells.some(c=>c.word.filter(e=>cocycle.includes(e)).length%2))throw Error('bad cohomology');
out.push({P:row.P,ms:row.ms,counts:[verts.length,E.length,cells.length,T.length,rank],vertices:verts.map(v=>[v.key,v.occup,v.nodes]),edges:E.map(e=>[e.f,e.u,e.w,e.occ,e.choices]),cells,T,N,reduced:masks,piv,cocycle});
}
return out}return ext(rows)