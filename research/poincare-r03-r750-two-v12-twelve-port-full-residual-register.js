const perms=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
const ports=Array.from({length:12},(_,i)=>{let b=(i/3)|0,j=i%3;let c=Array(12).fill(0);for(let k=0;k<3;k++)if(k!==j)c[3*b+k]=1;return c});
function plus(a,b){return a.map((x,i)=>x+b[i])}
function hi(ty){let out=[];for(let h=0;h<2;h++){let [sw,p,q]=ty[h],a=2*h,b=a+1;for(let i=0;i<3;i++){out.push(plus(ports[3*a+i],ports[3*(sw?b:a)+p[i]]));out.push(plus(ports[3*b+i],ports[3*(sw?a:b)+q[i]]));}}return out}
function baseCols(part,rootPick,hiCols){let cs=hiCols.slice();for(let block of part.blocks){let r=rootPick?rootPick(block):block[0];for(let x of block)if(x!==r)cs.push(plus(ports[r],ports[x]))}for(let x of part.zero)cs.push(ports[x].slice());return cs}
function mask(c){return c.reduce((s,x,i)=>s+((x%2)<<i),0)}
function rank(ms,n){let B=Array(n).fill(0),r=0;for(let v of ms){for(let i=n-1;i>=0;i--)if(v>>i&1){if(B[i])v^=B[i];else{B[i]=v;r++;break}}}return r}
function actualBasis(cs){let keep=[0,1,3,4,6,7,9,10],ms=cs.map(c=>mask(keep.map(i=>c[i]))),r=rank(ms,8);if(r===8)return {r,lam:0};if(r!==7)return {r,lam:0};for(let k=1;k<256;k++)if(ms.every(v=>{let x=v&k;let z=0;while(x){z^=1;x&=x-1}return !z}))return {r,lam:k};throw 0}
function* basisChoices(r,lam){for(let omit=0;omit<81;omit++){let z=omit,arr=[];for(let h=0;h<4;h++){let m=z%3;z=(z/3)|0;arr.push([0,1,2].filter(x=>x!==m).map(x=>x+3*h))}if(r===8)yield arr.flat();else for(let h=0;h<4;h++){let l=(lam>>(2*h))&3;if(!l)continue;let lab=[l&1,(l>>1)&1,0];for(let j=0;j<3;j++){let k=[0,1,2].filter(x=>x!==j);if(lab[k[0]]===lab[k[1]])continue;let out=arr.map((a,i)=>i===h?[3*h+j]:a).flat();yield out;}}}}
function status(cs,n){if(n<=2)return 'g2';if(n===3){for(let c of cs)if(mask(c)&&c.includes(0))return 'weak3'}if(n===4){let v=cs.map(c=>({p:mask(c),z:c.reduce((s,x,i)=>s+((x===0)<<i),0)})).filter(x=>x.p);for(let i=0;i<v.length;i++)for(let j=i+1;j<v.length;j++){let z=v[i].z&v[j].z;if(v[i].p!==v[j].p&&z&&(z&(z-1)))return 'balanced4'}}return null}
function pivot(cs,i,j){let b=cs[j],out=[];for(let k=0;k<cs.length;k++)if(k!==j){let a=cs[k],s=a[i],q=[];for(let t=0;t<a.length;t++)if(t!==i)q.push(a[t]+s*b[t]);if(q.some(x=>x>0))out.push(q)}return out}
function greedy(cs,n,steps=0){let s=status(cs,n);if(s)return {s,steps};let best=null,bs=Infinity;
for(let j=0;j<cs.length;j++)for(let i=0;i<n;i++)if(cs[j][i]===1){let d=pivot(cs,i,j),score=d.reduce((s,c)=>s+c.reduce((t,x)=>t+x*x,0),0);let st=status(d,n-1);if(st)return {s:st,steps:steps+1};let ones=d.reduce((s,c)=>s+c.filter(x=>x===1).length,0);score-=ones*3;if(score<bs){bs=score;best=d;}}
if(!best)return null;return greedy(best,n-1,steps+1)}
function randomPart(nzero){let a=[...Array(12).keys()];for(let i=11;i>0;i--){let j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}let z=(Math.random()*7|0)*2;if(!nzero)z=0;let zero=a.splice(0,z),blocks=[];while(a.length){let k=2*(1+(Math.random()*Math.min(a.length/2,3)|0));blocks.push(a.splice(0,k));}return {zero,blocks}}
const I=perms[0],T=perms[1];
const types=[[ [0,I,I],[0,I,I] ],[[0,I,I],[0,T,T]],[[0,T,T],[0,T,T]],[[1,I,I],[0,I,I]],[[1,I,T],[0,I,I]],[[1,I,perms[3]],[0,T,T]]];
function fast(cs,n){let seq=[];while(true){let s=status(cs,n);if(s)return {s,seq};let R=Array(n).fill(0),C=cs.map(c=>c.reduce((s,x,i)=>(R[i]+=x,s+x),0)),best=null,sc=Infinity;for(let j=0;j<cs.length;j++)for(let i=0;i<n;i++)if(cs[j][i]===1){let q=(R[i]-2)*(C[j]-2);if(q<sc){sc=q;best=[i,j]}}if(!best)return null;seq.push(best);cs=pivot(cs,...best);n--;}}

const P16=Array.from({length:12},(_,i)=>Math.pow(16,i));
const Q=perms[3];
const cases=[];
for(let [x,y] of [[I,I],[I,T],[T,T]])cases.push({name:(x===I?'I':'T')+(y===I?'I':'T'),ty:[[0,x,x],[0,y,y]],swap:false});
for(let q of [I,T,Q])for(let y of [I,T])cases.push({name:'S'+(q===I?'I':q===T?'T':'C')+(y===I?'I':'T'),ty:[[1,I,q],[0,y,y]],swap:true});
function commute(a,b){return a.every((_,i)=>a[b[i]]===b[a[i]])}
function group(c){
 let h=c.ty,choices=[];
 if(!c.swap){for(let j=0;j<4;j++)choices.push(perms.filter(p=>commute(p,h[j>>1][1])));}
 else{choices.push(perms.filter(p=>commute(p,h[0][2])));choices.push(perms.filter(p=>commute(p,h[1][1])));choices.push(perms.filter(p=>commute(p,h[1][1])));}
 let out=[];
 function rec(k,a){if(k===choices.length){let ps=c.swap?[a[0],a[0],a[1],a[2]]:a;out.push(ps.flatMap((p,j)=>p.map(x=>3*j+x)));return;}
 for(let p of choices[k])rec(k+1,a.concat([p]));}rec(0,[]);return out;
}
function code(part,perm){let v=0;for(let b of part.blocks){let a=b.map(i=>perm?perm[i]:i),m=Math.min(...a)+1;for(let j of a)v+=m*P16[j]}return v}
function frommask(m){let a=[];for(let j=0;j<12;j++)if(m>>j&1)a.push(j);return a}
const pop=Array.from({length:4096},(_,i)=>{let n=i,k=0;while(n){k++;n&=n-1}return k});
function* partgen(m,bs){if(!m){yield bs;return;}let l=m&-m,rest=m^l;for(let s=rest;;s=(s-1)&rest){if(pop[s]&1){let b=s|l;yield* partgen(m^b,bs.concat([frommask(b)]));}if(!s)break;}}
function runCase(c,debugLimit=0){let seen=new Set,stats={name:c.name,group:group(c).length,total:0,orbits:0,rank7:0,rank8:0,reject:0,g2:0,weak3:0,balanced4:0,tries:0,checksum:0,fail:[]},H=hi(c.ty),G=group(c);
 for(let z=0;z<4096;z++){if(pop[z]&1)continue;let zero=frommask(z),m=4095^z;for(let blocks of partgen(m,[])){stats.total++;let p={zero,blocks},id=code(p);if(seen.has(id))continue;stats.orbits++;for(let g of G)seen.add(code(p,g));let cs=baseCols(p,null,H),r=actualBasis(cs);if(r.r<7||(z&&r.r!==8)){stats.reject++;continue;}
 stats[r.r===7?'rank7':'rank8']++;let result=null;
 for(let keep of basisChoices(r.r,r.lam)){stats.tries++;let g=fast(cs.map(c=>keep.map(i=>c[i])),r.r);if(g){result={keep,g};break}}
 if(!result){for(let keep of basisChoices(r.r,r.lam)){stats.tries++;let g=greedy(cs.map(c=>keep.map(i=>c[i])),r.r);if(g){result={keep,g};break}}}
 if(result){stats[result.g.s]++;stats.checksum=(Math.imul(stats.checksum,1664525)+(id%4294967296)+((result.g.seq||[]).length*65537)+(result.keep.reduce((s,x)=>s*17+x,1)|0))>>>0}
 else {stats.fail.push({id,p,r});if(stats.fail.length>=20)return stats;}
 if(debugLimit&&stats.orbits>=debugLimit)return stats;
 }}stats.seen=seen.size;return stats;
}
return {cases,runCase,group,code,partgen,frommask,ports,hi,baseCols,actualBasis,basisChoices,status,pivot,greedy,fast,mask,rank};
// Replay usage: const f=Function(source)(); check f.cases.map(c=>f.runCase(c)) against archived deterministic summary. No randomness in runCase.
