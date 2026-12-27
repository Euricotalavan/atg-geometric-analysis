// R610 exact symbolic necessary replay of the genuine six-corner disk chart.
// An affine pair [a,b] means a*n+b. Integer n is unrestricted except n=0,1.
const P=[[0,0],[0,0],[-1,0],[-2,1],[-2,1],[-1,1]];
const add=(u,v)=>[u[0]+v[0],u[1]+v[1]];
const sub=(u,v)=>[u[0]-v[0],u[1]-v[1]];
const neg=u=>[-u[0],-u[1]];
function matchings(a){
  if(!a.length)return [[]];
  const out=[];
  for(let i=1;i<a.length;i+=2)
    for(const L of matchings(a.slice(1,i)))
      for(const R of matchings(a.slice(i+1)))
        out.push([[a[0],a[i]],...L,...R]);
  return out;
}
// null represents all integers other than 0,1. [] is empty.
function intersectEq(allowed,A,B){
  const [a,b]=sub(A,B);
  if(a===0)return b===0?allowed:[];
  const v=-b/a;
  if(!Number.isInteger(v)||v===0||v===1)return [];
  return allowed===null?[v]:allowed.includes(v)?[v]:[];
}
function run(){
  const mats=matchings([...Array(10).keys()]);
  const stats={distributions:0,matchings:mats.length,all:0,cycles:0,net1:0,net3:0,
               valid:0,validNet1:0,validNet3:0,unitCandidate:0,allN:0,noZero:0};
  const candidates=[];
  for(let g0=0;g0<=5;g0++)for(let g1=0;g1<=5-g0;g1++){
    stats.distributions++;
    const g2=5-g0-g1,lengths=[g2,g2,g1,g0,g0,g1],corners=[],slots=[];
    for(let k=0;k<6;k++){
      slots[k]=[];
      for(let j=0;j<lengths[k];j++){slots[k].push(corners.length);corners.push(k);}
    }
    const twin=[];
    for(const [a,b] of [[0,1],[2,5],[4,3]])
      for(let j=0;j<slots[a].length;j++){
        const u=slots[a][j],v=slots[b][slots[b].length-1-j];
        twin[u]=v;twin[v]=u;
      }
    for(const mat of mats){
      stats.all++;
      const arc=[];
      for(const [a,b] of mat){arc[a]=b;arc[b]=a;}
      let cur=0,seq=[];const seen=new Set();
      do{
        if(seen.has(cur)||seen.has(twin[cur]))break;
        seen.add(cur);
        const v=twin[cur];seen.add(v);
        const w=arc[v],s=corners[v]%2===0?1:-1;
        seq.push([s,sub(P[corners[w]],P[corners[v]])]);
        cur=w;
      }while(cur!==0);
      if(cur!==0||seen.size!==10)continue;
      stats.cycles++;
      let net=seq.reduce((z,[s])=>z+s,0);
      let e=seq.reduce((z,[s,a])=>add(z,a),[0,0]);
      if(net<0){
        const q=seq.slice().reverse();
        seq=q.map(([s,a],i)=>[-s,neg(q[(i+1)%q.length][1])]);
        net=-net;e=neg(e);
      }
      if(net!==1&&net!==3)continue;
      if(net===1)stats.net1++;else stats.net3++;
      const vals=intersectEq(null,e,[0,1]);
      if(vals!==null&&!vals.length)continue;
      stats.valid++;
      if(net===3){stats.validNet3++;continue;}
      stats.validNet1++;
      // x maps to T, t maps to T^(-1). For unit Delta the two negative
      // Fox summands must cancel two distinct positive summand occurrences.
      const ps=[],ns=[];let pos=[0,0];
      for(const [s,a] of seq){
        if(s>0)ps.push(pos);else ns.push(add(pos,[0,1]));
        pos=add(add(pos,[0,-s]),a);
      }
      let all=false;const cand=new Set();
      for(let i=0;i<ps.length;i++)for(let j=0;j<ps.length;j++)if(i!==j){
        const a=intersectEq(vals,ns[0],ps[i]);
        if(a!==null&&!a.length)continue;
        const b=intersectEq(a,ns[1],ps[j]);
        if(b===null)all=true;else for(const n of b)cand.add(n);
      }
      if(!all&&!cand.size)continue;
      stats.unitCandidate++;if(all)stats.allN++;
      // Genuine opposite traversal cancellation with identically zero exponent.
      const zero=seq.some(([s,a],i)=>s===-seq[(i+1)%seq.length][0]&&a[0]===0&&a[1]===0);
      if(!zero)stats.noZero++;
      candidates.push({g:[g0,g1,g2],mat,seq,allowed:all?"all":Array.from(cand),zero});
    }
  }
  return {stats,candidates};
}
module.exports={run};