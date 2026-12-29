// R684 independent typed-ray C8 full + mutual double + three single, actual common full determinant via vector cross products.
const N=8,F=8,P=[[0,1],[0,2],[1,2]],A=[0,2,4],od=[1,3,5,7];
const Bp=od.map(x=>od.filter(y=>x!==y));
const ray=(r,i,s)=>[r,i,s].join(":"),parse=x=>x.split(":").map(Number);
function twin(x){let [r,i,s]=parse(x);return ray(r,(i+(s===0?1:7))%8,1-s);}
function key(x){let [r,i,s]=parse(x);return 2*(8*r+(s?(i+7)%8:i))+s;}
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
function build(B,am,m,z){
 let V=[Array(8),Array(8)],labels=P.map(([a,b],l)=>(am>>l&1)?[b,a]:[a,b]),h=[0,0,0],pairAt=[[],[],[],[],[],[]];
 for(let l=0;l<3;l++){let [a,b]=labels[l];V[0][A[l]]=a;V[1][A[l]]=b;h[a]++;pairAt[a].push([0,l]);pairAt[b].push([1,l]);}
 let h2=[0,0,0],labels2=P.map(([a,b],l)=>(m>>l&1)?[b,a]:[a,b]);for(let l=0;l<3;l++){let [a,d]=labels2[l];h2[a]++;V[0][B[l]]=a+3;V[1][B[l]]=d+3;pairAt[a+3].push([0,l]);pairAt[d+3].push([1,l]);}if(h.every(x=>x===1)&&h2.every(x=>x===1))return null;
 let rem=Array.from({length:8},(_,i)=>i).filter(x=>!A.includes(x)&&!B.includes(x));for(let i=0;i<2;i++){V[0][rem[i]]=6+2*i;V[1][rem[i]]=7+2*i;}
 let at=Array.from({length:10},()=>[]),orig=new Map(),all=[],succ=new Map(),ob=[];
 for(let r=0;r<2;r++)for(let i=0;i<8;i++){let a=ray(r,i,0),b=ray(r,i,1);at[V[r][i]].push([a,b]);orig.set(a,V[r][i]);orig.set(b,V[r][i]);all.push(a,b);}
 for(let r=0;r<2;r++)for(let i=0;i<8;i++)for(let j=i+1;j<8;j++)if(V[r][i]===V[r][j])ob.push([r,i,j]);if(ob.length!==2&&ob.length!==4)throw Error('own');
 for(let v=0;v<10;v++){let R=at[v][0];if(v<6){let [a,b]=at[v];R=[a[0],b[(z>>v&1)?1:0],a[1],b[(z>>v&1)?0:1]];}for(let i=0;i<R.length;i++)succ.set(twin(R[i]),R[(i+1)%R.length]);}
 all.sort((a,b)=>key(a)-key(b));let f=new Map(),faces=[];
 for(let a of all)if(!f.has(a)){let e=a,W=[];do{if(f.has(e))throw Error("orbit");f.set(e,faces.length);W.push(e);e=succ.get(e);}while(e!==a);faces.push(W);}
 if(faces.length!==F)return {ok:false};
 // Explicit synthetic normal basis of each of the two true determinant signs.
 // For any actual full target the ordered pair tangent is global sign times normal cross.
 const valid=[0,1].every(g=>[-1,1].some(s=>{
  let norm=[[1,0,0],[0,1,0],[0,0,s]];
  let u=(g?labels2:labels).map(([a,b])=>cross(norm[a],norm[b]));
  return pairAt.slice(3*g,3*g+3).every((arr,x)=>{let [a,b]=arr.slice().sort((p,q)=>p[0]-q[0]||p[1]-q[1]);let d=dot(norm[x],cross(u[a[1]],u[b[1]]));if(!d)throw Error("cross");return +(d<0)===(z>>(x+3*g)&1);});
 }));
 return {ok:true,valid,q:faces.map(w=>w.reduce((s,x)=>s+(orig.get(x)<6),0)),face:f,adj:at.slice(6).map(a=>a[0].map(x=>f.get(x))),ob};
}
let tot=[0,0,0],q=[];for(let B of Bp)for(let a=0;a<8;a++)for(let m=0;m<8;m++)for(let z=0;z<64;z++){let C=build(B,a,m,z);if(!C)continue;tot[0]++;if(!C.ok)continue;tot[1]++;if(!C.valid)continue;tot[2]++;q.push({B,a,m,z,q:C.q});}console.log(JSON.stringify({tot,q}));
