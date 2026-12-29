// R682 P10 complete selected P-only crossing prefix, all f=0..2 actual full/double profiles.
#include <bits/stdc++.h>
using namespace std;using U=uint64_t;using M=uint32_t;
constexpr int L=10,N=14,D=112;int pmark,xi;
int sg(int a,int b){assert(a!=b);return(a+1)%3==b?1:-1;}
int pc(M a){return __builtin_popcount(a);}const int pa[3]={0,0,1},pb[3]={1,2,2};
int typ(int a,int b){return a==b?a:2;}
bool part(int a,int b,int o){if(a<0||b<0||o<0)return false;if(a+b+o==0)return true;if(o)return part(a-1,b,o-2)||part(a,b-1,o-2);return a%3==0&&b%3==0;}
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
Setup g(1);
struct LState{uint8_t d[12],e[12],n=0,mask,det,jr=255,jk=255;};
struct Path{
 uint8_t parent[D],w[D],len[D],rim[D],tip[D];
 int ex[2]={},H[2]={},H2[2]={},faces=0;
};
struct Group{M m;array<int,3> q;vector<LState> st;};

struct Lab{int a,b,type,mj,mr,p,kind;}; // M=0,R=1,J=2,single=3
struct Count{U prim=0,mask=0,capMode=0,allSide=0,side=0,initial=0,fullInit=0,mixed=0,groups=0,groupStates=0,full=0,sphere=0,attempt[8]={},keep[8]={},gAttempt[6]={},gKeep[6]={};};
struct Full{
 array<int,3>idx;int shape,rlo=-1,rhi=-1,jlo=-1,jhi=-1;vector<pair<int,int>>mut;
 Full(array<int,3>v,int s):idx(v),shape(s){
  sort(idx.begin(),idx.end());
  assert(idx[0]%2==idx[1]%2&&idx[1]%2==idx[2]%2&&s>=0&&s<8);
  if(s<6){int r=s/2,j=s%2;if(j>=r)j++;int mr=idx[r],mj=idx[j];mut.push_back({mr,mj});vector<int>rr,jj;for(int x:idx){if(x!=mr)rr.push_back(x);if(x!=mj)jj.push_back(x);}rlo=rr[0];rhi=rr[1];jlo=jj[0];jhi=jj[1];}
  else for(int i=0;i<3;i++)mut.push_back({idx[i],idx[(i+(s==6?1:2))%3]});
 }
};
struct Profile{
 vector<Lab>lab;vector<Full>fs;vector<pair<int,int>>ret;int outer[L],edge[L+1],pflip[L]={},need[6]={};bool valid=true;
 vector<int>args;int Q=0,pureNum=0;
 Profile(const vector<int>&arg):args(arg){
  int f=arg[0],d=arg[1],cur=2;M seen=0;vector<array<int,4>>D;
  auto use=[&](int x){assert(x>=0&&x<L&&!(seen>>x&1));seen|=1u<<x;};
  for(int i=0;i<f;i++){int a=arg[cur++],b=arg[cur++],c=arg[cur++],sh=arg[cur++];use(a);use(b);use(c);fs.emplace_back(array<int,3>{a,b,c},sh);if(fs.back().rlo>=0)ret.push_back({fs.back().rlo,fs.back().rhi});}
  for(int i=0;i<d;i++){int a=arg[cur++],b=arg[cur++],t=arg[cur++],o=arg[cur++];assert(a<b&&a%2==b%2&&t>=0&&t<=2&&o>=0&&o<=(t==0));use(a);use(b);D.push_back({a,b,t,o});if(t==1)ret.push_back({a,b});}
  assert(cur==(int)arg.size()&&f>=0&&f<=2&&d>=0&&d<=4);
  assert(ret.size()<=4);
  sort(ret.begin(),ret.end());
  for(int i=0;i<(int)ret.size();i++)for(int j=i+1;j<(int)ret.size();j++)if(ret[i].second>ret[j].first&&ret[i].second<ret[j].second){valid=false;return;}
  vector<pair<int,int>>maxi;for(auto w:ret)if(maxi.empty()||maxi.back().second<w.first)maxi.push_back(w);ret=maxi;
  fill(outer,outer+L,-1);fill(edge,edge+L+1,-1);
  for(int k=0;k<(int)ret.size();k++){auto [lo,hi]=ret[k];for(int i=lo+1;i<hi;i++)outer[i]=k;for(int i=lo+1;i<=hi;i++)edge[i]=k;}
  for(auto&F:fs)for(auto [r,j]:F.mut)if(outer[r]<0)pflip[j]^=1;
  auto add=[&](int a,int b,int t,int o){Lab z={a,b,t,-1,-1,(a+xi)%2,0};
   if(t==3)z.kind=outer[a]<0;
   else if(t==0){z.mj=o?b:a;z.mr=o?a:b;z.kind=outer[z.mj]<0;if(outer[z.mr]<0)pflip[z.mj]^=1;}
   else if(t==2)z.kind=(outer[a]<0)+(outer[b]<0);need[2*z.kind+z.p]++;lab.push_back(z);};
  for(auto [a,b,t,o]:D)add(a,b,t,o);for(int i=0;i<L;i++)if(!(seen>>i&1))add(i,-1,3,0);
  Q=lab.size();pureNum=8-Q-f;assert(Q>0&&Q<=8&&pureNum>=0&&pureNum<=4);
 }
};

struct Mode{
 const Profile&P;int cap[D],goal[2],Pside[L+1],es[N+1][2],kind[N],flip[N],loCap[4],p0,slot[8],role[8],secType[8];M prim,unknown;
 struct Cand{int q,r,t;};vector<Cand> coarse[8];
 struct Local{int q,r,sec;LState s;};vector<Local>local[8];vector<LState>fullStates[2];Path init;vector<Group>groups;vector<int>contain[N];
 int choice[8]={},detChoice[8]={},qChoice[8]={};M gChoice[6]={};
 bool valid=true;
 Mode(const Profile&P_,M chosen[6],M r0,int p0_,int retmask):P(P_),p0(p0_){
  prim=0;fill(kind,kind+N,-1);fill(flip,flip+N,0);
  for(int c=0;c<6;c++)for(M m=chosen[c];m;m&=m-1){int q=__builtin_ctz(m);prim|=1u<<q;kind[q]=c/2;flip[q]=kind[q]==2?3:kind[q]==1?((r0>>q&1)?1:2):0;}
  unknown=((1u<<N)-1)^prim;
  M ff[2]={};for(int i=0;i<N;i++)for(int r=0;r<2;r++)if(flip[i]>>r&1)ff[r]|=1u<<i;
  int f[2]={pc(ff[0])%2,pc(ff[1])%2};M pf=0;for(int i=0;i<L;i++)if(P.pflip[i])pf|=1u<<i;
  for(int i=0;i<=N;i++){M pre=(1u<<i)-1;es[i][0]=pc(ff[0]&pre)%2;es[i][1]=f[1]^(pc(ff[1]&pre)%2);}
  for(int i=0;i<=L;i++)Pside[i]=p0^(pc(pf&((1u<<i)-1))%2);int p=Pside[L];assert(es[N][1]==0&&es[N][0]==f[0]);
  int js[2]={};for(int j:{p0,p,f[0],f[1]})js[j]++;
  int kc[2]={};for(int i=0;i<(int)P.ret.size();i++){loCap[i]=retmask>>i&1;kc[loCap[i]]++;}
  int Mcount=accumulate(P.pflip,P.pflip+L,0),k=P.ret.size(),lhs=Mcount*p0;
  for(int i=0;i<k;i++)lhs+=loCap[i]+P.ret[i].first;
  int rhs=k/2+Mcount*(f[0]+f[1])+f[0]*f[1]+f[1]+xi*(f[0]+f[1]);
  if((lhs-rhs)%2){valid=false;return;}
  for(int c=0;c<2;c++){goal[c]=3*js[c]+int(P.ret.size())-(c?4:8)-2*kc[c];if(goal[c]<-(c?2:6)||goal[c]%2){valid=false;return;}}
  for(auto z:P.lab)if(z.type==2&&Pside[z.a]!=Pside[z.b]){valid=false;return;}
  for(auto F:P.fs)if(F.jlo>=0&&Pside[F.jlo]!=Pside[F.jhi]){valid=false;return;}
  for(int r=0;r<4;r++)for(int i=0;i<=(r<2?L:N);i++){int d=g.ed[r][i];
   if(r==0){int v=1;cap[d]=P.edge[i]>=0?loCap[P.edge[i]]:v;cap[d+1]=P.edge[i]>=0?loCap[P.edge[i]]:1-v;}
   else cap[d]=cap[d+1]=r==1?Pside[i]:es[i][r-2];}
  for(int i=0;i<4;i++){cap[g.bo[i]]=2;cap[g.bo[i]+1]=i==0?1:0;}
 }
 // Independent-of-E necessary prefix: actual P/cuff sides known; E darts left unassigned.
 Mode(const Profile&P_,int p0_,int retmask):P(P_),p0(p0_){
  fill(cap,cap+D,-1);goal[0]=goal[1]=6;
  int p=p0;for(int i=0;i<=L;i++){Pside[i]=p;if(i<L)p^=P.pflip[i];}
  for(int i=0;i<(int)P.ret.size();i++)loCap[i]=retmask>>i&1;
  for(auto z:P.lab)if(z.type==2&&Pside[z.a]!=Pside[z.b]){valid=false;return;}
  for(auto F:P.fs)if(F.jlo>=0&&Pside[F.jlo]!=Pside[F.jhi]){valid=false;return;}
  for(int r=0;r<2;r++)for(int i=0;i<=L;i++){int d=g.ed[r][i];
   if(r==0){int v=1;cap[d]=P.edge[i]>=0?loCap[P.edge[i]]:v;cap[d+1]=P.edge[i]>=0?loCap[P.edge[i]]:1-v;}
   else cap[d]=cap[d+1]=Pside[i];}
  for(int i=0;i<4;i++){cap[g.bo[i]]=2;cap[g.bo[i]+1]=i==0?1:0;}
 }
 bool prPoint(int y,int q,int r)const{return P.outer[y]<0||(loCap[P.outer[y]]==es[q][r]);}
 int fAt(int y,int r)const{return P.outer[y]<0?1<<r:0;}
 int conditions(const Lab&z,int q,int r)const{
  if(z.type==3){if(flip[q]!=fAt(z.a,r)||!prPoint(z.a,q,r))return -2;return typ(Pside[z.a],es[q][1-r]);}
  if(z.type==0){if(flip[q]!=fAt(z.mj,r)||!prPoint(z.mj,q,r)||es[q][1-r]!=Pside[z.mr])return -2;return -1;}
  if(z.type==1){if(flip[q]||es[q][r]!=Pside[z.a]||es[q][1-r]!=Pside[z.b])return -2;return -1;}
  if(flip[q]!=(fAt(z.a,r)|fAt(z.b,1-r))||!prPoint(z.a,q,r)||!prPoint(z.b,q,1-r))return -2;
  return -1;
 }
 bool setup(){
  init=Path();
  for(int d=0;d<D;d++){init.parent[d]=d;init.w[d]=g.w[d];init.len[d]=1;init.rim[d]=g.rim[d];init.tip[d]=g.tip[d];if(cap[d]<2)init.H[cap[d]]+=eligible(init,d);}
  for(int d=0;d<D;d++)if(g.fixed[d]>=0&&!link(init,d,g.fixed[d]))return false;return true;
 }
 bool setupPrefix(){
  init=Path();
  for(int d=0;d<D;d++){init.parent[d]=d;init.w[d]=g.w[d];init.len[d]=1;init.rim[d]=g.rim[d];init.tip[d]=g.tip[d];if(cap[d]>=0&&cap[d]<2)init.H[cap[d]]+=eligible(init,d);}
  for(int d=0;d<D;d++)if(g.fixed[d]>=0&&cap[d]>=0&&cap[g.fixed[d]]>=0){if(cap[d]!=cap[g.fixed[d]]||!link(init,d,g.fixed[d]))return false;}return true;
 }
 static int ex(int w){return max(0,w-4);}
 static int eligible(const Path&p,int a){return p.rim[a]==1&&!p.tip[a]&&p.w[a]<=2;}
 int root(const Path&p,int d)const{while(p.parent[d]!=d)d=p.parent[d];return d;}
 bool global(const Path&p)const{return p.H2[0]+p.H2[1]<=3&&p.ex[0]+p.ex[1]<=2*min(3,p.H[0]+p.H[1]);}
 bool link(Path&p,int d,int e)const{
  int c=cap[d];assert(cap[e]==c);int a=root(p,d),b=root(p,e);assert(cap[a]==c&&cap[b]==c);
  if(a==b){int m=p.w[a],r=p.rim[a],j=p.tip[a];p.faces++;
   if(c==2){if(m||p.len[a]!=4||r)return false;}
   else {if(m<2||m%2||(m==2&&(j||r!=1)))return false;if(m==2)p.H2[c]++;}
   return p.faces<=26&&global(p);
  }
  if(c<2){p.H[c]-=eligible(p,a)+eligible(p,b);p.ex[c]-=ex(p.w[a])+ex(p.w[b]);}
  if(p.len[a]<p.len[b])swap(a,b);p.parent[b]=a;p.w[a]+=p.w[b];p.len[a]+=p.len[b];p.rim[a]+=p.rim[b];p.tip[a]+=p.tip[b];
  if(c<2){p.H[c]+=eligible(p,a);p.ex[c]+=ex(p.w[a]);if(p.ex[c]>2*p.H[c]+goal[c])return false;}return global(p);
 }
 bool apply(Path&p,const LState&s)const{for(int j=0;j<s.n;j++)if(!link(p,s.d[j],s.e[j]))return false;return true;}
 vector<LState> states(int k,array<int,3>v,int mode,int sec){
  vector<LState>out;
  for(int m=0;m<8;m++){
   struct Ray{int r,q,i,o,di,s;};Ray A[3][2];int n[3]={};
   for(int l=0;l<3;l++){int comp=mode==3?0:mode==0||l>=(mode==1?1:2)?1:0,a=l==0?0:l==1?(m&1?1:0):(m&1?0:1),b=l==0?1:2;if(l>0&&(m>>l&1))swap(a,b);int d=3-a-b,s=sg(a,b)*(comp?1:-1),pos=v[l];
    for(int r=0;r<2;r++){int u=r?b:a,R=2*comp+r;A[u][n[u]++]={R,pos,g.in[R][pos],g.out[R][pos],d,s};}
   }
   bool valid=true;
   if(mode==3){
     auto&F=P.fs[k];
     for(int i=0;i<3;i++){assert(n[i]==2);auto a=A[i][0],b=A[i][1];
      if(a.r==b.r){if(a.r==0){if(min(a.q,b.q)!=F.rlo||max(a.q,b.q)!=F.rhi)valid=false;}else if(min(a.q,b.q)!=F.jlo||max(a.q,b.q)!=F.jhi)valid=false;}
      else {pair<int,int>z{a.r==0?a.q:b.q,a.r==1?a.q:b.q};if(find(F.mut.begin(),F.mut.end(),z)==F.mut.end())valid=false;}
     }
   }else if(mode){auto z=P.lab[k];int q=slot[k],r=role[k];int own=0;
    for(int i=0;i<3;i++){auto a=A[i][0],b=A[i][1];assert(n[i]==2);
     if(a.r>=2&&b.r>=2){if(es[a.q][a.r-2]!=es[b.q][b.r-2])valid=false;}
     else if(a.r<2&&b.r<2){own++;if(mode==1)valid=false;
      else if(z.type==0){if(a.r==b.r||(a.r==0?a.q:b.q)!=z.mr||(a.r==1?a.q:b.q)!=z.mj)valid=false;}
      else if(a.r!=z.type-1||b.r!=z.type-1)valid=false;
     }else{
      assert(a.r<2&&b.r>=2); // P occurrences inserted before E occurrences.
      if(mode==1){if(a.r==0){if(b.q!=q||b.r-2!=r)valid=false;}else if(b.q!=sec||es[b.q][b.r-2]!=Pside[z.a])valid=false;}
      else if(z.type==0){if(b.q!=q||(a.r==0?(a.q!=z.mj||b.r-2!=r):(a.q!=z.mr||b.r-2==r)))valid=false;}
      else{if(b.q!=q||a.r!=(z.type==1?1:0)||b.r-2!=(a.q==z.a?r:1-r))valid=false;}
     }
    }
    if(own!=(mode==1?0:1))valid=false;
   }
   if(!valid)continue;
   for(int det=0;det<2;det++){
    LState st;st.mask=m;st.det=det;bool ok=true;
    for(int i=0;i<3;i++){auto a=A[i][0],b=A[i][1];int dir=sg(a.di,b.di)*a.s*b.s*(det?-1:1);
     int R[4]={a.o,b.o,a.i,b.i};if(dir<0)swap(R[1],R[3]);for(int h=0;h<4;h++){int d=R[h]^1,e=R[(h+1)%4];if(cap[d]!=cap[e])ok=false;st.d[st.n]=d;st.e[st.n++]=e;}}
    if(ok)out.push_back(st);
   }
  }
  return out;
 }
 vector<LState> doublePrefix(const Lab&z)const{
  assert(z.type<3);int r=z.type==0?0:z.type-1,t=z.type==0?1:r,a=z.type==0?z.mr:z.a,b=z.type==0?z.mj:z.b;vector<LState>ret;
  assert(r!=t||a!=b);
  for(int sig=1;sig>=0;sig--){int R[4]={g.in[r][a],g.in[t][b],g.out[r][a],g.out[t][b]};if(sig)swap(R[1],R[3]);LState st;bool ok=true;
   for(int h=0;h<4;h++){int x=R[h]^1,y=R[(h+1)%4];if(cap[x]<0||cap[x]!=cap[y])ok=false;st.d[st.n]=x;st.e[st.n++]=y;}if(ok)ret.push_back(st);}
  return ret;
 }
 bool preRec(int dep,const vector<vector<LState>>&ss,const Path&p){
  if(dep==(int)ss.size())return true;
  for(auto&s:ss[dep]){Path n=p;if(apply(n,s)&&preRec(dep+1,ss,n))return true;}return false;
 }
 bool prePossible(){
  if(!valid)return false;vector<vector<LState>>ss;
  for(int i=0;i<(int)P.fs.size();i++){ss.push_back(states(i,P.fs[i].idx,3,-1));if(ss.back().empty())return false;}
  for(const auto&z:P.lab)if(z.type<3){ss.push_back(doublePrefix(z));if(ss.back().empty())return false;}
  reverse(ss.begin(),ss.end());return setupPrefix()&&preRec(0,ss,init);
 }
 bool residual(M un)const{int v[2][3]={};for(M m=un;m;m&=m-1){int i=__builtin_ctz(m);v[i%2][typ(es[i][0],es[i][1])]++;}return part(v[0][0],v[0][1],v[0][2])&&part(v[1][0],v[1][1],v[1][2]);}
 void buildGroups(M un,Count&n){groups.clear();for(auto&v:contain)v.clear();
  for(int p=0;p<2;p++){M avail=un&(p?0xAAAAu:0x15555u);
   for(M a=avail;a;a&=a-1){int x=__builtin_ctz(a);for(M b=a&(a-1);b;b&=b-1){int y=__builtin_ctz(b);for(M c=b&(b-1);c;c&=c-1){int z=__builtin_ctz(c);auto st=states(-1,{x,y,z},0,-1);if(st.empty())continue;
    int i=groups.size();groups.push_back({(1u<<x)|(1u<<y)|(1u<<z),{x,y,z},move(st)});for(int j:{x,y,z})contain[j].push_back(i);n.groups++;n.groupStates+=groups.back().st.size();}}}
  }
 }
 int anchor(M un)const{if(un>>(N-1)&1)return N-1;if(un&1)return 0;int best=-1,k=INT_MAX;for(M m=un;m;m&=m-1){int p=__builtin_ctz(m),v=0;for(int i:contain[p])if((groups[i].m&un)==groups[i].m)v++;if(v<=k){best=p;k=v;}}return best;}
 void pure(M un,int dep,const Path&p,Count&n){
  if(!un){assert(dep==P.pureNum);n.full++;if(p.faces==26&&p.ex[0]==2*p.H2[0]+goal[0]&&p.ex[1]==2*p.H2[1]+goal[1]){n.sphere++;
    cout<<"SURVIVE p0 "<<p0<<" slots ";for(int i=0;i<P.Q;i++)cout<<slot[i]<<":"<<role[i]<<":"<<qChoice[i]<<":"<<choice[i]<<":"<<detChoice[i]<<" ";cout<<" groups ";for(int j=0;j<P.pureNum;j++)cout<<gChoice[j]<<":"<<choice[P.Q+j]<<":"<<detChoice[P.Q+j]<<" ";cout<<"\n";}return;}
  for(int i:contain[anchor(un)]){auto&g=groups[i];if((g.m&un)!=g.m)continue;for(auto&s:g.st){n.gAttempt[dep]++;Path q=p;if(!apply(q,s))continue;n.gKeep[dep]++;gChoice[dep]=g.m;choice[P.Q+dep]=s.mask;detChoice[P.Q+dep]=s.det;pure(un^g.m,dep+1,q,n);}}
 }

 void mixed(int dep,int labels,M left,M un,const Path&p,Count&n){
  if(!labels){assert(dep==P.Q&&!left);if(!residual(un))return;n.mixed++;buildGroups(un,n);pure(un,0,p,n);return;}
  int j=-1,k=INT_MAX;for(int i=0;i<P.Q;i++)if(labels>>i&1){int z=0;for(auto&v:local[i])if((left>>v.q&1)&&(v.sec<0||(un>>v.sec&1)))z++;if(!z)return;if(z<=k){j=i;k=z;}}
  for(auto&v:local[j])if((left>>v.q&1)&&(v.sec<0||(un>>v.sec&1))){n.attempt[dep]++;Path q=p;if(!apply(q,v.s))continue;n.keep[dep]++;
   slot[j]=v.q;role[j]=v.r;qChoice[j]=v.sec;choice[j]=v.s.mask;detChoice[j]=v.s.det;
   mixed(dep+1,labels^(1<<j),left^(1u<<v.q),v.sec<0?un:un^(1u<<v.sec),q,n);}
 }
 void fullRec(int dep,const Path&p,Count&n){
  if(dep==(int)P.fs.size()){n.fullInit++;mixed(0,(1<<P.Q)-1,prim,unknown,p,n);return;}
  for(auto&s:fullStates[dep]){Path q=p;if(apply(q,s))fullRec(dep+1,q,n);}
 }
 void run(Count&n){
  if(!valid)return;n.capMode++;
  for(int i=0;i<(int)P.fs.size();i++){fullStates[i]=states(i,P.fs[i].idx,3,-1);if(fullStates[i].empty())return;}
  if(!setup())return;
  for(int i=0;i<P.Q;i++){auto z=P.lab[i];for(int q=z.p;q<N;q+=2)if((prim>>q&1)&&kind[q]==z.kind)for(int r=0;r<2;r++){
   int t=conditions(z,q,r);if(t==-2)continue;slot[i]=q;role[i]=r;secType[i]=t;
   if(z.type!=3){for(auto&s:states(i,{z.a,z.b,q},2,-1))local[i].push_back({q,r,-1,s});}
   else for(int sec=z.p;sec<N;sec+=2)if((unknown>>sec&1)&&typ(es[sec][0],es[sec][1])==t)
    for(auto&s:states(i,{z.a,min(q,sec),max(q,sec)},1,sec))local[i].push_back({q,r,sec,s});
  }if(local[i].empty())return;}
  n.initial++;fullRec(0,init,n);
 }
};
struct Search{
 Profile P;M chosen[6]={};Count n;bool allowed[2][16]={};int preTotal=0,preKeep=0;
 Search(Profile p):P(p){}
 void prepare(){for(int p0=0;p0<2;p0++)for(int r=0;r<(1<<P.ret.size());r++){preTotal++;Mode p(P,p0,r);if(p.prePossible()){allowed[p0][r]=true;preKeep++;}}}
 void roles(){n.prim++;M v=chosen[2]|chosen[3];
  for(M m=v;;m=(m-1)&v){n.mask++;for(int p0=0;p0<=1;p0++)for(int r=0;r<(1<<P.ret.size());r++){if(!allowed[p0][r])continue;Mode mode(P,chosen,m,p0,r);mode.run(n);}if(!m)break;}
 }
 void rec(int g,M used){if(g==6){roles();return;}int h=5-g,p=h%2,n=P.need[h];
  function<void(int,int,M)> f=[&](int i,int k,M m){if(!k){chosen[h]=m;rec(g+1,used|m);return;}for(int j=i;j<N;j+=2)if(!(used>>j&1))f(j+2,k-1,m|(1u<<j));};f(p,n,0);
 }
 void run(bool prefix=false){if(P.valid){prepare();if(preKeep&&!prefix)rec(0,0);}cout<<"TOTAL "<<pmark<<" "<<xi;for(int v:P.args)cout<<" "<<v;cout<<" valid "<<P.valid<<" preTotal "<<preTotal<<" preKeep "<<preKeep<<" prim "<<n.prim<<" mask "<<n.mask<<" cap "<<n.capMode<<" allSide "<<n.allSide<<" side "<<n.side<<" initial "<<n.initial<<" fullInit "<<n.fullInit<<" mixed "<<n.mixed<<" groups "<<n.groups<<" groupStates "<<n.groupStates<<" full "<<n.full<<" sphere "<<n.sphere<<" attempt ";for(U x:n.attempt)cout<<x<<",";cout<<" keep ";for(U x:n.keep)cout<<x<<",";cout<<" gAttempt ";for(U x:n.gAttempt)cout<<x<<",";cout<<" gKeep ";for(U x:n.gKeep)cout<<x<<",";cout<<"\n";}
};
int main(int argc,char**argv){pmark=1;g=Setup(1);if(argc==2&&(string(argv[1])=="prefix"||string(argv[1])=="batch")){
 bool prefix=string(argv[1])=="prefix";string l;while(getline(cin,l)){if(l.empty())continue;istringstream in(l);vector<int>a;int x;in>>xi;assert(xi==0||xi==1);while(in>>x)a.push_back(x);assert(a.size()>=2);Profile p(a);Search s(p);s.run(prefix);}return 0;}
 if(argc<4)return 2;xi=atoi(argv[1]);assert(xi==0||xi==1);vector<int>a;for(int i=2;i<argc;i++)a.push_back(atoi(argv[i]));Profile p(a);Search s(p);s.run();return 0;}
