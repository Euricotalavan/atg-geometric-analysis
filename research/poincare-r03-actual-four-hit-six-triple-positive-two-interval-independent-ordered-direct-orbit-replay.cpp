// Independent R657 positive-two-interval replay.
// First-ORDERED local naming, choose-position generating words, fixed target order,
// exact cap-domain relation, direct scan of partial successor orbits (no path merging).
#include <bits/stdc++.h>
using namespace std;
const int N=88,T=6,Q=18,V=26,E=44;
int pop(unsigned n){return __builtin_popcount(n);}
int sg(int a,int b){assert(a!=b);return (a+1)%3==b?1:-1;}
struct Counts{uint64_t gen=0,words=0,modes=0,local=0,full=0,primitive=0,sphere=0,connected=0,tryN[7]={},passN[7]={};};
struct Word{string P,E;int A=-1,j=0;array<int,6>a,m;};
vector<int> positions(unsigned m){vector<int>x;for(;m;m&=m-1)x.push_back(__builtin_ctz(m));return x;}
vector<string> tripleNames(){
 vector<string> R;
 for(unsigned a=0;a<512;a++)if(pop(a)==3&&(a&1)){
  unsigned left=511^a;int first=__builtin_ctz(left);
  for(unsigned b=left;b;b=(b-1)&left)if(pop(b)==3&&(b>>first&1)){
   string s(9,'2');for(int i:positions(a))s[i]='0';for(int i:positions(b))s[i]='1';R.push_back(s);
  }
 }assert(R.size()==280);return R;
}
vector<string> aNames(int j){
 int n=9-2*j;unsigned all=(1<<n)-1;vector<string> R;
 for(unsigned single=0;single<=all;single++)if(pop(single)==j){string s(n,'2');int i=0;for(int k:positions(single))s[k]=char('0'+i++);
  unsigned left=all^single;
  if(j==1){int first=__builtin_ctz(left);for(unsigned b=left;b;b=(b-1)&left)if(pop(b)==3&&(b>>first&1)){string t=s;for(int k:positions(b))t[k]='1';R.push_back(t);}}
  else if(j==2){for(int k:positions(left))s[k]='2';R.push_back(s);}
  else R.push_back(s);
 }assert(R.size()==(j==1?70:j==2?10:1));return R;
}
vector<string> mNames(vector<int> names){
 int n=2*names.size();vector<string> R;string s(n,'?');
 function<void(int,unsigned)> f=[&](int i,unsigned avail){if(i==(int)names.size()){assert(!avail);R.push_back(s);return;}for(unsigned a=avail;a;a&=a-1){int x=__builtin_ctz(a);for(unsigned b=a&(a-1);b;b&=b-1){int y=__builtin_ctz(b);s[x]=s[y]=char('0'+names[i]);f(i+1,avail^(1<<x)^(1<<y));}}};
 f(0,(1<<n)-1);return R;
}
vector<Word> wordsF(int L,int off){
 auto R=tripleNames();vector<Word> Z;Z.reserve(78400);
 for(auto&x:R)for(auto&y:R){Word w;int a=0,b=0;auto put=[&](string&s,int k,int off){for(int i=0;i<k;i++)s+=(i+off)%2?char(y[b++]+3):x[a++];};put(w.P,L,0);put(w.E,18-L,off);assert(a==9&&b==9);Z.push_back(move(w));}
 return Z;
}
vector<Word> wordsR(int j,int A){
 auto R=aNames(j);vector<int>D;for(int x=0;x<j;x++)D.push_back(x);for(int x=0;x<j;x++)D.push_back(x+3);vector<Word>Z;
 // independently loop over doubled-color choices first, then the two lists.
 for(unsigned K=0;K<(1u<<(2*j));K++)if(pop(K)==j){
  vector<int>u,v;for(int i=0;i<2*j;i++)(K>>i&1?u:v).push_back(D[i]);auto U=mNames(u),V=mNames(v);
  for(auto&x:U)for(auto&y:V){string M;for(int k=0;k<(int)x.size();k++){M+=x[k];M+=y[k];}
   for(auto&h:R)for(auto&k:R){string a;for(int t=0;t<(int)h.size();t++){a+=h[t];a+=char(k[t]+3);}Word w;w.P=A?M:a;w.E=A?a:M;w.A=A;w.j=j;w.a.fill(-1);w.m.fill(-1);for(int t=0;t<(int)a.size();t++)w.a[a[t]-'0']=t&1;for(int t=0;t<(int)M.size();t++)w.m[M[t]-'0']=t&1;Z.push_back(move(w));}
  }
 }assert(Z.size()==(j==1?9800:j==2?21600:162000));return Z;
}
struct Chart{
 Word W;int p,L;int at[N],vert[N],weight[N],rim[N],outer[N],J[N],targetbit[N],base[N],in[Q][2],out[Q][2],end[8],segment[E];
 vector<int> rail[T],arrive[T],to[T][T];int degree[T][T]={};
 struct Loc{int8_t f[N],v[N],bp,be,shared,c1,c2;};Loc S[T][16];
 uint16_t trans[N][N]={},compat[T][T][16];int cur[T],F[N],order[T];
 struct Cap{int mask,a,b;array<uint16_t,16> relation{};};vector<Cap>C;
 int maxFeasible[64]={};vector<int>starts[64];
 Chart(Word w,int pp):W(move(w)),p(pp),L(W.P.size()){
  fill(at,at+N,-3);fill(vert,vert+N,-1);fill(base,base+N,-1);fill(end,end+8,-1);fill(rim,rim+N,0);fill(outer,outer+N,0);fill(J,J+N,0);fill(targetbit,targetbit+N,0);
  string word=W.P+W.E;
  auto mark=[&](int d,int v){at[d]=-1;vert[d]=v;weight[d]=J[d]=(v>=22);end[v-18]=d;};
  auto visit=[&](int q,int r,int i,int o){in[q][r]=i;out[q][r]=o;at[i]=at[o]=word[q]-'0';weight[i]=weight[o]=1;targetbit[i]=targetbit[o]=1<<at[i];};
  for(int q=0;q<18;q++)rail[word[q]-'0'].push_back(q);
  vector<int>rem;for(int j=1;j<4;j++)if(j!=p)rem.push_back(j);
  for(int r=0;r<2;r++){
   int off=r*(L+1);
   mark(2*off,r?22:18);mark(2*(off+L)+1,r?22+p:18+p);
   for(int j=0;j<=L;j++)segment[off+j]=j;
   for(int q=0;q<L;q++)visit(q,r,2*(off+q)+1,2*(off+q+1));
   int k=2*(L+1)+r*(19-L);
   mark(2*k,r?22+rem[0]:18+rem[0]);mark(2*(k+18-L)+1,r?18+rem[1]:22+rem[1]);
   for(int j=0;j<=18-L;j++)segment[k+j]=L+1+j;
   for(int q=L;q<18;q++){int j=q-L;visit(q,r,2*(k+j)+1,2*(k+j+1));}
  }
  assert(2*(L+1)+2*(19-L)==40);
  for(int j=0;j<4;j++){int d=80+2*j;at[d]=at[d+1]=-1;vert[d]=18+j;vert[d+1]=18+(j+1)%4;weight[d]=weight[d+1]=0;outer[d]=1;rim[d+1]=1<<j;segment[40+j]=-1;}
  for(int j=0;j<4;j++){int f=80+2*j,b=80+2*((j+3)%4)+1,e=end[j],q=end[j+4];assert(e>=0&&q>=0);base[f^1]=e;base[e^1]=b;base[b^1]=f;base[q^1]=q;}
  for(int d=0;d<N;d++){assert(at[d]>=-1);if(at[d^1]>=0)arrive[at[d^1]].push_back(d);if(at[d]>=0&&at[d^1]>=0){int a=at[d^1],b=at[d];assert(a!=b);to[a][b].push_back(d);degree[a][b]++;}}
  for(int y=0;y<T;y++)for(int z=0;z<16;z++){
   auto&s=S[y][z];int A[3]={0,0,1},B[3]={1,2,2};if(z&1){swap(A[1],A[2]);swap(B[1],B[2]);}if(z&2)swap(A[1],B[1]);if(z&4)swap(A[2],B[2]);
   struct H{int o,i,n,k,role,q;};vector<H> x[3];int bp=0,be=0;s.shared=s.c1=s.c2=-1;
   for(int i=0;i<3;i++){int q=rail[y][i],a=A[i],b=B[i],n=3-a-b,c=q>=L,cross=sg(a,b)*(c?1:-1);(c?be:bp)+=sg(a,b);
    x[a].push_back({out[q][0],in[q][0],n,cross,2*c,q});x[b].push_back({out[q][1],in[q][1],n,cross,2*c+1,q});}
   s.bp=bp;s.be=be;
   for(int v=0;v<3;v++){assert(x[v].size()==2);auto a=x[v][0],b=x[v][1];if(a.role==0&&b.role==0){s.c1=min(a.q,b.q);s.c2=max(a.q,b.q);}
    if(W.A>=0&&a.role/2==1-W.A&&b.role/2==1-W.A){assert(s.shared<0);s.shared=a.role==b.role?a.role%2:2;}
    int d=sg(a.n,b.n)*a.k*b.k*(z&8?-1:1);array<int,4> R=d>0?array<int,4>{a.o,b.o,a.i,b.i}:array<int,4>{a.o,b.i,a.i,b.o};
    for(int j=0;j<4;j++){int k=R[j]^1,e=R[(j+1)%4];s.f[k]=e;s.v[R[j]]=3*y+v;trans[k][e]|=1<<z;}
   }
  }
  for(int a=0;a<T;a++)for(int b=0;b<T;b++)for(int x=0;x<16;x++)compat[a][b][x]=65535;
  for(int a=0;a<T;a++)for(int b=a+1;b<T;b++)if(!to[a][b].empty()){
   for(int x=0;x<16;x++){unsigned ok=65535;for(int d:to[a][b]){int e=S[a][x].f[d];if(at[e^1]==b){unsigned mask=trans[e][d];if(mask){assert((d>>1)!=(e>>1)&&segment[d>>1]!=segment[e>>1]);ok&=~mask;}}}compat[a][b][x]=ok;}
   for(int y=0;y<16;y++){unsigned m=0;for(int x=0;x<16;x++)if(compat[a][b][x]>>y&1)m|=1<<x;compat[b][a][y]=m;}
  }
  for(int j=0;j<4;j++){
   int d=81+2*j,u=base[d],v=end[(j+1)%4]^1,a=at[u^1],b=at[v];assert(base[v]==d);
   if(a==b)continue;Cap C0;C0.mask=1<<j;C0.a=a;C0.b=b;bool any=false;
   for(int x=0;x<16;x++){int q=S[a][x].f[u];if(at[q^1]==b)C0.relation[x]=trans[q][v];any|=(C0.relation[x]!=0);}if(any)C.push_back(C0);
  }
  for(int j=0;j<2;j++){
   int d=81+2*j,e=81+2*(j+2),u=base[d],v=base[e],r=end[(j+3)%4]^1,s=end[(j+1)%4]^1,a=at[u^1],b=at[v^1];assert(base[r]==e&&base[s]==d);
   if(a==b||at[r]!=a||at[s]!=b)continue;unsigned A=trans[u][r],B=trans[v][s];if(A&&B){Cap c;c.mask=(1<<j)|(1<<(j+2));c.a=a;c.b=b;for(int x=0;x<16;x++)if(A>>x&1)c.relation[x]=B;C.push_back(c);}
  }
  for(int mask=0;mask<(1<<(int)C.size());mask++){
   for(int sub=mask;;sub=(sub-1)&mask){int used=0,n=0;bool ok=true;for(int j=0;j<(int)C.size();j++)if(sub>>j&1){if(used&C[j].mask)ok=false;used|=C[j].mask;n++;}if(ok)maxFeasible[mask]=max(maxFeasible[mask],n);if(!sub)break;}
  }
  for(int m=0;m<64;m++)for(int d=0;d<N;d++)if(at[d]>=0&&!(m>>at[d]&1))starts[m].push_back(d);
 }
 int cap(const unsigned*dom)const{
  int m=0;for(int j=0;j<(int)C.size();j++){auto&c=C[j];for(unsigned x=dom[c.a];x;x&=x-1)if(c.relation[__builtin_ctz(x)]&dom[c.b]){m|=1<<j;break;}}return maxFeasible[m];
 }
 // Independent direct partial walk: predecessors are known exactly at the
 // endpoint origins and assigned target origins, regardless of local state.
 bool bounds(int mask,int U,int&face,int&caps,int&ex)const{
  bool seen[N]={};face=caps=ex=0;
  for(int d:starts[mask]){int w=0,j=d;do{assert(!seen[j]);seen[j]=true;w+=weight[j];if(ex+max(w-4,0)>2*U)return false;j=F[j];}while(j>=0);ex+=max(w-4,0);}
  for(int d=0;d<N;d++)if(!seen[d]){int j=d,w=0,l=0,r=0,y=0,b=0,o=0;do{assert(j>=0&&!seen[j]);seen[j]=true;w+=weight[j];l++;r|=rim[j];y|=targetbit[j];b|=J[j];o|=outer[j];j=F[j];}while(j!=d);
   ex+=max(w-4,0);if(ex>2*U||++face>20)return false;if(o){if(w||l!=4||r||b)return false;continue;}if(w<2||w%2)return false;
   if(w==2){if(b||pop(y)!=2||!((pop(r)==1&&l==4)||((r==5||r==10)&&l==6)))return false;if(++caps>U)return false;}
  }return true;
 }
 bool gauss()const{for(int a=0;a<T;a++){auto&A=S[a][cur[a]];if(A.c1<0)continue;int n=0;for(int b=0;b<T;b++)if(b!=a){auto&B=S[b][cur[b]];if(B.c1>=0)n+=((A.c1<B.c1&&B.c1<A.c2)!=(A.c1<B.c2&&B.c2<A.c2));}if(n%2)return false;}return true;}
 void finish(Counts&c,int mode,int face,int caps,int ex){
  c.full++;int g=0;for(int a=0;a<T;a++)for(int b=a+1;b<T;b++){auto&A=S[a][cur[a]];auto&B=S[b][cur[b]];g=gcd(g,abs(A.bp*B.be-A.be*B.bp));}if((W.A<0?g!=1:g!=0)||!gauss())return;c.primitive++;
  if(face!=20||ex!=2*caps)return;c.sphere++;int uf[V];iota(uf,uf+V,0);auto find=[&](int x){while(x!=uf[x])x=uf[x];return x;};auto v=[&](int d){return at[d]<0?vert[d]:(int)S[at[d]][cur[at[d]]].v[d];};
  for(int e=0;e<E;e++)uf[find(v(2*e))]=find(v(2*e+1));for(int i=1;i<V;i++)if(find(i)!=find(0))return;c.connected++;cout<<"SURVIVE "<<p<<" "<<W.P<<" "<<W.E<<" "<<mode<<" ";for(int i:cur)cout<<i<<",";cout<<" caps "<<caps<<"\n";
 }
 void search(int dep,int mask,const unsigned*dom,Counts&n,int mode){
  int y=order[dep];for(unsigned z=dom[y];z;z&=z-1){int x=__builtin_ctz(z);n.local++;n.tryN[dep+1]++;unsigned nd[T];copy(dom,dom+T,nd);nd[y]=1<<x;cur[y]=x;bool ok=true;for(int i=dep+1;i<T;i++){int a=order[i];nd[a]&=compat[y][a][x];if(!nd[a])ok=false;}
   if(ok){for(int d:arrive[y])F[d]=S[y][x].f[d];int U=cap(nd),f,c,e;if(bounds(mask|(1<<y),U,f,c,e)){n.passN[dep+1]++;if(dep+1==T)finish(n,mode,f,c,e);else search(dep+1,mask|(1<<y),nd,n,mode);}for(int d:arrive[y])F[d]=-1;}cur[y]=-1;
  }
 }
 void run(Counts&n,int mode){
  unsigned dom[T];fill(dom,dom+T,65535);
  if(W.A>=0){int off=-1;bool aligned=true;for(int y=0;y<T;y++)if(W.m[y]>=0){int t=W.a[y]^W.m[y];if(off<0)off=t;else if(off!=t)aligned=false;}if(mode<3&&!aligned)return;if((mode==1||mode==2)&&W.j!=3)return;
   for(int y=0;y<T;y++){dom[y]=0;for(int z=0;z<16;z++){auto&s=S[y][z];int A=W.A?s.be:s.bp,M=W.A?s.bp:s.be;bool ok=mode==0?M==0:mode==1?M==2*A:mode==2?M==-2*A:M==0&&(W.m[y]<0||s.shared==(1^(mode-3)^W.a[y]^W.m[y]));if(ok)dom[y]|=1<<z;}if(!dom[y])return;}
  }
  int mask=0;for(int k=0;k<T;k++){int best=-1,s=-999999;for(int y=0;y<T;y++)if(!(mask>>y&1)){int n=0,all=0;for(int z=0;z<T;z++){all+=degree[y][z];if(mask>>z&1)n+=degree[y][z];}int score=-10000*pop(dom[y])+100*n+all;if(score>s){s=score;best=y;}}order[k]=best;mask|=1<<best;}
  copy(base,base+N,F);fill(cur,cur+T,-1);n.modes++;search(0,0,dom,n,mode);
 }
};
int main(int argc,char**argv){
 assert(argc>=5);char type=argv[1][0];int a=atoi(argv[2]),b=atoi(argv[3]),p=atoi(argv[4]),hi=argc>5?atoi(argv[5]):999999,lo=argc>6?atoi(argv[6]):0;vector<Word> W;
 if(type=='F'){assert((a&1)==(p==2)&&(!(a&1)||b==1));W=wordsF(a,b);}else{assert(type=='R'&&(p==1||p==3));W=wordsR(a,b);}
 hi=min(hi,(int)W.size());Counts n;auto start=chrono::steady_clock::now();
 for(int i=lo;i<hi;i++){n.gen++;auto&w=W[i];if(type=='F'){int P[T]={},E[T]={};for(char x:w.P)P[x-'0']++;for(char x:w.E)E[x-'0']++;bool odd=false,even=false,mix=false;for(int y=0;y<T;y++){odd|=P[y]&1;even|=!(P[y]&1);mix|=P[y]&&E[y];}if(!odd||!even||!mix)continue;}n.words++;Chart c(w,p);if(type=='F')c.run(n,0);else for(int m=0;m<5;m++)c.run(n,m);}
 cout<<"TOTAL "<<type<<" "<<a<<" "<<b<<" "<<p<<" "<<lo<<" "<<hi<<" gen "<<n.gen<<" words "<<n.words<<" modes "<<n.modes<<" local "<<n.local<<" full "<<n.full<<" primitive "<<n.primitive<<" sphere "<<n.sphere<<" connected "<<n.connected<<" partial ";for(int i=1;i<=6;i++)cout<<n.passN[i]<<"/"<<n.tryN[i]<<",";cout<<"\n";cout.flush();cerr<<"seconds "<<chrono::duration<double>(chrono::steady_clock::now()-start).count()<<"\n";
}
