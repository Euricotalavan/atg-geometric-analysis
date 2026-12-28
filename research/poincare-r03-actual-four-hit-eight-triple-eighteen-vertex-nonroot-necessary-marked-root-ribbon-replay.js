// R660 v18 genuine six-vertex ROOT necessary ribbon of a supplied eighteen-vertex child.
const G=2,T=4,Q=8,V=12,E=19,D=38;
const fold=Array.from({length:T},(_,i)=>i<2?2*i:i+2),sg=(a,b)=>(a+1)%3===b?1:-1;
const shapes=[];
function cp(z,k=2){if(!z)return [[]];return Array.from({length:Math.max(0,1+Math.floor((z-k)/2))},(_,j)=>k+2*j).flatMap(v=>cp(z-v,v).map(L=>[v,...L]));}
for(let l=2;l<=Q;l+=2)for(const L of cp(Q-l))shapes.push([l,...L]);
const words=[];
function gen(w,n){if(w.length===Q){words.push(w);return;}for(let i=0;i<T;i++)if(n[i]&&!(i>=G+2&&n[i-1]===2)){n[i]--;gen(w.concat(i),n);n[i]++;}}
gen([],Array(T).fill(2));
function valid(w,L){
 let pos=0,pack=0,old=[];
 for(let k=0;k<L.length;k++){
  const n=L[k];let p=0,q=0,s=0;
  for(let i=0;i<n;i++){let b=1<<w[pos+i];if(i&1)q|=b;else p|=b;s^=b;}
  if(p&q)return false;
  if(k>0){if(n===2){if(pack&(p|q))return false;pack|=p|q;}for(let x of old){let c=x&s,d=0;for(;c;c&=c-1)d^=1;if(d)return false;}old.push(s);}
  pos+=n;
 }
 return true;
}
function chart(w,L,p,m,C){
 const S=Array.from({length:6},()=>[]),dst=Array(D).fill(-1),F=Array(D).fill(-1),N=[],co=Array(Q).fill(0),inw=[],outw=[];
 let e=0;
 function edge(z){N[e]=z;return 2*e++;}
 function put(v,ray){for(let k=0;k<ray.length;k++){let d=ray[k];if(dst[d]>=0)throw Error('duplicate local');dst[d]=v;F[d^1]=ray[(k+1)%ray.length];}}
 let or=[],ir=[];for(let k=0;k<4;k++){let d=edge(-1-k);or[k]=d;ir[(k+1)%4]=d^1;}
 let first=Array(V).fill(-1),pos=0,num=0;
 function path(L,cl,v,z){
  let a=[],b=[];
  for(let j=0;j<L+(cl?0:1);j++){let d=edge(z+j);
    if(j===0&&!cl)first[v[0]]=d;else a[j-(cl?0:1)]=d;
    if(j===L&&!cl)first[v[1]]=d^1;else b[cl?(j+1)%L:j]=d^1;
  }
  return [a,b];
 }
 for(let k=0;k<L.length;k++){
  let n=L[k];const [a,b]=path(n,k>0,[6,6+p],num);
  for(let i=0;i<n;i++){outw[pos+i]=a[i];inw[pos+i]=b[i];co[pos+i]=k;}
  pos+=n;num+=n+(k===0?1:0);
 }
 const a=p===1?8:7,b=p===1?9:8,ee=[path(2,false,[a,11],num),path(2,false,[10,b],num)];
 if(e!==E||pos!==Q)throw Error('actual root edges');
 for(let k=0;k<4;k++)put(6+k,[or[k],first[6+k],ir[k]]);
 put(10,[first[10]]);put(11,[first[11]]);
 for(let y=0;y<T;y++){
  const z=w.flatMap((a,j)=>a===y?[j]:[]);
  if(y<2){
   let sw=m>>(2*y)&1,det=m>>(2*y+1)&1;
   for(let r=0;r<2;r++){
    const j=z[sw^r],u=outw[j],v=inw[j],eo=ee[r][0][y],ei=ee[r][1][y],
     sig=sg(2,1^r)*sg(r,2)*(co[j]===0?-1:1)*(det?-1:1);
    put(2*y+r,sig>0?[eo,u,ei,v]:[eo,v,ei,u]);
   }
  }else{
   const [j,k]=z,q=[outw[j],outw[k],inw[j],inw[k]];
   if(m>>(y+2)&1)[q[1],q[3]]=[q[3],q[1]];
   put(y+2,q);
  }
 }
 if(dst.some(a=>a<0)||F.some(a=>a<0))throw Error('incomplete local');
 let H=Array.from({length:V},(_,i)=>i);function root(i){while(H[i]!==i)i=H[i];return i;}
 for(let j=0;j<D;j+=2)H[root(dst[j])]=root(dst[j+1]);if(H.some((_,i)=>root(i)!==root(0)))return;C.conn++;
 let seen=Array(D).fill(false),fc=0,odd=0,ex=0,dig=0,des=[];
 function target(v){return v<4?v>>1:v-2;}
 for(let j=0;j<D;j++)if(!seen[j]){
  let n=0,u=0,x=j,rad=false,d=[];
  do{if(seen[x])throw Error('not rotation');seen[x]=true;n++;d.push(x);let v=dst[x];u+=v<6||v>=10;rad||=v>=6&&v<10;x=F[x];}while(x!==j);
  fc++;
  if(j===0){if(n!==4)throw Error('outer rim order');continue;}
  odd+=u&1;ex+=Math.max(0,u-4);des.push(u);
  if(n===2&&!rad&&dst[d[0]]<6&&dst[d[1]]<6&&target(dst[d[0]])!==target(dst[d[1]])&&(d[0]>>1)!==(d[1]>>1)&&N[d[0]>>1]!==N[d[1]>>1])dig++;
 }
 if(fc!==E-V+2)return;C.sphere++;
 if(odd)return;C.even++;
 if(ex>4)return;C.budget++;
 if(dig>1)return;C.guard++;
 console.log(JSON.stringify({p,L,w,m,des,dig}));
}
for(const L of shapes)for(let p of [1,3]){
 const C={p,L,words:0,lab:0,conn:0,sphere:0,even:0,budget:0,guard:0};
 for(let w of words)if(valid(w,L)){
  C.words++;for(let m=0;m<64;m++){C.lab++;chart(w,L,p,m,C);}
 }
 console.log(JSON.stringify(C));
}
