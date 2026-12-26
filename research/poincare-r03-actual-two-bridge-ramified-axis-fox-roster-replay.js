"use strict";
// Exact topology arithmetic only. [t,s] counts the actual B,J meridians.
// Vertices 0,1,2; generators a=(12), b=(01) on zero-based sheet labels.
// Schreier generators in order J,U,V,K; lower-case is inverse.
const perm = [null,[0,2,1],[1,0,2]];
const edges = [[1,0],[0,3],[2,4]];
const bDegree = [0,0,1,1,0], jDegree = [0,1,0,0,1];
const orders = [[0,1,2,1],[1,2,0,1],[2,0,1,1],
                [0,2,1,-1],[1,0,2,-1],[2,1,0,-1]];
const gcd = (a,b) => b ? gcd(b,a%b) : Math.abs(a);
const epsilon = (j,p,q) => Math.floor(j*q/p)%2 ? -1 : 1;
const inverse = w => w.slice().reverse().map(x=>-x);
function reduce(w,cyclic=false) {
  const out=[];
  for(const x of w) { if(out.at(-1)===-x) out.pop(); else out.push(x); }
  let j=0;
  if(cyclic) while(j+1<out.length-j && out[j]===-out[out.length-1-j]) j++;
  return out.slice(j,out.length-j);
}
function show(w) { return w.map(x=>x>0?"JUVK"[x-1]:"juvk"[-x-1]).join("")||"1"; }
function relators(p,q) {
  if (!(p>=3 && p<=135 && p%6===3 && q>0 && q<p && q%2===1 && gcd(p,q)===1))
    throw new Error("out of the exact bounded row domain");
  const w=Array.from({length:p-1},(_,i)=>(i%2?1:2)*epsilon(i+1,p,q));
  const r=[1,...w,-2,...inverse(w)];
  return [0,1,2].map(start=>{
    let s=start,W=[];
    for(const x of r) {
      const g=Math.abs(x), next=perm[g][s];
      const y=x>0?edges[s][g-1]:-edges[next][g-1];
      if(y) W.push(y);
      s=next;
    }
    if(s!==start) throw new Error("monodromy relator did not close");
    return reduce(W);
  });
}
const pair=(x,y)=>x+","+y, unpair=k=>k.split(",").map(Number);
function add(A,x,y,c) {
  const k=pair(x,y),r=(A.get(k)||0n)+c;
  if(r) A.set(k,r); else A.delete(k);
}
function product(A,B) {
  const C=new Map;
  for(const [a,c] of A) for(const [b,d] of B) {
    const [i,j]=unpair(a),[k,l]=unpair(b);
    add(C,i+k,j+l,c*d);
  }
  return C;
}
function foxDet(R) {
  const mat=R.map(w=>{
    let t=0,s=0,out=[new Map,new Map,new Map];
    for(const x of w) {
      const g=Math.abs(x),k=[1,3,4].indexOf(g),e=Math.sign(x);
      if(e<0) { t-=bDegree[g]; s-=jDegree[g]; }
      if(k>=0) add(out[k],t,s,BigInt(e));
      if(e>0) { t+=bDegree[g]; s+=jDegree[g]; }
    }
    if(t||s) throw new Error("peripheral abelian weights did not kill a relator");
    return out;
  });
  const D=new Map;
  for(const [i,j,k,e] of orders)
    for(const [a,v] of product(product(mat[0][i],mat[1][j]),mat[2][k]))
      add(D,...unpair(a),BigInt(e)*v);
  return [...D].map(([k,v])=>[...unpair(k),v]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
}
function extent(A){
  if (!A.length) return {span:-1,unitEnds:false,lo:[],hi:[]};
  const lo=A.filter(x=>x[0]===A[0][0]),hi=A.filter(x=>x[0]===A.at(-1)[0]);
  const unit=x=>x.length===1&&(x[0][2]===1n||x[0][2]===-1n);
  const print=x=>x.map(([t,s,c])=>[t,s,c.toString()]);
  return {span:A.at(-1)[0]-A[0][0],unitEnds:unit(lo)&&unit(hi),lo:print(lo),hi:print(hi)};
}
function meridionalCap(R) {
  const cap=R.map(w=>reduce(w.filter(x=>Math.abs(x)!==1),true));
  if(!cap.some(w=>w.length===1&&Math.abs(w[0])===4)) throw new Error("K elimination");
  const after=cap.map(w=>reduce(w.filter(x=>Math.abs(x)!==4),true));
  const r=after.filter(w=>w.length);
  if(r.length!==1 || r[0].length!==2 ||
     ![["Uv","vU","uV","Vu"]].flat().includes(show(r[0])))
    throw new Error("actual cap did not become <U,V|U=V>");
  return {killJ:cap.map(show),thenKillK:after.map(show)};
}
function run() {
  const count={total:0,linkTwoNonTrefoil:0,foxVeto:0,survived:0},rows=[];
  const diagnostics=[];
  for(let p=3;p<=135;p+=6) for(let q=1;q<p;q+=2) {
    if(gcd(p,q)!==1) continue;
    count.total++;
    let l=0;
    for(let j=1;j<p;j+=3) l+=epsilon(j,p,q);
    const L=2*Math.abs(l);
    if(L%4!==2) throw new Error("odd number of signs");
    const R=relators(p,q),check=extent(foxDet(R));
    if(p>3&&L===2) { count.linkTwoNonTrefoil++; continue; }
    if(!check.unitEnds||check.span!==L) {
      count.foxVeto++;
      if([[27,5],[33,7],[33,23],[45,7]].some(([i,j])=>i===p&&j===q))
        diagnostics.push({p,q,L,...check});
      continue;
    }
    count.survived++;
    rows.push({p,q,L,...check,cap:meridionalCap(R)});
  }
  if (count.total!==480||count.linkTwoNonTrefoil!==239||count.foxVeto!==234||count.survived!==7)
    throw new Error("roster count changed");
  return {count,rows,diagnostics};
}
module.exports={run,relators,foxDet,extent,meridionalCap};
