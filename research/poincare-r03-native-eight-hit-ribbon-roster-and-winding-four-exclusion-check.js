
function perm(A){if(!A.length)return [[]];return A.flatMap((x,i)=>perm(A.filter((_,k)=>i!==k)).map(B=>[x,...B]))}
function rb(W,sg){
 let m=W.length,n=m/2;let rot=[];
 for(let j=0;j<n;j++){
  let o=j,u=W.lastIndexOf(j), rr=[2*o,2*u,2*o+1,2*u+1];if(sg[j]<0)rr.reverse();
  rr.forEach((x,k)=>rot[x]=rr[(k+1)%4]);
 }
 let pair=d=>d%2?2*((d-1)/2-1+m)% (2*m):2*((d/2+1)%m)+1;
 let dys=[];let seen=new Set(),idx=[];
 for(let i=0;i<2*m;i++)if(!seen.has(i)){let cc=[],d=i;while(!seen.has(d)){seen.add(d);idx[d]=dys.length;cc.push(d);d=rot[pair(d)];}dys.push(cc);}
 let gN=(n+2-dys.length)/2;
 let heights=[0],todo=[0],adj=dys.map(()=>[]);
 for(let i=0;i<m;i++){let a=idx[2*i],b=idx[2*((i+1)%m)+1];adj[a].push([b,-1]);adj[b].push([a,1]);}
 while(todo.length){let a=todo.shift();for(let [b,d] of adj[a]){
  if(heights[b]===undefined){heights[b]=heights[a]+d;todo.push(b);}
  else if(heights[b]!==heights[a]+d)return null;
 }}
 let act=dys.map(D=>D.map(d=>d%2?{e:((d-1)/2-1+m)%m,x:-1}:{e:d/2,x:1}));
 let edgeT=i=>((i<n)!==(((i+1)%m)<n))?"B":i<n?"O":"U";
 let emptyBad=act.map(D=>D.length===1||(D.length===2&&new Set(D.map(z=>edgeT(z.e))).has("O")&&new Set(D.map(z=>edgeT(z.e))).has("U")&&sg[W[D[0].e]]!==sg[W[(D[0].e+1)%m]]));
 return {gN,dys,heights,act,emptyBad};
}
function parts(h){let p=[];let out=[];function rec(i){if(i===h.length){out.push(p.map(B=>B.slice()));return}
 for(let B of p.slice())if(h[B[0]]===h[i]){B.push(i);rec(i+1);B.pop();}
 p.push([i]);rec(i+1);p.pop();
}rec(0);return out;}
function multicomps(a,n){if(n===0)return a===0?[[]]:[];let out=[];for(let j=0;j<=a;j++)for(let v of multicomps(a-j,n-1))out.push([j,...v]);return out;}
function all(n,gS=2){
 let b=[...Array(n).keys()],out=[];
 for(let w of perm(b))for(let s=0;s<(1<<n);s++){
  let W=b.concat(w),sg=b.map(j=>s>>j&1?-1:1), R=rb(W,sg);if(!R||R.gN>gS)continue;
  let poss=[];
  for(let part of parts(R.heights)){
   let h=gS-R.gN-R.dys.length+part.length;if(h<0)continue;
   for(let hs of multicomps(h,part.length)){
    if(part.some((B,i)=>B.length===1&&hs[i]===0&&R.emptyBad[B[0]]))continue;
    poss.push({part,hs});
   }
  }
  if(poss.length)out.push({W,sg,...R,poss});
 }
 return out;
}

function expect(b,s){if(!b)throw new Error(s)}
const table=all(3);
const reps=table.filter(x=>x.sg[0]===1);
expect(table.length===6 && table.reduce((s,x)=>s+x.poss.length,0)===20,"mirror count");
expect(reps.map(x=>x.W.slice(3).join("")+":"+x.sg.join(",")+":"+x.poss.length).join(";")==="012:1,-1,1:8;210:1,1,1:1;210:1,-1,1:1","actual three representatives");
let b=[0,1,2],nullRibbons=[];
for(const p of perm(b))for(let mask=0;mask<8;mask++){
 const W=b.concat(p),sg=b.map(j=>mask>>j&1?-1:1),R=rb(W,sg);
 if(R)nullRibbons.push([p.join(""),sg,R.gN]);
}
expect(nullRibbons.length===10&&nullRibbons.every(r=>r[2]===0),"all null ribbons planar");
const six=all(2);
expect(six.length===4&&six.reduce((s,x)=>s+x.poss.length,0)===4&&six.every(r=>r.W.slice(2).join("")==="10"),"six-hit calibration");
const name=i=>"ABCDE"[i];
for(const x of reps){
 const face=x.act.map(A=>A.map(({e,x})=>(x===-1?"−":"+")+e).join(" "));
 const pos=x.poss.map(({part,hs})=>part.map((B,i)=>B.map(name).join("")+(hs[i]?"^"+hs[i]:"")).join("|"));
 console.log(x.W.slice(3).join(""),x.sg.map(s=>s>0?"+":"−").join(""),face.join("; "),x.heights.join(","),pos.join("; "));
}
console.log("48 signed words, 10 null planar ribbons, 6 signed survivors, 20 signed complement rows");
