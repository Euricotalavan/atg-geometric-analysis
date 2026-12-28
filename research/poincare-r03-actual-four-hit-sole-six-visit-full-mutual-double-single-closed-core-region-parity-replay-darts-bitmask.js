// R681 C6 full + mutual double + single, sole C. Relaxed independent alternating physical rotations.
const pair=[[0,1],[0,2],[1,2]],Bp=[[1,3],[1,5],[3,5]];
function core(B,Am,Bm,rot){
 let V=[Array(6),Array(6)];for(let l=0;l<3;l++){let [a,b]=pair[l];if(Am>>l&1)[a,b]=[b,a];V[0][2*l]=a;V[1][2*l]=b;}
 const count=Array(3).fill(0);for(let x of V[0])if(x!==undefined)count[x]++;if(count.every(x=>x===1))return null;
 let bp=[[3,4],[3,5]];for(let i=0;i<2;i++){let [a,b]=bp[i];if((Bm^i)&1)[a,b]=[b,a];V[0][B[i]]=a;V[1][B[i]]=b}
 let s=[1,3,5].find(i=>!B.includes(i));V[0][s]=6;V[1][s]=7;
 let occ=Array.from({length:8},()=>[]),origin=Array(24);
 for(let r=0;r<2;r++)for(let i=0;i<6;i++){let a=2*(6*r+i),b=2*(6*r+(i+5)%6)+1,v=V[r][i];origin[a]=origin[b]=v;occ[v].push([a,b])}
 let next=Array(24);
 for(let v=0;v<8;v++){let R;if(occ[v].length===1)R=occ[v][0];else{let [a,b]=occ[v];R=(rot>>v&1)?[a[0],b[1],a[1],b[0]]:[a[0],b[0],a[1],b[1]]}
 for(let i=0;i<R.length;i++)next[R[i]^1]=R[(i+1)%R.length];}
 let f=Array(24).fill(-1),faces=[];
 for(let d=0;d<24;d++)if(f[d]<0){let a=[],e=d;while(f[e]<0){f[e]=faces.length;a.push(e);e=next[e]}if(e!==d)throw Error("bad");faces.push(a)}
 if(faces.length!==6)return {sphere:false};
 return {sphere:true,q:faces.map(a=>a.filter(e=>origin[e]<4).length),adj:[4,5,6,7].map(v=>occ[v][0].map(e=>f[e])),f};
}
function wind(C,ex){let a=[Array(6).fill(null),Array(6).fill(null)];
 for(let r=0;r<2;r++){a[r][ex]=0;let ch=true;while(ch){ch=false;for(let i=0;i<12;i++){let f=C.f[2*i],g=C.f[2*i+1],d=Math.floor(i/6)===r?1:0;
 if(a[r][f]!==null&&a[r][g]!==null){if(a[r][f]-a[r][g]!==d)throw Error("inconsistent winding")}
 else if(a[r][f]!==null){a[r][g]=a[r][f]-d;ch=true}else if(a[r][g]!==null){a[r][f]=a[r][g]+d;ch=true}}}
 if(a[r].some(v=>v===null))throw Error("disconnected dual");
 }return a;
}
const m=6,i=(c,a,b)=>c*m*m+a*m+b,bit=(c,a,b)=>1n<<BigInt(i(c,a,b)),ep=e=>(1n<<BigInt(e[0]))^(1n<<BigInt(e[1]));
function edge(c,r,x,y,w){return r?[i(c,w,x),i(c,w,y)]:[i(c,x,w),i(c,y,w)]}
function sin(U,V){let a=[];for(let c=0;c<2;c++)for(let d=0;d<2;d++)for(let r=0;r<2;r++)for(let s=0;s<2;s++)for(let w=0;w<m;w++){let x=edge(c,r,...U,w),y=edge(d,s,...V,w);a.push(ep(x)^ep(y))}return a;}
function dou(U,V){let a=[];for(let c=0;c<2;c++)for(let r=0;r<2;r++)for(let q=0;q<2;q++){let x=r?V:U,y=r?U:V,z=[i(c,x[0],y[q]),i(c,x[1],y[1-q])];a.push(ep(z));}return a;}
function tip(C,ex,W){let a=[];for(let t0=0;t0<6;t0++)for(let t1=0;t1<6;t1++)for(let t2=0;t2<6;t2++)for(let t3=0;t3<6;t3++){
 let t=[t0,t1,t2,t3],j=Array(6).fill(0);for(let z of t)j[z]++;let X=0,ok=true;for(let f=0;f<6;f++)if(f!==ex){let v=C.q[f]+3*j[f]-4;if(v<0||v%2){ok=false;break}X+=v}if(!ok||X>6)continue;
 let signed=false;for(let minor=0;minor<2;minor++){let w=W.map(z=>t.reduce((p,v,k)=>p+(minor===k?-1:1)*z[v],0));if(Math.abs(w[0])===Math.abs(w[1]))signed=true}if(signed)a.push(t);
 }return a;
}
function tp(t,ex){return bit(0,ex,t[0])^bit(0,ex,t[1])^bit(1,ex,t[3])^bit(1,t[2],ex)}
let rows=[],surv=0;
for(let B of Bp)for(let Am=0;Am<8;Am++)for(let Bm=0;Bm<2;Bm++)for(let r=0;r<16;r++){
 let C=core(B,Am,Bm,r);if(!C)continue;if(!C.sphere){rows.push([B.join(""),Am,Bm,r,0,0,0,0]);continue}
 let d=dou(C.adj[0],C.adj[1]),s=sin(C.adj[2],C.adj[3]),M=new Map();
 for(let x of d)for(let y of s){let k=x^y;M.set(k,(M.get(k)||0)+1)}
 let nt=0,ne=0,np=0;
 for(let ex=0;ex<6;ex++){let W=wind(C,ex),T=tip(C,ex,W);nt+=T.length;if(T.length)ne++;
 for(let t of T)np+=M.get(tp(t,ex))||0;}
 rows.push([B.join(""),Am,Bm,r,1,ne,nt,np]);
}
return rows;
