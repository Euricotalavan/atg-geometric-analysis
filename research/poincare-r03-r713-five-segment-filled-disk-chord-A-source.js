function runA(){
let n=0,rows=[];let labs=[];
function cross(p,q,r,s){if(p>q)[p,q]=[q,p]; return ((p<r&&r<q)!==(p<s&&s<q))}
function evalOrd(o,l){let pos=[];o.forEach((x,i)=>pos[x]=i);let E=[];
 for(let u=0;u<5;u++)for(let v=u+1;v<5;v++)if(cross(pos[2*u],pos[2*u+1],pos[2*v],pos[2*v+1])){if(l[u]===l[v])return;E.push([u,v])}
 let z=new Set([0]);while(true){let m=z.size;for(let [i,j] of E){if(z.has(i))z.add(j);if(z.has(j))z.add(i)}if(z.size===m)break;}if(z.size<5)return;
 rows.push({o:[...o],l:[...l],E});}
function enumOrd(o,mask,used){if(o.length===10){if(mask===0){n++;evalOrd(o,labs)}return;}for(let x=1;x<10;x++)if(!(used>>x&1)){let b=1<<labs[x>>1],m2=mask^b,w=Math.min(pop(mask),pop(m2));if(w===(x===1||x%2===0?0:1))enumOrd([...o,x],m2,used|1<<x)}}
function pop(x){return (x&1)+((x>>1)&1)+((x>>2)&1)}
function enLab(l,max){if(l.length===5){labs=l;enumOrd([0],1,1);return;}for(let j=0;j<=Math.min(2,max+1);j++)enLab([...l,j],Math.max(j,max))}
enLab([0],0);return {n,rows:rows.map(r=>JSON.stringify(r)).sort()};}
return runA();