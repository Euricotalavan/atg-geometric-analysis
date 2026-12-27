// R611. Genuine planar B+C3 mixed-sign chart, two actual triangle disks and an annulus.
// Affine pair [a,b] means a*k+b, where k is an unbounded selected annulus span winding.
const add=(a,b)=>[a[0]+b[0],a[1]+b[1]];
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1]];
const neg=a=>[-a[0],-a[1]];
const mul=(a,k)=>[a[0]*k,a[1]*k];
function charts(){
  const out=[];
  for(const order of [[0,1,2],[0,2,1]]){
    const rot=[[3,0,1,2],[7,6,5,4]],next=[],prev=[],pair=[],W=[];
    for(const a of rot)for(let i=0;i<4;i++){next[a[i]]=a[(i+1)%4];prev[a[i]]=a[(i+3)%4];}
    pair[3]=7;pair[7]=3;W[3]=W[7]=0;const sign=[1,-1,1];
    for(let i=0;i<3;i++){
      const k=order[i],l=order[(i+1)%3],u=(sign[k]===1?0:4)+k,v=(sign[l]===1?4:0)+l;
      pair[u]=v;pair[v]=u;W[u]=(u<4)!==(v<4)?-1:1;W[v]=-W[u];
    }
    const seen=new Set(),faces=[];
    for(let i=0;i<8;i++){
      if(seen.has(i))continue;
      let h=i;const f=[];
      do{seen.add(h);f.push(h);h=next[pair[h]];}while(h!==i);
      faces.push(f);
    }
    const disks=faces.filter(f=>f.length>1),monos=faces.filter(f=>f.length===1).map(f=>f[0]),P={};
    for(const face of disks){
      let p=0;for(const h of face){P[h]=[0,p];p+=W[h];}
      if(p!==0)throw Error("inconsistent genuine disk winding");
    }
    if(W[monos[0]]!==-W[monos[1]])throw Error("inconsistent genuine annulus winding");
    out.push({order,disks,monos,monow:monos.map(h=>W[h]),P,mirror:[0,1,2,3].map(h=>[h,prev[h]+4])});
  }
  return out;
}
function matchings(a){
  if(!a.length)return[[]];
  const o=[];for(let i=1;i<a.length;i+=2)
    for(const L of matchings(a.slice(1,i)))for(const R of matchings(a.slice(i+1)))o.push([[a[0],a[i]],...L,...R]);
  return o;
}
// null represents all integral k; [] is empty.
function eq(v,A,B){
  const [a,b]=sub(A,B);if(a===0)return b===0?v:[];
  const k=-b/a;if(!Number.isInteger(k))return[];
  return v===null?[k]:v.includes(k)?[k]:[];
}
function unit2(seq,net,vals){
  const ps=[],ns=[];let pos=[0,0];
  for(const [s,a] of seq){if(s>0)ps.push(pos);else ns.push(add(pos,[0,1]));pos=add(add(pos,[0,-s]),mul(a,net));}
  let all=false;const cand=new Set();
  function solve(i,used,v){
    if(v!==null&&!v.length)return;
    if(i===ns.length){
      const left=ps.filter((_,j)=>!used.has(j));
      function order(a,rest,v){
        if(v!==null&&!v.length)return;
        if(!rest.length){if(v===null)all=true;else for(const n of v)cand.add(n);return;}
        for(let j=0;j<rest.length;j++){
          const nxt=rest[j],u=a.length?eq(v,nxt,add(a[0],[0,a.length])):v;
          order([...a,nxt],rest.filter((_,k)=>k!==j),u);
        }
      }
      order([],left,v);return;
    }
    for(let j=0;j<ps.length;j++)if(!used.has(j)){
      const u=new Set(used);u.add(j);solve(i+1,u,eq(v,ns[i],ps[j]));
    }
  }
  solve(0,new Set(),vals);return all?null:[...cand];
}
function unit0(seq,vals){
  const coeff=new Map();let p=0;
  for(const [s,a] of seq){p+=s;coeff.set(p,add(coeff.get(p)||[0,0],a));}
  const cand=new Set();let all=false;
  for(const d of coeff.keys()){
    let v=vals;
    for(const [j,c] of coeff){v=eq(v,c,[0,j===d?1:0]);if(v!==null&&!v.length)break;}
    if(v===null)all=true;else for(const k of v)cand.add(k);
  }
  return all?null:[...cand];
}
function reverse(s){
  const q=s.slice().reverse();return q.map(([e,a],i)=>[-e,neg(q[(i+1)%q.length][1])]);
}
function reduce(s,k=null){
  s=s.map(([e,a])=>[e,k===null?a.slice():[0,a[0]*k+a[1]]]);
  while(s.length>1){
    const i=s.findIndex(([e,a],i)=>e===-s[(i+1)%s.length][0]&&a[0]===0&&a[1]===0);
    if(i<0)break;
    s=s.slice(i).concat(s.slice(0,i));const a=s[1][1];s=s.slice(2);
    // If all t letters disappear, the surviving word is x^(original x sum).
    if(!s.length)return[];
    s[s.length-1][1]=add(s[s.length-1][1],a);
  }
  return s;
}
function annPlans(slots,ch){
  const [h0,h1]=ch.monos,[q0,q1]=ch.monow,L=slots[h0],R=slots[h1],out=[];
  // No actual A spanning arc: select a cut in each possible endpoint gap,
  // then require each matching to stay on its original annulus boundary.
  for(let i=0;i<=L.length;i++)for(let j=0;j<=R.length;j++){
    const path=L.slice(i).concat(L.slice(0,i),R.slice(j),R.slice(0,j)),P={};
    for(let k=0;k<L.length;k++)P[L[k]]=[0,k>=i?0:q0];
    for(let k=0;k<R.length;k++)P[R[k]]=[0,k>=j?q0:0];
    for(const m of matchings(path))if(m.every(([a,b])=>L.includes(a)===L.includes(b)))
      out.push({m,P,chosen:null,gaps:[i,j]});
  }
  // A supplied actual spanning arc to cut along; its winding is an
  // unrestricted integer k. All other endpoints are on the boundary of the cut disk.
  for(let i=0;i<L.length;i++)for(let j=0;j<R.length;j++){
    const u=L[i],v=R[j],path=L.slice(i+1).concat(L.slice(0,i),R.slice(j+1),R.slice(0,j)),P={};
    for(let k=0;k<L.length;k++)P[L[k]]=[0,k>i?0:q0];
    for(let k=0;k<R.length;k++)P[R[k]]=[1,k>j?q0:0];
    P[u]=[0,0];P[v]=[1,0];
    for(const m of matchings(path))out.push({m:[[u,v],...m],P,chosen:[u,v],gaps:[i,j]});
  }
  return out;
}
function run(){
  const cs=charts();
  const stats={distrib:0,evenDis:0,annPlans:0,all:0,cycles:0,nets:{},valid:{},unit:{},red:{},bad:0,allK:0,finiteK:0};
  const candidates=[];
  for(const ch of cs)
    for(let g0=0;g0<=6;g0++)for(let g1=0;g1<=6-g0;g1++)for(let g2=0;g2<=6-g0-g1;g2++){
      const g3=6-g0-g1-g2,g=[g0,g1,g2,g3];stats.distrib++;
      const counts=[...g,0,0,0,0];for(const [a,b] of ch.mirror)counts[b]=counts[a];
      const slots=[],corners=[];
      for(let h=0;h<8;h++){
        slots[h]=[];
        for(let j=0;j<counts[h];j++){slots[h].push(corners.length);corners.push(h);}
      }
      const paths=ch.disks.map(f=>f.flatMap(h=>slots[h]));
      if(paths.some(a=>a.length%2))continue;stats.evenDis++;
      const plan=annPlans(slots,ch);stats.annPlans+=plan.length;const twin=[];
      for(const [a,b] of ch.mirror)for(let j=0;j<slots[a].length;j++){
        const u=slots[a][j],v=slots[b][slots[b].length-1-j];twin[u]=v;twin[v]=u;
      }
      for(const m0 of matchings(paths[0]))for(const m1 of matchings(paths[1]))for(const pa of plan){
        const m=m0.concat(m1,pa.m);stats.all++;const arc=[],P=[];
        for(const [a,b] of m){arc[a]=b;arc[b]=a;}
        for(let h=0;h<8;h++)for(const u of slots[h])P[u]=ch.P[h]||pa.P[u];
        let cur=0,seq=[];const seen=new Set();
        do{
          if(seen.has(cur)||seen.has(twin[cur]))break;
          seen.add(cur);const v=twin[cur];seen.add(v);
          const w=arc[v],s=corners[v]<4?1:-1;seq.push([s,sub(P[w],P[v])]);cur=w;
        }while(cur!==0);
        if(cur!==0||seen.size!==12)continue;stats.cycles++;
        let net=seq.reduce((z,[s])=>z+s,0);if(net<0){seq=reverse(seq);net=-net;}
        stats.nets[net]=(stats.nets[net]||0)+1;
        if(net!==0&&net!==2)continue;
        for(const sq of net===0?[seq,reverse(seq)]:[seq]){
          const e=sq.reduce((z,[s,a])=>add(z,a),[0,0]),vals=eq(null,e,[0,1]);
          if(vals!==null&&!vals.length)continue;
          stats.valid[net]=(stats.valid[net]||0)+1;
          const u=net===0?unit0(sq,vals):unit2(sq,net,vals);
          if(u!==null&&!u.length)continue;
          stats.unit[net]=(stats.unit[net]||0)+1;
          if(u===null)stats.allK++;else stats.finiteK++;
          const reds=u===null?[[null,reduce(sq)]]:u.map(k=>[k,reduce(sq,k)]);
          for(const [k,red] of reds){const key=net+":"+red.length;stats.red[key]=(stats.red[key]||0)+1;if(red.length>4)stats.bad++;}
          candidates.push({order:ch.order,g,m,pa,sq,allowed:u,reds,net});
        }
      }
    }
  return{stats,charts:cs,candidates};
}
module.exports={run};