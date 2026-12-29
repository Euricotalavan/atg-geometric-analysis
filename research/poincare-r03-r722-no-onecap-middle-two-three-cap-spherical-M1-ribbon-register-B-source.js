// Cap-labelled native cycles and independent group feasibility by subset masks.
const sigma=[1,2,3,4,5,0,7,8,9,6,11,12,13,10],out={total:0,lists:{}};
function possible(d,E){const domain=15;
function compatibleGroups(left,ch){if(left===0){const defects=ch.map(mask=>{let t=0;for(let i=0;i<4;i++)if(mask>>i&1)t+=2*d[i]-4;return t});if(defects.some(q=>q%4))return false;
for(let f=0;f<ch.length;f++)if(defects[f]>0){const e=defects.map((q,j)=>4+q/2+(j===f?1:0));for(let color=0;color<16;color++){let valid=true;for(const [a,b] of E)if((color>>a&1)===(color>>b&1))valid=false;if(!valid)continue;
for(let j=0;j<ch.length;j++){let sum0=0,sum1=0;for(let i=0;i<4;i++)if(ch[j]>>i&1){if(color>>i&1)sum1+=d[i];else sum0+=d[i]}if(sum0>e[j]||sum1>e[j]||(e[j]-sum0)%2||(e[j]-sum1)%2){valid=false;break}}if(valid)return true}}
return false}
const first=left&-left;for(let m=left;m>0;m=(m-1)&left){if(!(m&first))continue;let ok=true;for(const [a,b] of E)if((m>>a&1)!==(m>>b&1)){ok=false;break}if(ok&&compatibleGroups(left^m,ch.concat(m)))return true}return false}
return compatibleGroups(domain,[])}
function run(left,pairs){if(left.length){let a=left[0];for(let j=1;j<left.length;j++)run(left.slice(1,j).concat(left.slice(j+1)),pairs.concat([[a,left[j]]]));return}out.total++;let tau=Array(14);for(const [a,b] of pairs){tau[a]=b;tau[b]=a}
let rho=tau.map(x=>sigma[x]),cs=[],v=Array(14).fill(-1);for(let i=0;i<14;i++)if(v[i]<0){let c=[],x=i;do{v[x]=cs.length;c.push(x);x=rho[x]}while(x!==i);cs.push(c)}if(cs.length!==4||cs.some(c=>c.length<2))return;
let got=new Set([0]),todo=[0];while(todo.length){let j=todo.pop();for(let a of cs[j]){let u=v[tau[a]];if(!got.has(u)){got.add(u);todo.push(u)}}}if(got.size!==4)return;
let order=cs.map((c,i)=>i).sort((a,b)=>cs[a].length-cs[b].length||cs[a][0]-cs[b][0]),ren=[];order.forEach((z,i)=>ren[z]=i);let d=order.map(z=>cs[z].length);v=v.map(z=>ren[z]);let list=d.join(),R=out.lists[list]||(out.lists[list]={cap:0,noSelf:0,group:0,h:{},surv:{},keys:[]});R.cap++;
let E=[0,1,2].map(i=>[v[i],v[i+3]].sort()),key=E.map(x=>x.join("")).sort().join("/");if(E.some(x=>x[0]===x[1]))return;R.noSelf++;R.h[key]=(R.h[key]||0)+1;if(!possible(d,E))return;R.group++;R.surv[key]=(R.surv[key]||0)+1;R.keys.push(tau.map(q=>String.fromCharCode(97+q)).join(""));
}run([...Array(14).keys()],[]);return out;