// Run locally: node check-release.mjs
// Structural verification of exact numerical result, not a fresh optics replay.
import {readFile} from "node:fs/promises";
const load=async p=>JSON.parse(await readFile(new URL(p,import.meta.url),"utf8"));
const a=await load("../r171-spline-six-tenths/all-cells-q36.json"), b=await load("./released-39-cells-q36.json");
const F=await load("../r171-spline-six-tenths/finite-contacts-q36.json"), w=await load("./frozen-wrong-bow-q36.json");
const own=await load("../r171-spline-six-tenths/owner-3-q36.json");
const Q=10n**36n, q=u=>Q*BigInt(u)/100n, n=BigInt, y=q(69), q6=q(60);
const closed=(rows,A,B)=>rows[0][0]===A.toString()&&rows.at(-1)[1]===B.toString()&&rows.every((r,i)=>
  r.length===3&&n(r[0])<n(r[1])&&n(r[2])>0n&&(!i||rows[i-1][1]===r[0]));
if(a.accepted.length!==633||b.accepted.length!==39||!closed(a.accepted,0n,q6)||!closed(b.accepted,q6,y)||
 b.visits!==77||b.depth!==6||b.owners.join()!=="32,32,270"||JSON.stringify(b.counts)!=='{"inside":79,"exterior":37,"both":1}')
 throw Error("wrong closed route or true path status");
const min=rows=>rows.reduce((x,r)=>n(r[2])<x?n(r[2]):x,1000n*Q);
if(min(a.accepted)!==n(a.minOptical)||min(b.accepted)!==n(b.minDistance)||
 n(b.coversXP)<=8n*10n**33n||n(b.coversSG)<=10n**32n)throw Error("wrong optical/derivative floors");
const donor=F.ledger.find(r=>r.t===".60").phases[2];
if(n(donor[0])<=q6||n(donor[1])>=y)throw Error("last real old donor is not below the release");
const restricted=own.filter(r=>n(r.a)<y).map(r=>({...r,b:n(r.b)<y?r.b:y.toString()}));
if(own.length!==275||restricted.length!==270||restricted[0].a!=="0"||restricted.at(-1).b!==y.toString()||
 restricted.some((r,i)=>n(r.XP[0])<=4n*10n**34n||n(r.SG[0])<=0n||(i&&r.a!==restricted[i-1].b)))
 throw Error("wrong literal real K3 restriction");
if(w.rows.length!==11||w.visits!==21||n(w.oc)<=5n*10n**32n||n(w.xm)<=116n*10n**34n||n(w.ny)<=94n*10n**33n||
 w.rows.some((r,i)=>r.length!==5||n(r[0])>=n(r[1])||n(r[2])<=0n||n(r[3])<=0n||n(r[4])<=0n||
 (i&&r[0]!==w.rows[i-1][1]))||w.rows[0][0]!==w.left||w.rows.at(-1)[1]!==w.right)throw Error("wrong frozen obstruction");
const rr=w.support.find(x=>x.t===".612"),badDonor=rr.phase[2];
if(n(badDonor[1])>=703n*10n**33n||n(rr.K[1])>=0n)throw Error("frozen donor is not inside .703");
console.log(JSON.stringify({closed:true,totalCells:672,last:".69",lastOldDonor:donor,
 frozenWrongBowCells:11,obstructingActualOwnDonor:badDonor,conditionalUpperRequest:".703",Qdigits:36}));
