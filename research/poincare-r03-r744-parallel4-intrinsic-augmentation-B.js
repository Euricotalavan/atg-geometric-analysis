// Independent augmentation classifier from B's own complete base raw.
let R=Function(baseSource)(),out=[];
for(let reg of R){if(reg.fail===0)continue;let summary={zero:0,star:0,other:0},rows=[];
 for(let pair of reg.raw){let [k,w]=pair;if(w!==null)continue;
   let g=reg.g,at=(i,j)=>Number(k[i+j*g]),vects=Array.from({length:g},(_,i)=>[0,1,2,3].map(j=>at(i,j)));
   let zs=[];for(let i=0;i<g;i++)if(vects[i].every(x=>x===0))zs.push(i);
   if(zs.length){summary.zero++;rows.push([k,"Z",zs[0]]);continue}
   let sol=null;
   // Try distinct one-column 2-rows and actual common hub among the other 3 rows.
   for(let i=0;i<g;i++)for(let j=i+1;j<g;j++){
    let I=vects[i].map((x,c)=>x===2?c:-1).filter(c=>c>=0),J=vects[j].map((x,c)=>x===2?c:-1).filter(c=>c>=0);
    if(I.length!==1||J.length!==1||I[0]===J[0]||vects[i].some((x,c)=>c!==I[0]&&x)||vects[j].some((x,c)=>c!==J[0]&&x))continue;
    let H=Array.from({length:g},(_,r)=>r).filter(r=>r!==i&&r!==j);
    for(let h=0;h<4;h++){
     let leaves=H.map(r=>[0,1,2,3].find(c=>c!==h&&at(r,c)===3));
     if(H.length!==3||leaves.some(c=>c===undefined)||new Set(leaves).size!==3)continue;
     if(H.some((r,u)=>[0,1,2,3].some(c=>at(r,c)!==(c===h?1:c===leaves[u]?3:0))))continue;
     let a=I[0]!==h?i:j,e=a===i?I[0]:J[0],r=H[0];
     let bad=new Set([h,e,leaves[0]]),v=[0,1,2,3].find(c=>!bad.has(c));
     sol=[k,"S",[[i,I[0]],[j,J[0]]],h,a,e,r,v];
    }
   }
   if(sol){summary.star++;rows.push(sol)}else{summary.other++;rows.push([k,"?"])}
 }
 out.push({g:reg.g,ds:reg.ds,summary,rows});
}return out;