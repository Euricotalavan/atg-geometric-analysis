// Run: node experiments/R787-six-contact-two-triple-closure-replay.mjs
import {readFileSync} from 'node:fs';
import {deepStrictEqual} from 'node:assert';
const read=n=>readFileSync(new URL(n,import.meta.url),'utf8');
const check=(file,args,values,want)=>{
  deepStrictEqual(Function(...args,read(file))(...values),want);
  console.log(file+' exact match');
};
const reg='poincare-r03-r785-seat2-N6-three-clasp-t2-circlefree-normal-';
const signed=JSON.parse(read(reg+'raw.json'));
for(const x of ['A','B']) check(reg+x+'.js',[],[],signed);
const stem='poincare-r03-r786-seat2-N6-t2-folded-bank-face-and-rim-';
const folded=JSON.parse(read(stem+'raw.json'));
check(stem+'check.js',['raw'],[signed],folded);
const fix='poincare-r03-r787-seat2-N6-114-fixed-sheet-boundary-path-';
const fixed=JSON.parse(read(fix+'raw.json'));
for(const x of ['A','B']) check(fix+x+'.js',['raw'],[signed],fixed);
const four='poincare-r03-r788-seat2-N6-114-four-cap-two-cancellation-register-';
const want114=JSON.parse(read(four+'raw.json'));
check(four+'A.js',['folded','fixed'],[folded,fixed],want114);
check(four+'B.js',['raw'],[signed],want114);
const two='poincare-r03-r788-seat2-N6-015-tree-two-connector-register-';
const want015=JSON.parse(read(two+'raw.json'));
check(two+'A.js',['raw','folded'],[signed,folded],want015);
check(two+'B.js',['raw'],[signed],want015);
console.log('All finite necessary register comparisons passed. Actual source recognition also requires the separate geometric proof hypotheses.');
