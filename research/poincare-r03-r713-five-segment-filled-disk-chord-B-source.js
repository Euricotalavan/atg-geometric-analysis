function runB(){
let n=0,out=[];const labels=[];
for(let x=0;x<81;x++){let t=x,L=[0];for(let i=0;i<4;i++){L.push(t%3);t=Math.floor(t/3)}let good=true,m=0;for(let i=1;i<5;i++){if(L[i]>m+1)good=false;m=Math.max(m,L[i])}if(good)labels.push(L)}
let o=[0,1,2,3,4,5,6,7,8,9];
function visit(){const pos=Array(10);for(let i=0;i<10;i++)pos[o[i]]=i;
let E=[];for(let u=0;u<5;u++)for(let v=u+1;v<5;v++){
 let w=[2*u,2*u+1,2*v,2*v+1].sort((i,j)=>pos[i]-pos[j]).map(i=>i>>1);if(w[0]===w[2])E.push([u,v]);}
 let changed=true,R=[1,0,0,0,0];while(changed){changed=false;for(let [u,v] of E)if(R[u]!==R[v]){R[u]=R[v]=1;changed=true}}
 for(let L of labels){let S=[0,0,0],ok=true;for(let k=0;k<10;k++){let e=o[k],j=L[Math.floor(e/2)],q=S[0]+S[1]+S[2]-S[j];let type=(e===1||e%2===0)?0:1;if(q!==type){ok=false;break}S[j]=1-S[j]}if(!ok)continue;n++;if(R.some(v=>!v)||E.some(([u,v])=>L[u]===L[v]))continue;out.push(JSON.stringify({o:[...o],l:[...L],E}));}}
function perm(i){if(i===10){visit();return;}for(let j=i;j<10;j++){[o[i],o[j]]=[o[j],o[i]];perm(i+1);[o[i],o[j]]=[o[j],o[i]]}}
perm(1);return {n,rows:out.sort()};}
return runB();