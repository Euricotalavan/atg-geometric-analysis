// Exact equational certificate: z^3, [v,z], v^2, y^2, (zy)^5, (vzy)^3.
"use strict";
const input=[["ZZ","z"],["zz","Z"],["zZ",""],["Zz",""],["vv",""],["yy",""],["vz","zv"],["vZ","Zv"],["zyzyzyzyzy",""],["vzyvzyvzy",""]];
const certificate=[[["zz","Z"],[0,1],[],[]],[["zZ",""],[0,2],[],[]],[["Zz",""],[0,3],[],[]],[["ZZ","z"],[0,0],[],[]],[["vz","zv"],[0,6],[],[]],[["vZ","Zv"],[0,7],[],[]],[["vv",""],[0,4],[],[]],[["yy",""],[0,5],[],[]],[["zvyzvyzvy",""],[0,9],[[4,0],[4,3],[4,6]],[]],[["vyzvyzvy","Z"],[2,2,8,"Zzvyzvyzvy",0,1],[],[]],[["vyzvyzv","Zy"],[2,7,9,"vyzvyzvyy",7,0],[],[]],[["vyzvyz","Zyv"],[2,6,10,"vyzvyzvv",6,0],[],[]],[["vyzvy","ZyZv"],[2,1,11,"vyzvyzZ",5,0],[[5,2]],[]],[["yzvyz","Zvyv"],[2,6,11,"vvyzvyz",0,1],[[5,0]],[]],[["ZvyZv","yzvy"],[2,1,13,"yzvyzZ",4,0],[[5,3]],[]],[["ZyZvy","vyzv"],[2,7,12,"vyzvyy",4,0],[],[]],[["Zvyzv","zyZvy"],[2,3,15,"ZZyZvy",0,1],[],[]],[["yZvyv","zvyz"],[2,7,13,"yyzvyz",0,1],[],[]],[["yzyZvy","zvyZ"],[2,4,17,"yZvyvz",4,0],[[0,3]],[[16,1]]],[["yzyZv","zvyZy"],[2,7,18,"yzyZvyy",5,0],[],[]],[["zvyZyv","yzyZ"],[2,6,19,"yzyZvv",4,0],[],[]],[["vyZyv","ZyzyZ"],[2,2,20,"ZzvyZyv",0,1],[],[]],[["vyZyZv","Zyzyz"],[2,5,21,"vyZyvZ",4,0],[[3,4]],[]],[["vyvyzv","Zyzyzy"],[2,15,22,"vyZyZvy",2,0],[],[]],[["ZvyzyZ","yZyv"],[2,6,21,"vvyZyv",0,1],[[5,0]],[]],[["yZyzv","Zvyzy"],[2,2,24,"ZvyzyZz",5,0],[[4,3]],[]],[["Zvyzyv","yZyz"],[2,6,25,"yZyzvv",4,0],[],[]],[["vyzyv","zyZyz"],[2,1,26,"zZvyzyv",0,1],[],[]],[["vyzyzv","zyZyZ"],[2,4,27,"vyzyvz",4,0],[[0,4]],[]],[["zyZyZyz","vyvyv"],[2,13,28,"vyzyzvyz",3,0],[],[[1,2]]],[["zyZyZyZ","Zyzyzy"],[2,0,29,"zyZyZyzz",6,0],[[4,4],[23,0]],[]],[["ZyZyZyZ","yzyzy"],[2,0,30,"zzyZyZyZ",0,1],[[1,0]],[]],[["yzyzyz","ZyZyZy"],[2,2,31,"ZyZyZyZz",6,0],[],[]],[["yZ",""],[0,8],[[32,1],[1,0],[7,4],[2,3],[7,2]],[]],[["y","z"],[2,2,33,"yZz",1,0],[],[]],[["Z","z"],[2,7,33,"yyZ",0,1],[[34,0]],[]],[["z",""],[2,1,35,"zZ",0,1],[[0,0],[35,0]],[]],[["v",""],[2,14,33,"ZvyZv",0,2],[[6,1],[35,0],[36,0]],[[34,0],[34,3],[36,0],[36,0],[36,1]]]];
const reductions=[[[36,0]],[[35,0],[36,0]],[[37,0]],[[34,0],[36,0]]];
const rules=[];
function assert(x){if(!x)throw Error("invalid certificate")}
function apply(word,i,k){const r=rules[i];assert(r && Number.isSafeInteger(k) && k>=0 && word.slice(k,k+r[0].length)===r[0]);return word.slice(0,k)+r[1]+word.slice(k+r[0].length)}
function scan(word,values){ for(const [i,k] of values)word=apply(word,i,k);return word }
for(const [rule,rec,L,R] of certificate){
 let a,b;
 if(rec[0]===0)[a,b]=input[rec[1]];
 else if(rec[0]===1)[a,b]=rules[rec[1]];
 else {assert(rec[0]===2);const [,i,j,w,pi,pj]=rec;a=apply(w,j,pj);b=apply(w,i,pi)}
 a=scan(a,L);b=scan(b,R);assert((a===rule[0]&&b===rule[1])||(a===rule[1]&&b===rule[0]));
 rules.push(rule);
}
for(const [i,a] of [..."zZvy"].entries())assert(scan(a,reductions[i])==="");
console.log("verified",rules.length,"equations; z=Z=v=y=1");
