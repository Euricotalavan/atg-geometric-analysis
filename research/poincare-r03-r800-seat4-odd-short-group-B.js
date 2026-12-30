
const L=[0,1,2,3],pmap=new Map([[0,0],[2,4],[4,1],[6,2],[8,3]]);
function rimWord(O,F,D,j,rare){let path=O.P.flat()[[3,5,7,9][j]].map(k=>{let i=k.split(":").map(Number).find(x=>!(x&1));return ["X",pmap.get(i)]}),w=F.W[j+4],rs=new Set(rare.positiveRare);
 for(let i=0;i<=w.length;i++){if(rs.has((j+4)+"_"+i))path.push(["Y",null]);if(i<w.length)path.push(["X",+w[i].split(":")[0]])}
 let sheet=0,word=[];function step([t,i]){let old=sheet;sheet=(t==="X"?[1,0,2]:[0,2,1])[sheet];if(t==="X"&&sheet!==old&&i!==4){let letter=sheet>old?i+1:-(i+1);if(word.at(-1)===-letter)word.pop();else word.push(letter)}}
 for(let e of path)step(e);step(D[j]<0?["Y",null]:["X",D[j]]);for(let i=path.length-1;i>=0;i--)step(path[i]);step(["X",j||4]);if(sheet!==0)throw Error("not closed");return word
}
function determinant(M){if(M.length===1)return M[0][0];return M[0].reduce((s,x,i)=>s+(i%2?-1:1)*x*determinant(M.slice(1).map(row=>row.filter((_,j)=>j!==i))),0)}
function verify(wits,rels){if(!wits||wits.length!==4)return false;let id=[0,1,2,3,4];for(let p of wits){if(p.slice().sort().join()!==id.join())return false;let inv=0;for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)if(p[i]>p[j])inv++;if(inv%2)return false}
 if(wits.every(p=>p.join()===id.join()))return false;
 let invs=wits.map(p=>id.map(x=>p.indexOf(x)));
 return rels.every(w=>{let x=id;for(let a of w){let p=a>0?wits[a-1]:invs[-a-1];x=p.map(i=>x[i])}return x.join()===id.join()})
}
let W=new Map;for(let a of CERTS)if(a.A5)W.set(JSON.stringify(a.rels),a.A5);
let records=[];for(let x of GEO.lower){let key=x.row.rim.join()+":"+x.row.masks.reduce((s,v,j)=>s|(v<<(4*j)),0);for(let o of GEO.outer){if(o.row.row.rim.join()+":"+o.row.row.m!==key)continue;for(let f of x.lower)for(let ra of f.rare){let rels=L.map(j=>rimWord(o.row,f,x.D,j,ra)),M=rels.map(w=>L.map(i=>w.filter(z=>z===i+1).length-w.filter(z=>z===-i-1).length)),d=determinant(M),A5=Math.abs(d)===1?W.get(JSON.stringify(rels)):null;if(Math.abs(d)===1&&!verify(A5,rels))throw Error("unit witness absent "+JSON.stringify(rels));records.push({rim:x.row.rim,D:x.D,outer:o.row.P,rels,M,d,A5:A5||null})}}}
return records