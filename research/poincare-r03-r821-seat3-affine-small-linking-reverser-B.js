(()=> {
  const ident=[1,0,0,1], left=[1,1,0,1], right=[1,0,1,1];
  function product(A,B){let C=[];for(let i=0;i<2;i++)for(let j=0;j<2;j++)C.push(A[2*i]*B[j]+A[2*i+1]*B[2+j]);return C}
  function wordmat(w){let m=ident;for(let c of w)m=product(m,c==='L'?left:right);return m;}
  function peel(a,b,c,d){let word='';while(!(a===1&&b===0&&c===0&&d===1)){if(a>=c&&b>=d){a-=c;b-=d;word+='L';}else if(c>=a&&d>=b){c-=a;d-=b;word+='R';}else throw Error('uncomparable');}return word;}
  function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){let q=a%b;a=b;b=q}return a}
  const rev=w=>w.split('').reverse().join('');
  let words=new Set,rows=[];
  for(let a=1;a<=17;a++)for(let d=1;a+d<=18;d++){let n=a*d-1;if(n<1)continue;for(let b=1;b<=n;b++){if(n%b)continue;let c=n/b,w=peel(a,b,c,d);let best=w;for(let i=1;i<w.length;i++){let rot=w.slice(i)+w.slice(0,i);if(rot<best)best=rot;}words.add(best);}}
  for(let w of words){let P=wordmat(w),tr=P[0]+P[3];for(let eps of [1,-1]){let M=P.map(x=>x*eps),ell=Math.abs(2-eps*tr);if(ell<2||ell>16||ell%2||[M[0]-1,M[1],M[2],M[3]-1].reduce(gcd,0)!==1)continue;
      let pts=[];for(let x=0;x<ell;x++)for(let y=0;y<ell;y++){if(((M[0]-1)*x+M[1]*y)%ell===0&&(M[2]*x+(M[3]-1)*y)%ell===0)pts.push([x,y]);}
      let cert=[];for(let i=0;i<w.length;i++){let p=w.slice(0,i),q=w.slice(i);if(p!==rev(p)||q!==rev(q))continue;let A=wordmat(p);let Q=[A[0],-A[1],A[2],-A[3]];
        for(let s of [1,-1])if(pts.every(([x,y])=>((Q[0]-s)*x+Q[1]*y)%ell===0&&(Q[2]*x+(Q[3]-s)*y)%ell===0))cert.push([i,s,Q]);
      }rows.push({w,eps,ell,tr,M,cert});
  }}return rows.sort((a,b)=>a.ell-b.ell||a.eps-b.eps||a.w.localeCompare(b.w));
})