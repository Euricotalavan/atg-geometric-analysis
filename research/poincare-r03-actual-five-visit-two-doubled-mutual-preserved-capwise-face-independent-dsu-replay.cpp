// R668 independent DSU P5 two doubled mutual, actual embedded P members.
// Interleave q nonradial placement and true local cap rotation, then actual full-target partition.
#include <bits/stdc++.h>
using namespace std;using U=uint64_t;using M=uint32_t;
constexpr int N=19,D=112,T=8,L=5;
int pmark=2;constexpr int QN=3;int PA,PB,MJ[2],MR[2],Ppos[3];
int pc(M m){return __builtin_popcount(m);}int sg(int a,int b){assert(a!=b);return(a+1)%3==b?1:-1;}
const int pa[3]={0,0,1},pb[3]={1,2,2};
U fact(int n){U x=1;for(int i=2;i<=n;i++)x*=i;return x;}
U choose(int n,int k){return k<0||k>n?0:fact(n)/(fact(k)*fact(n-k));}
U ways(int a,int b,int o){
 // Partition by a distinguished remaining type-00 position, otherwise type-11.
 if(a+b+o==0)return 1;if(a<0||b<0||o<0)return 0;U x=0;
 if(a){if(a>=3)x+=choose(a-1,2)*ways(a-3,b,o);if(o>=2)x+=choose(o,2)*ways(a-1,b,o-2);}
 else if(b){if(b>=3)x+=choose(b-1,2)*ways(a,b-3,o);if(o>=2)x+=choose(o,2)*ways(a,b-1,o-2);}
 return x;
}
struct Count{U qAttempt[L]={},qKeep[L]={},radial=0,sides=0,modes=0,words=0,roleWords=0,qState=0,qPass=0,wordPass=0,modePass=0,groups=0,groupStates=0,attempt[6]={},chainfail=0,pass[6]={},full=0,sphere=0;};
struct Setup{
 int in[4][N],out[4][N],ed[4][N+1],fixed[D],w[D],tip[D],rim[D],end[8],bo[4],bi[4],cnt=0;
 Setup(int p){fill(fixed,fixed+D,-1);fill(w,w+D,1);fill(tip,tip+D,0);fill(rim,rim+D,0);
  vector<int>rem;for(int i=1;i<4;i++)if(i!=p)rem.push_back(i);const int ends[4][2]={{0,p},{4,4+p},{rem[0],4+rem[1]},{4+rem[0],rem[1]}};int len[4]={L,L,N,N};
  for(int r=0;r<4;r++)for(int i=0;i<=len[r];i++){int d=2*cnt++;ed[r][i]=d;
   if(!i){int a=ends[r][0];end[a]=d;w[d]=tip[d]=(a>=4);}else out[r][i-1]=d;
   if(i==len[r]){int a=ends[r][1];end[a]=d+1;w[d+1]=tip[d+1]=(a>=4);}else in[r][i]=d+1;
  }
  for(int i=0;i<4;i++){int d=2*cnt++;w[d]=w[d+1]=0;rim[d+1]=1;bo[i]=d;bi[(i+1)%4]=d+1;}
  assert(2*cnt==D);for(int i=0;i<4;i++){fixed[bo[i]^1]=end[i];fixed[end[i]^1]=bi[i];fixed[bi[i]^1]=bo[i];fixed[end[i+4]^1]=end[i+4];}
 }
};
Setup g(2);
struct LState{uint8_t d[12],e[12],n=0,mask,det,jr=255,jk=255;};
struct Path{
 uint8_t parent[D],w[D],len[D],rim[D],tip[D];
 int ex[2]={},H[2]={},H2[2]={},faces=0;
};
struct Group{M m;array<int,3> q;vector<LState> st;};
struct Mode{
 int q[QN][2],rad[QN],rr[QN],nrpos[QN],rs[N],qidx[N],side[N+1][2],at[N][2],share[QN],J,Pside[L+1],k;
 int cap[D];M unknown=0,evOdd=0,evEven=0;
 Path init;vector<LState> qlocal[L];
 vector<Group> groups;vector<int> contain[N];int choice[8]={},maskChoice[8]={};M gchoice[5]={};
 Mode(const array<int,QN>&rad_,int roles){
  fill(rs,rs+N,-1);fill(qidx,qidx+N,-1);fill(share,share+QN,-1);
  k=QN-pc(roles);J=k%2;unknown=(M(1)<<N)-1;
  for(int y=0;y<QN;y++){rr[y]=roles>>y&1;rad[y]=rad_[y];nrpos[y]=-1;rs[rad[y]]=y;unknown^=M(1)<<rad[y];}
  int s[2]={0,J};for(int i=0;i<N;i++){side[i][0]=s[0];side[i][1]=s[1];int y=rs[i];if(y>=0){share[y]=s[1-rr[y]];s[rr[y]]^=1;}else{at[i][0]=s[0];at[i][1]=s[1];}}
  side[N][0]=s[0];side[N][1]=s[1];assert(s[0]==J&&s[1]==1);
  for(int y=0;y<2;y++){q[y][0]=rad[y];q[y][1]=-1;}
  for(int i=0;i<=L;i++)Pside[i]=(1-J)^(i>MJ[0])^(i>MJ[1]);
 }
 void setup(){
  
  for(int r=0;r<4;r++)for(int i=0;i<=(r<2?L:N);i++){int d=g.ed[r][i],s=r==0?0:r==1?Pside[i]:side[i][r-2];cap[d]=s;cap[d+1]=r==0?1-s:s;}
  for(int i=0;i<4;i++){cap[g.bo[i]]=2;cap[g.bo[i]+1]=i<2?0:1;}
  for(int d=0;d<D;d++){init.parent[d]=d;init.w[d]=g.w[d];init.len[d]=1;init.rim[d]=g.rim[d];init.tip[d]=g.tip[d];if(cap[d]<2)init.H[cap[d]]+=eligible(init,d);}
  for(int d=0;d<D;d++)if(g.fixed[d]>=0){bool ok=link(init,d,g.fixed[d]);assert(ok);}

 }
 static int ex(int w){return max(0,w-4);}
 static int eligible(const Path&p,int a){return p.rim[a]==1&&!p.tip[a]&&p.w[a]<=2;}
 int root(const Path&p,int d)const{while(p.parent[d]!=d)d=p.parent[d];return d;}
 bool link(Path&p,int d,int e)const{
  int c=cap[d];assert(cap[e]==c);int a=root(p,d),b=root(p,e);assert(cap[a]==c&&cap[b]==c);
  if(a==b){int m=p.w[a],r=p.rim[a],j=p.tip[a];p.faces++;
   if(c==2){if(m||p.len[a]!=4||r)return false;}
   else {if(m<2||m%2||(m==2&&(j||r!=1)))return false;if(m==2)p.H2[c]++;}
   return p.faces<=26;
  }
  if(c<2){p.H[c]-=eligible(p,a)+eligible(p,b);p.ex[c]-=ex(p.w[a])+ex(p.w[b]);}
  if(p.len[a]<p.len[b])swap(a,b);p.parent[b]=a;p.w[a]+=p.w[b];p.len[a]+=p.len[b];p.rim[a]+=p.rim[b];p.tip[a]+=p.tip[b];
  if(c<2){p.H[c]+=eligible(p,a);p.ex[c]+=ex(p.w[a]);if(p.ex[c]>2*p.H[c])return false;}return true;
 }
 bool apply(Path&p,const LState&s)const{for(int j=0;j<s.n;j++)if(!link(p,s.d[j],s.e[j]))return false;return true;}
 vector<LState> states(int y,array<int,3> v,bool mixed){
  vector<LState>ret;
  for(int m=0;m<8;m++){
   struct Ray{int r,q,i,o,di,s;};Ray A[3][2];int n[3]={};
   for(int l=0;l<3;l++){int comp=mixed&&l<(y<2?2:1)?0:1,a=l==0?0:l==1?(m&1?1:0):(m&1?0:1),b=l==0?1:2;if(l>0&&(m>>l&1))swap(a,b);int d=3-a-b,s=sg(a,b)*(comp?1:-1),pos=v[l];
    for(int r=0;r<2;r++){int u=r?b:a,R=2*comp+r;A[u][n[u]++]={R,pos,g.in[R][pos],g.out[R][pos],d,s};}
   }
   for(int det=0;det<2;det++){
    LState st;st.mask=m;st.det=det;bool ok=true;int qr=-1,qk=-1,qp=-1,jp=-1;
    for(int i=0;i<3;i++){
     assert(n[i]==2);auto a=A[i][0],b=A[i][1];int dir=sg(a.di,b.di)*a.s*b.s*(det?-1:1);
     if(mixed&&a.r==0&&b.r>=2){qr=b.r-2;qk=b.q;qp=a.q;}
     if(mixed&&a.r==1&&b.r>=2){st.jr=b.r-2;st.jk=b.q;jp=a.q;}
     int R[4]={a.o,b.o,a.i,b.i};if(dir<0)swap(R[1],R[3]);for(int h=0;h<4;h++){int d=R[h]^1,e=R[(h+1)%4];if(cap[d]!=cap[e])ok=false;st.d[st.n]=d;st.e[st.n++]=e;}

    }
    if(mixed){ok&=(qr==rr[y]&&qk==rad[y]);if(y<2)ok&=qp==MJ[y]&&jp==MR[y]&&st.jk==rad[y]&&st.jr==1-rr[y];else ok&=st.jk==nrpos[y]&&st.jr<2&&at[st.jk][st.jr]==Pside[Ppos[y]]&&at[st.jk][1-st.jr]==share[y];}
    if(ok)ret.push_back(st);
   }
  }return ret;
 }
 void buildGroups(Count&n){
  groups.clear();for(auto&v:contain)v.clear();
  for(int parity=0;parity<2;parity++){M avail=parity?evOdd:evEven;
   for(M a=avail;a;a&=a-1){int x=__builtin_ctz(a);for(M b=a&(a-1);b;b&=b-1){int y=__builtin_ctz(b);for(M c=b&(b-1);c;c&=c-1){int z=__builtin_ctz(c);auto st=states(-1,{x,y,z},false);if(st.empty())continue;
    int i=groups.size();groups.push_back({(M(1)<<x)|(M(1)<<y)|(M(1)<<z),{x,y,z},move(st)});for(int p:{x,y,z})contain[p].push_back(i);n.groups++;n.groupStates+=groups.back().st.size();
   }}}
  }
 }
 int anchor(M un)const{
  if(un>>(N-1)&1)return N-1;if(un&1)return 0;
  int best=-1,score=INT_MAX;for(M a=un;a;a&=a-1){int p=__builtin_ctz(a),n=0;for(int g:contain[p])if((groups[g].m&un)==groups[g].m)n++;
   int near=(!(un>>(p-1)&1))+(!(un>>(p+1)&1));int s=n*4-near;if(s<=score){score=s;best=p;}}
  assert(best>=0);return best;
 }
 void rec(M un,int dep,const Path&p,Count&n){
  if(!un){assert(dep==5);n.full++;if(p.faces!=26||p.ex[0]!=2*p.H2[0]||p.ex[1]!=2*p.H2[1])return;n.sphere++;
   cout<<"SURVIVE q ";for(int y=0;y<QN;y++)cout<<q[y][0]<<","<<q[y][1]<<":"<<rad[y]<<","<<rr[y]<<":"<<choice[y]<<","<<maskChoice[y]<<" ";cout<<" mutual "<<MJ[0]<<","<<MJ[1]<<" groups ";for(int i=0;i<5;i++)cout<<gchoice[i]<<":"<<choice[i+QN]<<","<<maskChoice[i+QN]<<" ";cout<<"\n";return;
  }
  int a=anchor(un);for(int i:contain[a]){auto&b=groups[i];if((b.m&un)!=b.m)continue;M v=un^b.m;for(auto&s:b.st){n.attempt[dep+1]++;Path P=p;if(!apply(P,s)){n.chainfail++;continue;}n.pass[dep+1]++;gchoice[dep]=b.m;choice[dep+QN]=s.mask;maskChoice[dep+QN]=s.det;rec(v,dep+1,P,n);}}
 }
 struct Cand{int pos;LState s;};
 vector<Cand>cand[QN];int order[QN];
 void qrec(int dep,M un,const Path&p,Count&n){
  if(dep==QN){
   n.qState++;int cf[2][3]={};evOdd=evEven=0;
   for(int i=0;i<N;i++)if(un>>i&1){cf[i%2][side[i][0]==side[i][1]?side[i][0]:2]++;(i%2?evOdd:evEven)|=M(1)<<i;}
   U w=ways(cf[0][0],cf[0][1],cf[0][2])*ways(cf[1][0],cf[1][1],cf[1][2]);if(!w)return;
   n.qPass++;n.wordPass+=w;buildGroups(n);rec(un,0,p,n);return;
  }
  int y=order[dep];for(auto&z:cand[y])if(y<2||(un>>z.pos&1)){n.qAttempt[dep]++;Path P=p;if(!apply(P,z.s))continue;n.qKeep[dep]++;choice[y]=z.s.mask;maskChoice[y]=z.s.det;if(y==2){nrpos[y]=z.pos;q[y][0]=min(rad[y],z.pos);q[y][1]=max(rad[y],z.pos);}qrec(dep+1,y==2?un^(M(1)<<z.pos):un,P,n);}
 }
 void run(Count&n){
  if(Pside[MR[0]]!=share[0]||Pside[MR[1]]!=share[1])return;setup();
  for(auto&s:states(0,{PA,PB,rad[0]},true))cand[0].push_back({-1,s});
  for(auto&s:states(1,{1,3,rad[1]},true))cand[1].push_back({-1,s});
  if(cand[0].empty()||cand[1].empty())return;order[0]=0;order[1]=1;
  for(int i=1;i<N;i+=2)if(unknown>>i&1){
    int v=Pside[Ppos[2]];if(!(at[i][0]==v&&at[i][1]==share[2])&&!(at[i][1]==v&&at[i][0]==share[2]))continue;
    nrpos[2]=i;for(auto&s:states(2,{Ppos[2],min(rad[2],i),max(rad[2],i)},true))cand[2].push_back({i,s});
  }
  if(cand[2].empty())return;order[2]=2;
  sort(order,order+QN,[&](int a,int b){return make_pair(cand[a].size(),-a)<make_pair(cand[b].size(),-b);});
  n.modes++;qrec(0,unknown,init,n);
 }
};
vector<array<int,2>> pairs(int parity){vector<array<int,2>>r;for(int i=parity;i<N;i+=2)for(int j=i+2;j<N;j+=2)r.push_back({i,j});return r;}
int main(int argc,char**argv){
 PA=atoi(argv[1]);PB=atoi(argv[2]);MJ[0]=atoi(argv[3]);MJ[1]=atoi(argv[4]);MR[0]=PA+PB-MJ[0];MR[1]=4-MJ[1];Ppos[2]=6-PA-PB;
 assert(PA<PB&&PB<L&&PA%2==0&&PB%2==0&&(MJ[0]==PA||MJ[0]==PB)&&(MJ[1]==1||MJ[1]==3));
 Count n[4];for(int x=1;x<N;x+=2)for(int z=1;z<N;z+=2)if(x!=z)for(int y=0;y<N;y+=2){array<int,QN>r={x,y,z};for(int roles=0;roles<8;roles++){auto&n_=n[QN-pc(roles)];n_.radial++;Mode m(r,roles);m.run(n_);}}
 for(int k=0;k<=QN;k++){auto&z=n[k];cout<<"TOTAL "<<PA<<","<<PB<<" MJ "<<MJ[0]<<","<<MJ[1]<<" k "<<k<<" radial "<<z.radial<<" initial "<<z.modes<<" qState "<<z.qState<<" qPass "<<z.qPass<<" wordPass "<<z.wordPass<<" groups "<<z.groups<<" groupStates "<<z.groupStates<<" chainfail "<<z.chainfail<<" full "<<z.full<<" sphere "<<z.sphere<<" qAttempt ";for(int i=0;i<QN;i++)cout<<z.qAttempt[i]<<",";cout<<" qKeep ";for(int i=0;i<QN;i++)cout<<z.qKeep[i]<<",";cout<<" groupAttempt ";for(int i=1;i<=5;i++)cout<<z.attempt[i]<<",";cout<<" groupKeep ";for(int i=1;i<=5;i++)cout<<z.pass[i]<<",";cout<<"\n";}
}

