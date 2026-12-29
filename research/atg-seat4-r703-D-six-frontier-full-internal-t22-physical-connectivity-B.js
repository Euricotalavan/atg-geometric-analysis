// R703 independent t22 connectivity via endpoint stubs and actual label transport / DSU.
function run(inp){
 function dsu(n){const p=Array.from({length:n},(_,i)=>i);function r(x){while(p[x]!==x){p[x]=p[p[x]];x=p[x]}return x}return {r,j(a,b){p[r(a)]=r(b)}}}
 function groups(n,E){let D=dsu(n);for(let [u,v] of E)D.j(u,v);let C={};for(let i=0;i<n;i++)(C[D.r(i)]??=[]).push(i);return Object.values(C)}
 const paths=[[4,12,1],[8,20,1],[0,16,1],[2,18,1],[10,22,1],[6,14,1],[1,11,0],[7,9,0],[13,23,0],[19,21,0],[3,15,2],[5,17,2]];
 const match=[];for(let a=1;a<6;a++){const left=[1,2,3,4,5].filter(x=>x!==a);for(let j=1;j<4;j++)match.push([[0,a],[left[0],left[j]],left.filter((x,k)=>k!==0&&k!==j)])}
 const patterns=[];
 for(const pairs of match)for(let u=0;u<8;u++)for(let v=0;v<8;v++)for(let w=0;w<8;w++){
  const cm=pairs.map(([a,b],j)=>[a,b,[u,v,w][j]<4?1:-1,[u,v,w][j]%4]),T=Array(24);
  for(let j=0;j<3;j++){const [a,b,d,k]=cm[j];for(let i=0;i<4;i++)T[4*a+i]=T[4*b+(d*i+k+(d<0?-1:0)+8)%4]=4*j+i}
  const E=[];let n=12;for(let [a,b,w] of paths){let u=T[a];while(w--){E.push([u,n]);u=n++;}E.push([u,T[b]])}
  if(groups(n,E).every(C=>C.length===1||C.length===4))patterns.push(cm)
 }
 const parts=[];for(let a=0;a<=3;a++)for(let b=0;b<=3;b++)for(let c=0;c<=3;c++)if(a+b+c===3)parts.push([a,b,c]);
 const mats=[];for(const x of parts)for(const y of parts)for(const z of parts){if(x.some((a,j)=>a+y[j]+z[j]!==3))continue;const M=[x,y,z],E=[];for(let i=0;i<3;i++)for(let j=0;j<3;j++)if(M[i][j])E.push([i,j+3]);if(groups(6,E).length===1)mats.push(M)}
 const G=[6,7,11,10],H=[14,15,19,18],FACES=[[7,9,13,11],[8,6,10,12],[9,8,12,13],[15,17,21,19],[16,14,18,20],[17,16,20,21]],ax=[0,0,1,0,0,1];
 const CK=[[6,15],[7,14],[10,19],[11,18],[8,17],[9,16],[12,21],[13,20]], rows=[],stats={};
 const h=(v,k,s)=>6*v+2*k+s, V=x=>x/6|0,K=x=>x%6>>1,S=x=>x&1;
 for(let r of inp.filter(x=>x[4]==="marked-pair")){
  const [mi,rot,dir,k0,d,k1]=r[0],M=mats[mi],st=Array.from({length:6},()=>[]),at=[],op=[];
  let m=0;for(let i=0;i<3;i++)for(let j=0;j<3;j++)for(let k=M[i][j];k>0;k--){st[i].push(2*m);st[j+3].push(2*m+1);at[2*m]=i;at[2*m+1]=j+3;op[2*m]=2*m+1;op[2*m+1]=2*m;m++}
  const used=new Set,ff=[];for(let d=0;d<18;d++)if(!used.has(d)){const f=[];let z=d;while(!used.has(z)){used.add(z);f.push(z);let b=op[z],v=at[b];z=st[v][(st[v].indexOf(b)+(rot>>v&1?2:1))%3]}ff.push(f)}
  const frame=st.map((a,i)=>{a=[...a];return rot>>i&1?a:a.reverse()}),ray=x=>frame[at[x]].indexOf(x),base=[];
  for(let j=0;j<9;j++)base.push([h(at[2*j],ray(2*j),0),h(at[2*j+1],ray(2*j+1),0)]);
  for(let t of [6,14])for(let v=0;v<8;v++)for(let a=0;a<3;a++){let q=v^(1<<a);if(v<q)base.push([h(t+v,a,0),h(t+q,a,0)])}
  const F=ff.find(f=>f.length===10),sq=ff.filter(f=>f.length===4),fo=[0,1,5,6,7,1,0,2,3,4],T=Array(18);
  for(let j=0;j<10;j++)T[F[(k0+dir*j+10)%10]]=fo[j];for(let j=0;j<4;j++)T[sq[0][j]]=T[sq[1][(k1+d*j+4)%4]]=8+j;
  const map={};function key(a,b){return Math.min(a,b)*12+Math.max(a,b)}
  for(let f of ff)for(let i=0;i<f.length;i++){const a=f[(i+f.length-1)%f.length],b=f[i];(map[key(T[a],T[b])]??=[]).push(h(at[b],3-ray(op[a])-ray(b),1))}
  for(let [cap,cv] of [[[0,2,3,4],G],[[1,5,6,7],H]])for(let j=0;j<4;j++)map[key(cap[(j+3)%4],cap[j])].push(h(cv[j],1,1));
  for(let q of Object.values(map)){if(q.length!==2)throw Error("band");base.push(q)}
  for(let [a,b] of CK)base.push([h(a,2,1),h(b,2,1)]);
  for(let fl0=0;fl0<2;fl0++)for(let fl1=0;fl1<2;fl1++)for(let pi=0;pi<patterns.length;pi++){
   const cm=patterns[pi];if(cm.some(([a,b,d])=>d!==((a<3?fl0:fl1)===(b<3?fl0:fl1)?-1:1)))continue;
   const M=base.slice();for(let [a,b,d,k] of cm)for(let j=0;j<4;j++)M.push([h(FACES[a][j],ax[a],1),h(FACES[b][(d*j+k+8)%4],ax[b],1)]);
   const eps=x=>{if(x<6)return 0;let u=x-(x<14?6:14);return (1^(u&1)^(u>>1&1)^(u>>2&1))^(x<14?fl0:fl1)};
   const D=dsu(66),count=Array(66).fill(0),seen=new Set;
   for(const [a,b] of M){if(seen.has(a)||seen.has(b)||S(a)!==S(b)||a===b)throw Error("lower pairing");seen.add(a);seen.add(b);const i=K(a),j=K(b),v=V(a),w=V(b),eu=eps(v),ew=eps(w);
    const tr=Array(3);tr[i]=j;
    // transport unused label to unused, left arrival = right departure at opposite end.
    const A=[(i+2)%3,(i+1)%3],B=[(j+2)%3,(j+1)%3];if(eu)A.reverse();if(ew)B.reverse();
    tr[A[0]]=B[1];tr[A[1]]=B[0];
    for(let x=0;x<3;x++)if(x!==i){const u=3*v+x,z=3*w+tr[x];D.j(u,z);count[u]++;count[z]++}
   }
   if(seen.size!==132||count.some(x=>x!==4))throw Error("physical degree");
   const C={};for(let j=0;j<66;j++)C[D.r(j)]=(C[D.r(j)]||0)+1;
   const sizes=Object.values(C).sort((a,b)=>a-b),type=sizes.join(",");stats[type]=(stats[type]||0)+1;rows.push([r[0],fl0,fl1,pi,sizes]);
  }
 }
 return {patterns,stats,rows};
}
return run(inp);