// Complete augmentation of original parallel4 raw failures. Canonical intrinsic or star witnesses.
let raw=Function(baseSource)(),out=[];
for(let t of raw){if(!t.fail)continue;let rows=[],summary={zero:0,star:0,other:0};
 for(let [key,w] of t.raw)if(w===null){let M=Array.from({length:t.g},(_,i)=>Array.from({length:4},(_,j)=>+key[j*t.g+i]));
  let z=M.findIndex(r=>r.every(x=>x===0));if(z>=0){summary.zero++;rows.push([key,"Z",z]);continue}
  let low=M.map((r,i)=>({i,e:r.indexOf(2)})).filter(x=>x.e>=0&&M[x.i].reduce((a,b)=>a+b,0)===2),H=M.map((r,i)=>i).filter(i=>!low.some(x=>x.i===i));
  let h=Array.from({length:4},(_,j)=>j).find(j=>H.length===3&&H.every(i=>M[i][j]===1&&M[i].reduce((a,b)=>a+b,0)===4&&M[i].some((x,k)=>k!==j&&x===3)));
  let leaves=h===undefined?[]:H.map(i=>M[i].indexOf(3));
  if(low.length!==2||new Set(low.map(x=>x.e)).size!==2||h===undefined||new Set(leaves).size!==3||leaves.includes(h)){summary.other++;rows.push([key,"?"]);continue}
  let a=low.find(x=>x.e!==h),r=H[0],v=[0,1,2,3].find(k=>k!==h&&k!==a.e&&k!==leaves[0]);
  if(!a||v===undefined)throw Error("star avoidance");
  summary.star++;rows.push([key,"S",low.map(x=>[x.i,x.e]),h,a.i,a.e,r,v]);
 }
 out.push({g:t.g,ds:t.ds,summary,rows});
}return out;