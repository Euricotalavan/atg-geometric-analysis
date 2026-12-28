// Independent complete four-own P10 necessity: generate literal marked words by partial matching,
// use terminal pendant edges rather than deleted ray sectors, direct endpoint-to-endpoint route tests.
let placements=[];function gen(rem,left,ps,ss){
 if(!rem.length){if(left===0&&ps.length===4&&ss.length===2)placements.push({p:ps,s:ss});return}
 const a=rem[0],r=rem.slice(1);if(left>0)gen(r,left-1,ps,[...ss,a]);
 if(ps.length<4)for(let i=0;i<r.length;i++)if((a-r[i])%2===0)gen(r.filter((_,j)=>i!==j),left,[...ps,[a,r[i]]],ss);
}
gen([0,1,2,3,4,5,6,7,8,9],2,[],[]);
if(placements.length!==225||new Set(placements.map(x=>JSON.stringify(x.p))).size!==225)throw Error("placements");
let count={placements:225,evenChord:0,interlace:0,rotation:0,sphere:0,outer:0,coreBudget:0,roles:0,tipBudget:0,meet:0};let pre=[],post=[];
for(const {p,s} of placements){
 const seq=Array(10).fill(-1);for(let v=0;v<4;v++)for(const i of p[v])seq[i]=v;
 const own=seq.filter(x=>x>=0),loc=Array.from({length:4},(_,j)=>own.map((x,i)=>x===j?i:-1).filter(i=>i>=0));
 let inter=0,good=true;for(let j=0;j<4;j++){let n=0;for(let v=0;v<4;v++)if(v!==j&&own.slice(loc[j][0]+1,loc[j][1]).filter(x=>x===v).length===1)n++;if(n%2)good=false;inter+=n;}
 if(!good)continue;count.evenChord++;if(!inter)continue;count.interlace++;
 // g=number of own visits before the actual other point: edge from preceding to next own visit (or terminal).
 const gap=s.map(i=>seq.slice(0,i).filter(x=>x>=0).length);
 for(let z=0;z<16;z++){
  count.rotation++;let rot=Array(18).fill(-1);rot[0]=0;rot[17]=17;
  for(let v=0;v<4;v++){
   const [i,j]=loc[v],u=2*i+1,w=2*j+1,a=2*(i+1),b=2*(j+1);
   // reverse local order versus A; full terminal pendants are retained here
   const cyc=(z>>v&1)?[u,w,a,b]:[u,b,a,w];for(let h=0;h<4;h++)rot[cyc[h]]=cyc[(h+1)%4];
  }
  let comp=Array(18).fill(-1),walks=[];for(let i=0;i<18;i++)if(comp[i]<0){let a=i,row=[];while(comp[a]<0){comp[a]=walks.length;row.push(a);a=rot[a^1];}if(a!==i)throw Error("permutation");walks.push(row);}
  if(walks.length!==5)continue;count.sphere++;if(comp[0]!==comp[16])continue;count.outer++;
  if(comp[0]!==comp[1]||comp[16]!==comp[17])throw Error("pendant");
  const exterior=comp[0],q=walks.map(w=>w.filter(a=>a>=2&&a<=15).length);let m=0;
  for(let f=0;f<5;f++)if(f!==exterior){let n=0;while(q[f]+3*n<4||(q[f]+3*n)%2)n++;m+=n;}
  if(m>4)continue;count.coreBudget++;
  const ends=gap.map(g=>[comp[2*g],comp[2*g+1]]);
  for(let aa=0;aa<3;aa++)for(let bb=0;bb<3;bb++){count.roles++;const rr=[aa,bb];
   // Directed transitions are chosen before endpoints; each genuine crossing occurs once.
   const dirs=ends.map(e=>e[0]===e[1]?[e]:[e,e.slice().reverse()]);
   for(const d0 of dirs[0])for(const d1 of dirs[1]){
    let orders=aa===bb?[[0,1],[1,0]]:[[0,1]];
    for(const order of orders)for(let l=0;l<5;l++){
     const start=[l,exterior,exterior],last=start.slice(),region=start.map(x=>new Set([x]));let ok=true;
     for(const i of order){let r=rr[i],d=i===0?d0:d1;if(last[r]!==d[0]){ok=false;break}last[r]=d[1];region[r].add(d[1]);}
     if(!ok)continue;
     let j=Array(5).fill(0);for(const tip of [start[0],last[0],last[1],last[2]])j[tip]++;
     let X=0;for(let f=0;f<5;f++)if(f!==exterior){let x=q[f]+3*j[f]-4;if(x<0||x%2){ok=false;break}X+=x;}
     if(!ok||X>6)continue;count.tipBudget++;
     const row={p,z,q,exterior,gap,roles:rr,j,region:region.map(x=>Array.from(x).sort((a,b)=>a-b))};pre.push(row);
     if(![1,2].every(r=>[...region[0]].some(f=>region[r].has(f))))continue;count.meet++;post.push(row);
    }
   }
  }
 }
}
console.log(JSON.stringify({count,pre,post}));