(()=> {
  const I=[1,0,0,1], L=[1,1,0,1], R=[1,0,1,1], D=[1,0,0,-1];
  const mul=(a,b)=>[a[0]*b[0]+a[1]*b[2],a[0]*b[1]+a[1]*b[3],a[2]*b[0]+a[3]*b[2],a[2]*b[1]+a[3]*b[3]];
  const g=(a,b)=>b?g(b,a%b):Math.abs(a), gcd=m=>m.reduce((d,x)=>g(d,x),0);
  const adj=m=>[m[3],-m[1],-m[2],m[0]], sub=(m,s)=>[m[0]-s,m[1],m[2],m[3]-s];
  const rot=(w,i)=>w.slice(i)+w.slice(0,i), canon=w=>Array.from(w,(_,i)=>rot(w,i)).sort()[0], mat=w=>[...w].reduce((a,x)=>mul(a,x==="L"?L:R),I);
  let rows=[],seen=new Set;
  function visit(w,A){let tr=A[0]+A[3];if(tr>18)return;
    let c=canon(w);if(!seen.has(c)){seen.add(c);let P=mat(c),rev=[...c].reverse().join("");
      for(let eps of [1,-1]){let M=P.map(x=>eps*x),ell=Math.abs(2-eps*tr);if(ell%2||ell<2||ell>16||gcd(sub(M,1))!==1)continue;
        let cert=[];for(let i=0;i<c.length;i++){if(rot(c,i)!==rev)continue;let Q=mul(mat(c.slice(0,i)),D);
          for(let s of [1,-1]) if(mul(sub(Q,s),adj(sub(M,1))).every(x=>x%ell===0))cert.push([i,s,Q]);
        }rows.push({w:c,eps,ell,tr,M,cert});
      }
    }visit(w+"L",mul(A,L));visit(w+"R",mul(A,R));
  }visit("LR",mul(L,R));
  return rows.sort((a,b)=>a.ell-b.ell||a.eps-b.eps||a.w.localeCompare(b.w));
})