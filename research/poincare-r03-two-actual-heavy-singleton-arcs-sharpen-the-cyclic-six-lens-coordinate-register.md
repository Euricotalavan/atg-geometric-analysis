# Two actual heavy singleton arcs sharpen the cyclic-six lens coordinate register

Keep the actual cyclic-six width-nine/ten singleton-bigon chart of the [marked lens-charge register](poincare-r03-the-actual-cyclic-six-width-ten-singleton-bigon-has-only-four-marked-lens-charge-rows.md). On its width-ten bank use the same true old light and heavy generators \(x,y\), with fibre \(2y\) in the genuine cable cap. The actual foot \(u\) on the capped singleton lid has heavy-coordinate magnitude \(p=|[u]_y|\), the genuine comparison charge; let \(b=|[u]_x|\) be its light-coordinate magnitude and \(l\) the other bigon track length on the width-nine side. Refining the same fixed endpoint test by the two **separate** heavy singleton arcs gives only
\[
 (p,b,l)=(0,2,2),\quad(1,1,1),\quad(2,0,2),\quad(3,1,1).
\]
This does not assert existence of any of the four tuples or finite-group exclusion by itself.

## 1. Keep the separate heavy old arcs and compute their true capped intersection form

Use the actual boundary circle \(c\) and the three genuine width-ten rim arcs on the singleton, oriented by their original meridian rims: the heavy name gives \(\alpha_1,\alpha_2\) and the light name gives \(\alpha_3\). The width-nine system gives its actual disjoint basis arcs \(\beta_1,\beta_2\). The raw register preserves the exact pairing of the four heavy endpoints into the two distinct directed arcs. In each chosen pairing the unique selected-rim crossing can be tracked on its two strip sides by the same occurrence identifier (read the order backwards but do not reverse the identifiers when passing to the opposite side). Thus from the actual annulus endpoints one recovers exactly which \(c\)-ends are the beginning and the end of each interior \(\alpha_i\). No interchange of two like letters after matching is allowed.

For two proper arcs of the **same** family, their interiors on the actual singleton are disjoint. Close the first through a circular arc in the added cap disk from its end to its start in positive \(N\)-boundary order on \(c\), and close the second in a deeper collar. This boundary order is the actual positive cap boundary orientation since \(F\) is on the other side of \(c\) from \(N\). The only possible pair intersections then come from the second arc's radial legs. The cap contribution is
\[
    \mathbf 1_{\text{second end in interval}}-
    \mathbf 1_{\text{second start in interval}},
\]
where the interval is the oriented first end-to-start interval. Indeed the second closure enters the disk radially at its end and exits at its start; the two corresponding signs against a positive circular arc are \(+1,-1\). This gives their exact capped algebraic intersection from the marked individual pairs of endpoints alone. It applies to all three \(\alpha\)-pairs and to the two \(\beta\)-arcs; the latter give \(\delta=I(\beta_1,\beta_2)=\pm1\).

Let \(P_i=(I(\alpha_i,\beta_1),I(\alpha_i,\beta_2))\) for \(i=1,2,3\). The previous aggregate matrix has rows \(P_1+P_2,P_3\) in that order. Cross-family cap corrections are still identically zero by the two disjoint \(c\)-track closure intervals. Thus in each column the **sum** of the absolute values of the two heavy entries is bounded by its remaining raw allowance after the annulus test, because the true heavy rim intersects that opposite true rim separately on these two physical arcs. The light row has the same bound as before. In the oriented capped \(\beta\)-basis, determinant of the two pairing-coordinate rows is \(\delta\) times their true capped intersection (expand in the basis with alternating generator \(\delta\)). Impose all three signed equalities
\[
             \det(P_i,P_j)=\delta\, I(\alpha_i,\alpha_j),\qquad i<j ,
\]
using the exact endpoint formula. This costs no choice of geometric representatives or assumption that a permitted splitting of the two integer rows realizes arcs. All conditions are necessary for any original actual diagram.

## 2. Replay with the retained light coordinate

Run the exact directed annulus test of the parent register with those additional split-row conditions. The previous six counts \((768,40,136,1440,512,142)\) per actual corner are unchanged; the new gate leaves \(64\) aggregate tuples that admit at least one compatible split (each aggregate tuple counted only once). If \(w\) is the width-nine signed \(d\)-coefficient vector in the actual \(\beta\)-basis, \(b=|P_3 w|\) by the old true light meridian, and \(p=|(P_1+P_2)w|\) by the old true heavy meridian. The following standalone replay gives per actual corner the four counts \(24,22,12,6\) in the stated order. In particular the radius-two row has genuine zero light coordinate, not merely an even one.

~~~js
function orbit(ord){
 const next=[],rev=[],paths=[];
 const a=[0,1,2],b=ord;
 for(let i=0;i<3;i++){
  const cyc=i===2?[0,3,2,1]:[0,1,2,3];
  for(let j=0;j<4;j++)next[4*i+cyc[j]]=4*i+cyc[(j+1)%4];
  for(let F=0;F<2;F++){
   const order=F?a:b, k=F?0:1;
   const x=4*order[i]+k, y=4*order[(i+1)%3]+k+2;
   rev[x]=y;rev[y]=x;
  }
 }
 const seen=new Set();
 for(let i=0;i<12;i++)if(!seen.has(i)){
  let u=i, path=[];do{seen.add(u);path.push(u);u=next[rev[u]]}while(u!==i);paths.push(path);
 }
 return {paths,rev};
}
const cWords=[];
for(const w of [[1,2,-1,-2],[1,-2,-1,2]])for(let r=0;r<4;r++)cWords.push(w.slice(r).concat(w.slice(0,r)));

const CW=[];
for(const w of [[2,1,1,-2,-1,-1],[2,-1,-1,-2,1,1]])
 for(let c=0;c<6;c++)CW.push(w.slice(c).concat(w.slice(0,c)));
const Aextra=[[[2],[]]],Bextra=[[[1],[2]],[[2],[1]],[[1,2],[]],[[2,1],[]]];
function chart(ord,ci,wa,wb,AE,BE,cy, visit){
 const {paths,rev}=orbit(ord),cs=paths.filter(p=>p.length===2),c=cs[ci],d=cs[1-ci],e=paths.find(p=>p.length===8);
 const strips=Array.from({length:12},()=>[]);
 for(let F=0;F<2;F++){
  const k=F?0:1, cw=F?wb:wa,[dw,ew]=F?BE:AE;
  for(const [bd,word,base] of [[c,cw,0],[d,dw,1]]){
   const x=bd.find(x=>x%2===k%2),f=x%4===k?x:rev[x]; 
   const w=word.map((s,i)=>[s,base?base+i:0,i]);
   strips[f]=w;strips[rev[f]]=w.slice().reverse();
  }
  const f=[k,4+k,8+k].find(f=>!strips[f].length);
  const w=ew.map((s,i)=>[s,4+i,i]);
  strips[f]=w;strips[rev[f]]=w.slice().reverse();
 }
 const bdEnds={e:[],d:[],c:[]};
 const ann=Array.from({length:4},()=>new Map());
 for(const [bd,D] of [['e',e],['d',d],['c',c]])for(const x of D){
  const k=x%2,F=k?0:1;
  for(const [s,seg,id] of strips[x]){
   const name=2*F+Math.abs(s)-1;
   const tail=(x%4>=2)===(s>0);
   const end={name,seg,id,tail,bd,n:bdEnds[bd].length};
   bdEnds[bd].push(end);
   if(bd==='c')continue;
   if(!ann[name].has(seg))ann[name].set(seg,[]);
   ann[name].get(seg).push(end);
  }
 }
 let Fbas=Array.from({length:4},()=>[]);
 const arc=ann.map((ma,j)=>{
  let P=[...ma.entries()].sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
  if(j===0){
    if(P.length!==1||P[0].length!==4)throw Error("actual four heavy c-ends");
    const heads=P[0].filter(x=>!x.tail), tails=P[0].filter(x=>x.tail);
    if(heads.length!==2||tails.length!==2)throw Error("heavy paired direction");
    P=[[heads[0],tails[cy]], [heads[1],tails[1-cy]]];
  }
  if(P.length!==2||P.some(p=>p.length!==2))throw Error("physical segments");
  Fbas[j]=P.filter(q=>q[0].seg===0).map(q=>q.map(x=>bdEnds.c.find(y=>y.name===x.name&&y.id===x.id&&y.tail!==x.tail)));
  return P.map((S,i)=>{
   const T=P[(i+1)%P.length],start=S.find(x=>!x.tail),end=T.find(x=>x.tail);
   if(!start||!end)throw Error("direction");
   return {start,end,ret:start.bd===end.bd};
  });
 });
 const span=[arc.slice(0,2).flat().filter(x=>!x.ret),arc.slice(2).flat().filter(x=>!x.ret)];
 if(span.some(s=>!s.length))return;
 function at(S,bd){return (S.start.bd===bd?S.start:S.end).n}
 function inside(bd,l,r,x){const m=bdEnds[bd].length;return (x-l+m)%m>0&&(x-l+m)%m<(r-l+m)%m}
 for(let k=0;k<4;k++)for(const S of arc[k])if(S.ret){
  const bd=S.start.bd,l=S.start.n,r=S.end.n;
  const O=span[k<2?0:1].map(s=>at(s,bd));
  const left=O.some(n=>inside(bd,l,r,n)),right=O.some(n=>inside(bd,r,l,n));
  if(left&&right)return;
  S.side=left?[r,l]:[l,r];
 }
 function lower(S,T){
  if(!S.ret&&!T.ret)return 0;
  if(!S.ret)return lower(T,S);
  const I=x=>x.bd===S.start.bd&&inside(x.bd,...S.side,x.n);
  return Number(I(T.start)!==I(T.end));
 }
 for(let F=0;F<2;F++){
  const arcs=arc.slice(2*F,2*F+2).flat();
  for(let i=0;i<arcs.length;i++)for(let j=0;j<i;j++)if(lower(arcs[i],arcs[j]))return;
  const s=span[F], ref=s[0], eo=x=>(at(x,'e')-at(ref,'e')+bdEnds.e.length)%bdEnds.e.length;
  const do_=x=>(at(ref,'d')-at(x,'d')+bdEnds.d.length)%bdEnds.d.length;
  const byE=s.slice().sort((a,b)=>eo(a)-eo(b)), byD=s.slice().sort((a,b)=>do_(a)-do_(b));
  if(byE.some((x,i)=>x!==byD[i]))return;
  for(const x of s)x.tw=Number(at(x,'d')>at(ref,'d'))-Number(at(x,'e')<at(ref,'e'));
 }
 const coeff=[AE,BE].map(([w])=>{
  const sig=[1,2].map(i=>w.reduce((a,j)=>a+(Math.abs(j)===i?Math.sign(j):0),0));
  return [sig[1],-sig[0]];
 });
 function annuli(h){
  function pair(S,T){
   if(S.ret||T.ret){
    if(!S.ret){const z=pair(T,S);return [z[0],-z[1]];}
    const I=x=>x.bd===S.start.bd&&inside(x.bd,...S.side,x.n);
    const z=(S.side[0]===S.start.n?1:-1)*(Number(I(T.end))-Number(I(T.start)));
    return [Math.abs(z),z];
   }
   const z=Number(at(T,'e')<at(S,'e'))-Number(at(T,'d')>at(S,'d'))+T.tw-S.tw+h;
   return [Math.abs(z),(S.start.bd==='e'?1:-1)*(T.start.bd==='e'?1:-1)*z];
  }
  return [0,1].map(i=>[2,3].map(j=>arc[i].reduce((a,x)=>arc[j].reduce((s,y)=>{const z=pair(x,y);return [s[0]+z[0],s[1]+z[1]]},a),[0,0])));
 }

 function paired(S,T){
  const l=S.find(x=>x.tail).n,r=S.find(x=>!x.tail).n;
  const I=x=>inside('c',l,r,x.n);
  return Number(I(T.find(x=>x.tail)))-Number(I(T.find(x=>!x.tail)));
 }
 const delta=paired(Fbas[2][0],Fbas[3][0]);
 const gram=[paired(Fbas[0][0],Fbas[1][0]),paired(Fbas[0][1],Fbas[1][0]),paired(Fbas[0][0],Fbas[0][1])].map(x=>delta*x);
 visit({coeff,annuli,gram});
}
const R=[[3,3],[3,4]], results=[];
for(const ord of [[0,1,2],[0,2,1]])for(let ci=0;ci<2;ci++){
 const log=[0,0,0,0,0,0,0], out={};
 for(const wa of CW)for(const wb of cWords)for(const AE of Aextra)
 for(const BE of Bextra)for(let cy=0;cy<2;cy++){
  log[0]++;
  chart(ord,ci,wa,wb,AE,BE,cy,({coeff,annuli,gram})=>{
   log[1]++;
   for(let t=-5;t<=5;t++){
    const L=annuli(t), [[f,g],[j,l]]=R.map((row,i)=>row.map((x,k)=>x-L[i][k][0]));
    if(Math.min(f,g,j,l)<0)continue;log[2]++;
    const w=coeff[1];
    for(let a=-f;a<=f;a++)for(let b=-g;b<=g;b++)
    for(let c=-j;c<=j;c++)for(let d=-l;d<=l;d++){
     if(Math.abs(a*d-b*c)!==2 || (a-c)%2!==0 || (b-d)%2!==0)continue;log[3]++;
     const A=a+L[0][0][1],B=b+L[0][1][1],C=c+L[1][0][1],D=d+L[1][1][1];
     if((A-3)%2||(B-3)%2||(C-3)%2||(D-4)%2)continue;log[4]++;
     if(Math.abs(A*(D+1)-B*(C+1))!==1)continue;log[5]++;
     let possible=false;
     for(let A1=-f;A1<=f;A1++)for(let B1=-g;B1<=g;B1++){
      const A2=a-A1,B2=b-B1;
      if(Math.abs(A1)+Math.abs(A2)>f||Math.abs(B1)+Math.abs(B2)>g)continue;
      if(A1*d-B1*c===gram[0]&&A2*d-B2*c===gram[1]&&A1*B2-B1*A2===gram[2])possible=true;
     }
     if(!possible)continue;log[6]++;
     const p=Math.abs(a*w[0]+b*w[1]), la=Math.abs(c*w[0]+d*w[1]);
     const k=[p,la,BE[0].length].join(',');
     out[k]=(out[k]||0)+1;
    }
   }
  });
 }
 results.push([ord.join(''),ci,log,Object.entries(out).sort()]);
}
const count=[768,40,136,1440,512,142,64],hist=[["0,2,2",24],["1,1,1",22],["2,0,2",12],["3,1,1",6]];
const expected=["012","021"].flatMap(o=>[0,1].map(i=>[o,i,count,hist]));
if(JSON.stringify(results)!==JSON.stringify(expected))throw Error(JSON.stringify(results));
return results;
~~~