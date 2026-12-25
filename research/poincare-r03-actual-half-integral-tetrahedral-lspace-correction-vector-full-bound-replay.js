// Exact Li-Ni T-type half-integer correction arithmetic on full published bound.
// All arithmetic BigInt, and p>small has both reference branches when admissible.
function mod(a,m){return ((a%m)+m)%m}
function gcd(a,b){while(b){[a,b]=[b,a%b]}return a}
function isqrt(n){if(n<0n)throw Error("negative root");if(n<2n)return n;let lo=1n,hi=2n;while(hi*hi<=n)hi*=2n;while(hi-lo>1n){let m=(lo+hi)/2n;if(m*m<=n)lo=m;else hi=m}return lo}
function D(p,q,i){if(p===1n)return 0n;if(!(q>0n&&q<p&&i>=0n&&i<p))throw Error("D domain");
 let x=2n*i+1n-p-q,num=x*x-p*q-p*D(q,p%q,i%q);
 if(num%q!==0n)throw Error("D not integral");return num/q}
function D2(p,i){let x=2n*i-p-1n;return x*x/2n-(i%2n===0n?2n*p:0n)}
function center(p,q){return q%2n===1n?(q-1n)/2n:(p+q-1n)/2n}
function ref(p,q,j){return D(p,q,j)-(j<q?8n*p:0n)}
function posmin(a,b){return a<b?a:b}
function normA(p,a){a=mod(a,p);return posmin(a,p-a)}
const RHO=3n, SCALE=6n*RHO;
function divmark(q,z,j){
 let m=j/q,u=j%q;if(z===-1n){let e=u/(q-RHO);m+=e;u-=e*(q-RHO)}
 return {m,u};
}
function Kmark(m,z,W,chi){return 4n*RHO*(3n-m)**2n-6n*RHO*(1n-z)+6n*z*W-48n*RHO*chi}
function refClosed(p,q,z,j){
 let {m,u}=divmark(q,z,j),R=6n*j+3n-3n*q-m*p;
 let K=Kmark(m,z,D(RHO,q%RHO,u%RHO),j<q?1n:0n);
 let N=-4n*z*R*R+p*K;if(N%SCALE!==0n)throw Error("closed nonintegral");
 return N/SCALE;
}
function check(p,q,eps,a){
 const c=center(p,2n),cr=center(p,q),scale=8n*p;
 function value(i){let v=D2(p,i)-eps*ref(p,q,mod(a*(i-c)+cr,p));if(v<0n||v%scale!==0n)return null;return v/scale}
 if(value(c)!==0n)return null;
 let old=0n,lower=c>40n?c-40n:0n;
 for(let i=c-1n;i>=lower;i--){
   let cur=value(i);if(cur===null)return null;
   let j=posmin(i/2n,(p+1n-i)/2n),jNext=posmin((i+1n)/2n,(p-i)/2n);
   if(j===jNext?cur!==old:(cur<old||cur-old>1n))return null;old=cur;
 }
 const arr=[];
 for(let i=0n;i<p;i++){
   let cur=value(i);if(cur===null)return null;
   let j=Number(posmin(i/2n,(p+1n-i)/2n));
   if(arr[j]!==undefined){if(arr[j]!==cur)return null}
   else{if(j>0&&(arr[j-1]===undefined||arr[j-1]<cur||arr[j-1]-cur>1n))return null;arr[j]=cur}
 }
 while(arr.length&&arr[arr.length-1]===0n)arr.pop();
 let co=[];for(let j=1;j<=arr.length;j++){let x=(arr[j-1]??0n)-2n*(arr[j]??0n)+(arr[j+1]??0n);if(x!==0n)co.push([j,Number(x)])}
 return {p:Number(p),q:Number(q),eps:Number(eps),a:Number(a),d:arr.length,t:arr.map(Number),co};
}
function run(){
 const upper=192n*RHO*(36n*RHO+2n)**2n-1n,small=100n;
 let compare=0;
 for(let q=11n;q<100n;q++){if(q%RHO===0n)continue;for(let z of [-1n,1n]){
   let p=6n*q+RHO*z;for(let j=0n;j<p;j++){if(ref(p,q,j)!==refClosed(p,q,z,j)||D(p,2n,j)!==D2(p,j))throw Error("closed identity check");compare++}
 }}
 const matches=[],seenLarge=new Set;let smallTests=0,posGroups=0,zeroGroups=0,runs=0,zeroRuns=0,numerators=0,markedCandidates=0,largeTests=0;
 for(let p=3n;p<=small;p+=6n)for(let z of [-1n,1n]){
   let q=(p-RHO*z)/6n;if(q<=0n||gcd(p,q)!==1n)continue;
   for(let eps of [-1n,1n])for(let a=1n;2n*a<p;a++)if(gcd(a,p)===1n){
     smallTests++;
     let c=center(p,2n),cr=center(p,q);
     if(D2(p,c)!==eps*ref(p,q,cr))continue;
     let delta=D2(p,c+1n)-eps*ref(p,q,mod(cr+a,p));
     if(delta!==0n&&(c%2n!==0n||delta!==8n*p))continue;
     let res=check(p,q,eps,a);if(res!==null)matches.push(res)
   }
 }
 // General closed identity and exact square enumeration; A=0, R^2=9 branch
 // must retain all q of the current residue, not silently drop that case.
 for(let r=1n;r<6n;r++)if(r!==3n){
   let q0=12n+r;
   for(let z of [-1n,1n]){
     let p0=6n*q0+RHO*z,c=center(p0,2n),j0=center(p0,q0),m0=q0%2n===1n?0n:3n;
     let D0=D(RHO,q0%RHO,(j0-m0*q0)%RHO);
     let K0=Kmark(m0,z,D0,j0<q0?1n:0n);
     const s=c%2n===0n?1n:-1n, dsmall=[...new Set(Array.from({length:Number(RHO)},(_,u)=>D(RHO,q0%RHO,BigInt(u))))];
     for(let eps of [-1n,1n]){
       if(-2n*SCALE*(c%2n===0n?1n:0n)!==eps*K0)continue;
       const map=new Map;
       for(let tau=0n;tau<=(c%2n===0n?1n:0n);tau++)for(let m=0n;m<=(z===1n?6n:5n);m++){
         let chis=m===0n?[1n]:(m===1n&&z===-1n?[0n,1n]:[0n]);
         for(let chi of chis)for(let v of dsmall){
           let K=Kmark(m,z,v,chi),A=z*(K-K0-SCALE*eps*(2n*s-8n*tau));
           if(A<0n)continue; // p>100 makes this radicand negative.
           let a=map.get(A)??[];a.push({m,chi,v,tau});map.set(A,a)
         }
       }
       function candidate(p,q,R,rows){
         numerators++;
         const cc=center(p,2n),cr=center(p,q);
         for(let row of rows)for(let RR of (R===0n?[0n]:[R,-R])){
           let nj=RR-3n+3n*q+row.m*p;if(nj%6n!==0n)continue;let j=nj/6n;if(j<0n||j>=p)continue;
           let {m,u}=divmark(q,z,j);
           if(m!==row.m||D(RHO,q%RHO,u%RHO)!==row.v||(j<q?1n:0n)!==row.chi)continue;
           let delta=D2(p,cc+1n)-eps*ref(p,q,j);
           if(delta!==8n*p*row.tau)throw Error("candidate register mismatch");
           let a=normA(p,j-cr);if(a===0n||gcd(a,p)!==1n)continue;
           markedCandidates++;
           let key=p+":"+q+":"+eps+":"+a;if(seenLarge.has(key))continue;seenLarge.add(key);largeTests++;
           let res=check(p,q,eps,a);if(res!==null)matches.push(res)
         }
       }
       for(let [A,rows] of map){
         let off=12n*RHO*eps*z;
         if(A===0n){
           if(off!==-36n)continue;zeroGroups++;
           // Exact R=3. Enumerate all q in residue under the full bound.
           for(let q=r;q*6n+RHO*z<=upper;q+=6n){let p=6n*q+RHO*z;if(p<=small||gcd(p,q)!==1n)continue;zeroRuns++;candidate(p,q,3n,rows)}
           continue;
         }
         posGroups++;
         let lo=(A*small-off)>0n?isqrt((A*small-off)/4n):0n,hi=isqrt((A*upper-off)/4n);
         for(let R=lo;R<=hi;R++){
           runs++;
           let np=4n*R*R+off;if(np%A!==0n)continue;let p=np/A;
           if(p<=small||p>upper||mod(p-RHO*z,6n)!==0n)continue;let q=(p-RHO*z)/6n;
           if(q%6n!==r||gcd(p,q)!==1n)continue;
           candidate(p,q,R,rows)
         }
       }
     }
   }
 }
 matches.sort((a,b)=>a.p-b.p||a.q-b.q||a.eps-b.eps||a.a-b.a);
 return {upper:Number(upper),small:Number(small),closedIdentityChecks:compare,smallTests,posGroups,zeroGroups,squareCandidates:runs,zeroRegisterCandidates:zeroRuns,numeratorCandidates:numerators,markedCandidates,largeTests,matches};
}
module.exports={run};