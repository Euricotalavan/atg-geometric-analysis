// Actual opposite-cap fragment of one-visit preserved interval, local necessary planar graph.
function permutations(a){if(!a.length)return [[]];let r=[];for(let i=0;i<a.length;i++)for(let b of permutations(a.filter((_,j)=>j!==i)))r.push([a[i],...b]);return r}
for(let h of [1,3,5,7]){
 const n=2*h+1,qs=h,wordA=Array.from({length:h},(_,i)=>i),perm=permutations(wordA).filter(a=>a.every((x,i)=>x%2===i%2));
 let total=0,plan=0,outer=0,face=0,res=[];
 for(let b of perm){const w=wordA.concat([h],b),inD=w.map((_,j)=>2*j+1),outD=w.map((_,j)=>2*(j+1)),D=2*(n+3),pend0=2*(n+1),pend1=pend0+2,ends=[0,2*n+1,pend0+1,pend1+1];
  const I=wordA.map(z=>[w.indexOf(z),w.lastIndexOf(z)]);
  for(let mask=0;mask<1<<(h+1);mask++){total++;let F=Array(D).fill(-1);
   for(let d of ends)F[d^1]=d;
   for(let z=0;z<h;z++){let [j,k]=I[z],R=[outD[j],outD[k],inD[j],inD[k]];if(mask>>z&1)[R[1],R[3]]=[R[3],R[1]];for(let t=0;t<4;t++)F[R[t]^1]=R[(t+1)%4]}
   let R=[outD[qs],pend0,inD[qs],pend1];if(mask>>h&1)[R[1],R[3]]=[R[3],R[1]];for(let i=0;i<4;i++)F[R[i]^1]=R[(i+1)%4];
   if(F.some(x=>x<0)||new Set(F).size!==D)throw Error("rotation");
   let lens=[],id=Array(D).fill(-1);for(let d=0;d<D;d++)if(id[d]<0){let x=d,l=0;do{id[x]=lens.length;l++;x=F[x]}while(x!==d);lens.push(l)}
   // V=h+1 true ordinary points +4 terminal vertices; E=n+1+2=2h+4; planar F=h+1.
   if(lens.length!==h+1)continue;plan++;
   if(id[ends[0]]!==id[ends[1]])continue;outer++;
   if(lens.some((l,j)=>j!==id[ends[0]]&&(l<4||l%2)))continue;
   face++;res.push({b:b.join(""),mask,lens,e:id[ends[0]]});
  }
 }
 console.log(JSON.stringify({h,perm:perm.length,total,plan,outer,face,res}));
}
