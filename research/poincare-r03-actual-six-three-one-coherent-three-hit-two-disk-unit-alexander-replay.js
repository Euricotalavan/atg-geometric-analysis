// R611. Exact affine winding replay of the actual coherent-C3 two-disk chart.
// Halfedges 0,1,2,3 are the three C intersections and B on S+.
// Halfedges 4,5,6,7 are their true matched intersections on S-.
const add=(a,b)=>[a[0]+b[0],a[1]+b[1]];
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1]];
const neg=a=>[-a[0],-a[1]];
const mul=(a,k)=>[a[0]*k,a[1]*k];
function charts(){
  const out=[];
  for(const order of [[0,1,2],[0,2,1]]){
    const rot=[[3,0,1,2],[7,6,5,4]],next=[],prev=[],pair=[],edgeBy=[],sgn=[];
    for(const a of rot)for(let i=0;i<4;i++){next[a[i]]=a[(i+1)%4];prev[a[i]]=a[(i+3)%4];}
    pair[3]=7;pair[7]=3;edgeBy[3]=edgeBy[7]=3;sgn[3]=1;sgn[7]=-1;
    for(let i=0;i<3;i++){
      const u=order[i],v=4+order[(i+1)%3];
      pair[u]=v;pair[v]=u;edgeBy[u]=edgeBy[v]=i;sgn[u]=1;sgn[v]=-1;
    }
    const seen=new Set(),faces=[];
    for(let i=0;i<8;i++){
      if(seen.has(i))continue;
      let h=i;const f=[];
      do{seen.add(h);f.push(h);h=next[pair[h]];}while(h!==i);
      faces.push(f);
    }
    const bigon=faces.find(f=>f.length===2),repeated=bigon.map(h=>edgeBy[h]);
    const W=[0,1,2].map(i=>repeated.includes(i)?[1,0]:[-2,1]);W.push([0,0]);
    const P={};
    for(const face of faces){
      let p=[0,0];
      for(const h of face){P[h]=p;p=add(p,mul(W[edgeBy[h]],sgn[h]));}
      if(p[0]||p[1])throw Error("inconsistent true disk face");
    }
    out.push({order,faces,repeated,P,mirror:[0,1,2,3].map(h=>[h,prev[h]+4])});
  }
  return out;
}
function matchings(a){
  if(!a.length)return [[]];
  const out=[];
  for(let i=1;i<a.length;i+=2)
    for(const L of matchings(a.slice(1,i)))for(const R of matchings(a.slice(i+1)))
      out.push([[a[0],a[i]],...L,...R]);
  return out;
}
// null means all integral n !=0; [] is empty.
function eq(allowed,A,B){
  const [a,b]=sub(A,B);if(a===0)return b===0?allowed:[];
  const v=-b/a;
  if(!Number.isInteger(v)||v===0)return[];
  return allowed===null?[v]:allowed.includes(v)?[v]:[];
}
function reduce(s){
  s=s.map(([e,a])=>[e,a.slice()]);
  while(s.length>1){
    const i=s.findIndex(([e,a],i)=>e===-s[(i+1)%s.length][0]&&a[0]===0&&a[1]===0);
    if(i<0)break;
    s=s.slice(i).concat(s.slice(0,i));
    const a=s[1][1];s=s.slice(2);
    if(!s.length)return[];
    s[s.length-1][1]=add(s[s.length-1][1],a);
  }
  return s;
}
function unit(seq,net,vals){
  const ps=[],ns=[];let pos=[0,0];
  for(const [s,a] of seq){
    if(s>0)ps.push(pos);else ns.push(add(pos,[0,1]));
    pos=add(add(pos,[0,-s]),mul(a,net));
  }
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
  solve(0,new Set(),vals);
  return all?null:[...cand];
}
function run(){
  const cs=charts();
  const stats={charts:cs.length,distrib:0,evenDis:0,all:0,cycles:0,nets:{},valid:{},unit:{},red:{},noncoherent:0,allowedValues:{},allN:0};
  const candidates=[];
  for(const ch of cs)
    for(let g0=0;g0<=6;g0++)for(let g1=0;g1<=6-g0;g1++)for(let g2=0;g2<=6-g0-g1;g2++){
      const g3=6-g0-g1-g2,g=[g0,g1,g2,g3];stats.distrib++;
      const counts=[...g,0,0,0,0];
      for(const [a,b] of ch.mirror)counts[b]=counts[a];
      const slots=[],corners=[];
      for(let h=0;h<8;h++){
        slots[h]=[];
        for(let j=0;j<counts[h];j++){slots[h].push(corners.length);corners.push(h);}
      }
      const paths=ch.faces.map(f=>f.flatMap(h=>slots[h]));
      if(paths.some(a=>a.length%2))continue;stats.evenDis++;
      const twin=[];
      for(const [a,b] of ch.mirror)for(let j=0;j<slots[a].length;j++){
        const u=slots[a][j],v=slots[b][slots[b].length-1-j];twin[u]=v;twin[v]=u;
      }
      for(const m0 of matchings(paths[0]))for(const m1 of matchings(paths[1])){
        const m=m0.concat(m1);stats.all++;const arc=[];
        for(const [a,b] of m){arc[a]=b;arc[b]=a;}
        let cur=0,seq=[];const seen=new Set();
        do{
          if(seen.has(cur)||seen.has(twin[cur]))break;
          seen.add(cur);const v=twin[cur];seen.add(v);
          const w=arc[v],s=corners[v]<4?1:-1;
          seq.push([s,sub(ch.P[corners[w]],ch.P[corners[v]])]);cur=w;
        }while(cur!==0);
        if(cur!==0||seen.size!==12)continue;stats.cycles++;
        let net=seq.reduce((z,[s])=>z+s,0),e=seq.reduce((z,[s,a])=>add(z,a),[0,0]);
        if(net<0){
          const q=seq.slice().reverse();
          seq=q.map(([s,a],i)=>[-s,neg(q[(i+1)%q.length][1])]);
          net=-net;e=neg(e);
        }
        stats.nets[net]=(stats.nets[net]||0)+1;
        if(net!==2&&net!==4)continue;
        const vals=eq(null,e,[0,1]);if(vals!==null&&!vals.length)continue;
        stats.valid[net]=(stats.valid[net]||0)+1;
        const u=unit(seq,net,vals);if(u!==null&&!u.length)continue;
        stats.unit[net]=(stats.unit[net]||0)+1;
        const red=reduce(seq),key=net+":"+red.length;
        stats.red[key]=(stats.red[key]||0)+1;
        if(red.length!==net)stats.noncoherent++;
        if(u===null)stats.allN++;else for(const n of u)stats.allowedValues[n]=(stats.allowedValues[n]||0)+1;
        candidates.push({order:ch.order,g,m,seq,allowed:u,red,net});
      }
    }
  return{stats,charts:cs,candidates};
}
module.exports={run};