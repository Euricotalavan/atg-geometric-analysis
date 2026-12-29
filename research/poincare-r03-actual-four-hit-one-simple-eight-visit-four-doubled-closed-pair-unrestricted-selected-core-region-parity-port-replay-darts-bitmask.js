// R683 one-simple C8, four doubled labels, two own N and two mutual. Actual selected core; independent relaxed rotations.
function pairs(a){let x=a[0];return a.slice(1).map(y=>[[x,y],a.filter(z=>z!==x&&z!==y)]);}
function mm(a){if(!a.length)return [[]];let x=a[0],out=[];for(let y of a.slice(1))for(let q of mm(a.filter(z=>z!==x&&z!==y)))out.push([[x,y],...q]);return out;}
const E=mm([0,1,2,3,4,5,6,7]),O=[[]],n=8,F=6;
const pc=x=>{let a=0;for(;x;x&=x-1)a++;return a};
function make(ps,own,ori,z){
 let V=[Array(n),Array(n)],ob=[];
 for(let l=0;l<4;l++){let [i,j]=ps[l],u=4+2*l,v=u+1;
  if(own>>l&1){V[0][i]=u;V[0][j]=v;V[1][i]=V[1][j]=l;ob.push([i,j]);}
  else if(ori>>l&1){V[0][i]=l;V[1][i]=u;V[0][j]=v;V[1][j]=l;}
  else{V[0][i]=u;V[1][i]=l;V[0][j]=l;V[1][j]=v;}
 }
 let rays=Array.from({length:12},()=>[]),origin=Array(32),nx=Array(32);
 for(let r=0;r<2;r++)for(let i=0;i<n;i++){let x=2*(n*r+i),y=2*(n*r+(i+7)%8)+1,v=V[r][i];rays[v].push([x,y]);origin[x]=origin[y]=v;}
 for(let v=0;v<12;v++){let R;if(v>=4)R=rays[v][0];else{let [a,b]=rays[v];R=(z>>v&1)?[a[0],b[1],a[1],b[0]]:[a[0],b[0],a[1],b[1]];}
 for(let j=0;j<R.length;j++)nx[R[j]^1]=R[(j+1)%R.length];}
 let face=Array(32).fill(-1),q=[];
 for(let d=0;d<32;d++)if(face[d]<0){let e=d,k=0;while(face[e]<0){face[e]=q.length;k+=origin[e]<4;e=nx[e];}if(e!==d)throw Error('orbit');q.push(k);}
 if(q.length!==6)return null;
 let adj=Array.from({length:4},(_,l)=>[rays[4+2*l][0].map(d=>face[d]),rays[5+2*l][0].map(d=>face[d])]);
 return {q,face,adj,ob,V,rays,origin,nx};
}
function winding(C,ex,weight){let a=Array(6).fill(null);a[ex]=0;let changed=true;
 while(changed){changed=false;for(let i=0;i<16;i++){let f=C.face[2*i],g=C.face[2*i+1],d=weight(i);
 if(a[f]!==null&&a[g]!==null){if(a[f]-a[g]!==d)throw Error('wind');}
 else if(a[f]!==null){a[g]=a[f]-d;changed=true;}
 else if(a[g]!==null){a[f]=a[g]+d;changed=true;}
 }}
 if(a.some(x=>x===null))throw Error('dual');return a;
}
function tips(C,ex){let w0=winding(C,ex,i=>i<8?1:0),w1=winding(C,ex,i=>i>=8?1:0),ret=C.ob.map(([a,b])=>winding(C,ex,i=>i>=8+a&&i<8+b?1:0)),out=[];
 for(let a=0;a<6;a++)for(let b=0;b<6;b++)for(let c=0;c<6;c++)for(let d=0;d<6;d++){
  let t=[a,b,c,d],j=Array(6).fill(0);for(let x of t)j[x]++;
  if(t.filter(x=>w0[x]!==0).length!==2)continue;
  let X=C.q.reduce((s,x,f)=>f===ex?s:s+Math.max(0,x+3*j[f]-4),0);
  if(X>6||C.q.some((x,f)=>f!==ex&&(x+3*j[f]-4<0||(x+3*j[f])%2)))continue;
  if(ret.some(w=>t.reduce((s,x)=>s+w[x],0)%2===0))continue;
  if(![0,1].some(m=>Math.abs(t.reduce((s,x,k)=>s+w0[x]*(k===m?-1:1),0))===Math.abs(t.reduce((s,x,k)=>s+w1[x]*(k===m?-1:1),0))))continue;
  out.push(t);
 }return out;
}
const ix=(c,a,b)=>36*c+6*a+b,bit=(c,a,b)=>1n<<BigInt(ix(c,a,b)),jump=(c,a,b,d,e)=>bit(c,a,b)^bit(c,d,e);
function choices(U,V,nc){let a=[];
 for(let c=0;c<nc;c++)for(let r=0;r<2;r++)for(let q=0;q<2;q++){let x=r?V:U,y=r?U:V;a.push(jump(c,x[0],y[q],x[1],y[q^1]));}
 return a;
}
function tp(t,e){return bit(0,e,t[0])^bit(0,e,t[1])^bit(1,e,t[3])^bit(1,t[2],e)}
function join(a,b){let m=new Map();for(let x of a)for(let y of b){let k=x^y;m.set(k,(m.get(k)||0)+1)}return m;}
function parity(C,T,ex,nc){let v=C.adj.map(([a,b])=>choices(a,b,nc)),a=join(v[0],v[1]),b=join(v[2],v[3]),p=0,nt=0;
 for(let t of T){let z=tp(t,ex),n=0;for(let [x,c] of a)n+=c*(b.get(z^x)||0);if(n){p+=n;nt++;}}
 return [p,nt];
}
function bad(C,ex,t){let j=Array(6).fill(0);for(let x of t)j[x]++;
 for(let f=0;f<6;f++)if(f!==ex&&!j[f]){
  let d=C.face.indexOf(f),o=d,walk=[];do{walk.push(C.origin[d]);d=C.nx[d]}while(d!==o);
  if(new Set(walk).size!==walk.length)continue; // genuine simple face boundary
  let ports=walk.map((v,i)=>v>=4?i:-1).filter(i=>i>=0);
  if(ports.length!==2)continue;
  let [a,b]=ports;
  if(walk.slice(a+1,b).every(v=>v>=4)||[...walk.slice(b+1),...walk.slice(0,a)].every(v=>v>=4))return {f,walk,ports:ports.map(i=>walk[i])};
 }return null;}
let rows=[],tot=[0,0,0,0,0,0,0,0],wits=[];
for(let ep of E)for(let op of O){let ps=[...ep,...op].sort((a,b)=>a[0]-b[0]);
for(let own=0;own<16;own++)if(pc(own)===2)for(let ori=0;ori<16;ori++)if(!(ori&own))for(let z=0;z<16;z++){
 tot[0]++;let C=make(ps,own,ori,z);if(!C)continue;tot[1]++;
 let n0=0,t0=0,n1=0,t1=0,ntips=0,nex=0;
 for(let ex=0;ex<6;ex++){let T=tips(C,ex);ntips+=T.length;if(!T.length)continue;nex++;let a=parity(C,T,ex,2),b=parity(C,T,ex,3);n0+=a[0];t0+=a[1];n1+=b[0];t1+=b[1];if(b[1]){let W=[];for(let t of T){let v=parity(C,[t],ex,3);if(v[1])W.push({t,n:v[0],bad:bad(C,ex,t)});}wits.push({ps,own,ori,z,ex,T:T.length,sole:a,any:b,W});}}
 rows.push([ep.join(''),op.join(''),own,ori,z,nex,ntips,n0,t0,n1,t1]);tot[2]+=nex;tot[3]+=ntips;tot[4]+=n0;tot[5]+=t0;tot[6]+=n1;tot[7]+=t1;
}}
return {tot,rows,wits};