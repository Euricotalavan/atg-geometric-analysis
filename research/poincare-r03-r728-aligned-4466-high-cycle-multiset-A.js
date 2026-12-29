(() => {
const out={};for(const u of [2,3]){
 const choices=[];function counts(i,left,v){if(i===u){choices.push([...v,left]);return;}for(let x=0;x<=left;x++)counts(i+1,left-x,[...v,x]);}counts(0,3,[]);
 const rows=[];let fail=0,domain=0;
 function rank(cs){let a=cs.map(c=>c.slice(1).reduce((s,x,i)=>s|((x&1)<<i),0)),r=0;for(let bit=1<<(u-1);bit;bit>>=1){let i=a.findIndex((v,j)=>j>=r&&(v&bit));if(i<0)continue;[a[i],a[r]]=[a[r],a[i]];for(let j=r+1;j<3;j++)if(a[j]&bit)a[j]^=a[r];r++;}return r;}
 function list(c){return c.flatMap((x,i)=>Array(x).fill(i)).join("");}
 for(const a of choices)for(const z of choices)for(const x of choices){domain++;if(a.reduce((s,v,i)=>s+Math.min(v,z[i]),0)<2||a.reduce((s,v,i)=>s+Math.min(v,x[i]),0)<1)continue;const cs=[a,z,x];if(rank(cs)!==u)continue;
 let piv=[];for(let i=1;i<=u;i++)for(let j=0;j<3;j++)if(cs[j][i]===1){if(u===2)piv.push(i+":"+j);else for(let k=1;k<=u;k++)for(let l=0;l<3;l++)if(k!==i&&l!==j&&cs[l][k]===1&&cs[l][i]===0)piv.push(i+":"+j+">"+k+":"+l);}
 if(!piv.length)fail++;rows.push([cs.map(list).join("/"),piv.sort()]);
 }rows.sort((a,b)=>a[0].localeCompare(b[0]));out[u]={domain,accepted:rows.length,fail,rows};}
return out;})()