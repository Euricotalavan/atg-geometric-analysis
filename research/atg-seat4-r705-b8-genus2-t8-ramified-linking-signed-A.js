// R705 exact signed winding A: explicit physical directed rims, true lower chamber octants,
// actual unselected inside disk-rim orbits, integral one-unknown elimination and real J connectors.
function run(reps){
 const out=[];
 for(const rep of Object.values(reps)){
  const mate=rep.mate,faces=rep.pf,V=x=>x/6|0,I=x=>x%6>>1,S=x=>x&1,h=(v,i,s)=>6*v+2*i+s,pop=x=>(x&1)+(x>>1&1)+(x>>2&1);
  const PS=[];for(let x=1;x<48;x+=2)if(x<mate[x])PS.push(x);if(PS.length!==12)throw Error("actual h1 arcs");
  function P(x){let y=mate[x],i=I(x),j=I(y),p=[];p[i]=j;p[(i+2)%3]=(j+1)%3;p[(i+1)%3]=(j+2)%3;return p}
  function mov(m,p){let n=0;for(let a=0;a<3;a++)if(m>>a&1)n|=1<<p[a];return n}
  const ds=Array.from({length:64},(_,x)=>x),rt=x=>{while(ds[x]!==x)x=ds[x];return x};
  const join=(a,b)=>{a=rt(a);b=rt(b);if(a!==b)ds[Math.max(a,b)]=Math.min(a,b)};
  for(let x=0;x<48;x++)if(x<mate[x]){let y=mate[x],p=P(x);for(let m=0;m<8;m++)if((m>>I(x)&1)===S(x))join(8*V(x)+m,8*V(y)+mov(m,p))}
  const corner=(f,i)=>{
   let [v,j,a,s]=f[i],prev=f[(i+f.length-1)%f.length],x=h(...[prev[0],prev[2],prev[3]]),y=mate[x];
   if(V(y)!==v||P(x)[prev[1]]!==j||I(y)===a)throw Error("actual corner");
   let m0=(s<<a)|(S(y)<<I(y)),xout=h(v,a,s),next=f[(i+1)%f.length],z=mate[xout];
   if(V(z)!==next[0]||P(xout)[j]!==next[1]||m0>>j&1)throw Error("actual selected rim");
   return {v,j,a,s,m0,x:xout}
  };
  const fkey=f=>{let a=f.map(d=>h(d[0],d[2],d[3])),i=a.indexOf(Math.min(...a));return a.slice(i).concat(a.slice(0,i)).join(',')};
  const marks=[];for(let f=0;f<faces.length;f++){let F=faces[f],c=corner(F,0);if(F.length===1&&pop(c.m0)===2)marks.push({f,key:fkey(F),v:c.v,j:c.j,m2:rt(8*c.v+c.m0),m3:rt(8*c.v+7)})}
  if(marks.length!==8||new Set(marks.map(m=>m.v)).size!==8)throw Error("one actual monogon mark per vertex");
  const pair=[{},{}];for(const m of marks){(pair[0][m.m2]??=[]).push(m.f);(pair[1][m.m3]??=[]).push(m.f)}
  if(pair.some(P=>Object.values(P).length!==4||Object.values(P).some(x=>x.length!==2)))throw Error("actual branch pairs");
  const first=marks.find(m=>m.v===0),sign={},cycle=[];let f=first.f,t=1;
  while(sign[f]===undefined){sign[f]=t===1?1:-1;cycle.push(f);let m=marks.find(z=>z.f===f),g=pair[t][t===1?m.m3:m.m2];f=g.find(x=>x!==f);t=1-t}
  if(f!==first.f||cycle.length!==8||t!==1)throw Error("actual single K cycle");
  const rows=[];
  for(let f=0;f<faces.length;f++){
   const F=faces[f],c0=corner(F,0),inside=[];for(let l=0;l<3;l++)if(c0.m0>>l&1)inside.push(l);
   const used=new Set;for(const l of inside)if(!used.has(l)){
    let i=0,k=l,track=[],coeff=Array(12).fill(0);
    do{let c=corner(F,i);if(!(c.m0>>k&1))throw Error("inside ray continuation");
     if(i===0)used.add(k);track.push([c.x,k]);
     if(k===c.a&&c.s){let j=PS.indexOf(Math.min(c.x,mate[c.x]));if(j<0)throw Error("winding arc");coeff[j]+=c.x<mate[c.x]?1:-1}
     k=P(c.x)[k];i=(i+1)%F.length;
    }while(i!==0||k!==l);
    const mark=sign[f]!==undefined;if(track.length!==(mark?2:1)*F.length)throw Error("actual disk boundary degree");
    rows.push({face:fkey(F),track,coeff,rhs:mark?sign[f]:0});
   }
  }
  if(rows.length!==28)throw Error("actual disk interface count");
  const w=Array(12).fill(null),steps=[];
  for(let k=0;k<12;k++){
   let found=false;
   for(let i=0;i<rows.length;i++){let r=rows[i],J=[];for(let j=0;j<12;j++)if(r.coeff[j]!==0&&w[j]===null)J.push(j);
    if(J.length!==1||Math.abs(r.coeff[J[0]])!==1)continue;let j=J[0],c=r.coeff.reduce((s,a,l)=>s+(w[l]===null?0:a*w[l]),0);w[j]=(r.rhs-c)/r.coeff[j];steps.push([i,j,w[j]]);found=true;break}
   if(!found)throw Error("no unit exact elimination");
  }
  if(rows.some(r=>r.coeff.reduce((s,a,j)=>s+a*w[j],0)!==r.rhs))throw Error("signed actual disk equations");
  const vs=Array(8);for(const m of marks)vs[m.v]=sign[m.f];
  const con=[];for(let i=0;i<12;i++){let x=PS[i],y=mate[x],v=V(x),z=V(y);if(v!==z){if(vs[v]!==-vs[z])throw Error("J connector orientation");con.push([x,y,vs[v],w[i],vs[v]*w[i]])}}
  if(con.length!==4)throw Error("actual M3 connector count");
  const branchCycle=cycle.map(f=>marks.find(m=>m.f===f).v);
  out.push({example:rep.example,PS,marks:marks.map(m=>({...m,eps:sign[m.f]})),branchCycle,vs,rows,steps,w,con,lambda:con.reduce((s,x)=>s+x[4],0)});
 }
 return out;
}
return run(reps);