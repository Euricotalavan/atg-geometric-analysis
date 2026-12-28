// R673 independent direct-prefix/DSU signed rotation search after true four-region side roster.
#include <bits/stdc++.h>
using namespace std; using U=uint64_t; using M=uint32_t;
const int N=17,L=7,D=112;
int sg(int a,int b){assert(a!=b);return(a+1)%3==b?1:-1;}
const int pa[3]={0,0,1},pb[3]={1,2,2};
int typ(int a,int b){return 4*min(a,b)+max(a,b);}
int pc(M x){return __builtin_popcount(x);}
vector<array<int,3>> tri;
bool part(array<int,16>&v){
 int a=-1;for(int i=15;i>=0;i--)if(v[i]){a=i;break;}if(a<0)return true;
 for(auto t:tri)if(t[2]==a){int n=0;for(int x:t){if(!v[x])break;v[x]--;n++;}bool ok=n==3&&part(v);for(int j=0;j<n;j++)v[t[j]]++;if(ok)return true;}
 return false;
}
struct Label{int i,p,rad,jcat,jreg;}; // rad 0 alpha,1 L; jcat 2 K, -1 off boundary
struct Count{U shapes=0,role=0,cap=0,match=0,pure=0,branches=0,leaves=0;};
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

struct PCount{U modes=0,initial=0,attempt[4]={},keep[4]={},mixed=0,grp=0,grpstate=0,gattempt[3]={},gkeep[3]={},full=0,sphere=0;};
struct Phys{
 int ar,br,aj,bj,mr,mj,Tcap,J,cap[D],goal[2],reg[N+1][2],side[N+1][2],rslot[4],jslot[4],jreg[4],pidx[4],rr[4],jr[4],sh[N];
 M rad,mask0,unknown;Path init;
 struct Cand{int q;LState st;};vector<Cand> cand[4];vector<Group>groups;vector<int>contain[N];M choiceG[3]={};
 Phys(int ar_,int br_,int aj_,int bj_,int mr_,int mj_,int J_,M rad_,M mask_,M ca,const int reg_[N+1][2],const int sh_[N],const vector<Label>&lab,const int rs[4],const int ks[4]):ar(ar_),br(br_),aj(aj_),bj(bj_),mr(mr_),mj(mj_),Tcap(J_),J(J_),rad(rad_),mask0(mask_){
  for(int i=0;i<=N;i++){M pre=(1u<<i)-1;side[i][0]=pc(ca&mask0&pre)%2;side[i][1]=J^(pc(ca&~mask0&pre)%2);for(int r=0;r<2;r++)reg[i][r]=reg_[i][r];}
  copy(sh_,sh_+N,sh);unknown=((1u<<N)-1)^rad;
  for(int j=0;j<4;j++){rslot[j]=rs[j];jslot[j]=ks[j];jreg[j]=lab[j].jreg;pidx[j]=lab[j].i;rr[j]=(mask0>>rs[j]&1)?0:1;jr[j]=ks[j]<0?-1:(mask0>>ks[j]&1)?0:1;}
  for(int c=0;c<2;c++)goal[c]=c==Tcap?2:-2;
  int p0=bj<mj?Tcap:1-Tcap;
  for(int r=0;r<4;r++)for(int i=0;i<=(r<2?L:N);i++){int d=g.ed[r][i];bool inloop=r==0&&i>ar&&i<=br;
   if(r==0){cap[d]=inloop?Tcap:0;cap[d+1]=inloop?Tcap:1;}
   else cap[d]=cap[d+1]=r==1?(p0^(i>mj)):side[i][r-2];}
  for(int i=0;i<4;i++){cap[g.bo[i]]=2;cap[g.bo[i]+1]=i<2?0:1;}
 }
 bool setup(){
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
 // mode 0 pure E; 1 mixed single P+two E; 3 full A.
 vector<LState> states(int label,array<int,3>v,int mode,int q){
  vector<LState>out;
  for(int m=0;m<8;m++){
   struct Ray{int r,q,i,o,di,s;};Ray A[3][2];int n[3]={};
   for(int l=0;l<3;l++){int comp=mode==3||(mode==1&&l==0)?0:1,a=l==0?0:l==1?(m&1?1:0):(m&1?0:1),b=l==0?1:2;if(l>0&&(m>>l&1))swap(a,b);int d=3-a-b,s=sg(a,b)*(comp?1:-1),pos=v[l];
    for(int r=0;r<2;r++){int u=r?b:a,R=2*comp+r;A[u][n[u]++]={R,pos,g.in[R][pos],g.out[R][pos],d,s};}
   }
   bool valid=true;
   for(int i=0;i<3;i++){
    assert(n[i]==2);auto a=A[i][0],b=A[i][1];
    if(mode==3){
     if(a.r==b.r){if(a.r==0){if(min(a.q,b.q)!=ar||max(a.q,b.q)!=br)valid=false;}
                   else if(min(a.q,b.q)!=aj||max(a.q,b.q)!=bj)valid=false;}
     else if((a.r==0?a.q:b.q)!=mr||(a.r==1?a.q:b.q)!=mj)valid=false;
    }else if(a.r==0&&b.r>=2){if(b.q!=rslot[label]||b.r-2!=rr[label])valid=false;}
    else if(a.r==1&&b.r>=2){
      if(b.q!=q)valid=false;
      else if(jslot[label]>=0){if(b.r-2!=jr[label])valid=false;}
      else if(reg[b.q][b.r-2]!=jreg[label])valid=false;
    }else if(a.r>=2&&b.r>=2){
      if(reg[a.q][a.r-2]!=reg[b.q][b.r-2])valid=false;
    }
   }
   if(!valid)continue;
   for(int det=0;det<2;det++){
    LState st;st.mask=m;st.det=det;bool ok=true;
    for(int i=0;i<3;i++){auto a=A[i][0],b=A[i][1];int dir=sg(a.di,b.di)*a.s*b.s*(det?-1:1);
     int R[4]={a.o,b.o,a.i,b.i};if(dir<0)swap(R[1],R[3]);
     for(int h=0;h<4;h++){int d=R[h]^1,e=R[(h+1)%4];if(cap[d]!=cap[e])ok=false;st.d[st.n]=d;st.e[st.n++]=e;}}
    if(ok)out.push_back(st);
   }
  }
  return out;
 }
 bool residualType(M un)const{array<int,16>v[2]={};for(M m=un;m;m&=m-1){int i=__builtin_ctz(m);v[i%2][typ(reg[i][0],reg[i][1])]++;}return part(v[0])&&part(v[1]);}
 void buildGroups(M un,PCount&n){
  groups.clear();for(auto&v:contain)v.clear();
  for(int p=0;p<2;p++){M avail=un&(p?0xAAAAu:0x15555u);
   for(M a=avail;a;a&=a-1){int x=__builtin_ctz(a);for(M b=a&(a-1);b;b&=b-1){int y=__builtin_ctz(b);for(M c=b&(b-1);c;c&=c-1){int z=__builtin_ctz(c);auto st=states(-1,{x,y,z},0,-1);if(st.empty())continue;
    int i=groups.size();groups.push_back({(1u<<x)|(1u<<y)|(1u<<z),{x,y,z},move(st)});for(int j:{x,y,z})contain[j].push_back(i);n.grp++;n.grpstate+=groups.back().st.size();
   }}}}
 }
 int anchor(M un)const{if(un>>(N-1)&1)return N-1;if(un&1)return 0;int best=-1,k=INT_MAX;
  for(M m=un;m;m&=m-1){int p=__builtin_ctz(m),v=0;for(int i:contain[p])if((groups[i].m&un)==groups[i].m)v++;if(v<=k){best=p;k=v;}}
  return best;
 }
 void pure(M un,int dep,const Path&p,PCount&n){
  if(!un){assert(dep==3);n.full++;if(p.faces==26&&p.ex[0]==2*p.H2[0]+goal[0]&&p.ex[1]==2*p.H2[1]+goal[1]){n.sphere++;cout<<"SURVIVE "<<ar<<" "<<br<<" "<<aj<<" "<<bj<<" "<<rad<<" "<<mask0<<" groups "<<choiceG[0]<<" "<<choiceG[1]<<" "<<choiceG[2]<<"\n";}return;}
  for(int i:contain[anchor(un)]){auto&g=groups[i];if((g.m&un)!=g.m)continue;for(auto&s:g.st){n.gattempt[dep]++;Path q=p;if(!apply(q,s))continue;n.gkeep[dep]++;choiceG[dep]=g.m;pure(un^g.m,dep+1,q,n);}}
 }
 void mixed(int dep,int labels,M un,const Path&p,PCount&n){
  if(!labels){assert(dep==4);if(!residualType(un))return;n.mixed++;buildGroups(un,n);pure(un,0,p,n);return;}
  int j=-1,k=INT_MAX;for(int i=0;i<4;i++)if(labels>>i&1){int z=0;for(auto&v:cand[i])if(jslot[i]>=0||(un>>v.q&1))z++;if(!z)return;if(z<=k){j=i;k=z;}}
  for(auto&v:cand[j])if(jslot[j]>=0||(un>>v.q&1)){n.attempt[dep]++;Path q=p;if(!apply(q,v.st))continue;n.keep[dep]++;
   mixed(dep+1,labels^(1<<j),jslot[j]>=0?un:un^(1u<<v.q),q,n);}
 }
 void run(PCount&n){
  n.modes++;if(!setup())return;
  vector<int>idx={ar,br,mr};sort(idx.begin(),idx.end());auto fs=states(-1,{idx[0],idx[1],idx[2]},3,-1);if(fs.empty())return;
  for(int i=0;i<4;i++){
   if(jslot[i]>=0){
     int q=jslot[i];for(auto&s:states(i,{pidx[i],min(q,rslot[i]),max(q,rslot[i])},1,q))cand[i].push_back({q,s});
   }else{
    for(int q=(pidx[i]+1)%2;q<N;q+=2)if(unknown>>q&1&&typ(reg[q][0],reg[q][1])==typ(jreg[i],sh[rslot[i]])){
      for(auto&s:states(i,{pidx[i],min(q,rslot[i]),max(q,rslot[i])},1,q))cand[i].push_back({q,s});
    }
   }
   if(cand[i].empty())return;
  }
  for(auto&s:fs){Path q=init;if(!apply(q,s))continue;n.initial++;mixed(0,15,unknown,q,n);}
 }
};

struct Run{
 int c,mode,ar,br,aj,bj,mr,mj;
 vector<Label> labs;array<int,6>need={};
 M chosen[6]={};Count count;PCount physical;
 int rrassign[4],jjassign[4];int curJ,curreg[N+1][2],cursh[N];M currad,curmask,curca;
 int offReg(int i){bool before=i<mj;bool kbefore=bj<mj;
 // actual singleton cap side or L bit of its K segment determines all other single visits.
 if(mode==0)return before==kbefore?1:0;
 return before==kbefore?1:2;
 }
 Run(int x,int y,int z,int shape,int orient){
  c=x%2;mode=shape;
  if(!mode){if(!orient){ar=x;br=y;mr=z;aj=y;bj=z;mj=x;}else{ar=y;br=z;mr=x;aj=x;bj=y;mj=z;}}
  else{ar=x;br=z;mr=y;if(!orient){aj=x;bj=y;mj=z;}else{aj=y;bj=z;mj=x;}}
  for(int i=0;i<7;i++)if(i!=x&&i!=y&&i!=z){int p=(i+1)%2,r=i>ar&&i<br,k=i>aj&&i<bj?2:-1;
   labs.push_back({i,p,r,k,k<0?offReg(i):-1});need[2*r+p]++;if(k>=0)need[2*k+p]++;}
  // Most-constrained true labels first (K crossing supplies a second boundary slot).
  reverse(labs.begin(),labs.end());
 }
 void rec(int d,M used[6],const int sh[N],array<int,16> v[2]){
  if(d==4){count.leaves++;count.match++;auto V=v[0],W=v[1];if(part(V)&&part(W)){count.pure++;if(!mode){Phys p(ar,br,aj,bj,mr,mj,curJ,currad,curmask,curca,curreg,cursh,labs,rrassign,jjassign);p.run(physical);}}return;}
  auto L=labs[d];int ra=2*L.rad+L.p;M u=used[ra];
  for(M q=u;q;q&=q-1){int i=__builtin_ctz(q);used[ra]^=1u<<i;rrassign[d]=i;jjassign[d]=-1;
   if(L.jcat<0){int t=typ(sh[i],L.jreg);if(v[L.p][t]){v[L.p][t]--;count.branches++;rec(d+1,used,sh,v);v[L.p][t]++;}}
   else{int ja=4+L.p;for(M p=used[ja];p;p&=p-1){int j=__builtin_ctz(p);if(sh[i]!=sh[j])continue;jjassign[d]=j;used[ja]^=1u<<j;count.branches++;rec(d+1,used,sh,v);used[ja]^=1u<<j;}}
   used[ra]^=1u<<i;
  }
 }
 void roles(M ca,M cl,M ck,M rad){
  count.shapes++;int n=pc(rad);
  vector<int>pos;for(M z=rad;z;z&=z-1)pos.push_back(__builtin_ctz(z));
  for(int s=0;s<(1<<n);s++){
   count.role++;M r0=0;for(int j=0;j<n;j++)if(s>>j&1)r0|=1u<<pos[j];
   int J=pc(r0&ca)%2,JL=pc(r0&cl)%2,JK=pc(r0&ck)%2;
   if(!mode&&JL==JK)continue;
   if(mode&&JL)continue; // true two L crossings on same real role.
   int T=mode?(JK?J:1-J):J;
   int reg[N+1][2],sh[N]={};bool ok=true;array<int,16>v[2]={};
   M mask[2]={r0,rad^r0};
   for(int i=0;i<=N;i++){
    M pre=(1u<<i)-1;
    for(int r=0;r<2;r++){
      int a=(r?(mode?1-J:J):0)^(pc(ca&mask[r]&pre)%2);
      int b=(r?(mode?0:JL^1):0)^(pc(cl&mask[r]&pre)%2);
      int k=(r?JK^1:0)^(pc(ck&mask[r]&pre)%2);
      if((b&&k)||((b||k)&&a!=T)){ok=false;break;}
      reg[i][r]=b?2:k?3:a==T?1:0;
    }
    if(!ok)break;if(i==N)break;M q=1u<<i;
    if(rad&q){int r=(r0&q)?0:1;sh[i]=reg[i][1-r];}
    else v[i%2][typ(reg[i][0],reg[i][1])]++;
   }
   if(!ok)continue;
   count.cap++;curJ=J;currad=rad;curmask=r0;curca=ca;memcpy(curreg,reg,sizeof curreg);copy(sh,sh+N,cursh);M us[6];copy(chosen,chosen+6,us);rec(0,us,sh,v);
  }
 }
 void enumGroup(int g,M occupied){
  if(g==6){M ca=chosen[0]|chosen[1],cl=chosen[2]|chosen[3],ck=chosen[4]|chosen[5];roles(ca,cl,ck,occupied);return;}
  int h=5-g,p=h%2,n=need[h];
  function<void(int,int,M)> f=[&](int i,int k,M m){if(!k){chosen[h]=m;enumGroup(g+1,occupied|m);return;}
   for(int j=i;j<N;j+=2)if(!(occupied>>j&1))f(j+2,k-1,m|(1u<<j));};f(p,n,0);
 }
 void run(){enumGroup(0,0);cout<<"ROW "<<ar<<" "<<br<<" "<<aj<<" "<<bj<<" "<<mr<<" "<<mj<<" mode "<<mode<<" shape "<<count.shapes<<" role "<<count.role<<" cap "<<count.cap<<" branches "<<count.branches<<" match "<<count.match<<" pure "<<count.pure<<" modes "<<physical.modes<<" initial "<<physical.initial<<" mixed "<<physical.mixed<<" grp "<<physical.grp<<" grpstate "<<physical.grpstate<<" full "<<physical.full<<" sphere "<<physical.sphere<<" attempt ";for(U x:physical.attempt)cout<<x<<",";cout<<" keep ";for(U x:physical.keep)cout<<x<<",";cout<<" gattempt ";for(U x:physical.gattempt)cout<<x<<",";cout<<" gkeep ";for(U x:physical.gkeep)cout<<x<<",";cout<<"\n";}
};
int main(int argc,char**argv){
 for(int a=0;a<4;a++)for(int b=a;b<4;b++)for(int c=b;c<4;c++){array<int,3>t={typ(a,b),typ(a,c),typ(b,c)};sort(t.begin(),t.end());if(find(tri.begin(),tri.end(),t)==tri.end())tri.push_back(t);}
 if(argc==6){Run r(atoi(argv[1]),atoi(argv[2]),atoi(argv[3]),atoi(argv[4]),atoi(argv[5]));r.run();return 0;}
 for(int a=0;a<7;a+=2)for(int b=a+2;b<7;b+=2)for(int c=b+2;c<7;c+=2)for(int o=0;o<2;o++){Run r(a,b,c,0,o);r.run();}
 for(int o=0;o<2;o++){Run r(1,3,5,1,o);r.run();}
}

