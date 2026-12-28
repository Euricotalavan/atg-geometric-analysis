// R675 independent two-double P8 direct-prefix adjacent alpha/DSU physical necessary solver.
#include <bits/stdc++.h>
using namespace std;using U=uint64_t;using M=uint32_t;
constexpr int L=8,N=16,D=112;int pmark,xi;
int rrReg[N+1][2],rrCat[N],rrRole[N],rrPJ,rrSingleCat[L];
int typ8(int a,int b){return 8*min(a,b)+max(a,b);}
int sg(int a,int b){assert(a!=b);return(a+1)%3==b?1:-1;}
int pc(M a){return __builtin_popcount(a);}const int pa[3]={0,0,1},pb[3]={1,2,2};
int typ(int a,int b){return a==b?a:2;}
bool part(int a,int b,int o){if(a<0||b<0||o<0)return false;if(a+b+o==0)return true;if(o){return part(a-1,b,o-2)||part(a,b-1,o-2);}return a%3==0&&b%3==0;}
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
struct Count{U prim=0,mask=0,capMode=0,allSide=0,side=0,initial=0,mixed=0,groups=0,groupStates=0,full=0,sphere=0,attempt[6]={},keep[6]={},gAttempt[2]={},gKeep[2]={};};
struct Profile{
 vector<Lab>lab;vector<pair<int,int>>ret;int outer[L],edge[L+1],pflip[L]={},need[6]={};bool valid=true;
 int a,b,c,d,tA,tB,oA,oB;
 Profile(int a_,int b_,int c_,int d_,int tA_,int tB_,int oA_,int oB_):a(a_),b(b_),c(c_),d(d_),tA(tA_),tB(tB_),oA(oA_),oB(oB_){
  assert(a<b&&c<d&&a%2==b%2&&c%2==d%2&&a!=c&&a!=d&&b!=c&&b!=d);
  if(tA==1)ret.push_back({a,b});if(tB==1)ret.push_back({c,d});
  sort(ret.begin(),ret.end());
  if(ret.size()==2&&ret[0].second>ret[1].first){if(ret[0].second<ret[1].second){valid=false;return;}ret.pop_back();}
  fill(outer,outer+L,-1);fill(edge,edge+L+1,-1);
  for(int k=0;k<(int)ret.size();k++){auto [lo,hi]=ret[k];for(int i=lo+1;i<hi;i++)outer[i]=k;for(int i=lo+1;i<=hi;i++)edge[i]=k;}
  auto add=[&](int a,int b,int t,int o){Lab z={a,b,t,-1,-1,(a+xi)%2,0};
   if(t==3)z.kind=outer[a]<0;
   else if(t==0){z.mj=o?b:a;z.mr=o?a:b;z.kind=outer[z.mj]<0;if(outer[z.mr]<0)pflip[z.mj]=1;}
   else if(t==2)z.kind=(outer[a]<0)+(outer[b]<0);
   need[2*z.kind+z.p]++;lab.push_back(z);};
  add(a,b,tA,oA);add(c,d,tB,oB);for(int i=0;i<L;i++)if(i!=a&&i!=b&&i!=c&&i!=d)add(i,-1,3,0);
 }
};
struct Mode{
 const Profile&P;int cap[D],goal[2],Pside[L+1],es[N+1][2],kind[N],flip[N],loCap[2],p0,slot[6],role[6],secType[6];M prim,unknown;
 struct Cand{int q,r,t;};vector<Cand> coarse[6];
 struct Local{int q,r,sec;LState s;};vector<Local>local[6];Path init;vector<Group>groups;vector<int>contain[N];
 int choice[8]={},detChoice[8]={},qChoice[6]={};M gChoice[2]={};
 bool valid=true;
 Mode(const Profile&P_,M chosen[6],M r0,int p0_,int retmask):P(P_),p0(p0_){
  prim=0;fill(kind,kind+N,-1);fill(flip,flip+N,0);
  for(int c=0;c<6;c++)for(M m=chosen[c];m;m&=m-1){int q=__builtin_ctz(m);prim|=1u<<q;kind[q]=c/2;flip[q]=kind[q]==2?3:kind[q]==1?((r0>>q&1)?1:2):0;}
  unknown=((1u<<N)-1)^prim;
  M ff[2]={};for(int i=0;i<N;i++)for(int r=0;r<2;r++)if(flip[i]>>r&1)ff[r]|=1u<<i;
  int f[2]={pc(ff[0])%2,pc(ff[1])%2};
  M pf=0;for(int i=0;i<L;i++)if(P.pflip[i])pf|=1u<<i;
  for(int i=0;i<=N;i++){M pre=(1u<<i)-1;es[i][0]=pc(ff[0]&pre)%2;es[i][1]=f[1]^(pc(ff[1]&pre)%2);}
  for(int i=0;i<=L;i++)Pside[i]=p0^(pc(pf&((1u<<i)-1))%2);int p=Pside[L];
  assert(es[N][1]==0&&es[N][0]==f[0]);
  int js[2]={};for(int j:{p0,p,f[0],f[1]})js[j]++;
  int kc[2]={};for(int i=0;i<(int)P.ret.size();i++){loCap[i]=retmask>>i&1;kc[loCap[i]]++;}
  for(int c=0;c<2;c++){goal[c]=3*js[c]+int(P.ret.size())-(c?4:8)-2*kc[c];if(goal[c]<-(c?2:6)||goal[c]%2){valid=false;return;}}
  for(auto z:P.lab)if(z.type==2&&Pside[z.a]!=Pside[z.b]){valid=false;return;}
  for(int r=0;r<4;r++)for(int i=0;i<=(r<2?L:N);i++){int d=g.ed[r][i];
   if(r==0){int v=pmark==1?1:0;cap[d]=P.edge[i]>=0?loCap[P.edge[i]]:v;cap[d+1]=P.edge[i]>=0?loCap[P.edge[i]]:1-v;}
   else cap[d]=cap[d+1]=r==1?Pside[i]:es[i][r-2];}
  for(int i=0;i<4;i++){cap[g.bo[i]]=2;cap[g.bo[i]+1]=i==(pmark==1?0:3)?1:0;}
 }
 bool prPoint(int y,int q,int r)const{return P.outer[y]<0||(loCap[P.outer[y]]==es[q][r]);}
 int fAt(int y,int r)const{return P.outer[y]<0?1<<r:0;}
 int conditions(const Lab&z,int q,int r)const{
  if(z.type==3){if(rrCat[q]!=rrSingleCat[z.a]||rrRole[q]!=r)return -2;return typ8(rrPJ,rrReg[q][1-r]);}
  if(rrCat[q]!=3||rrReg[q][0]!=rrPJ||rrReg[q][1]!=rrPJ)return -2;return -1;
 }
 int unusedConditions(const Lab&z,int q,int r)const{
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
  if(c<2){p.H[c]+=eligible(p,a);p.ex[c]+=ex(p.w[a]);if(p.ex[c]>2*p.H[c]+goal[c])return false;}return true;
 }
 bool apply(Path&p,const LState&s)const{for(int j=0;j<s.n;j++)if(!link(p,s.d[j],s.e[j]))return false;return true;}
 vector<LState> states(int k,array<int,3>v,int mode,int sec){
  vector<LState>out;
  for(int m=0;m<8;m++){
   struct Ray{int r,q,i,o,di,s;};Ray A[3][2];int n[3]={};
   for(int l=0;l<3;l++){int comp=mode==0||l>=(mode==1?1:2)?1:0,a=l==0?0:l==1?(m&1?1:0):(m&1?0:1),b=l==0?1:2;if(l>0&&(m>>l&1))swap(a,b);int d=3-a-b,s=sg(a,b)*(comp?1:-1),pos=v[l];
    for(int r=0;r<2;r++){int u=r?b:a,R=2*comp+r;A[u][n[u]++]={R,pos,g.in[R][pos],g.out[R][pos],d,s};}
   }
   bool valid=true;
   for(int i=0;i<3;i++){auto a=A[i][0],b=A[i][1];if(a.r>=2&&b.r>=2&&rrReg[a.q][a.r-2]!=rrReg[b.q][b.r-2])valid=false;if(a.r==1&&b.r>=2&&rrReg[b.q][b.r-2]!=rrPJ)valid=false;}
   if(mode){auto z=P.lab[k];int q=slot[k],r=role[k];int own=0;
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
 bool residual(M un)const{int v[2][3]={};for(M m=un;m;m&=m-1){int i=__builtin_ctz(m);v[i%2][typ(es[i][0],es[i][1])]++;}return part(v[0][0],v[0][1],v[0][2])&&part(v[1][0],v[1][1],v[1][2]);}
 void buildGroups(M un,Count&n){groups.clear();for(auto&v:contain)v.clear();
  for(int p=0;p<2;p++){M avail=un&(p?0xAAAAu:0x15555u);
   for(M a=avail;a;a&=a-1){int x=__builtin_ctz(a);for(M b=a&(a-1);b;b&=b-1){int y=__builtin_ctz(b);for(M c=b&(b-1);c;c&=c-1){int z=__builtin_ctz(c);auto st=states(-1,{x,y,z},0,-1);if(st.empty())continue;
    int i=groups.size();groups.push_back({(1u<<x)|(1u<<y)|(1u<<z),{x,y,z},move(st)});for(int j:{x,y,z})contain[j].push_back(i);n.groups++;n.groupStates+=groups.back().st.size();}}}
  }
 }
 int anchor(M un)const{if(un>>(N-1)&1)return N-1;if(un&1)return 0;int best=-1,k=INT_MAX;for(M m=un;m;m&=m-1){int p=__builtin_ctz(m),v=0;for(int i:contain[p])if((groups[i].m&un)==groups[i].m)v++;if(v<=k){best=p;k=v;}}return best;}
 void pure(M un,int dep,const Path&p,Count&n){
  if(!un){assert(dep==2);n.full++;if(p.faces==26&&p.ex[0]==2*p.H2[0]+goal[0]&&p.ex[1]==2*p.H2[1]+goal[1]){n.sphere++;
    cout<<"SURVIVE p0 "<<p0<<" slots ";for(int i=0;i<6;i++)cout<<slot[i]<<":"<<role[i]<<":"<<qChoice[i]<<":"<<choice[i]<<":"<<detChoice[i]<<" ";cout<<" groups ";for(int j=0;j<2;j++)cout<<gChoice[j]<<":"<<choice[6+j]<<":"<<detChoice[6+j]<<" ";cout<<"\n";}return;}
  for(int i:contain[anchor(un)]){auto&g=groups[i];if((g.m&un)!=g.m)continue;for(auto&s:g.st){n.gAttempt[dep]++;Path q=p;if(!apply(q,s))continue;n.gKeep[dep]++;gChoice[dep]=g.m;choice[6+dep]=s.mask;detChoice[6+dep]=s.det;pure(un^g.m,dep+1,q,n);}}
 }

 void mixed(int dep,int labels,M left,M un,const Path&p,Count&n){
  if(!labels){assert(dep==6&&!left);if(!residual(un))return;n.mixed++;buildGroups(un,n);pure(un,0,p,n);return;}
  int j=-1,k=INT_MAX;for(int i=0;i<6;i++)if(labels>>i&1){int z=0;for(auto&v:local[i])if((left>>v.q&1)&&(v.sec<0||(un>>v.sec&1)))z++;if(!z)return;if(z<=k){j=i;k=z;}}
  for(auto&v:local[j])if((left>>v.q&1)&&(v.sec<0||(un>>v.sec&1))){n.attempt[dep]++;Path q=p;if(!apply(q,v.s))continue;n.keep[dep]++;
   slot[j]=v.q;role[j]=v.r;qChoice[j]=v.sec;choice[j]=v.s.mask;detChoice[j]=v.s.det;
   mixed(dep+1,labels^(1<<j),left^(1u<<v.q),v.sec<0?un:un^(1u<<v.sec),q,n);}
 }
 void run(Count&n){
  if(!valid)return;n.capMode++;if(!setup())return;
  for(int i=0;i<6;i++){auto z=P.lab[i];for(int q=z.p;q<N;q+=2)if((prim>>q&1)&&kind[q]==z.kind)for(int r=0;r<2;r++){
   int t=conditions(z,q,r);if(t==-2)continue;slot[i]=q;role[i]=r;secType[i]=t;
   if(z.type!=3){for(auto&s:states(i,{z.a,z.b,q},2,-1))local[i].push_back({q,r,-1,s});}
   else for(int sec=z.p;sec<N;sec+=2)if((unknown>>sec&1)&&typ8(rrReg[sec][0],rrReg[sec][1])==t)
    for(auto&s:states(i,{z.a,min(q,sec),max(q,sec)},1,sec))local[i].push_back({q,r,sec,s});
  }if(local[i].empty())return;}
  n.initial++;mixed(0,63,prim,unknown,init,n);
 }
};
vector<array<int,3>>tri;
bool part8(array<int,64>&v){
 int a=-1;for(int i=63;i>=0;i--)if(v[i]){a=i;break;}if(a<0)return true;
 for(auto t:tri)if(t[2]==a){int n=0;for(int x:t){if(!v[x])break;v[x]--;n++;}bool ok=n==3&&part8(v);for(int j=0;j<n;j++)v[t[j]]++;if(ok)return true;}return false;
}

struct RRCount{U shape=0,roles=0,geom=0,regions=0,type=0,pure=0,realModes=0;Count physical;};
struct RRRun{
 int a,b,c,d,inner,valid=1,need[6]={};M chosen[6]={};RRCount n;
 Profile P;
 RRRun(int a_,int b_,int c_,int d_):a(a_),b(b_),c(c_),d(d_),P(a_,b_,c_,d_,1,1,0,0){
  if(a>c){swap(a,c);swap(b,d);}if(a<c&&c<b&&b<d){valid=0;assert(!P.valid);return;}assert(P.valid);inner=c<b;
  int q=0;for(int i=0;i<L;i++)if(i!=a&&i!=b&&i!=c&&i!=d){
   int r=(c<i&&i<d)?2:(a<i&&i<b)?1:0;need[2*r+(i+xi)%2]++;rrSingleCat[i]=r;q++;
  }assert(q==4);
 }
 bool okReg(int r,int T1,int T2,int nesting){
  int q=r&1,x=r>>1&1,y=r>>2&1;if((x&&q!=T1)||(y&&q!=T2))return false;
  return nesting?(!y||x):!(x&&y);
 }
 void physical(M sel,M r0,int T1,int T2,int nest,int PJ){
  rrPJ=PJ; M bset[6]={};
  for(M m=sel;m;m&=m-1){int i=__builtin_ctz(m);bset[2*(rrCat[i]==0)+i%2]|=1u<<i;}
  int ca=(a+xi)%2,cb=(c+xi)%2;
  for(int u=ca;u<N;u+=2)if(!(sel>>u&1)&&rrReg[u][0]==PJ&&rrReg[u][1]==PJ)
   for(int v=cb;v<N;v+=2)if(!(sel>>v&1)&&v!=u&&(ca!=cb||u<v)&&rrReg[v][0]==PJ&&rrReg[v][1]==PJ){
    rrCat[u]=rrCat[v]=3;bset[u%2]|=1u<<u;bset[v%2]|=1u<<v;
    n.realModes++;Mode mode(P,bset,r0,PJ&1,T1|(T2<<1));mode.run(n.physical);
    bset[u%2]^=1u<<u;bset[v%2]^=1u<<v;rrCat[u]=rrCat[v]=-1;
   }
 }
 void masks(M selected){
  n.shape++; M v[3]={chosen[0]|chosen[1],chosen[2]|chosen[3],chosen[4]|chosen[5]};
  assert(pc(selected)==4);
  for(M r0=selected;;r0=(r0-1)&selected){
   n.roles++;M r1=selected^r0;
   int e1=0;for(int k=0;k<3;k++)e1|=(pc(r1&v[k])%2)<<k;
   for(int T1=0;T1<2;T1++)for(int T2=0;T2<2;T2++){
    if(inner&&T1!=T2)continue;
    for(int nest=0;nest<=inner;nest++){
     array<int,64>avail[2]={};int sample[16]={},nb=0;bool ok=true;fill(rrCat,rrCat+N,-1);
     for(int i=0;i<=N;i++){
      int bits[2]={0,e1};M pre=(1u<<i)-1;for(int k=0;k<3;k++){bits[0]^=(pc(r0&v[k]&pre)%2)<<k;bits[1]^=(pc(r1&v[k]&pre)%2)<<k;}
      rrReg[i][0]=bits[0];rrReg[i][1]=bits[1];
      if(!okReg(bits[0],T1,T2,nest)||!okReg(bits[1],T1,T2,nest)){ok=false;break;}if(i==N){assert(bits[1]==0);break;}
      M q=1u<<i;if(selected&q){int r=(r0&q)?0:1;sample[i]=bits[1-r];int k=(v[0]&q)?0:(v[1]&q)?1:2;rrCat[i]=k;rrRole[i]=r;nb++;}
      else avail[i%2][typ8(bits[0],bits[1])]++;
     }
     if(!ok)continue;assert(nb==4);n.geom++;
     for(int PJ=0;PJ<8;PJ++)if(okReg(PJ,T1,T2,nest)){
      n.regions++;array<int,64>vv[2]={avail[0],avail[1]};
      vv[(a+xi)%2][typ8(PJ,PJ)]--;vv[(c+xi)%2][typ8(PJ,PJ)]--;
      for(M m=selected;m;m&=m-1){int i=__builtin_ctz(m);vv[i%2][typ8(PJ,sample[i])]--;}
      bool good=true;for(auto z:vv)for(int x:z)if(x<0)good=false;if(!good)continue;n.type++;
      if(part8(vv[0])&&part8(vv[1])){n.pure++;physical(selected,r0,T1,T2,nest,PJ);}
     }
    }
   }
   if(!r0)break;
  }
 }
 void rec(int g,M used){
  if(g==6){masks(used);return;}
  int h=5-g,p=h%2,k=need[h];function<void(int,int,M)> f=[&](int i,int k,M m){if(!k){chosen[h]=m;rec(g+1,used|m);return;}for(int j=i;j<N;j+=2)if(!(used>>j&1))f(j+2,k-1,m|(1u<<j));};f(p,k,0);
 }
 void run(){if(valid)rec(0,0);auto&q=n.physical;cout<<"TOTAL "<<pmark<<" "<<xi<<" "<<a<<" "<<b<<" "<<c<<" "<<d<<" valid "<<valid<<" shape "<<n.shape<<" roles "<<n.roles<<" geom "<<n.geom<<" regions "<<n.regions<<" type "<<n.type<<" pure "<<n.pure<<" realModes "<<n.realModes<<" cap "<<q.capMode<<" initial "<<q.initial<<" mixed "<<q.mixed<<" groups "<<q.groups<<" groupStates "<<q.groupStates<<" full "<<q.full<<" sphere "<<q.sphere<<" attempt ";for(U x:q.attempt)cout<<x<<",";cout<<" keep ";for(U x:q.keep)cout<<x<<",";cout<<" gAttempt ";for(U x:q.gAttempt)cout<<x<<",";cout<<" gKeep ";for(U x:q.gKeep)cout<<x<<",";cout<<"\n";}
};
int main(int argc,char**argv){
 for(int a=0;a<8;a++)for(int b=a;b<8;b++)for(int c=b;c<8;c++){array<int,3>t={typ8(a,b),typ8(a,c),typ8(b,c)};sort(t.begin(),t.end());if(find(tri.begin(),tri.end(),t)==tri.end())tri.push_back(t);}
 if(argc==7){pmark=atoi(argv[1]);xi=atoi(argv[2]);g=Setup(pmark);RRRun(atoi(argv[3]),atoi(argv[4]),atoi(argv[5]),atoi(argv[6])).run();return 0;}
 vector<array<int,2>> p[2];for(int c=0;c<2;c++)for(int a=c;a<L;a+=2)for(int b=a+2;b<L;b+=2)p[c].push_back({a,b});
 vector<array<int,4>> jobs;for(auto a:p[0])for(auto b:p[1])jobs.push_back({a[0],a[1],b[0],b[1]});
 for(int c=0;c<2;c++)for(int i=0;i<(int)p[c].size();i++)for(int j=i+1;j<(int)p[c].size();j++){
  auto a=p[c][i],b=p[c][j];if(a[0]!=b[0]&&a[0]!=b[1]&&a[1]!=b[0]&&a[1]!=b[1])jobs.push_back({a[0],a[1],b[0],b[1]});}
 assert(jobs.size()==42);for(pmark=1;pmark<=3;pmark+=2){g=Setup(pmark);for(xi=0;xi<2;xi++)for(auto z:jobs)RRRun(z[0],z[1],z[2],z[3]).run();}
}

