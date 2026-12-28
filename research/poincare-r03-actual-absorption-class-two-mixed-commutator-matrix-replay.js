// R665 exact algebraic control for the finite class-two quotient.
// Independent block matrices over F2 versus the bitwise tensor formula.
// r=1 exhaustive 128 states and 16,384 pairs; r=2..5 generator/detour controls.
const tensor=(u,v,r)=>{let L=0;for(let j=0;j<r;j++)if(u>>j&1)L|=v<<(3*j);return L};
const add=(a,b,r)=>[a[0]^b[0],a[1]^b[1],a[2]^b[2]^tensor(a[1],b[0],r)];
const inv=(a,r)=>[a[0],a[1],a[2]^tensor(a[1],a[0],r)];
const same=(a,b)=>a.every((x,i)=>x===b[i]);
function matrix(a,r){let d=r+4,M=Array.from({length:d},(_,i)=>Array.from({length:d},(_,j)=>+(i===j)));for(let i=0;i<r;i++){M[i][r]=(a[1]>>i)&1;for(let j=0;j<3;j++)M[i][r+1+j]=(a[2]>>(3*i+j))&1;}for(let j=0;j<3;j++)M[r][r+1+j]=(a[0]>>j)&1;return M}
function mm(A,B){let d=A.length;return Array.from({length:d},(_,i)=>Array.from({length:d},(_,j)=>A[i].reduce((s,x,k)=>s^(x&B[k][j]),0)))}
const msame=(A,B)=>A.every((a,i)=>same(a,B[i]));
const zero=[0,0,0];
let states=[];for(let v=0;v<8;v++)for(let u=0;u<2;u++)for(let l=0;l<8;l++)states.push([v,u,l]);
let pairs=0;for(const a of states){if(!same(add(a,inv(a,1),1),zero)||!same(add(inv(a,1),a,1),zero))throw Error("inverse");for(const b of states){let c=add(a,b,1);if(!msame(matrix(c,1),mm(matrix(a,1),matrix(b,1))))throw Error("matrix");let comm=add(add(add(a,b,1),inv(a,1),1),inv(b,1),1);if(comm[0]||comm[1])throw Error("class2");pairs++}}
console.log(JSON.stringify({r:1,states:states.length,pairs,inverse:"exact",matrix:"exact",class2:"exact"}));
for(let r=1;r<=5;r++){let tested=0;for(let j=0;j<r;j++)for(let v=0;v<8;v++){let t=[0,1<<j,0],z=[v,0,0];let det=add(add(t,z,r),inv(t,r),r);let expected=[v,0,v<<(3*j)];if(!same(det,expected)||!msame(matrix(det,r),mm(mm(matrix(t,r),matrix(z,r)),matrix(inv(t,r),r))))throw Error("detour");tested++}console.log(JSON.stringify({r,detours:tested,matrix:"exact",independentComponents:"exact"}))}
