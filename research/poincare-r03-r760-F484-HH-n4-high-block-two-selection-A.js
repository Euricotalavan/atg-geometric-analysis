
function cyc(P){let out=[],seen=new Set;for(let u=0;u<P.length;u++)if(!seen.has(u)){let q=[],v=u;do{q.push(v);seen.add(v);v=P[v]}while(v!==u);out.push(q)}return out}
function read(k){let n=k.length/2,a=Array.from(k.slice(0,n),x=>x.charCodeAt()-65),r=Array.from(k.slice(n),x=>x.charCodeAt()-65),V=cyc(r),F=cyc(a.map(x=>r[x])),v=Array(n);V.forEach((q,i)=>q.forEach(x=>v[x]=i));let g=(2-V.length+n/2-F.length)/2,c=[0],bip=true;for(let step=0;step<V.length;step++)for(let i=0;i<n;i++)if(c[v[i]]!==undefined){let x=v[i],y=v[a[i]];if(c[y]===undefined)c[y]=1-c[x];else if(c[y]===c[x])bip=false}
let H=F.filter(x=>x.length===6),u=F.length-2+2*g,P=bip?[g,g]:[g];return{k,V,F,v,g,bip,u,P,H,c}}
let base=[];for(let u=1;u<=2;u++)for(let g=0;g<=1;g++){let r=u+2-2*g;for(let h=0;h<=2;h++){let m=h===0?(g?Z.torus.find(x=>x.r===r&&x.h===0).rows:Q[r-1].rows):h===1?(g?Z.torus.find(x=>x.r===r&&x.h===1).rows:Z.sphere[r-1].rows):g?(D.torus.find(x=>x.r===r&&x.L.filter(l=>l===6).length===2)?.rows??[]):D.sphere[r-1].rows.filter(x=>x.L.filter(l=>l===6).length===2)
for(let q of m)base.push(read(q.k))}}
let LL=[];for(let x of base.filter(x=>x.u===2))LL.push([x]);for(let x of base.filter(x=>x.u===1))for(let y of base.filter(x=>x.u===1&&x.k>=x.k))if(x.k<=y.k)LL.push([x,y])
let states=[],half=0;for(let L of LL){let h=L.reduce((a,x)=>a+x.H.length,0);if(h!==0&&h!==2)continue;
let P=[],V=[],HF=[];for(let x of L){let o=V.length;for(let [i,q] of x.V.entries())V.push({j:q.length,p:P.length+(x.bip?x.c[i]:0)});for(let F of x.H)HF.push(F.map(d=>o+x.v[d]));P=P.concat(x.P)}
let N=[];if(h===0){let o=V.length,b=P.length;for(let i=0;i<6;i++)V.push({j:2,p:b+i%2});P.push(0,0);HF.push(Array.from({length:6},(_,i)=>o+i),Array.from({length:6},(_,i)=>o+i))}
for(let a=0;a<3;a++)for(let b=0;b<3;b++){let diff=Array(V.length).fill(0);for(let i of[a,a+3])diff[HF[0][i]]++;for(let i of[b,b+3])diff[HF[1][i]]--;
let nodes=V.flatMap((v,i)=>v.j>2||diff[i]?[{j:v.j,p:v.p,w0:v.j+diff[i],w1:v.j-diff[i]}]:[]);N.push({P,nodes})}
let U=new Map;for(let r of N){let key=JSON.stringify(r);U.set(key,r)}for(let v of U.values())states.push({K:L.map(x=>x.k),...v})
}
function types(J){let t=J.reduce((a,x)=>a+x.j-2,0),u=t/2,hi=J.filter(x=>x.j>2).length;let out=[];if(!hi){if(J.length<=6)out.push({g:0,h:0,m:0});return out}
if(!Number.isInteger(u)||u<1||u>2)return out;
for(let g=0;g<=1;g++)for(let h=0;h<=2;h++){let r=u+2-2*g;for(let m=0;m<=r;m+=2){let v=r+2-2*g+h-3*m/2;if(v<J.length||r-m<(h?1:0))continue;out.push({g,h,m})}}return out}
function bad(X,groups,w){let V=X.P.concat(groups.map(x=>x.g)),E=X.nodes.flatMap((x,i)=>x[w]>2?[[x.p,X.P.length+groups.findIndex(g=>g.mask>>i&1),x[w],i]]:[]),left=new Set(E.map(e=>e[3])),bad=[];while(left.size){let z=E.find(x=>left.has(x[3])),S=new Set([z[0],z[1]]),C=[],go=true;while(go){go=false;for(let e of E)if(left.has(e[3])&&(S.has(e[0])||S.has(e[1]))){S.add(e[0]);S.add(e[1]);left.delete(e[3]);C.push(e);go=true}}let g=1+C.length-S.size+[...S].reduce((a,i)=>a+V[i],0);if(g>3)bad.push({e:C.length,g,w:C.reduce((a,e)=>a+e[2]-2,0)})}return bad}
states.sort((a,b)=>JSON.stringify(a).localeCompare(JSON.stringify(b)));let hist={},rows=[],total=0;for(let [i,X]of states.entries()){let blocks=[],opt=Array.from({length:1<<X.nodes.length},(_,m)=>m?types(X.nodes.filter((_,j)=>m>>j&1)):[]);function part(j){if(j===X.nodes.length){if(blocks.some(b=>!opt[b].length))return;function roles(k,gs,h,m){if(k===blocks.length){total++;let a=bad(X,gs,"w0"),b=bad(X,gs,"w1");if(a.length&&b.length){rows.push({i,gs,a,b});let key=JSON.stringify([a,b]);hist[key]=(hist[key]||0)+1}return}
for(let t of opt[blocks[k]])if(h+t.h<=2&&m+t.m<=8)roles(k+1,gs.concat({mask:blocks[k],...t}),h+t.h,m+t.m)}
roles(0,[],0,0);return}for(let k=0;k<=blocks.length;k++)if(k===blocks.length){blocks.push(1<<j);part(j+1);blocks.pop()}else{blocks[k]|=1<<j;part(j+1);blocks[k]^=1<<j}}
part(0)}
rows.sort((a,b)=>a.i-b.i||JSON.stringify(a.gs).localeCompare(JSON.stringify(b.gs)));return{states,total,rows,hist:Object.fromEntries(Object.entries(hist).sort())}
