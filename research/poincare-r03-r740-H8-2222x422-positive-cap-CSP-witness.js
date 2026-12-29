// Coarse true two-theta path forest. Input m,H cap list F, terminal z.
const C=[[4,6,2,0],[1,3,7,5],[1,5,4,0],[2,6,7,3],[2,3,1,0],[4,5,7,6]],mod=x=>(x%4+4)%4,HF=[],HS=[];
F.forEach((r,f)=>r.forEach((x,k)=>{HF[x]=f;HS[x]=k}));
const inv=Array(6*z.n).fill(-1);z.P.forEach((p,i)=>inv[p>>2]=i);
function oe(x){let p=z.P[HF[x]],f=p>>2,k=mod(p+HS[x]),c=f/6|0,a=C[f%6][k],b=C[f%6][mod(k+1)];for(let j=0;j<6;j++)if(j!==f%6)for(let t=0;t<4;t++)if(C[j][t]===b&&C[j][mod(t+1)]===a)return [6*c+j,t];throw "missing opposite edge";}
function get(f,k){let j=inv[f];return j<0?-1:F[j][mod(k-z.P[j])]}
function path(x,y){let A=oe(x),B=oe(y),p=get(...A),q=get(...B),S;if(p>=0){if(p<24||q!==(p^1))throw "not same positive square";S="P"+((p-24)/6|0)+":S"}else{let f=A[0],g=z.N[f]>>2,j=z.N[f]%4;if(z.N[f]<0||g!==B[0]||mod(j-A[1]-1)!==B[1]||q>=0)throw "not same true normal square";S="N"+Math.min(f,g)}let u="K"+(A[0]/6|0),v="K"+(B[0]/6|0);return {m:[x,y],support:Math.min(x/3|0,y/3|0),E:[[u,"P"+(x/6|0)+":H"],[u,S],[v,S],[v,"P"+(y/6|0)+":H"]],p,q}}
const L=m.map((y,x)=>x<y&&!sub.flat().includes(x/3|0)?path(x,y):null).filter(Boolean);function forest(E){const P=new Map;function root(x){if(!P.has(x))P.set(x,x);return P.get(x)===x?x:root(P.get(x))}for(let [a,b] of E){let u=root(a),v=root(b);if(u===v)return false;P.set(u,v)}return true}
for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++)if(L[i].support!==L[j].support&&forest([...L[i].E,...L[j].E]))return[L[i],L[j]];return null;