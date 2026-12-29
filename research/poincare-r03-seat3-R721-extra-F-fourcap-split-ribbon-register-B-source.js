// Independent face-labelled register: actual F six cap-side slots, C four cap-side slots.
const sigma=[1,2,3,4,5,0,7,8,9,6], n=10, out={}, raw=[];
function match(left,pairs){if(left.length===0){let tau=Array(n);for(const [a,b] of pairs){tau[a]=b;tau[b]=a}const rho=tau.map(b=>sigma[b]);let cycles=[],v=Array(n).fill(-1);
for(let i=0;i<n;i++)if(v[i]<0){let c=[],j=i;do{v[j]=cycles.length;c.push(j);j=rho[j]}while(j!==i);cycles.push(c)}
const ds=cycles.map(c=>c.length).sort((a,b)=>a-b).join(',');if(ds!=='2,4,4'&&ds!=='3,3,4')return;let reached=new Set([0]);let todo=[0];while(todo.length){let i=todo.pop();for(let a of cycles[i])if(!reached.has(v[tau[a]])){reached.add(v[tau[a]]);todo.push(v[tau[a]])}}
if(reached.size!==3)return;
const rn=cycles.map((c,i)=>i).sort((a,b)=>cycles[a].length-cycles[b].length||cycles[a][0]-cycles[b][0]), label=Array(3);rn.forEach((a,i)=>label[a]=i);v=v.map(a=>label[a]);
let E=[0,1,2].map(i=>[v[i],v[i+3]].sort().join('')).sort().join('/'), C=[0,1].map(i=>[v[6+i],v[8+i]].sort().join('')).sort().join('/'), F=[0,1].map(i=>[v[i],v[i+2],v[i+4]].sort().join('')).sort().join('/');
let k=E+'|'+C+'|'+F;
if(!out[ds])out[ds]={cnt:0,hist:{},keys:[]};out[ds].cnt++;out[ds].hist[k]=(out[ds].hist[k]||0)+1;out[ds].keys.push(tau.join(''));return;}
const a=left[0];for(let i=1;i<left.length;i++)match(left.slice(1,i).concat(left.slice(i+1)),pairs.concat([[a,left[i]]]));
}match(Array.from({length:n},(_,i)=>i),[]);for(let r of Object.values(out))r.keys.sort();return out;