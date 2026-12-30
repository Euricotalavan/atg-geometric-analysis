function perm(a){if(a.length===0)return [[]];return a.flatMap((x,j)=>perm(a.slice(0,j).concat(a.slice(j+1))).map(r=>[x,...r]))}
let out=[];for(let et of [0,1]){
let pairs=et===0?[[0,1],[0,1],[1,2],[2,3]]:[[0,1],[1,2],[1,2],[2,3]],hit=Array.from({length:4},(_,i)=>pairs.map((x,k)=>x.includes(i)?k:-1).filter(k=>k>=0));
let opts=hit.map((a,i)=>perm(a).filter(w=>{if(et===0&&i===0)return w.join()==="0,1";if(et===1&&i===1)return w.indexOf(1)<w.indexOf(2);if(et===0&&i===2)return w.indexOf(3)<w.indexOf(2);return true}));let rows=[],stats=[0,0,0,0];
function rec(W){if(W.length<4){for(let w of opts[W.length])rec(W.concat([w]));return}stats[0]++;
let E=[],ports=Array.from({length:4},()=>({})),tips=Array.from({length:5},()=>[]);
for(let i=0;i<4;i++){let seq=[4+i,...W[i],5+i];for(let k=0;k<seq.length-1;k++){let u=seq[k],v=seq[k+1],d=2*E.length;E.push([u,v]);if(u<4)(ports[u][i]??={}).o=d;else tips[u-4].push(d);if(v<4)(ports[v][i]??={}).i=d^1;else tips[v-4].push(d^1)}}
let base=new Int32Array(2*E.length);for(let t of tips)for(let j=0;j<t.length;j++)base[t[j]]=t[(j+1)%t.length];
for(let mask=0;mask<16;mask+=2){stats[1]++;let rot=base.slice();for(let [k,[u,v]] of pairs.entries()){let a=ports[k][u],b=ports[k][v],r=[a.i,b.i,a.o,b.o];if(mask&(1<<k))r.reverse();for(let j=0;j<4;j++)rot[r[j]]=r[(j+1)%4]}
let f=new Int32Array(2*E.length).fill(-1),F=0;for(let d=0;d<f.length;d++)if(f[d]<0){let q=d;do{f[q]=F;q=rot[q^1]}while(q!==d);F++}if(F!==E.length-(4+5)+2)continue;stats[2]++;let ok=f[tips[0][0]]===f[tips[4][0]];if(ok)stats[3]++;rows.push({W,mask,ok})}}
rec([]);out.push({et,pairs,stats,rows})}return out;