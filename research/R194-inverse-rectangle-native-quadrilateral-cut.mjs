// Pure finite ribbon-order coverage, independent of realization.
// Terminal circle length is 1; coverage coordinates multiply the eight positive arc gaps.
// A mask picks reverse directions; the four sign-uniform or alternating masks are not cut.

const perms=a=>a.length?a.flatMap((x,i)=>perms(a.filter((_,j)=>i!==j)).map(b=>[x,...b])):[[]];
const ws=[[1,4,2,3],[1,3,2,4]];
const cert=(a,n)=>a.every(x=>x<=n);
const add=(a,b)=>a.map((x,i)=>x+b[i]);
const stats={ordinary:0,single:0,pair:0,triple:0,any3:0,singleOrPairOr3:0};
const examples={};const other={bothNonInterlace:0,oneNonInterlace:0,bothThenBad:0,oneThenBad:0};function cross(w,i,j){const a=w.indexOf(i),b=w.indexOf(-i),p=w.indexOf(j),q=w.indexOf(-j),inArc=x=>a<b?a<x&&x<b:x>a||x<b;return inArc(p)!==inArc(q);}
for(const suf of perms([2,3,4,-1,-2,-3,-4])){
 const w=[1,...suf], idx=Object.fromEntries(w.map((x,i)=>[x,i]));
 const cuts=[];
 for(let j=0;j<2;j++){
  const p=ws[j];const fw=[];
  for(let k=0;k<4;k++){
   const a=idx[-p[(k+3)%4]],b=idx[p[k]],d=Array(8).fill(0);
   for(let t=a;t!==b;t=(t+1)%8)d[t]=1;
   fw.push(d);
  }
  for(let mask=0;mask<16;mask++)if(![0,15,5,10].includes(mask)){
   const f=fw.map((d,k)=> (mask>>k)&1?d.map(u=>1-u):d).reduce(add);
   cuts.push({f,j,mask})
  }
 }
 const bad1=cuts.find(({f})=>cert(f,1));
 let bad2,bad3;
 for(let i=0;i<cuts.length&&!bad2;i++)for(let j=i+1;j<cuts.length;j++)
   if(cert(add(cuts[i].f,cuts[j].f),2)){bad2=[cuts[i],cuts[j]];break}
 if(!bad1&&!bad2){
  for(let i=0;i<cuts.length&&!bad3;i++)for(let j=i+1;j<cuts.length&&!bad3;j++){
   const u=add(cuts[i].f,cuts[j].f);
   if(u.some(x=>x>3))continue;
   for(let k=j+1;k<cuts.length;k++)if(cert(add(u,cuts[k].f),3)){bad3=[cuts[i],cuts[j],cuts[k]];break}
  }
 }
 ++stats.ordinary;const g1=!cross(w,1,4),g2=!cross(w,2,3);if(g1)++other.oneNonInterlace;if(g1&&g2)++other.bothNonInterlace;if(g1&&(bad1||bad2||bad3))++other.oneThenBad;if(g1&&g2&&(bad1||bad2||bad3))++other.bothThenBad;
 if(bad1){++stats.single;if(!examples.single)examples.single={w,bad1};}
 if(bad2){++stats.pair;if(!examples.pair&&!bad1)examples.pair={w,bad2};}
 if(bad3){++stats.triple;if(!examples.triple)examples.triple={w,bad3};}
 if(bad1||bad2||bad3)++stats.singleOrPairOr3;
}
const expected={ordinary:5040,single:144,pair:224,triple:0,any3:0,singleOrPairOr3:272};
for(const k in expected)if(expected[k]!==stats[k])throw Error(k+" count");
if(other.bothNonInterlace!==2240||other.oneNonInterlace!==3360||
   other.bothThenBad!==88||other.oneThenBad!==136)throw Error("interlacement count");
console.log(JSON.stringify({stats,examples,other}));