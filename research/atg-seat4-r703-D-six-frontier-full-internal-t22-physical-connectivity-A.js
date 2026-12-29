// R703 t22 all-six-internal closure. Conservative all-dihedral phase test, independent vertex-surface connectivity.
function run(inp){
 const paths=[[4,12,1],[8,20,1],[0,16,1],[2,18,1],[10,22,1],[6,14,1],[1,11,0],[7,9,0],[13,23,0],[19,21,0],[3,15,2],[5,17,2]];
 function match(a){if(!a.length)return [[]];let out=[];for(let j=1;j<a.length;j++)for(const r of match(a.slice(1,j).concat(a.slice(j+1))))out.push([[a[0],a[j]],...r]);return out}
 const patterns=[];
 for(const m of match([0,1,2,3,4,5]))for(let p0=0;p0<8;p0++)for(let p1=0;p1<8;p1++)for(let p2=0;p2<8;p2++){
  const pp=[p0,p1,p2],map=Array(24),cm=[];let idx=0;
  for(let i=0;i<3;i++){let [a,b]=m[i],d=pp[i]<4?1:-1,k=pp[i]%4;cm.push([a,b,d,k]);for(let j=0;j<4;j++)map[4*a+j]=map[4*b+(d*j+k+(d<0?-1:0)+8)%4]=idx++}
  let a=Array.from({length:12+paths.reduce((n,p)=>n+p[2],0)},()=>[]),next=12;
  for(const [u,v,w] of paths){let q=[map[u],...Array.from({length:w},()=>next++),map[v]];for(let j=1;j<q.length;j++)a[q[j-1]].push(q[j]),a[q[j]].push(q[j-1])}
  let vis=new Set,good=true;for(let i=0;i<a.length;i++)if(!vis.has(i)){let Q=[i],C=[];vis.add(i);while(Q.length){let x=Q.pop();C.push(x);for(let y of a[x])if(!vis.has(y))vis.add(y),Q.push(y)}if(C.length!==1&&C.length!==4)good=false}
  if(good)patterns.push(cm)
 }
 const mats=[];for(let a=0;a<=3;a++)for(let b=0;b<=3-a;b++)for(let c=0;c<=3;c++)for(let d=0;d<=3-c;d++){const X=[a,b,3-a-b],Y=[c,d,3-c-d],Z=X.map((x,i)=>3-x-Y[i]);if(Z.some(x=>x<0))continue;let M=[X,Y,Z],adj=Array.from({length:6},()=>[]);for(let i=0;i<3;i++)for(let j=0;j<3;j++)if(M[i][j]){adj[i].push(j+3);adj[j+3].push(i)}let v=new Set([0]),Q=[0];while(Q.length)for(let w of adj[Q.pop()])if(!v.has(w))v.add(w),Q.push(w);if(v.size===6)mats.push(M)}
 const Gc=[6,7,11,10],Hc=[14,15,19,18],fC=[[7,9,13,11],[8,6,10,12],[9,8,12,13],[15,17,21,19],[16,14,18,20],[17,16,20,21]],fax=[0,0,1,0,0,1],known=[[7,14],[6,15],[8,17],[9,16],[10,19],[11,18],[13,20],[12,21]];
 const lv=h=>h/6|0,lk=h=>h%6>>1,ls=h=>h&1,rows=[],stats={};
 for(const r of inp.filter(x=>x[4]==="marked-pair")){
 const [mi,rot,fd,fp,dir,phase]=r[0],M=mats[mi],stars=Array.from({length:6},()=>[]),v=[];
 let e=0;for(let i=0;i<3;i++)for(let j=0;j<3;j++)for(let q=0;q<M[i][j];q++){stars[i].push(2*e);stars[j+3].push(2*e+1);v[2*e]=i;v[2*e+1]=j+3;e++}
 const sig=Array(18);for(let i=0;i<6;i++){let a=[...stars[i]];if(rot>>i&1)a.reverse();for(let j=0;j<3;j++)sig[a[j]]=a[(j+1)%3]}
 const seen=new Set,ff=[];for(let x=0;x<18;x++)if(!seen.has(x)){let f=[],d=x;do{seen.add(d);f.push(d);d=sig[d^1]}while(d!==x);ff.push(f)}
 let frame=stars.map((a,i)=>{a=[...a];if(!(rot>>i&1))a.reverse();return a}),ray=d=>frame[v[d]].indexOf(d);
 const base=[];for(let d=0;d<18;d+=2)base.push([6*v[d]+2*ray(d),6*v[d^1]+2*ray(d^1)]);
 for(let start of [6,14])for(let x=0;x<8;x++)for(let i=0;i<3;i++)if(!(x>>i&1))base.push([6*(start+x)+2*i,6*(start+(x^1<<i))+2*i]);
 const F=ff.find(f=>f.length===10),sq=ff.filter(f=>f.length===4),fo=[0,1,5,6,7,1,0,2,3,4],T=Array(18);
 F.forEach((d,k)=>T[d]=fo[(fd*(k-fp)%10+10)%10]);sq[0].forEach((d,k)=>T[d]=8+k);sq[1].forEach((d,k)=>T[d]=8+((dir*(k-phase)%4+4)%4));
 const bands=new Map,key=(a,b)=>[a,b].sort((a,b)=>a-b).join(",");
 for(let f of ff)for(let j=0;j<f.length;j++){let d=f[j],z=f[(j+1)%f.length],w=v[z],h=6*w+2*(3-ray(d^1)-ray(z))+1,k=key(T[d],T[z]);if(!bands.has(k))bands.set(k,[]);bands.get(k).push(h)}
 for(let [cap,cube] of [[[0,2,3,4],Gc],[[1,5,6,7],Hc]])for(let j=0;j<4;j++){let k=key(cap[(j+3)%4],cap[j]);bands.get(k).push(6*cube[j]+3)}
 for(let q of bands.values()){if(q.length!==2)throw Error("band");base.push(q)}
 for(let [a,b] of known)base.push([6*a+5,6*b+5]);
 for(let fl0=0;fl0<2;fl0++)for(let fl1=0;fl1<2;fl1++)for(let pi=0;pi<patterns.length;pi++){
  const cm=patterns[pi];if(cm.some(([a,b,d])=>d!==((a<3?fl0:fl1)===(b<3?fl0:fl1)?-1:1)))continue;const m=base.slice();for(let [a,b,d,k] of cm)for(let j=0;j<4;j++)m.push([6*fC[a][j]+2*fax[a]+1,6*fC[b][(d*j+k+8)%4]+2*fax[b]+1]);
  let eps=x=>x<6?0:((1-[0,1,2].reduce((n,j)=>n+(((x-(x<14?6:14))>>j)&1),0)%2)^(x<14?fl0:fl1));
  let adj=Array.from({length:66},()=>[]),used=new Set;
  for(let [a,b] of m){if(used.has(a)||used.has(b)||a===b||ls(a)!==ls(b))throw Error("mate");used.add(a);used.add(b);
   let i=lk(a),j=lk(b),L=(i+(eps(lv(a))?1:2))%3,R=(i+(eps(lv(a))?2:1))%3,L2=(j+(eps(lv(b))?1:2))%3,R2=(j+(eps(lv(b))?2:1))%3;
   for(const [u,w] of [[3*lv(a)+L,3*lv(b)+R2],[3*lv(a)+R,3*lv(b)+L2]])adj[u].push(w),adj[w].push(u)
  }
  if(used.size!==132||adj.some(a=>a.length!==4))throw Error("physical degree");
  let vis=new Set,sizes=[];for(let j=0;j<66;j++)if(!vis.has(j)){let Q=[j],C=[];vis.add(j);while(Q.length){let x=Q.pop();C.push(x);for(let y of adj[x])if(!vis.has(y))vis.add(y),Q.push(y)}sizes.push(C.length)}
  sizes.sort((a,b)=>a-b);const type=sizes.join(",");stats[type]=(stats[type]||0)+1;rows.push([r[0],fl0,fl1,pi,sizes])
 }
 }
 return {patterns,stats,rows};
}
return run(inp);