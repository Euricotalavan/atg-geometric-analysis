// Exact raw row pack. Input is previous complete P key array object.
// Each row: original key index width3 base36; partition as four base4 digits packed width2 base36;
// actual torus-group and F-other group digits width1 each; mark-count/2 padded base3 width2;
// all-group-fit flag width1; F-mate-compatible row count width2 base36 then exact candidate indices width2.
// Canonical groups and inverse gauges recovered deterministically from full source and allocation.
const pad=(x,w)=>x.toString(36).padStart(w,"0"),out2={};for(let [l,R] of Object.entries(out.result)){let raw=R.raw.map(([s,p,tg,f,m,gs,ok,hits])=>{let g=p.reduce((z,x)=>4*z+x,0),c=m.reduce((z,x)=>3*z+x/2,0)*3**(4-m.length);return pad(input[l].indexOf(s),3)+pad(g,2)+tg+f+pad(c,2)+ok+pad(hits.length,2)+hits.map(i=>pad(i,2)).join("")}).join("");out2[l]={raw,...Object.fromEntries(Object.entries(R).filter(([k])=>k!=="raw"))};}return {groups:out.groups,comp:out.comp,result:out2};