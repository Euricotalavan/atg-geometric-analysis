(() => {const out={};for(let u of [2,3]){
 const words=[];for(let a=0;a<=u;a++)for(let b=a;b<=u;b++)for(let c=b;c<=u;c++)words.push([a,b,c].join(""));
 const count=(w,i)=>[...w].reduce((s,v)=>s+(+v===i),0);
 function overlap(a,b){let rem=[...b];let n=0;for(let x of a){let p=rem.indexOf(x);if(p>=0){rem.splice(p,1);n++;}}return n;}
 function full(ws){for(let sel=1;sel<2**u;sel++){let any=false;for(let w of ws){let t=0;for(let i=1;i<=u;i++)if((sel>>(i-1))&1)t+=count(w,i);if(t%2)any=true;}if(!any)return false;}return true;}
 let rows=[],fail=0,domain=0;
 for(let a of words)for(let z of words)for(let x of words){domain++;if(overlap(a,z)<2||overlap(a,x)<1)continue;let ws=[a,z,x];if(!full(ws))continue;
 let piv=[];for(let j=0;j<3;j++)for(let i=1;i<=u;i++){if(count(ws[j],i)!==1)continue;if(u===2){piv.push(i+":"+j);continue;}for(let l=0;l<3;l++)if(l!==j&&!count(ws[l],i))for(let k=1;k<=u;k++)if(k!==i&&count(ws[l],k)===1)piv.push(i+":"+j+">"+k+":"+l);}
 if(!piv.length)fail++;rows.push([ws.join("/"),piv.sort()]);}
 rows.sort((a,b)=>a[0].localeCompare(b[0]));out[u]={domain,accepted:rows.length,fail,rows};}
 return out;})()