(() => {
 const add=(a,b)=>{const c=new Map(a); for(const [m,n] of b){c.set(m,(c.get(m)||0n)+n);if(c.get(m)===0n)c.delete(m)}return c};
 const sc=(a,k)=>new Map([...a].map(([m,n])=>[m,n*BigInt(k)]).filter(x=>x[1]!==0n));
 const C=k=>k?new Map([["",BigInt(k)]]):new Map(), V=s=>new Map([[s,1n]]);
 const mul=(a,b)=>{let c=new Map();for(const [m,n] of a)for(const [z,w] of b)c=add(c,new Map([[[...(m+z)].sort().join(""),n*w]]));return c};
 const sum=(...p)=>p.reduce(add,new Map()), eq=(a,b)=>add(a,sc(b,-1)).size===0;
 const half=a=>{if([...a.values()].some(x=>x%2n))throw Error("non-even");return new Map([...a].map(([m,n])=>[m,n/2n]))};
 const perms=a=>[...new Set([[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]].map(p=>p.map(i=>a[i]).join(",")))].map(s=>s.split(",").map(Number));
 const zpoly=n=>{let a=[2],b=[0,1];if(n===0)return a;if(n===1)return b;for(let i=2;i<=n;i++){let c=[0,...b];a.forEach((v,j)=>c[j]=(c[j]||0)-v);a=b;b=c}return b};
 let results=[];
 for(const t of [-3,-1]){
  const be=+(t===-1),ga=+(t===-3);
  const f=V("f"),g=V("g"),h=V("h"),I=V("I"),k=V("k"),m=V("m"),n=V("n"),p=V("p");
  const u=[[t,5,C(1)],[-3,3,I],[-1,3,h],[1,3,g],[3,3,f],[-3,1,p],[-1,1,n],[1,1,m],[3,1,k]];
  const s=u.concat(u.map(([x,y,a])=>[-x,-y,a]));
  function prod(i,j){let q=new Map();for(const[x,y,a]of s)for(const[X,Y,b]of s)if(x+X===2*i&&y+Y===2*j)q=add(q,sc(mul(a,b),(-1)**((Y-1)/2)));return q}
  const A2=sc(prod(-3,1),-1), A3=sc(prod(-3,3),-1), A5=sum(sc(half(prod(-2,1)),-1),C(-be)),A6=sc(half(prod(-2,3)),-1),A7=sum(prod(-1,3),sc(A6,-2),C(2*ga));
  const claims=[sum(sc(mul(p,p),-1),sc(mul(I,k),2),sc(f,-2*ga)),sum(mul(I,I),sc(p,-2*ga)),sum(sc(mul(p,n),-1),mul(I,m),mul(h,k),sc(g,-ga),sc(f,-be),C(-be)),sum(mul(I,h),sc(n,-ga),sc(p,-be)),sum(sc(m,2*ga),sc(n,2*be),sc(mul(h,h),-1),sc(mul(g,I),-2),sc(A6,-2),C(2*ga))];
  const actual=[A2,A3,A5,A6,A7];const pairChecks=actual.map((q,i)=>eq(q,claims[i]));
  // Independent full specialization of each signed permutation orbit to P6(-1,t,t^-1)/(2i).
  const orbits=[[5,t,t],[3,3,3],[3,3,1],[3,3,-1],[3,3,-3],[3,1,1],[3,1,-1],[3,1,-3],[3,-1,-1],[1,1,1],[1,1,-1]];
  const polys=orbits.map(o=>{const d={};for(const e of [1,-1])for(const q of perms(o)){
    const [r,s,v]=q.map(x=>e*x),j=(s-v)/2;d[j]=(d[j]||0)+e*(-1)**((r-1)/2)/2}
    let poly=[d[0]||0];for(const k of [1,2,3,4])if(d[k]){if(d[k]!==d[-k])throw Error("nonreciprocal");const w=zpoly(k);w.forEach((v,j)=>poly[j]=(poly[j]||0)+v*d[k])}
    return poly
  });
  let high=[0,0,0];const expected=[(ga?1:0),(be?-1:0),ga?-4:0];
  const same=polys[0][4]===expected[0]||(!polys[0][4]&&expected[0]===0);
  const used=[[3,A2],[4,A3],[6,A5],[7,A6],[8,A7]], ss=[C(polys[0][4]||0),C(polys[0][3]||0),C(polys[0][2]||0)];
  for(const [i,a]of used)for(const[j,w]of [[0,4],[1,3],[2,2]])ss[j]=add(ss[j],sc(a,polys[i][w]||0));
  const omittedHigher=polys.every((v,i)=>[0,3,4,6,7,8].includes(i)||!(v[2]||v[3]||v[4]));
  results.push({t,pairChecks,polys,omittedHigher,highChecks:[eq(ss[0],C(ga)),eq(ss[1],sum(sc(A3,-1),A6,C(-be))),eq(ss[2],sum(sc(A2,-1),A5,sc(A6,-1),sc(A7,-1),C(-4*ga)))]});
 }
 return results
})()
