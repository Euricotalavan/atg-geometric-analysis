// R668 actual P24 overinclusive occurrence-level quadrilateral packing filter.
#include <bits/stdc++.h>
using namespace std;using U=uint64_t;using M=uint32_t;using B128=__uint128_t;
constexpr int N=24,L=12,C=96,R=48,T=8,NEED=20,DEF=8;
struct Word{array<int,L>w;array<unsigned,4>p;unsigned trans;};
int pc(unsigned x){return __builtin_popcount(x);}
int first(unsigned x){return __builtin_ctz(x);}
int first128(B128 x){U a=(U)x;return a?__builtin_ctzll(a):64+__builtin_ctzll((U)(x>>64));}
int bin(int a,int b){if(a>b)swap(a,b);return a*4-a*(a-1)/2+b-a;}
Word makeW(array<int,L>w){Word z{};z.w=w;for(int i=0;i<L;i++)z.p[w[i]]|=1u<<i;for(int i=0;i+1<L;i++)z.trans^=1u<<bin(w[i],w[i+1]);return z;}
vector<Word> words(){vector<Word>W;array<int,L>a;function<void(int,unsigned)>rec=[&](int y,unsigned left){if(y==4){assert(!left);W.push_back(makeW(a));return;}int x=first(left);a[x]=y;unsigned rest=left^(1u<<x);for(unsigned p=rest;p;p&=p-1){int i=first(p);for(unsigned q=p&(p-1);q;q&=q-1){int j=first(q);a[i]=a[j]=y;rec(y+1,rest^(1u<<i)^(1u<<j));}}};rec(0,(1u<<L)-1);sort(W.begin(),W.end(),[](auto&a,auto&b){return a.w<b.w;});return W;}
array<int,L> crev(array<int,L>a){reverse(a.begin(),a.end());int d[4];fill(d,d+4,-1);int k=0;for(auto&x:a){if(d[x]<0)d[x]=k++;x=d[x];}return a;}
bool bincap(const Word&a,const Word&b){
 int n[4][4];for(int i=0;i<4;i++)for(int j=0;j<4;j++)n[i][j]=pc(a.p[i]&b.p[j])+pc((a.p[i]>>1)&b.p[j]);
 unsigned x=a.trans,y=b.trans;
 for(int i=0;i<4;i++)for(int j=i;j<4;j++){
  int s=0,t=0;for(int k=0;k<4;k++){int u=n[i][k],v=n[k][i];s^=(i==j?(u>>1)&1:(u&n[j][k])&1);t^=(i==j?(v>>1)&1:(v&n[k][j])&1);}
  x^=unsigned(s)<<bin(i,j);y^=unsigned(t)<<bin(i,j);
 }
 return pc(x)<=4&&pc(y)<=4;
}
struct Quad{array<int,4>x;U lo,hi;};
struct QSet{
 array<int,N>w;
 int id[R][R],rev[R],ca[C][2],label[R];
 vector<array<int,4>>Q;
 vector<int> contain[C],adj[C];
 QSet(const Word&a,const Word&b){
   for(int i=0;i<L;i++){w[2*i]=a.w[i];w[2*i+1]=b.w[i]+4;}
   fill(&id[0][0],&id[0][0]+R*R,-1);
   for(int i=0;i<N;i++)for(int d=0;d<2;d++){int q=i+(d?1:-1);label[2*i+d]=w[i];rev[2*i+d]=(q<0||q>=N)?-1:2*q+(1-d);}
   vector<int>v[T];for(int i=0;i<N;i++)v[w[i]].push_back(i);
   for(int y=0;y<T;y++){assert(v[y].size()==3);int k=0;for(int i=0;i<3;i++)for(int j=i+1;j<3;j++)for(int a=0;a<2;a++)for(int b=0;b<2;b++){int x=2*v[y][i]+a,z=2*v[y][j]+b,c=12*y+k++;id[x][z]=id[z][x]=c;ca[c][0]=x;ca[c][1]=z;}assert(k==12);}
 }
 void add(int a,int b,int c,int d){array<int,4>v={a,b,c,d};sort(v.begin(),v.end());if(adjacent_find(v.begin(),v.end())!=v.end())return;Q.push_back(v);}
 void quads(){
 // Independent opposite-corner pairing at common neighbor labels.
 vector<int> bins[10];
 for(int c=0;c<48;c++){int x=rev[ca[c][0]],y=rev[ca[c][1]];if(x<0||y<0)continue;bins[bin(label[x]-4,label[y]-4)].push_back(c);}
 for(auto&v:bins)for(int i=0;i<(int)v.size();i++)for(int j=i+1;j<(int)v.size();j++){
  int c=v[i],d=v[j],a=rev[ca[c][0]],b=rev[ca[c][1]];
  for(int k=0;k<2;k++){int x=rev[ca[d][k]],y=rev[ca[d][1-k]],e=id[a][x],f=id[b][y];if(e>=0&&f>=0&&e!=f)add(c,d,e,f);}
 }
 }
 void build(){
  quads();sort(Q.begin(),Q.end());Q.erase(unique(Q.begin(),Q.end()),Q.end());
  vector<array<int,2>> opp;
  for(int i=0;i<(int)Q.size();i++){
   auto q=Q[i];assert(q[1]<48&&q[2]>=48);for(int x:q)contain[x].push_back(i);
   for(auto p:{array<int,2>{q[0],q[1]},array<int,2>{q[2],q[3]}}){adj[p[0]].push_back(p[1]);adj[p[1]].push_back(p[0]);}
  }
  for(int i=0;i<C;i++){sort(adj[i].begin(),adj[i].end());adj[i].erase(unique(adj[i].begin(),adj[i].end()),adj[i].end());}
 }
 bool support(){int d[2]={};for(int c=0;c<C;c++)if(contain[c].empty())d[c/48]++;return d[0]<=DEF&&d[1]<=DEF;}
 bool components(vector<vector<int>>&Z){bool seen[C]={};int d[2]={};for(int i=0;i<C;i++)if(!seen[i]){vector<int>q{ i };seen[i]=true;for(int j=0;j<(int)q.size();j++)for(int k:adj[q[j]])if(!seen[k]){seen[k]=true;q.push_back(k);}assert(q.size()<=18);d[i/48]+=q.size()%2;Z.push_back(move(q));}return d[0]<=DEF&&d[1]<=DEF;}
 bool matching(const vector<vector<int>>&Z){
  int d[2]={};
  for(auto &q:Z){int n=q.size();if(n==1){d[q[0]/48]++;}else{
    unsigned g[18]={};for(int i=0;i<n;i++)for(int j=0;j<n;j++)if(binary_search(adj[q[i]].begin(),adj[q[i]].end(),q[j]))g[i]|=1u<<j;
    map<unsigned,int>memo{{0,0}};function<int(unsigned)>match=[&](unsigned s){auto it=memo.find(s);if(it!=memo.end())return it->second;int a=-1,md=INT_MAX;for(unsigned x=s;x;x&=x-1){int z=first(x),d=pc(g[z]&s);if(d<md){md=d;a=z;}}unsigned r=s^(1u<<a);int k=0;for(unsigned v=g[a]&r;v;v&=v-1){int b=first(v);k=max(k,1+match(r^(1u<<b)));if(2*k==pc(s))return memo[s]=k;}k=max(k,match(r));return memo[s]=k;};
    d[q[0]/48]+=n-2*match((1u<<n)-1);
  }if(d[0]>DEF||d[1]>DEF)return false;}
  return true;
 }
 bool packing(U&steps){
  array<bool,C>available;available.fill(true);
  function<bool(int,int,int)>go=[&](int d0,int d1,int n){steps++;if(d0>DEF||d1>DEF)return false;if(n==NEED)return true;int a=-1,best=INT_MAX;vector<int>cand;
   for(int v=C-1;v>=0;v--)if(available[v]){vector<int>r;for(int j:contain[v]){bool ok=true;for(int k:Q[j])ok&=available[k];if(ok)r.push_back(j);}if((int)r.size()<best){a=v;best=r.size();cand=move(r);if(!best)break;}}
   if(a<0)return false;available[a]=false;
   if(go(d0+(a<48),d1+(a>=48),n))return true;
   available[a]=true;for(int j:cand){for(int k:Q[j])available[k]=false;if(go(d0,d1,n+1))return true;for(int k:Q[j])available[k]=true;}
   return false;
  };return go(0,0,0);
 }
};

constexpr int DPH=112,VPH=32,EPH=56;
const int pa[3]={0,0,1},pb[3]={1,2,2};
int sg(int a,int b){assert(a!=b);return(a+1)%3==b?1:-1;}
struct Physical{
 int p,base[DPH],fixedV[DPH],weight[DPH],which[DPH],role[DPH],ray[DPH],in[N][2],out[N][2],end[8],bo[4],bi[4],cnt=0;
 vector<int>dd[T],vis[T];
 struct State{int8_t f[DPH],v[DPH];};
 State st[T][16];uint16_t cm[C][2][2][2]={};
 Physical(const QSet&q,int p):p(p){
  fill(base,base+DPH,-1);fill(fixedV,fixedV+DPH,-1);fill(which,which+DPH,-1);fill(ray,ray+DPH,-1);fill(role,role+DPH,-1);
  auto edge=[&](){int d=2*cnt++;return d;};auto fix=[&](int d,int x){fixedV[d]=24+x;weight[d]=x>=4;end[x]=d;};auto ordinary=[&](int d,int j,int e,int r){which[d]=q.w[j];ray[d]=2*j+e;role[d]=r;weight[d]=1;dd[which[d]].push_back(d);};
  for(int j=0;j<N;j++)vis[q.w[j]].push_back(j);
  for(int r=0;r<2;r++)for(int j=0;j<=N;j++){int d=edge();if(j==0)fix(d,r?4:0);else{out[j-1][r]=d;ordinary(d,j-1,1,r);}if(j==N)fix(d+1,r?4+p:p);else{in[j][r]=d+1;ordinary(d+1,j,0,r);}}
  vector<int>rem;for(int i=1;i<4;i++)if(i!=p)rem.push_back(i);for(int r=0;r<2;r++){int d=edge();fix(d,r?4+rem[0]:rem[0]);fix(d+1,r?rem[1]:4+rem[1]);}
  for(int i=0;i<4;i++){int d=edge();weight[d]=weight[d+1]=0;fixedV[d]=24+i;fixedV[d+1]=24+(i+1)%4;bo[i]=d;bi[(i+1)%4]=d+1;}
  assert(cnt==EPH);for(int i=0;i<4;i++){base[bo[i]^1]=end[i];base[end[i]^1]=bi[i];base[bi[i]^1]=bo[i];base[end[i+4]^1]=end[i+4];}
  for(int y=0;y<T;y++)for(int m=0;m<8;m++){
   struct Ray{int o,i,n,s;};vector<Ray>V[3];
   for(int j=0;j<3;j++){int t=vis[y][j];int a=j==0?0:j==1?(m&1?1:0):(m&1?0:1),b=j==0?1:2;if(j>0&&(m>>j&1))swap(a,b);
    int n=3-a-b,s=-sg(a,b);V[a].push_back({out[t][0],in[t][0],n,s});V[b].push_back({out[t][1],in[t][1],n,s});}
   for(int det=0;det<2;det++){int k=m+8*det;for(int v=0;v<3;v++){
    assert(V[v].size()==2);auto a=V[v][0],b=V[v][1];int sign=sg(a.n,b.n)*a.s*b.s*(det?-1:1),rr[4]={a.o,b.o,a.i,b.i};if(sign<0)swap(rr[1],rr[3]);
    for(int j=0;j<4;j++){int d=rr[j],e=rr[(j+1)%4];st[y][k].v[d]=3*y+v;st[y][k].f[d^1]=e;int c=q.id[ray[d]][ray[e]];assert(c>=0&&c/12==y);int dir=(ray[d]!=q.ca[c][0]);cm[c][dir][role[d]][role[e]]|=uint16_t(1u<<k);}
   }}
  }
  for(int c=0;c<C;c++)for(int k=0;k<16;k++){int z=0;for(int i=0;i<2;i++)for(int r=0;r<2;r++)for(int s=0;s<2;s++)z+=(cm[c][i][r][s]>>k)&1;assert(z==1);}
 }
 bool test(const array<int,T>&s)const{
  int F[DPH];copy(base,base+DPH,F);for(int y=0;y<T;y++)for(int d:dd[y])F[d^1]=st[y][s[y]].f[d^1];
  int par[DPH];iota(par,par+DPH,0);int pred[DPH]={};auto find=[&](int x){while(par[x]!=x)x=par[x];return x;};for(int d=0;d<DPH;d++){assert(F[d]>=0&&++pred[F[d]]==1);par[find(d)]=find(F[d]);}
  int W[DPH]={},K[DPH]={};bool rim[DPH]={},ex[DPH]={};for(int d=0;d<DPH;d++){int a=find(d);W[a]+=weight[d];K[a]++;rim[a]|=d==(bo[p==1?0:3]^1);ex[a]|=d==bo[0];}
  int n2=0,n6=0,faces=0;for(int a=0;a<DPH;a++)if(K[a]){faces++;int w=W[a];if(ex[a]){if(w||K[a]!=4)return false;continue;}if(w!=2&&w!=4&&w!=6)return false;if(w==2&&(++n2>1||!rim[a]||K[a]!=4))return false;if(w==6&&++n6>1)return false;}return faces==26;
 }
};
struct Template{array<int,4>q;array<uint16_t,T>d;bool operator<(const Template&x)const{return tie(q,d)<tie(x.q,x.d);}bool operator==(const Template&x)const{return q==x.q&&d==x.d;}};
struct Build{
 const QSet&q;const Physical&H;vector<Template>M;vector<int>contain[C];U dirs=0;
 Build(const QSet&q,const Physical&H):q(q),H(H){}
 void cycle(array<int,4>x){
  int c[4],dir[4];for(int i=0;i<4;i++){int a=q.rev[x[i]],b=x[(i+1)%4];c[i]=q.id[a][b];assert(c[i]>=0);dir[i]=(a!=q.ca[c[i]][0]);}array<int,4>co={c[0],c[1],c[2],c[3]};sort(co.begin(),co.end());if(adjacent_find(co.begin(),co.end())!=co.end())return;dirs++;
  for(int m=0;m<16;m++){
   bool pass=true;for(int i=0;i<4;i++)for(int j=i+1;j<4;j++)if(x[i]==x[j]&&(m>>i&1)==(m>>j&1))pass=false;if(!pass)continue;
   Template t;t.q=co;t.d.fill(65535);for(int i=0;i<4;i++){int y=c[i]/12;t.d[y]&=H.cm[c[i]][dir[i]][m>>i&1][m>>((i+1)%4)&1];if(!t.d[y]){pass=false;break;}}if(pass)M.push_back(t);
  }
 }
 void generate(){
  vector<int>bins[10];for(int c=0;c<48;c++){int x=q.rev[q.ca[c][0]],y=q.rev[q.ca[c][1]];if(x<0||y<0)continue;bins[bin(q.label[x]-4,q.label[y]-4)].push_back(c);}
  for(auto&v:bins)for(int i=0;i<(int)v.size();i++)for(int j=i+1;j<(int)v.size();j++){
   int c=v[i],d=v[j],a=q.rev[q.ca[c][0]],b=q.rev[q.ca[c][1]];
   for(int k=0;k<2;k++){int x=q.rev[q.ca[d][k]],y=q.rev[q.ca[d][1-k]],e=q.id[a][x],f=q.id[b][y];if(e<0||f<0||e==f)continue;
    array<int,4>r={q.ca[c][0],x,q.ca[d][1-k],b};cycle(r);array<int,4>s={q.rev[r[3]],q.rev[r[2]],q.rev[r[1]],q.rev[r[0]]};cycle(s);
   }
  }
  sort(M.begin(),M.end());M.erase(unique(M.begin(),M.end()),M.end());for(int j=0;j<(int)M.size();j++)for(int c:M[j].q)contain[c].push_back(j);
 }
};
struct Stats{U nodes=0,leaves=0,unique=0,p1=0,p3=0,templates=0,dirs=0,domainFail=0;};
struct Solve{
 QSet&q;const Physical&H1,&H3;const Build&B;Stats&n;unordered_set<uint32_t>seen;
 vector<B128> qm;vector<array<int,T>> ay;
 Solve(QSet&q,const Physical&H1,const Physical&H3,const Build&B,Stats&n):q(q),H1(H1),H3(H3),B(B),n(n){for(auto&t:B.M){B128 m=0;for(int x:t.q)m|=B128(1)<<x;qm.push_back(m);}}
 bool compatible(const array<uint16_t,T>&d,int j){for(int y=0;y<T;y++)if(!(d[y]&B.M[j].d[y]))return false;return true;}
 void leaf(const array<uint16_t,T>&d){
  n.leaves++;array<int,T>s;function<void(int,uint32_t)>go=[&](int y,uint32_t z){if(y==T){if(!seen.insert(z).second)return;n.unique++;
    cout<<"LEAF ";for(int x:s)cout<<x<<",";cout<<" p1 V ";for(int d=0;d<DPH;d++)cout<<(H1.which[d]<0?H1.fixedV[d]:H1.st[H1.which[d]][s[H1.which[d]]].v[d])<<",";cout<<" p3 V ";for(int d=0;d<DPH;d++)cout<<(H3.which[d]<0?H3.fixedV[d]:H3.st[H3.which[d]][s[H3.which[d]]].v[d])<<",";cout<<" p1 F ";for(int d=0;d<DPH;d++)cout<<(H1.which[d^1]<0?H1.base[d]:H1.st[H1.which[d^1]][s[H1.which[d^1]]].f[d])<<",";cout<<" p3 F ";for(int d=0;d<DPH;d++)cout<<(H3.which[d^1]<0?H3.base[d]:H3.st[H3.which[d^1]][s[H3.which[d^1]]].f[d])<<",";cout<<"\n";bool a=H1.test(s),b=H3.test(s);if(a)n.p1++;if(b)n.p3++;
    if(a||b){cout<<"SURVIVE ";for(int x:q.w)cout<<x;cout<<" p "<<a<<","<<b<<" states ";for(int x:s)cout<<x<<",";cout<<"\n";}return;}
    for(unsigned m=d[y];m;m&=m-1){int x=first(m);s[y]=x;go(y+1,z|(uint32_t(x)<<(4*y)));}};go(0,0);
 }
 void run(){
  array<uint16_t,T>dom;dom.fill(65535);
  array<bool,C>avail;avail.fill(true);set<tuple<U,U,array<uint16_t,T>,int,int>>memo;
  function<void(array<uint16_t,T>,int,int,int)>go=[&](array<uint16_t,T>d,int d0,int d1,int depth){
   n.nodes++;if(d0>DEF||d1>DEF)return;if(depth==NEED){leaf(d);return;}
   U lo=0,hi=0;for(int c=0;c<C;c++)if(avail[c]){if(c<64)lo|=1ull<<c;else hi|=1ull<<(c-64);}if(!memo.emplace(lo,hi,d,d0,d1).second)return;
   int a=-1,k=INT_MAX,bad[2]={};vector<int>best;for(int c=C-1;c>=0;c--)if(avail[c]){vector<int>cand;for(int j:B.contain[c]){bool ok=compatible(d,j);for(int x:B.M[j].q)ok&=avail[x];if(ok)cand.push_back(j);}if(cand.empty())bad[c/48]++;if((int)cand.size()<k){a=c;k=cand.size();best=move(cand);}}
   if(d0+bad[0]>DEF||d1+bad[1]>DEF){n.domainFail++;return;}if(a<0)return;
   avail[a]=false;go(d,d0+(a<48),d1+(a>=48),depth);avail[a]=true;
   for(int j:best){auto m=d;for(int y=0;y<T;y++)m[y]&=B.M[j].d[y];for(int x:B.M[j].q)avail[x]=false;go(m,d0,d1,depth+1);for(int x:B.M[j].q)avail[x]=true;}
  };go(dom,0,0,0);
 }
};
array<int,N> revWord(array<int,N>w){reverse(w.begin(),w.end());int name[8];fill(name,name+8,-1);int k[2]={0,4};for(int j=0;j<N;j++){int a=w[j];if(name[a]<0)name[a]=k[j%2]++;w[j]=name[a];}return w;}
void process(const array<int,N>&w,Stats&n){
 array<int,L>a,b;for(int i=0;i<L;i++){a[i]=w[2*i];b[i]=w[2*i+1]-4;}QSet q(makeW(a),makeW(b));Physical H1(q,1),H3(q,3);assert(memcmp(H1.cm,H3.cm,sizeof(H1.cm))==0);
 Build B(q,H1);B.generate();n.templates+=B.M.size();n.dirs+=B.dirs;Solve S(q,H1,H3,B,n);S.run();
}
int main(int argc,char**argv){
 ifstream f(argv[1]);assert(f);string line;U reps=0,mass=0;Stats total;
 while(getline(f,line))if(line.rfind("WORD ",0)==0){
  istringstream in(line);string x,w;int i,j,m,k;in>>x>>i>>j>>m>>w>>k;assert(w.size()==N&&(m==1||m==2));array<int,N>a;for(int q=0;q<N;q++)a[q]=w[q]-'0';auto b=revWord(a);assert((a==b)==(m==1));reps++;mass+=m;
  Stats n;process(a,n);if(m==2)process(b,n);
  cout<<"ROW "<<i<<" "<<j<<" "<<m<<" templates "<<n.templates<<" dirs "<<n.dirs<<" nodes "<<n.nodes<<" leaves "<<n.leaves<<" unique "<<n.unique<<" p1 "<<n.p1<<" p3 "<<n.p3<<" fail "<<n.domainFail<<"\n";
  total.nodes+=n.nodes;total.leaves+=n.leaves;total.unique+=n.unique;total.p1+=n.p1;total.p3+=n.p3;total.templates+=n.templates;total.dirs+=n.dirs;total.domainFail+=n.domainFail;
 }
 cout<<"TOTAL reps "<<reps<<" mass "<<mass<<" templates "<<total.templates<<" dirs "<<total.dirs<<" nodes "<<total.nodes<<" leaves "<<total.leaves<<" unique "<<total.unique<<" p1 "<<total.p1<<" p3 "<<total.p3<<" fail "<<total.domainFail<<"\n";
}
