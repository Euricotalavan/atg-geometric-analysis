// R664 actual E-zero t8 rank-two L12 canonical word count replay, direct multiset and parameter action.
const split=["0220|0220","0220|0301","0220|1030","0220|1111","0220|2002","0301|1030","0301|1111","1030|1111","1111|1111"];
function perms(s){
 let a=[],n=s.length,m=new Map;for(let x of s)m.set(x,(m.get(x)||0)+1);
 let keys=[...m.keys()].sort(),out=[];
 function rec(){if(a.length===n){out.push(a.join(""));return;}for(let x of keys)if(m.get(x)){m.set(x,m.get(x)-1);a.push(x);rec();a.pop();m.set(x,m.get(x)+1);}}
 rec();return out;
}
function zip(a,b){return [...a].map((x,i)=>x+b[i]).join("");}
for(let S of split){
 let label=0,classes=S.split("|").map(s=>[...s].flatMap((n,i)=>Array.from({length:+n},()=>({y:String(label++),i}))));
 if(label!==8)throw Error("target count");
 let p=classes.map(cl=>{let w=cl.map(({y,i})=>y.repeat(3-i)).join("");return perms(w).filter(x=>cl.every(({y,i},j)=>i===3||j===0||cl[j-1].i!==i||x.indexOf(cl[j-1].y)<x.indexOf(y)));});
 let c=classes.map(cl=>perms(cl.map(({y,i})=>y.repeat(i)).join("")));
 let absent=classes.map(cl=>cl.filter(x=>x.i===3).map(x=>x.y));
 function rename(w){
  let out=w;for(let a of absent){let old=[...a].sort((x,y)=>w.indexOf(x)-w.indexOf(y));out=[...out].map(x=>{let j=old.indexOf(x);return j<0?x:a[j]}).join("");}return out;
 }
 function canon(w){if(rename(w)!==w)return false;for(let start=0;start<12;start+=2)for(let d of [1,-1]){let u=Array.from({length:12},(_,j)=>w[(start+d*j+12)%12]).join("");if(rename(u)<w)return false;}return true;}
 let count=[0,0];for(let a of c[0])for(let b of c[1]){if(canon(zip(a,b)))count[0]++;if(canon(zip(b,a)))count[1]++;}
 if(count[0]!==count[1])throw Error("color asymmetry");
 console.log(JSON.stringify({S,Pparts:p.map(x=>x.length),Cnamed:c.map(x=>x.length),P:p[0].length*p[1].length,C:count[0],words:p[0].length*p[1].length*count[0]}));
}
