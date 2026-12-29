// R684 experimental C8 two full + 2 singles. True repeat parity and cyclic origin.
const N=8,F=8,P=[[0,1],[0,2],[1,2]],Bps=[];for(let k of [1,3,5,7])Bps.push([1,3,5,7].filter(i=>i!==k));
const A=[0,2,4];
function core(B,Am,Bm,z){let V=[Array(N),Array(N)],h=[0,0,0];
 for(let l=0;l<3;l++){let [a,b]=P[l];if(Am>>l&1)[a,b]=[b,a];V[0][A[l]]=a;V[1][A[l]]=b;h[a]++;}
 let h2=[0,0,0];for(let l=0;l<3;l++){let [a,b]=P[l];if(Bm>>l&1)[a,b]=[b,a];V[0][B[l]]=a+3;V[1][B[l]]=b+3;h2[a]++;}
 if(h.every(x=>x===1)&&h2.every(x=>x===1))return null;
 let rem=[0,1,2,3,4,5,6,7].filter(i=>!A.includes(i)&&!B.includes(i));for(let k=0;k<2;k++){V[0][rem[k]]=6+2*k;V[1][rem[k]]=7+2*k;}
 let at=Array.from({length:10},()=>[]),origin=Array(32),nx=Array(32),ob=[];
 for(let r=0;r<2;r++)for(let i=0;i<N;i++){let a=2*(r*N+i),b=2*(r*N+(i+N-1)%N)+1,v=V[r][i];at[v].push([a,b]);origin[a]=origin[b]=v;}
 for(let r=0;r<2;r++)for(let i=0;i<N;i++)for(let j=i+1;j<N;j++)if(V[r][i]===V[r][j])ob.push([r,i,j]);if(ob.length!==2&&ob.length!==4)throw Error('own');
 for(let v=0;v<10;v++){let R=at[v][0];if(v<6){let [a,b]=at[v];R=(z>>v&1)?[a[0],b[1],a[1],b[0]]:[a[0],b[0],a[1],b[1]]}for(let j=0;j<R.length;j++)nx[R[j]^1]=R[(j+1)%R.length];}
 let f=Array(32).fill(-1),faces=[];for(let d=0;d<32;d++)if(f[d]<0){let a=[],e=d;do{if(f[e]>=0)throw Error('orbit');f[e]=faces.length;a.push(e);e=nx[e]}while(e!==d);faces.push(a);}
 if(faces.length!==F)return {sphere:false};return {sphere:true,q:faces.map(a=>a.filter(e=>origin[e]<6).length),adj:Array.from({length:4},(_,i)=>at[i+6][0].map(d=>f[d])),f,faces,origin,ob};
}
function trueFull(am,z){
 let at=[[],[],[]];const sign=(a,b)=>(a+1)%3===b?1:-1;
 for(let l=0;l<3;l++){let [a,b]=P[l];if(am>>l&1)[a,b]=[b,a];let di=3-a-b,si=sign(a,b);at[a].push([0,l,di,si]);at[b].push([1,l,di,si]);}
 let val=at.map((x,i)=>{x.sort((u,v)=>u[0]-v[0]||u[1]-v[1]);let [a,b]=x;return sign(a[2],b[2])*a[3]*b[3]*((z>>i&1)?-1:1);});
 return val.every(x=>x===val[0]);
}
let tot=[0,0,0],q=[];for(let B of Bps)for(let a=0;a<8;a++)for(let m=0;m<8;m++)for(let z=0;z<64;z++){let C=core(B,a,m,z);if(!C)continue;tot[0]++;if(!C.sphere)continue;tot[1]++;if(!trueFull(a,z)||!trueFull(m,z>>3))continue;tot[2]++;q.push({B,a,m,z,q:C.q});}console.log(JSON.stringify({tot,q}));
