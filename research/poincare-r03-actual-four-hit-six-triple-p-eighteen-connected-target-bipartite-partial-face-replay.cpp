// R656 P18 connected width-four necessary ribbon replay.
// True target monochrome bipartite, 3+3 parity subwords; free names per class.
// Use known actual E-zero weight roster (all m4, or one m2 + one m6).
#include <bits/stdc++.h>
using namespace std;
using U=uint64_t;
const int Q=18,V=26,E=44,D=88,T=6;
const int pa[3]={0,0,1},pb[3]={1,2,2};
struct Counts{long long words=0,localPairs=0,orderFull=0,gaussPass=0,sphere=0,connected=0,partial[7]={},test[7]={};};
vector<string> words;
void gen(string s,array<int,3> c,int top){if(s.size()==9){words.push_back(s);return;}for(int x=0;x<=min(2,top+1);x++)if(c[x]<3){auto a=c;a[x]++;gen(s+char('0'+x),a,max(top,x));}}
int bit(unsigned x){return __builtin_ctz(x);}
int sg(int a,int b){assert(a!=b);return (a+1)%3==b?1:-1;}
struct G{
 string w;int p;
 int which[D],baseV[D],weight[D],baseF[D],seg[E],ins[Q][2],outs[Q][2],bo[4],bi[4],end[8],en=0;
 vector<int> visits[T],dd[T],edgesAB[3][3];
 struct State{int8_t f[D],v[D];int r1=-1,r2=-1,j1=-1,j2=-1;bool cyclic=false;};
 State st[T][16];uint16_t compat[T][T][16];
 int add(int s){assert(en<E);seg[en]=s;return 2*en++;}
 G(string W,int P):w(W),p(P){
  fill(which,which+D,-2);fill(baseV,baseV+D,-1);fill(baseF,baseF+D,-1);fill(end,end+8,-1);
  auto fix=[&](int d,int v){which[d]=-1;baseV[d]=v;weight[d]=(v>=22);};
  for(int j=0;j<Q;j++)visits[w[j]-'0'].push_back(j);
  for(int r=0;r<2;r++){
   int v0=r?22:18,v1=r?22+p:18+p;
   for(int j=0;j<=Q;j++){int d=add(j);
    if(j==0){fix(d,v0);end[v0-18]=d;}else{outs[j-1][r]=d;which[d]=w[j-1]-'0';weight[d]=1;}
    if(j==Q){fix(d+1,v1);end[v1-18]=d+1;}else{ins[j][r]=d+1;which[d+1]=w[j]-'0';weight[d+1]=1;}
   }
  }
  vector<int> rem;for(int j=1;j<4;j++)if(j!=p)rem.push_back(j);
  for(int r=0;r<2;r++){int a=r?22+rem[0]:18+rem[0],b=r?18+rem[1]:22+rem[1],d=add(Q+1);fix(d,a);fix(d+1,b);end[a-18]=d;end[b-18]=d+1;}
  for(int k=0;k<4;k++){int d=add(-1);bo[k]=d;bi[(k+1)%4]=d+1;fix(d,18+k);fix(d+1,18+(k+1)%4);}
  assert(en==E);
  for(int j=0;j<4;j++){baseF[bo[j]^1]=end[j];baseF[end[j]^1]=bi[j];baseF[bi[j]^1]=bo[j];baseF[end[j+4]^1]=end[j+4];}
  for(int d=0;d<D;d++){assert(which[d]>=-1);if(which[d]>=0)dd[which[d]].push_back(d);}
  for(int d=0;d<D;d++)if(which[d]>=3&&which[d^1]>=0&&which[d^1]<3)edgesAB[which[d^1]][which[d]-3].push_back(d);
  for(int y=0;y<T;y++)for(int m=0;m<8;m++){
   struct Ray{int o,i,di,sign,role,q;};vector<Ray> a[3];
   for(int j=0;j<3;j++){int q=visits[y][j],u=pa[j],v=pb[j];if(m>>j&1)swap(u,v);int di=3-u-v,sign=-sg(u,v);
    a[u].push_back({outs[q][0],ins[q][0],di,sign,0,q});a[v].push_back({outs[q][1],ins[q][1],di,sign,1,q});}
   for(int det=0;det<2;det++){
    auto &s=st[y][m+8*det];s.r1=s.r2=s.j1=s.j2=-1;s.cyclic=true;
    for(int v=0;v<3;v++){assert(a[v].size()==2);auto x=a[v][0],z=a[v][1];assert(x.di!=z.di&&x.di!=v&&z.di!=v);
     if(x.role==z.role){s.cyclic=false;int q=min(x.q,z.q),h=max(x.q,z.q);if(x.role==0){assert(s.r1<0);s.r1=q;s.r2=h;}else{assert(s.j1<0);s.j1=q;s.j2=h;}}
     int dir=sg(x.di,z.di)*x.sign*z.sign*(det?-1:1),rt[4]={x.o,z.o,x.i,z.i};if(dir<0)swap(rt[1],rt[3]);
     for(int j=0;j<4;j++){int d=rt[j];s.v[d]=3*y+v;s.f[d^1]=rt[(j+1)%4];}
    }
    assert(s.cyclic==(s.r1<0&&s.j1<0));assert((s.r1<0)==(s.j1<0));
   }
  }
  for(int a=0;a<3;a++)for(int b=3;b<6;b++)for(int x=0;x<16;x++){
   unsigned mask=0;
   for(int y=0;y<16;y++){bool bad=false;auto &A=st[a][x];auto&B=st[b][y];
    // d originates b and arrives a, e is successor at a.
    for(int d:edgesAB[a][b-3]){int e=A.f[d];assert(which[e]==a);if(which[e^1]!=b||B.f[e]!=d)continue;
     assert((d>>1)!=(e>>1)&&seg[d>>1]!=seg[e>>1]&&A.v[d^1]==A.v[e]&&B.v[e^1]==B.v[d]);bad=true;break;}
    if(!bad)mask|=1u<<y;
   }
   compat[a][b][x]=mask;
  }
  for(int b=3;b<6;b++)for(int a=0;a<3;a++)for(int y=0;y<16;y++){unsigned m=0;for(int x=0;x<16;x++)if(compat[a][b][x]>>y&1)m|=1u<<x;compat[b][a][y]=m;}
 }
 // Partial permutation: accumulate weights of every known directed chain or cycle.
 // E0 root weighted roster all 4, or one 2 and one 6; the only 2 touches true R edge between 0,p.
 bool partial(const int *F,Counts&n,int depth)const{
  n.test[depth]++;
  int pred[D];fill(pred,pred+D,-1);for(int d=0;d<D;d++)if(F[d]>=0){assert(pred[F[d]]<0);pred[F[d]]=d;}
  bool seen[D]={};int n2=0,n6=0,faces=0;
  // Open chains: each will be part of a face. All weights nonnegative.
  for(int d=0;d<D;d++)if(pred[d]<0){int j=d,m=0;while(j>=0){if(seen[j])throw 1;seen[j]=1;m+=weight[j];if(m>6)return false;j=F[j];}}
  // Closed partial cycles already determine a complete face.
  for(int d=0;d<D;d++)if(!seen[d]){
   int j=d,m=0,l=0;bool out=false,rim=false;
   do{assert(j>=0&&!seen[j]);seen[j]=1;m+=weight[j];l++;out|=j==bo[0];rim|=(j==(bo[p==1?0:3]^1));j=F[j];}while(j!=d);
   faces++;
   if(out){assert(m==0&&l==4);continue;}
   if(m!=2&&m!=4&&m!=6)return false;
   if(m==2){if(++n2>1||!rim||l!=4)return false;}
   if(m==6&&++n6>1)return false;
   if(faces>20)return false;
  }
  n.partial[depth]++;
  return true;
 }
 void run(Counts&n,bool usePartial){
  int F[D],cur[T];copy(baseF,baseF+D,F);fill(cur,cur+T,-1);unsigned allowed[T];fill(allowed,allowed+T,65535u);
  function<void(int)> rec=[&](int depth){
   if(depth==T){
    n.orderFull++;
    // A genuine P_R self-return chord interlaces an even number of the other
    // P_R chords, closing the proper arc outside the source disk.
    bool any=false;
    for(int a=0;a<T;a++){auto&A=st[a][cur[a]];if(A.r1<0)continue;any=true;int k=0;
     for(int b=0;b<T;b++)if(b!=a){auto&B=st[b][cur[b]];if(B.r1>=0)k+=((A.r1<B.r1&&B.r1<A.r2)!=(A.r1<B.r2&&B.r2<A.r2));}
     if(k%2)return;
    }
    if(!any)return; // actual even P self occurrence, also primitive B (all cyclic gives ±3)
    n.gaussPass++;
    if(!usePartial&&!partial(F,n,T))return;
    bool seen[D]={};int faces=0;for(int d=0;d<D;d++)if(!seen[d]){int j=d;do{seen[j]=1;j=F[j];}while(j!=d);faces++;}
    if(faces!=20)return;n.sphere++;
    int dv[D],uf[V];iota(uf,uf+V,0);for(int d=0;d<D;d++)dv[d]=which[d]<0?baseV[d]:st[which[d]][cur[which[d]]].v[d];
    auto find=[&](int a){while(uf[a]!=a)a=uf[a];return a;};for(int e=0;e<E;e++)uf[find(dv[2*e])]=find(dv[2*e+1]);for(int v=1;v<V;v++)if(find(v)!=find(0))return;n.connected++;
    cout<<"SURVIVE "<<p<<" "<<w<<" ";for(int s:cur)cout<<s<<",";cout<<"\n";return;
   }
   // Select an unassigned target with the smallest current allowed state count,
   // tie-break by the greatest number of already assigned adjacent targets.
   int y=-1,best=17,near=-1;
   for(int a=0;a<T;a++)if(cur[a]<0){int nopt=__builtin_popcount(allowed[a]),q=0;for(int b=0;b<T;b++)if(cur[b]>=0&&(a<3)!=(b<3))q++;
     if(nopt<best||(nopt==best&&q>near)){y=a;best=nopt;near=q;}}
   assert(y>=0);if(!best)return;
   unsigned old[T];copy(allowed,allowed+T,old);
   for(unsigned bits=allowed[y];bits;bits&=bits-1){
    int z=bit(bits);n.localPairs++;cur[y]=z;auto&s=st[y][z];for(int d:dd[y])F[d^1]=s.f[d^1];
    bool ok=true;for(int a=0;a<T;a++)if(cur[a]<0&&(a<3)!=(y<3)){allowed[a]&=compat[y][a][z];if(!allowed[a])ok=false;}
    if(ok&&(!usePartial||partial(F,n,depth+1)))rec(depth+1);
    copy(old,old+T,allowed);for(int d:dd[y])F[d^1]=-1;cur[y]=-1;
   }
  };
  rec(0);
 }
};
int main(int argc,char**argv){
 gen("",{},-1);assert(words.size()==280);int limit=argc>1?atoi(argv[1]):78400,start=argc>2?atoi(argv[2]):0,only=argc>3?atoi(argv[3]):0;bool partial=argc<=4||atoi(argv[4])!=0;
 for(int p:{1,3})if(!only||p==only){Counts n;int i=0;for(auto&a:words)for(auto&b:words){
   if(i++<start)continue;if(i>limit)break;
   string w;for(int j=0;j<9;j++){w+=a[j];w+=char(b[j]+3);}n.words++;G g(w,p);g.run(n,partial);
  }
  cout<<"TOTAL "<<p<<" "<<start<<" "<<limit<<" words "<<n.words<<" local "<<n.localPairs<<" full "<<n.orderFull<<" gauss "<<n.gaussPass<<" sphere "<<n.sphere<<" connected "<<n.connected<<" partial ";for(int i=1;i<=6;i++)cout<<n.partial[i]<<"/"<<n.test[i]<<",";cout<<"\n";cout.flush();
 }
}
