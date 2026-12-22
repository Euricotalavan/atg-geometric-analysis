// Exact genus-two total-19 equality charts; no numerical geometry.

const sh=[];for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){let a=Array(4).fill(1);a[i]=a[j]=0;sh.push(a);}
const R=new Int8Array(40), F=new Int8Array(40),fr=new Int8Array(40),bk=new Int8Array(40),pa=new Int8Array(9);
function root(a){while(pa[a]!==a)a=pa[a];return a;}
let all=0,spheres=0,filling=0,surv=[],signCaps=0;
function fills(a,b,extra){
 for(let i=0;i<9;i++)pa[i]=i;
 for(let j=0;j<4;j++)if(j!==a&&j!==b)for(let e=0;e<10;e+=2){
  const x=root(F[10*j+e]),y=root(F[10*j+e+1]);pa[x]=y;
 }
 const ep=[[0,9],[10,19],[20,29],[30,39]], br=[[0,20],[9,30],[10,29],[19],[39]];
 const z=br.filter(js=>js.every(j=>!ep[a].includes(j)&&!ep[b].includes(j)));
 const q=z.map(js=>root(F[js[0]]));q.push(root(extra));return new Set(q).size===q.length;
}
function one(A,sw){
 const ros=[];
 for(let i=0;i<2;i++){
 let cnt=[0,0];for(let k=0;k<4;k++){let b=A[i][k],p=2*i+b,j=2*p+cnt[b]++;fr[j]=10*i+2*(k+1);bk[j]=fr[j]-1;}
 }
 for(let b=0;b<2;b++){
 let cnt=[0,0];for(let k=0;k<4;k++){let a=A[b+2][k],p=2*a+b,j=2*p+(cnt[a]++ ^ ((sw>>p)&1));fr[j+8]=10*(b+2)+2*(k+1);bk[j+8]=fr[j+8]-1;}
 }
 R[0]=20;R[20]=0;R[9]=30;R[30]=9;R[10]=29;R[29]=10;R[19]=19;R[39]=39;
 for(let sig=0;sig<256;sig+=2){
  all++;
  for(let j=0;j<8;j++){
   const a=fr[j],b=fr[j+8],c=bk[j],d=bk[j+8];
   if((sig>>j)&1){R[a]=b;R[d]=a;R[c]=d;R[b]=c;}
   else{R[a]=d;R[b]=a;R[c]=b;R[d]=c;}
  }
  F.fill(-1);let f=0;
  for(let i=0;i<40;i++)if(F[i]<0){for(let j=i;F[j]<0;j=R[j^1])F[j]=f;f++;}
  if(f!==9)continue;spheres++;
  for(let ex=0;ex<9;ex++)if([0,1].every(a=>[2,3].every(b=>fills(a,b,ex)))){filling++;surv.push({A:A.map(x=>x.join("")),sw,sig,ex,F:[...F],prev:[...R]});}
 }
}
for(const a of sh)for(const b of sh)for(const c of sh)for(const d of sh)for(let sw=0;sw<16;sw++)one([a,b,c,d],sw);

if(all!==2654208||spheres!==2655||filling!==8)throw Error("unexpected ribbon counts");
const rows=[];
for(const z of surv){
 const {A,sw,sig,F,prev,ex}=z, branchFirst=new Set([0,10,9,19,39]),rws=Array(9).fill(0);
 rws[ex]=1<<20; // the one remaining branch point is INSIDE this face
 for(let d=0;d<40;d++){rws[F[d]]^=1<<(d>>1);if(branchFirst.has(d^1))rws[F[d]]^=1<<20;}
 let r=0,piv=[];
 for(let j=0;j<20;j++){
  let k=rws.findIndex((b,i)=>i>=r&&((b>>j)&1));if(k<0)continue;
  [rws[r],rws[k]]=[rws[k],rws[r]];
  for(let i=0;i<9;i++)if(i!==r&&((rws[i]>>j)&1))rws[i]^=rws[r];
  piv.push(j);r++;
 }
 if(rws.includes(1<<20))throw Error("inconsistent double cover");
 let t=0;for(let i=0;i<r;i++)if((rws[i]>>20)&1)t|=1<<piv[i];
 const F2=Array(80).fill(-1);let f2=0;
 const next=d0=>{const d=d0>>1,s=d0&1,e=d^1;return 2*prev[e]+(s^((t>>(d>>1))&1)^+branchFirst.has(e));};
 for(let i=0;i<80;i++)if(F2[i]<0){
   for(let j=i;F2[j]<0;j=next(j))F2[j]=f2;
   f2++;
 }
 if(f2!==17)throw Error("incorrect lifted face count");
 const st=[[],[]],end=[];
 for(let a=0;a<4;a++){
  let s=0,cnt=[0,0];
  for(let pos=0;pos<4;pos++){
   s^=(t>>(5*a+pos))&1;
   const v=+A[a][pos],p=a<2?2*a+v:2*v+a-2;
   const j=2*p+(cnt[v]++^(a<2?0:(sw>>p)&1));
   st[+(a>=2)][j]=s;
  }
  end[a]=s^((t>>(5*a+4))&1);
 }
 // At a terminal branch vertex the oriented outgoing ray is on the OTHER sheet.
 const C=[1,end[0]?1:-1,end[2]?1:-1,0];
 for(let j=0;j<8;j++)C[j>>1]+=2*(((sig>>j)&1)^st[0][j]^st[1][j]?-1:1);
 const det=C[0]*C[3]-C[1]*C[2];
 if(Math.abs(det)===1)throw Error("unimodular total-19 chart");
 rows.push({A,sw,sig,ex,C,det});
}
console.log(JSON.stringify({all,spheres,filling,rows}));

