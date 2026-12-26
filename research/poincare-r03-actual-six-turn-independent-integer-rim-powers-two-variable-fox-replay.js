function red(w,cyc=false){let a=[];for(let x of w){if(a.at(-1)===-x)a.pop();else a.push(x)}if(cyc){let i=0,j=a.length;while(j-i>1&&a[i]===-a[j-1]){i++;j--}a=a.slice(i,j)}return a}
function inv(w){return w.slice().reverse().map(x=>-x)}
function tr(w,i,s){let a=i+1,b=(i+1)%8+1,g=s>0?[a,b,-a]:[b],h=s>0?[a]:[-b,a,b];return red(w.flatMap(x=>Math.abs(x)===a?(x>0?g:inv(g)):Math.abs(x)===b?(x>0?h:inv(h)):[x]))}
function pair(w,s){let i=Math.abs(s)-1;return tr(tr(w,i,Math.sign(s)),i+4,-Math.sign(s))}
function mod2red(w){let a=[];for(let x of w){x=Math.abs(x);if(a.at(-1)===x)a.pop();else a.push(x)}return a}
const A=[0,0,1,1,2,2,3,3],B=[0,1,1,2,2,3,3,0];
function lift(w,p){let a=mod2red(w.map(x=>p[Math.abs(x)-1]));if(a.length%2!==1)throw Error('parity');return red(a.concat(a).map((x,i)=>i%2?-x:x).filter(Boolean),true)}
function cycle(w){let v=[1,2,3,-1,-2,-3],m=new Map(v.map(n=>[n,new Set()]));for(let i=0;i<w.length;i++){let a=-w[i],b=w[(i+1)%w.length];m.get(a).add(b);m.get(b).add(a)}for(let d of v){let bag=[v.find(z=>z!==d)],seen=new Set(bag);for(let j=0;j<bag.length;j++)for(let z of m.get(bag[j]))if(z!==d&&!seen.has(z)){bag.push(z);seen.add(z)}if(seen.size!==5)return false}return true}
function fold(ws){
 let N=1,ed=[];
 for(let w of ws){let a=0;for(let i=0;i<w.length;i++){let b=i+1===w.length?0:N++;if(w[i]>0)ed.push([a,w[i],b]);else ed.push([b,-w[i],a]);a=b}}
 const par=Array.from({length:N},(_,i)=>i);
 function f(i){while(par[i]!==i){par[i]=par[par[i]];i=par[i]}return i}
 let change=true;
 while(change){change=false;let m=new Map;
 for(let [a,l,b] of ed){for(let [x,s,y] of [[a,l,b],[b,-l,a]]){const k=f(x)+"/"+s,r=f(y);if(m.has(k)){let t=f(m.get(k));if(t!==r){par[t]=r;change=true}}else m.set(k,r)}}}
 let vs=new Set(par.map((_,i)=>f(i))), es=new Set(ed.map(([a,l,b])=>f(a)+"/"+l+"/"+f(b)));
 return [es.size-vs.size+1,vs.size,es.size];
}
function evenA(w){let a=mod2red(w.map(x=>A[Math.abs(x)-1]));if(a.length%2)throw Error('parity');return red(a.map((x,i)=>i%2?-x:x).filter(Boolean))}

const turns0=[1,1,-2,1,4,-3];
const back=turns0.slice().reverse().map(x=>-x);
const w0=[3,4,5],d0=[7,8,1];
function pow(a,j){if(j<0)return pow(inv(a),-j);return Array.from({length:j},()=>a).flat()}
function acts(g,j,k){
 const a=back.reduce(pair,g),wc=pow(w0,2*j),wd=pow(d0,2*k);
 const b=red(a.flatMap(x=>{
  const k=Math.abs(x);const con=w0.includes(k)?wc:d0.includes(k)?wd:[];
  return [...con,x,...inv(con)];
 }));
 return turns0.reduce(pair,b);
}
const cm=[[],[7],[],[4],[6],[6],[4,5],[5],[7]];
const deg=[0,1,1,0,1,0,1,0];
const P=(z=0n)=>z===0n?new Map():new Map([[0,z]]);
function pa(a,b,s=1n){let c=new Map(a);for(let[k,v]of b){let n=(c.get(k)||0n)+s*v;if(n)c.set(k,n);else c.delete(k);}return c}
function pm(a,b){let c=new Map;for(let[i,u]of a)for(let[j,v]of b){let k=i+j,z=(c.get(k)||0n)+u*v;if(z)c.set(k,z);else c.delete(k);}return c}
function powt(k,z=1n){return new Map([[k,z]])}
function fox(w){
  let o=Array.from({length:7},()=>P()),s=0;
  for(let a of w){
   const b=Math.abs(a);if(a>0){o[b-1]=pa(o[b-1],powt(s));s+=deg[b]}
   else{s-=deg[b];o[b-1]=pa(o[b-1],powt(s),-1n)}
  }
  if(s)throw Error("non-hom-zero: "+JSON.stringify(w));
  return o.slice(1);
}
function matrix(j,k){
 const mat=[fox([4,5,-4,-5])];
 for(let i=2;i<=8;i++){
  const a=evenA(acts([i,1],j,k));const b=red([...cm[i],...cm[1].map(x=>-x)]);
  mat.push(fox(red([...a,...inv(b)])));
 }
 return mat;
}
function det(M){
 let n=M.length,d=[P(1n)];
 for(let mask=0;mask<(1<<n);mask++){
   if(!d[mask]||!d[mask].size)continue;
   let i=mask.toString(2).replace(/0/g,"").length;
   if(i===n)continue;
   for(let j=0;j<n;j++)if(!(mask>>j&1)){
    let nd=mask|1<<j,sign=(mask>>(j+1)).toString(2).replace(/0/g,"").length%2?-1n:1n;
    d[nd]=pa(d[nd]||P(),pm(d[mask],M[i][j]),sign);
   }
 }
 return d.at(-1)||P()
}
function ordered(a){return [...a].sort((a,b)=>a[0]-b[0]).map(([k,v])=>[k,v.toString()])}
function out(j,k){
 let M=matrix(j,k),A=[];for(let i=0;i<8;i++)for(let k=i+1;k<8;k++)A.push([[i,k],ordered(det(M.filter((_,h)=>h!==i&&h!==k)))]);
 return A;
}


function equal(a,b){return JSON.stringify(a)===JSON.stringify(b)}
function diskTests(){
 let count=0;
 for(const i of [2,6]) {
  const w=[i+1,(i+1)%8+1,(i+2)%8+1];
  for(let k=1;k<=8;k++){
   let z=[k];for(let r=0;r<3;r++){z=tr(z,i,1);z=tr(z,(i+1)%8,1)}
   const expect=w.includes(k)?red([...w,k,...inv(w)]):[k];
   if(!equal(z,expect))throw Error("actual local full-twist band read");
   if(!equal(turns0.reduce(pair,back.reduce(pair,[k])),[k]))throw Error("six-turn inverse");
   count++;
  }
 }
 const degrees=[w0,d0].map(w=>{
   const c=turns0.reduce(pair,[...w,...w]);
   return [c,[1,...c,-1]].map(r=>evenA(r).reduce((s,x)=>s+Math.sign(x)*deg[Math.abs(x)],0));
 });
 if(!equal(degrees,[[0,0],[0,0]]))throw Error("actual twist degree");
 return {count,degrees};
}
function from(a){return new Map(a.map(([k,v])=>[k,BigInt(v)]))}

// a,b are independent signed full upper twists on the true c,d rims;
// the old paired family is (a,b)=(j,-j).
function run(){
 const disk=diskTests(), base=out(0,0), M0=matrix(0,0),M1=matrix(1,0),M2=matrix(0,1);
 const a=new Map([[-3,6n],[-2,-6n],[2,-6n],[3,6n]]);
 const js=[-3,-2,-1,0,1,2,3];
 if(!equal(base[1],[[0,2],[[-0,"1"]]]))throw Error("actual unit minor index");
 let entryChecks=0,minorChecks=0,rows=[];
 for(const j of js)for(const k of js){
  const M=matrix(j,k),D=pm(pa(P(1n),a,BigInt(j)),pa(P(1n),a,-BigInt(k))),r=out(j,k);
  for(let u=0;u<8;u++)for(let v=0;v<6;v++){
   const L=pa(pa(M0[u][v],pa(M1[u][v],M0[u][v],-1n),BigInt(j)),pa(M2[u][v],M0[u][v],-1n),BigInt(k));
   if(!equal(ordered(M[u][v]),ordered(L)))throw Error("non-affine actual Fox entry "+j+"/"+k+"/"+u+"/"+v);
   entryChecks++;
  }
  for(let i=0;i<r.length;i++){
   if(!equal(r[i][0],base[i][0])||!equal(r[i][1],ordered(pm(from(base[i][1]),D))))throw Error("actual maximal minor mismatch "+j+"/"+k+"/"+i);
   minorChecks++;
  }
  const detMinusOne=[...D].reduce((s,[k,v])=>s+v*(Math.abs(k)%2?-1n:1n),0n);
  if(detMinusOne!==(1n-24n*BigInt(j))*(1n+24n*BigInt(k)))throw Error("actual -1 register");
  rows.push({power:[j,k],nonzero:r.filter(x=>x[1].length).length,atMinusOne:String(detMinusOne),order:ordered(D)});
 }
 if(entryChecks!==2352||minorChecks!==1372||rows.length!==49||rows.some(r=>r.nonzero!==19))throw Error("incomplete two-variable comparison");
 return {disk,entries:entryChecks,minors:minorChecks,rows};
}
module.exports={run};