// Exact finite ribbon receipt for the true b2 word table; run with Node.
function inv(x){return x===x.toLowerCase()?x.toUpperCase():x.toLowerCase()}
function red(w){let t=[];for(const x of w){if(t.at(-1)===inv(x)) t.pop();else t.push(x);}while(t.length>1&&t[0]===inv(t.at(-1))) {t.shift();t.pop();}return t;}
function test(w,rot,odd){
 const t=red(w), edges={},chord=[[],[]], ends=[];let v=0;
 for(let i=0;i<t.length;i++){ const x=t[i], g=x.toLowerCase(), pos=g===x, u=v^(odd.includes(g)?1:0);
 const a0={i,g,sgn:pos?"+":"-",v};const a1={i,g,sgn:pos?"-":"+",v:u};ends.push([a0,a1]);
 const p=pos?a0:a1,q=pos?a1:a0;const k=p.g+p.v; (edges[k]??=[]).push([p,q]);v=u;
 }
 if(v!==0)throw Error("odd");
 for(let i=0;i<t.length;i++) chord[ends[i][1].v].push([ends[i][1],ends[(i+1)%t.length][0]]);
 const vertex=[rot,[...rot].reverse()];const perms=a=>a.length?a.flatMap((x,i)=>perms(a.filter((_,j)=>i!==j)).map(q=>[x,...q])):[[]];
 const E=Object.values(edges), slot=[{},{}];let min=1e9, nh=0, n=0, sol,exact=[];
 function f(i){if(i===E.length){n++;const pos=[new Map(),new Map()];for(let v=0;v<2;v++){let z=0;for(const h of vertex[v])for(const x of slot[v][h]??[])pos[v].set(x,z++);}
 let c=0;for(let v=0;v<2;v++)for(let i=0;i<chord[v].length;i++)for(let j=i+1;j<chord[v].length;j++){
 const [a,b]=chord[v][i].map(x=>pos[v].get(x)).sort((x,y)=>x-y),[s,t]=chord[v][j].map(x=>pos[v].get(x)); c+=Number((a<s&&s<b)!=(a<t&&t<b));}
 if(c<min){min=c;sol=JSON.stringify(slot);}if(c===0){nh++; exact.push(E.map(es=>slot[es[0][0].v][es[0][0].g+es[0][0].sgn].map(x=>x.i)));}return;}
 for(const q of perms(E[i])){const [p,r]=q[0];slot[p.v][p.g+p.sgn]=q.map(x=>x[0]);slot[r.v][r.g+r.sgn]=q.map(x=>x[1]).reverse(); f(i+1);}
 }
 f(0);
 return {calc:w,red:t.join(""),n,min,nh,sol,exact,keys:Object.keys(edges)};
}
function mergtest(w,orders,rot,odd){
 const n=w.length;
 const es={}, chords=[[],[]];
 for(let col=0;col<=1;col++){let v=col, ends=[];for(let i=0;i<n;i++){
 const x=w[i],g=x.toLowerCase(),p=x===g,u=v^(odd.includes(g)?1:0), s={v,g,h:p?"+":"-",i,col}, t={v:u,g,h:p?"-":"+",i,col};
 ends.push([s,t]);const a=p?s:t,b=p?t:s;const k=a.g+a.v;((es[k]??=[[],[]])[col]).push({a,b,j:i});
 v=u;}
 for(let j=0;j<n;j++)chords[ends[j][1].v].push([ends[j][1],ends[(j+1)%n][0]]);}
 for(const [key,arrs] of Object.entries(es))for(let c=0;c<=1;c++){const nums=orders[key[0]+(Number(key[1])^c)]??[];arrs[c].sort((a,b)=>(c?-1:1)*(nums.indexOf(a.j)-nums.indexOf(b.j)));}
 const E=Object.values(es), V=[rot,[...rot].reverse()],sl=[{},{}];const merges=(a,b)=> a.length?(b.length?[...merges(a.slice(1),b).map(q=>[a[0],...q]),...merges(a,b.slice(1)).map(q=>[b[0],...q])]:[a]):[b];let min=1e9,B=[];
 function f(i){if(i===E.length){let c=0,m=[new Map(),new Map()];for(let v=0;v<=1;v++){let j=0;for(const k of V[v])for(const x of sl[v][k]??[])m[v].set(x,j++);}
 const cross=[];for(let v=0;v<=1;v++)for(let i=0;i<chords[v].length;i++)for(let j=i+1;j<chords[v].length;j++){if(chords[v][i][0].col===chords[v][j][0].col)continue;const [a,b]=chords[v][i].map(y=>m[v].get(y)).sort((x,y)=>x-y),[s,t]=chords[v][j].map(y=>m[v].get(y));if((a<s&&s<b)!=(a<t&&t<b)){c++;cross.push(chords[v].slice(i,i+1).concat(chords[v].slice(j,j+1)).map(x=>[x[0].i,x[0].col]));}}
 if(c<min){min=c;B=[{sl:JSON.parse(JSON.stringify(sl)),cross}];}else if(c===min)B.push({sl:JSON.parse(JSON.stringify(sl)),cross});return;}
 for(const od of merges(...E[i])){const {a,b}=od[0];sl[a.v][a.g+a.h]=od.map(x=>x.a);sl[b.v][b.g+b.h]=od.map(x=>x.b).reverse();f(i+1);}
 }
 f(0);return {w,min,solutions:B.length,banks:B[0]};
}
function symtest(w,orders,rot,odd){
 const n=w.length;
 const es={}, chords=[[],[]];
 for(let col=0;col<=1;col++){let v=col, ends=[];for(let i=0;i<n;i++){
 const x=w[i],g=x.toLowerCase(),p=x===g,u=v^(odd.includes(g)?1:0), s={v,g,h:p?"+":"-",i,col}, t={v:u,g,h:p?"-":"+",i,col};
 ends.push([s,t]);const a=p?s:t,b=p?t:s;const k=a.g+a.v;((es[k]??=[[],[]])[col]).push({a,b,j:i});
 v=u;}
 for(let j=0;j<n;j++)chords[ends[j][1].v].push([ends[j][1],ends[(j+1)%n][0]]);}
 for(const [key,arrs] of Object.entries(es))for(let c=0;c<=1;c++){const nums=orders[key[0]+(Number(key[1])^c)]??[];arrs[c].sort((a,b)=>(c?-1:1)*(nums.indexOf(a.j)-nums.indexOf(b.j)));}
 const E=Object.values(es), V=[rot,[...rot].reverse()],sl=[{},{}];const merges=(a,b)=> a.length?(b.length?[...merges(a.slice(1),b).map(q=>[a[0],...q]),...merges(a,b.slice(1)).map(q=>[b[0],...q])]:[a]):[b];let min=1e9,B=[];
 function f(i){if(i===E.length){for(const k of rot){let u=sl[0][k]??[],v=sl[1][k]??[];if(u.length!==v.length||u.some((x,j)=>{const y=v[v.length-1-j];return x.i!==y.i||x.col===y.col;}))return;}let c=0,m=[new Map(),new Map()];for(let v=0;v<=1;v++){let j=0;for(const k of V[v])for(const x of sl[v][k]??[])m[v].set(x,j++);}
 const cross=[];for(let v=0;v<=1;v++)for(let i=0;i<chords[v].length;i++)for(let j=i+1;j<chords[v].length;j++){if(chords[v][i][0].col===chords[v][j][0].col)continue;const [a,b]=chords[v][i].map(y=>m[v].get(y)).sort((x,y)=>x-y),[s,t]=chords[v][j].map(y=>m[v].get(y));if((a<s&&s<b)!=(a<t&&t<b)){c++;cross.push(chords[v].slice(i,i+1).concat(chords[v].slice(j,j+1)).map(x=>[x[0].i,x[0].col]));}}
 if(c<min){min=c;B=[{sl:JSON.parse(JSON.stringify(sl)),cross}];}else if(c===min)B.push({sl:JSON.parse(JSON.stringify(sl)),cross});return;}
 for(const od of merges(...E[i])){const {a,b}=od[0];sl[a.v][a.g+a.h]=od.map(x=>x.a);sl[b.v][b.g+b.h]=od.map(x=>x.b).reverse();f(i+1);}
 }
 f(0);return {w,min,solutions:B.length,banks:B};
}
function comp(w,sl,rot,odd){
 const map=new Map(),ge=[],gapmark=[];let n=0;
 for(const g of rot){ge.push([g,n]);for(const {i,col,v} of sl[g])map.set([i,col].join("/")+((g[1]==="+" && w[i]===w[i].toLowerCase())||(g[1]==="-" && w[i]!==w[i].toLowerCase())?"/s":"/t"),n++);gapmark.push([g,n-1]);}
 const chords=[];for(let c=0;c<2;c++)for(let i=0;i<w.length;i++){const u=map.get(i+"/"+c+"/t"),v=map.get(((i+1)%w.length)+"/"+c+"/s");if(u!==undefined){if(v===undefined)throw Error("lost chord");chords.push([u,v].sort((a,b)=>a-b));}}
 const sg=Array.from({length:n},(_,u)=>chords.map(([a,b])=>+(a<=u&&u<b)).join(""));
 const V=[...new Set(sg)],E=[],P=Object.fromEntries(V.map(x=>[x,x]));const rt=a=>P[a]===a?a:P[a]=rt(P[a]);const j=(a,b)=>P[rt(a)]=rt(b);
 for(const [g,k] of ge.filter(x=>x[0].endsWith("+"))){const [h,l]=ge.find(x=>x[0]===g[0]+"-"),len=sl[g].length;const tw=odd.includes(g[0]);for(let t=0;t<=len;t++){const a=sg[(n+k+t-1)%n],b=sg[(n+l+(tw?t:len-t)-1)%n]; E.push([a,b,g[0],t]);j(a,b);}}
 const cs={};for(const v of V){const s=rt(v);(cs[s]??={n:0,m:0,l:[],e:[]}).n++;}for(const [a,b,g,t] of E){const s=rt(a);cs[s].m++;cs[s].e.push(g+t);}
 for(const [g,p] of gapmark){const s=rt(sg[p]);cs[s].l.push(g);}
 return {w,comp:Object.values(cs).map(x=>({...x,chi:x.n-x.m})),arcs:chords.length};}
const op=["g+","h-","z-","h+","g-","z+","r-","r+"];
const co=["g+","h-","z+","g-","h+","z-","r-","r+"];
const pow=(a,k)=>(k<0?a.toUpperCase():a).repeat(Math.abs(k));
function word(i,u){return ["rzHGhg"+pow("z",3*u-1),"RzGH"+pow("z",3*u)+"ghZ",
                          "rZHGGH"+pow("z",1+3*u),"rZHG"+pow("z",-3*u)+"GHz"][i];}
for(let i=0;i<4;i++)for(const u of [-1,1]){
  const w=word(i,u),rot=i<2?op:co,odd=i<2?"h":"g";
  const one=test(w,rot,odd);
  if(one.nh!==1)throw Error("one-lift receipt");
  const ord=Object.fromEntries(one.keys.map((k,j)=>[k,one.exact[0][j]]));
  const a=mergtest(w,ord,rot,odd), b=symtest(w,ord,rot,odd);
  if(a.min!==b.min)throw Error("minimum not reached equivariantly");
  const expected=[1,-1,-1,1][i]===u?6:10;
  if(a.min!==expected)throw Error("projected count");
  for(const m of b.banks){
    const faces=comp(w,m.sl[0],rot,odd).comp;
    const H=faces.find(v=>v.l.includes("r-")), O=faces.find(v=>v.l.includes("r+"));
    if(!H||!O||H===O||H.chi!==0||O.chi!==0||H.l.length!==1||O.l.length!==7)throw Error("cuffs");
    if(!H.e.includes("r0")||!O.e.includes("r1"))throw Error("adjacency");
    const others=faces.filter(v=>v!==H&&v!==O);
    if(others.length!==expected/2-3||others.some(v=>v.chi!==1))throw Error("disks");
  }
  console.log(JSON.stringify({row:i,u,w,permutations:one.n,lift:one.nh,
    intersections:a.min,equivariant:b.solutions,oldHidden:"annulus+annulus adjacent",disks:expected/2-3}));
}
