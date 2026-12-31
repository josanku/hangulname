// 토틀리즈 한글 그리기 엔진. hangul.love/totlliz 도구에서 그리는 부분만 떼어 냄
window.TOTLLIZ=(()=>{const SIGN=['myhangulname.com','hangul.love/totlliz  #TOTLLIZ'];
const $=i=>document.getElementById(i),F=[['Times','Tinos'],['Bodoni','"Bodoni Moda"',500],['Playfair','"Playfair Display"',500],['Cinzel','Cinzel',500],['Abril','"Abril Fatface"'],['Slab','"Zilla Slab"',500],['Courier','"Courier Prime"'],['Typewriter','"Special Elite"'],['Helvetica','Arimo'],['Futura','Jost',500],['Oswald','Oswald',500],['Lobster','Lobster'],
['Chancery','Quintessential'],['Inline','"Bungee Inline"'],['Almendra','Almendra'],['Blackletter','UnifrakturCook',700],['Pinyon','"Pinyon Script"'],['Limelight','Limelight'],['Poiret','"Poiret One"'],['Monoton','Monoton'],['Rye','Rye'],['Shade','"Bungee Shade"'],['Megrim','Megrim'],['Pixel','"Press Start 2P"'],['Glitch','"Rubik Glitch"'],
['Faster','"Faster One"'],['Ewert','"Ewert"'],['Codystar','"Codystar"'],['Bubbles','"Rubik Bubbles"'],['Maze','"Rubik Maze"'],['Kablammo','"Kablammo"'],['Moirai','"Moirai One"'],['Climate','"Climate Crisis"'],
['Fascinate','"Fascinate Inline"'],['Candy','"Emilys Candy"'],['Train','"Train One"'],['Londrina','"Londrina Shadow"'],['Plaster','"Plaster"'],['Rampart','"Rampart One"'],['Sixtyfour','"Sixtyfour"'],['Mystery','"Mystery Quest"'],
['Cherry','"Cherry Bomb One"'],['Wet Paint','"Rubik Wet Paint"'],['Caesar','"Caesar Dressing"'],['Sketch','"Cabin Sketch"'],
// 타자기체 여덟. 차례가 링크에 남으므로 맨 뒤에 두고, 단추만 Typewriter 옆에 놓는다. Faded 는 파일이 커서(대문자와 숫자만 담음) 단추는 다른 글꼴로 보인다
['Ribbon','"TT2020 E"'],['Inked','"TT2020 B"'],['Worn','"TT2020 D"'],['Faded','"TT2020 F"',400,'"TT2020 D"'],['Old Timey','"Old Timey Mono"'],['Thin Type','"Cutive Mono"'],['Wide Type','Cutive'],['Courier Bold','"Courier Prime"',700],
// 진짜 한글 글꼴: 영문으로 바꾸지 않고 쓴 글 그대로 보여 준다. 넷째는 단추에 쓰는 작은 글꼴(이름만 담음), 다섯째 'o'는 옛한글까지 되는 글꼴, 'k'는 오늘 한글만 되는 글꼴
['위홈 정음','WJJeongeum',400,'"kb-jeongeum"','o'],['위홈 고듬','WJGodum',400,'"kb-godum"','o'],['상상토끼 꽃길','SangSangFlowerRoad',400,'"Gothic A1"','k'],['나눔명조 옛한글','NanumMyeongjoYet',400,'"Gothic A1"','o'],
['검은고딕','"Black Han Sans"',400,'"kb-black-han-sans"','k'],['주아','Jua',400,'"kb-jua"','k'],['송명','"Song Myung"',400,'"kb-song-myung"','k'],['개구','Gaegu',400,'"kb-gaegu-bold"','k']],LN=F.findIndex(f=>f[4]),GD=F.findIndex(f=>f[1]=='WJGodum');
// 글을 온글자로 나눈다. 옛한글은 첫소리, 가온소리, 끝소리, 방점이 따로 적히므로 하나로 묶는다
const chars=t=>t.match(/(?:[\u1100-\u115f\ua960-\ua97c]+[\u1160-\u11a7\ud7b0-\ud7c6]+[\u11a8-\u11ff\ud7cb-\ud7fb]*|[가-힣][\u11a8-\u11ff\ud7cb-\ud7fb]*)[\u302e\u302f]?|[^]/gu)||[];
const old=t=>/[\u1100-\u11ff\ua960-\ua97c\ud7b0-\ud7fb\u302e\u302f\u3165-\u318c]/.test(t),isK=()=>!S.mf&&!!F[S.font][4];
// 조각 = [글자, 오른쪽으로 90° 돌린 횟수, 크기]. d: c 세로 쌓기, r 가로 놓기, k 겹치기(ㅋ), p ㅍ
const P=(...p)=>({d:'r',p}),C=(...p)=>({d:'c',p});
const M={'ㄱ':[P(['L',2])],'ㄴ':[P(['L',0])],'ㄷ':[P(['U',1]),P(['C',0])],'ㄹ':[P(['Z',0]),P(['S',0]),P(['N',1])],'ㅁ':[P(['D',0]),P(['M',0])],
'ㅂ':[P(['A',2]),P(['B',0]),P(['H',0])],'ㅅ':[P(['V',2]),P(['A',0])],'ㅇ':[P(['O',0]),P(['Q',0])],'ㅈ':[P(['K',1]),{d:'c',g:-.02,p:[['T',0,.75],['V',2,.75]]}],'ㅊ':[C(['T',2,.6],['V',2,.85])],
'ㅋ':[{d:'k',p:[['L',2],['I',1,.62]]},P(['K',0])],'ㅌ':[P(['E',0])],'ㅍ':[{d:'p',p:[['T',0,.8],['T',0,.8],['I',1,1.15]]},P(['P',1])],'ㅎ':[C(['T',2,.55],['O',0,.9])],'ㆍ':[P(['.',0]),P(['O',0,.35])],
'ㅏ':[P(['T',3])],'ㅑ':[P(['F',0])],'ㅓ':[P(['T',1])],'ㅕ':[P(['F',2])],'ㅗ':[P(['T',2])],'ㅛ':[P(['F',3])],'ㅜ':[P(['T',0])],'ㅠ':[P(['F',1])],'ㅡ':[P(['I',1,1.15])],'ㅣ':[P(['I',0,1.1])],
'ㅐ':[P(['H',0])]};
// 옛 낱자의 짝. ㅿ은 세모 밑을 가로줄로 막고, ㆁ은 ㅇ에 꼭지를, ㆆ은 ㅇ에 가로줄을 얹는다(ㅎ에서 꼭지를 뺀 꼴). ㅸㅱㆄㅹᄛ은 아래에 작은 ㅇ을 단다
Object.assign(M,{'ㅿ':[{d:'c',g:.02,p:[['V',2],['I',1,.95]]}],'ㆁ':[{d:'c',g:-.02,p:[['I',0,.4],['O',0,.9]]}],'ㆆ':[C(['I',1,.8],['O',0,.85])]});
const LT={'ㅸ':'ㅂ','ㅱ':'ㅁ','ㆄ':'ㅍ','ㅹ':'ㅃ','ᄛ':'ㄹ'};
// 첫가끝과 옛 낱자를 기본 낱자의 나열로 푼다(유니코드 이름에서 만든 표). 치두음과 정치음은 영문 짝이 없어 비워 두고, 그 글자는 고듬으로 쓴다
const OJ=new Map();for(const[a,s]of[[0x1100,'ㄱ ㄱㄱ ㄴ ㄷ ㄷㄷ ㄹ ㅁ ㅂ ㅂㅂ ㅅ ㅅㅅ ㅇ ㅈ ㅈㅈ ㅊ ㅋ ㅌ ㅍ ㅎ'],[0x1113,'ㄴㄱ ㄴㄴ ㄴㄷ ㄴㅂ ㄷㄱ ㄹㄴ ㄹㄹ ㄹㅎ ᄛ ㅁㅂ ㅱ ㅂㄱ ㅂㄴ ㅂㄷ ㅂㅅ ㅂㅅㄱ ㅂㅅㄷ ㅂㅅㅂ ㅂㅅㅅ ㅂㅅㅈ ㅂㅈ ㅂㅊ ㅂㅌ ㅂㅍ ㅸ ㅹ ㅅㄱ ㅅㄴ ㅅㄷ ㅅㄹ ㅅㅁ ㅅㅂ ㅅㅂㄱ ㅅㅅㅅ ㅅㅇ ㅅㅈ ㅅㅊ ㅅㅋ ㅅㅌ ㅅㅍ ㅅㅎ     ㅿ ㅇㄱ ㅇㄷ ㅇㅁ ㅇㅂ ㅇㅅ ㅇㅿ ㅇㅇ ㅇㅈ ㅇㅊ ㅇㅌ ㅇㅍ ㆁ ㅈㅇ     ㅊㅋ ㅊㅎ   ㅍㅂ ㆄ ㅎㅎ ㆆ ㄱㄷ ㄴㅅ ㄴㅈ ㄴㅎ ㄷㄹ'],[0x1161,'ㅏ ㅐ ㅑ ㅑㅣ ㅓ ㅓㅣ ㅕ ㅕㅣ ㅗ ㅗㅏ ㅗㅐ ㅗㅣ ㅛ ㅜ ㅜㅓ ㅜㅓㅣ ㅜㅣ ㅠ ㅡ ㅡㅣ ㅣ ㅏㅗ ㅏㅜ ㅑㅗ ㅑㅛ ㅓㅗ ㅓㅜ ㅓㅡ ㅕㅗ ㅕㅜ ㅗㅓ ㅗㅓㅣ ㅗㅕㅣ ㅗㅗ ㅗㅜ ㅛㅑ ㅛㅑㅣ ㅛㅕ ㅛㅗ ㅛㅣ ㅜㅏ ㅜㅐ ㅜㅓㅡ ㅜㅕㅣ ㅜㅜ ㅠㅏ ㅠㅓ ㅠㅓㅣ ㅠㅕ ㅠㅕㅣ ㅠㅜ ㅠㅣ ㅡㅜ ㅡㅡ ㅡㅣㅜ ㅣㅏ ㅣㅑ ㅣㅗ ㅣㅜ ㅣㅡ ㅣㆍ ㆍ ㆍㅓ ㆍㅜ ㆍㅣ ㆍㆍ ㅏㅡ ㅑㅜ ㅕㅑ ㅗㅑ ㅗㅑㅣ'],[0x11a8,'ㄱ ㄱㄱ ㄱㅅ ㄴ ㄴㅈ ㄴㅎ ㄷ ㄹ ㄹㄱ ㄹㅁ ㄹㅂ ㄹㅅ ㄹㅌ ㄹㅍ ㄹㅎ ㅁ ㅂ ㅂㅅ ㅅ ㅅㅅ ㅇ ㅈ ㅊ ㅋ ㅌ ㅍ ㅎ ㄱㄹ ㄱㅅㄱ ㄴㄱ ㄴㄷ ㄴㅅ ㄴㅿ ㄴㅌ ㄷㄱ ㄷㄹ ㄹㄱㅅ ㄹㄴ ㄹㄷ ㄹㄷㅎ ㄹㄹ ㄹㅁㄱ ㄹㅁㅅ ㄹㅂㅅ ㄹㅂㅎ ㄹㅸ ㄹㅅㅅ ㄹㅿ ㄹㅋ ㄹㆆ ㅁㄱ ㅁㄹ ㅁㅂ ㅁㅅ ㅁㅅㅅ ㅁㅿ ㅁㅊ ㅁㅎ ㅱ ㅂㄹ ㅂㅍ ㅂㅎ ㅸ ㅅㄱ ㅅㄷ ㅅㄹ ㅅㅂ ㅿ ㅇㄱ ㅇㄱㄱ ㅇㅇ ㅇㅋ ㆁ ㆁㅅ ㆁㅿ ㅍㅂ ㆄ ㅎㄴ ㅎㄹ ㅎㅁ ㅎㅂ ㆆ ㄱㄴ ㄱㅂ ㄱㅊ ㄱㅋ ㄱㅎ ㄴㄴ'],[0xa960,'ㄷㅁ ㄷㅂ ㄷㅅ ㄷㅈ ㄹㄱ ㄹㄱㄱ ㄹㄷ ㄹㄷㄷ ㄹㅁ ㄹㅂ ㄹㅂㅂ ㄹㅸ ㄹㅅ ㄹㅈ ㄹㅋ ㅁㄱ ㅁㄷ ㅁㅅ ㅂㅅㅌ ㅂㅋ ㅂㅎ ㅅㅅㅂ ㅇㄹ ㅇㅎ ㅈㅈㅎ ㅌㅌ ㅍㅎ ㅎㅅ ㆆㆆ'],[0xd7b0,'ㅗㅕ ㅗㅗㅣ ㅛㅏ ㅛㅐ ㅛㅓ ㅜㅕ ㅜㅣㅣ ㅠㅐ ㅠㅗ ㅡㅏ ㅡㅓ ㅡㅓㅣ ㅡㅗ ㅣㅑㅗ ㅣㅑㅣ ㅣㅕ ㅣㅕㅣ ㅣㅗㅣ ㅣㅛ ㅣㅠ ㅣㅣ ㆍㅏ ㆍㅓㅣ'],[0xd7cb,'ㄴㄹ ㄴㅊ ㄷㄷ ㄷㄷㅂ ㄷㅂ ㄷㅅ ㄷㅅㄱ ㄷㅈ ㄷㅊ ㄷㅌ ㄹㄱㄱ ㄹㄱㅎ ㄹㄹㅋ ㄹㅁㅎ ㄹㅂㄷ ㄹㅂㅍ ㄹㆁ ㄹㆆㅎ ᄛ ㅁㄴ ㅁㄴㄴ ㅁㅁ ㅁㅂㅅ ㅁㅈ ㅂㄷ ㅂㄹㅍ ㅂㅁ ㅂㅂ ㅂㅅㄷ ㅂㅈ ㅂㅊ ㅅㅁ ㅅㅸ ㅅㅅㄱ ㅅㅅㄷ ㅅㅿ ㅅㅈ ㅅㅊ ㅅㅌ ㅅㅎ ㅿㅂ ㅿㅸ ㆁㅁ ㆁㅎ ㅈㅂ ㅈㅂㅂ ㅈㅈ ㅍㅅ ㅍㅌ'],[0x3165,'ㄴㄴ ㄴㄷ ㄴㅅ ㄴㅿ ㄹㄱㅅ ㄹㄷ ㄹㅂㅅ ㄹㅿ ㄹㆆ ㅁㅂ ㅁㅅ ㅁㅿ ㅱ ㅂㄱ ㅂㄷ ㅂㅅㄱ ㅂㅅㄷ ㅂㅈ ㅂㅌ ㅸ ㅹ ㅅㄱ ㅅㄴ ㅅㄷ ㅅㅂ ㅅㅈ ㅿ ㅇㅇ ㆁ ㆁㅅ ㆁㅿ ㆄ ㅎㅎ ㆆ ㅛㅑ ㅛㅑㅣ ㅛㅣ ㅠㅕ ㅠㅕㅣ ㅠㅣ ㆍ ㆍㅣ']])s.split(' ').forEach((x,i)=>x&&OJ.set(String.fromCharCode(a+i),x));
// 예외 모양: S.ex 에 든 낱자만 기본 대신 이 모양으로 쓴다. d:'f' 위아래 가로줄 사이에 세로줄 둘
const EX={'ㅆ':P(['W',2]),'ㅅ':P(['Y',2]),'ㅍ':{d:'f',p:[['I',1,1],['I',0,.6],['I',0,.6],['I',1,1]]},'ㅎ':C(['I',1,.45],['I',1,.8],['O',0,.8])};
const X={'ㄲ':'ㄱㄱ','ㄸ':'ㄷㄷ','ㅃ':'ㅂㅂ','ㅆ':'ㅅㅅ','ㅉ':'ㅈㅈ','ㅒ':'ㅑㅣ','ㅔ':'ㅓㅣ','ㅖ':'ㅕㅣ','ㄳ':'ㄱㅅ','ㄵ':'ㄴㅈ','ㄶ':'ㄴㅎ','ㄺ':'ㄹㄱ','ㄻ':'ㄹㅁ','ㄼ':'ㄹㅂ','ㄽ':'ㄹㅅ','ㄾ':'ㄹㅌ','ㄿ':'ㄹㅍ','ㅀ':'ㄹㅎ','ㅄ':'ㅂㅅ'};
const V2={'ㅘ':'ㅗㅏ','ㅙ':'ㅗㅐ','ㅚ':'ㅗㅣ','ㅝ':'ㅜㅓ','ㅞ':'ㅜㅔ','ㅟ':'ㅜㅣ','ㅢ':'ㅡㅣ'};
const CH=[...'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ'],JU=[...'ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ'],JO=['',...'ㄱㄲㄳㄴㄵㄶㄷㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅄㅅㅆㅇㅈㅊㅋㅌㅍㅎ'];
const G1=[...'ㄱㄴㄷㄹㅁㅂㅅㅇㅈㅊㅋㅌㅍㅎㆍㅏㅑㅓㅕㅗㅛㅜㅠㅡㅣ'],G2=[...'ㄲㄸㅃㅆㅉㅐㅒㅔㅖㅘㅙㅚㅝㅞㅟㅢ'];
const COL={O:'#4b942c',Q:'#4b942c',T:'#74141f',F:'#3b8a3a',L:'#5aa9dc',V:'#9a3d72',W:'#9a3d72',Y:'#9a3d72',Z:'#3b8a3a',S:'#3b8a3a',N:'#3b8a3a',H:'#b8392b',K:'#17171a',U:'#17171a',C:'#17171a',D:'#17205f',M:'#17205f',I:'#17205f',A:'#17205f',B:'#17205f',E:'#df6f2b',P:'#df6f2b','.':'#b8392b'};
// 원세네 하초빨: 원·하늘 파랑, 세모·사람 초록, 네모·땅 빨강
const HB='#0095E0',HG='#00994D',HR='#E5202B',INK='#17171a';
const root=j=>'ㅇㅎㆍㆁㆆ'.includes(j)?HB:'ㅅㅈㅊㅿㅏㅑㅓㅕㅣㅐ'.includes(j)?HG:HR;
const form=c=>'OQCSUDBP.'.includes(c)?HB:'AVKZMNWY'.includes(c)?HG:HR;
// 그대로 쓴 영문과 숫자, 기호: 낱자가 없으므로 하초빨은 영문 꼴로, 첫가끝은 글자 차례대로 하늘색·초록·빨강을 돌려 쓰고, 색 묶음은 앞 글자와 다른 색을 고른다
const lead=c=>{const n=c.charCodeAt(0),k=n-0xAC00;return k>=0&&k<11172?CH[k/588|0]:n>=0x1100&&n<0x1113?CH[n-0x1100]:/[\u1140\u113c-\u113f\u114e-\u1155ㅿ]/.test(c)?'ㅅ':/[\u1147\u114c\u1158\u1159ㆀㆁㆅㆆ]/.test(c)?'ㅇ':/[ㄱ-ㆍ]/.test(c)?c[0]:old(c)?'ㅁ':0};
const plainHue=p=>{const c=p.c.toUpperCase(),i=p.i??0,k=i%3,f=lead(c)?root((X[lead(c)]||lead(c))[0]):'GJ035689'.includes(c)?HB:'X247'.includes(c)?HG:form(c);if(S.col<2)return f;if(S.col==2)return COL[c]||['#4b942c','#b8392b','#17205f','#df6f2b','#5aa9dc','#9a3d72'][i%6];if(S.col==3)return S.ink;if(S.col==4)return FAM[k][0];if(S.col==5)return shade(k,i);
 const q=PAL[S.col-6],L=q.length,m=mix['n'+S.col+'_'+S.tone]??=[];while(m.length<=i){const n=m.length;let c=rnd(n*3+S.col,S.tone*13+7)*L|0;while(c==m[n-1]||c==m[n-2])c=(c+1)%L;m.push(c)}return q[m[i]]};
const hue=p=>see(hue0(p)),hue0=p=>!p.j?plainHue(p):[root(p.j),form(p.c),p.c=='O'&&p.f?'#df6f2b':COL[p.c]||INK,S.ink,FAM[part(p)][0],shade(part(p),p.i),S.col>5?pal(part(p),p.i):0][Math.min(S.col,6)];
// 첫가끝: 첫소리 하늘색, 가온소리 초록, 끝소리 빨강. 섞기는 같은 계열 안에서 고르되 이웃한 글자와 겹치지 않게 한다
const FAM=[['#0095E0','#0067B8','#1B3F94','#35B4E8','#00A3C4'],['#00994D','#00703C','#5DAE2E','#12A583','#3F7D20'],['#E5202B','#B0142B','#F0563A','#E23E6D','#C93A1E']];
const part=p=>p.f?2:p.v||/[ㅏ-ㅣ]/.test(p.j)?1:0;let mix={};
const shade=(k,i)=>{if(i==null)return FAM[k][0];const m=mix[k+'_'+S.tone]??=[];while(m.length<=i){const n=m.length,r=rnd(n*3+k+S.tone*53,k*7+S.tone);m.push(n?(m[n-1]+1+(r*4|0))%5:r*5|0)}return FAM[k][m[i]]};
// 색 묶음(S.col 6부터). 서울색은 서울시가 정한 해마다의 서울색(2024 스카이코랄, 2025 그린오로라, 2026 모닝옐로우, 2027 블룸레드)과 하늘색. 나머지는 눈으로 고른 색이다
const PAL=[
 ['#D7263D','#1D4E9E','#F0A81C','#1B1B1F','#2F8F6B','#8E3B6E'], // 전통색: 홍, 쪽빛, 치자, 먹, 비취, 자주
 ['#D8452E','#2F7D62','#2459A6','#F08A24','#7A3526','#4FA58A','#E3B23C'], // 단청색: 주홍, 뇌록, 양청, 장단, 석간주, 옥색, 황
 ['#EF3340','#FE9C00','#00B493','#F8496C','#2E8FD6'], // 서울색
 ['#F49AC1','#2B6CB0','#D9A21B','#4C9A4A','#FF7A59','#5B6B8C'], // 여의도색: 벚꽃, 한강, 황금빛 높은 집, 공원, 노을, 유리벽
 ['#7B2FBE','#A566E8','#4B1E8A','#C08BF0','#5E35B1'], // BTS색: 보라
 ['#111111','#FF5FA2','#F792BF','#2B2B2B','#E6337F'], // 블랙핑크색
 ['#FF4F9A','#25C4E8','#FFB300','#8E5BFF','#3CCB5A','#FF6B35']]; // 캔디색
// 요즘 색 묶음(S.col 13부터)은 어울리는 바탕색이 함께 온다. 새로 넣을 때는 맨 뒤에 붙인다: 차례가 링크에 남는다
// 아쿠아는 팬톤 2027 올해의 색 아쿠아 스플래시(#85CED1), 자두·와사비와 시원한 파랑은 핀터레스트 팔레트 2026의 다섯 색. 나머지는 2026~2027 유행색 기사(햇빛에 바랜 파스텔, 자두, 석류, 겨자, 로열 퍼플과 빨강, 검정과 금색)를 보고 고른 색이다
const NEW=[['아쿠아','#85CED1',['#12343B','#B3261E','#5B2A86','#0B5563','#8A2F0B']],
 ['자두·와사비','#351E28',['#D7EFFF','#E9F056','#FF5C34','#AEB8A0']],
 ['시원한 파랑','#D7EFFF',['#351E28','#E8481F','#5A6B3F','#8A2F52','#2B6CB0']],
 ['바랜 파스텔','#FFF6E9',['#E07F7D','#6F9CC0','#A98BC9','#7BA87C','#D9973F']],
 ['네온 밤','#0D0B1E',['#FF2E93','#00F0FF','#F9F871','#7CFF6B','#A974FF']],
 ['노을','#2B1055',['#FF6B6B','#FFB347','#FFD97D','#FF8FAB','#C77DFF']],
 ['딸기우유','#FFE3EC',['#D81E5B','#F0567F','#8C1C3F','#B23A48','#FF4D80']],
 ['말차','#EEF3DC',['#4F6F2E','#7A9A3B','#2F4A22','#B5651D','#9A8F3C']],
 ['민트초코','#C9F2E1',['#4A2C2A','#8A5140','#0E6B5C','#2D1B1A']],
 ['자두와 석류','#F6E9DD',['#5A1F47','#B3123A','#C9821A','#7A3E65','#4B6B3C']],
 ['레트로','#FFF1D6',['#E4572E','#DE9A0B','#2E86AB','#29335C','#A23B72']],
 ['로열 퍼플','#F3E8FF',['#5B21B6','#E11D2E','#7C3AED','#B91C4B']],
 ['검정과 금색','#111111',['#D4AF37','#F5E6B3','#B8892B','#FFF7DC']]];
for(const n of NEW)PAL.push(n[2]);
// 바탕색(S.bg). 흰 바탕에서는 색을 그대로 쓰고, 다른 바탕에서는 묻히는 색만 밝게 또는 어둡게 옮긴다
const WHITE='#ffffff',BGS=['#ffffff','#fff6e9','#ffe3ec','#ffd84d','#ffb59e','#c9f2e1','#85ced1','#d7efff','#d9c9ff','#e5202b','#0067b8','#1f6b45','#351e28','#2b1055','#111111'];
const rgb=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),lum=c=>{const[r,g,b]=rgb(c).map(v=>(v/=255)<=.03928?v/12.92:((v+.055)/1.055)**2.4);return .2126*r+.7152*g+.0722*b};
const far=(a,b)=>{const x=lum(a),y=lum(b);return(Math.max(x,y)+.05)/(Math.min(x,y)+.05)};let seen={};
const see=(c,min=2.3)=>{if(S.bg==WHITE||!/^#[0-9a-f]{6}$/i.test(c))return c;const k=S.bg+c+min;if(seen[k])return seen[k];const to=lum(S.bg)>.3?0:255;let q=c;for(let t=.08;far(q,S.bg)<min&&t<=1.01;t+=.08)q='#'+rgb(c).map(v=>Math.round(v+(to-v)*Math.min(1,t)).toString(16).padStart(2,'0')).join('');return seen[k]=q};
// 이웃한 조각끼리 같은 색이 되지 않게 차례로 고른다. ‘색 다시 섞기’는 S.tone 을 바꾼다
const pal=(k,i)=>{const q=PAL[S.col-6],L=q.length;if(i==null)return q[k];const m=mix['p'+S.col+'_'+S.tone]??=[];while(m.length<=i*3+k){const n=m.length;let c=rnd(n*3+S.col,S.tone*13+5)*L|0;while(c==m[n-1]||c==m[n-2])c=(c+1)%L;m.push(c)}return q[m[i*3+k]]};
let eq=false; // 모든 영문을 같은 크기로
const S={text:'',font:0,lay:0,same:false,col:0,amt:100,seed:1,cap:true,how:true,sig:true,one:false,shape:1,size:120,tone:1,mid:50,up:65,oh:0,ohc:0,ohw:0,fl:0,tri:0,sq:0,sv:1,ss:false,ex:'',mf:0,mx:25,fs:1,rv:1,ink:'#000000',bg:'#ffffff',alt:{}};
const BASE=structuredClone(S); // 링크에 담을 때 견주는 처음 값. 바꾸면 전에 보낸 링크가 다르게 열린다
// 한글.love 첫 화면: 사용자가 고른 그림(새해 복 많이 받으세요 2027)과 같은 설정. 좁은 화면에서는 줄이 더 나뉘지 않게 작게 쓴다
// '많이' 뒤의 빈칸은 글자 차례를 맞춰 기울기와 색이 그림과 같게 하려고 둔 것이다
Object.assign(S,{font:F.findIndex(f=>f[0]=='Monoton'),lay:1,same:true,col:5,cap:false,how:false,oh:3,ohw:1,size:120});
const FIRST=structuredClone(S); // 첫 화면 값. 예시(window.totlliz)의 바탕
const OLD='영어 없이 살면 안 되나요\n사랑해요 훈민정음'; // 예전 첫 화면이 그대로 저장된 경우에는 새 첫 화면을 보여 준다
const first=o=>o?.text===OLD||o?.text?.replace(/\s/g,'')==='새해복많이받으세요2027'&&!o.oh&&!o.mf&&!o.ex&&!Object.values(o.alt||{}).some(Boolean)&&['font','lay','same','col','seed','tone'].every(k=>o[k]===S[k]);
const load=o=>{if(o&&typeof o=='object'&&!('lay'in o))o={...o,lay:+!!(o.mode||o.tilt),col:o.color===false?3:0};if(o&&typeof o=='object')for(const k in S)if(typeof o[k]==typeof S[k]&&o[k]!==null)S[k]=o[k];if(!F[S.font])S.font=0;if(!/^#[0-9a-f]{6}$/i.test(S.ink))S.ink='#000000';if(!/^#[0-9a-f]{6}$/i.test(S.bg))S.bg='#ffffff';S.ex=[...S.ex].filter(j=>EX[j]).join('')};
const SIZE=S.size;
// 한글.love: 주소 뒤 #s= 에 쓴 말과 고른 모양이 담긴 링크로 열면 그것을 먼저 보여 준다. 고치기 전에는 그 사람이 전에 쓴 것을 덮어쓰지 않는다(guest)
const top_=()=>{try{parent.location.hash;return parent}catch(e){return window}},shared=()=>/^#s=([\w-]+)$/.exec(top_().location.hash)?.[1];
const pack=()=>{const d={};for(const k in BASE)if(k=='text'||k=='size'?k=='text'||S.size!=SIZE:JSON.stringify(S[k])!=JSON.stringify(BASE[k]))d[k]=S[k];return btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(d)))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')};
const unpack=z=>{const o=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(z.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0))));if(!o||typeof o!='object'||typeof o.text!='string')throw 0;
 const n={...structuredClone(BASE),size:SIZE};for(const k in BASE)if(typeof o[k]==typeof BASE[k]&&o[k]!==null)n[k]=o[k];
 for(const[k,a,b]of[['size',50,260],['amt',20,160],['mid',0,100],['up',0,100],['lay',0,4],['col',0,5+PAL.length],['oh',0,7],['ohc',0,1],['ohw',0,1],['mf',0,2],['mx',1,LN],['shape',0,2],['font',0,F.length-1],['seed',1,997],['tone',1,997],['fs',1,997],['rv',1,997],['sv',1,997],['fl',0,5],['tri',0,8],['sq',0,9]])n[k]=Math.min(b,Math.max(a,Math.round(n[k])||0));
 for(const k of['ink','bg'])if(!/^#[0-9a-f]{6}$/i.test(n[k]))n[k]=BASE[k];n.text=n.text.slice(0,500);n.alt=Object.fromEntries(Object.entries(n.alt).filter(([j,v])=>M[j]&&[0,1,2,3].includes(v)));return n};
const g=document.createElement('canvas').getContext('2d');let cache={};
// 글꼴 섞기(S.mf): 0 하나로, 1 한글 한 자마다, 2 영문 한 자마다. 스물다섯 글꼴을 섞어 한 벌씩 돌려 쓰므로 이웃한 글자는 같은 글꼴이 아니다. S.fs 는 누를 때마다 바뀐다
let pn=0,fK,fL;const mixF=()=>{if(!S.mf||si<0)return S.font;const n=S.mf==1?si:si*16+pn++;if(fK!==S.fs){fK=S.fs;fL=[]}
 while(fL.length<=n){const q=fL.length,b=F.slice(0,S.mx).map((_,i)=>i);for(let i=b.length-1;i;i--){const j=rnd(q+i+1,S.fs*11+5)*(i+1)|0;[b[i],b[j]]=[b[j],b[i]]}if(b[0]==fL.at(-1))b.push(b.shift());fL.push(...b)}return fL[n]};
const fam=(i=S.font,t=S.text)=>{const f=F[i];return[f[2]||400,f[1]+(old(t)&&i!=GD?',WJGodum':'')+',serif']};
function glyph(c,i=S.font){const k=i+'_'+c;if(cache[k])return cache[k];const[w,f]=fam(i);g.font=`${w} 200px ${f}`;
 if(F[i][4]){const a=g.measureText('한'),u=a.actualBoundingBoxAscent+a.actualBoundingBoxDescent,d=g.measureText(c).width;return cache[k]={w:d/u,h:1.06,x:d/2/u,y:(a.actualBoundingBoxDescent-a.actualBoundingBoxAscent)/2/u,em:200/u}}
 const m=g.measureText(c),cap=g.measureText('H').actualBoundingBoxAscent;
 return cache[k]={w:(m.actualBoundingBoxLeft+m.actualBoundingBoxRight)/cap,h:(m.actualBoundingBoxAscent+m.actualBoundingBoxDescent)/cap,x:(m.actualBoundingBoxRight-m.actualBoundingBoxLeft)/2/cap,y:(m.actualBoundingBoxDescent-m.actualBoundingBoxAscent)/2/cap,em:200/cap}}
// 상자: {w,h,a:[{c,r,s,x,y}]}, x·y 는 상자 왼쪽 위에서 글자 가운데까지
const piece=([c,r,s=1],ft)=>{if(eq)s=1;ft=typeof ft=='number'?ft:mixF();const m=glyph(c,ft),w=(r%2?m.h:m.w)*s,h=(r%2?m.w:m.h)*s;return{w,h,a:[{c,r,s,ft,x:w/2,y:h/2}]}};
// 한글 글꼴로 쓰는 온글자 하나. 고른 글꼴에 옛한글이 없으면 그 글자만 고듬으로 쓴다
const whole=ch=>({...piece([ch,0],isK()&&(F[S.font][4]=='o'||!old(ch))?S.font:GD),k:1});
const at=(n,x,y)=>n.a.map(p=>({...p,x:p.x+x,y:p.y+y}));
const sc=(n,k)=>eq?n:({w:n.w*k,h:n.h*k,a:n.a.map(p=>({...p,s:p.s*k,x:p.x*k,y:p.y*k}))});
const row=(ns,q=.12)=>{const h=Math.max(...ns.map(n=>n.h));let x=0,a=[];for(const n of ns){a.push(...at(n,x,(h-n.h)/2));x+=n.w+q}return{w:x-q,h,a}};
const col=(ns,q=.1)=>{const w=Math.max(...ns.map(n=>n.w));let y=0,a=[];for(const n of ns){a.push(...at(n,(w-n.w)/2,y));y+=n.h+q}return{w,h:y-q,a}};
// ㅅ 섞기(S.alt['ㅅ']==2): 글에서 몇 번째 ㅅ인지 세어 둘씩 짝짓고, 짝마다 V와 A의 앞뒤를 무작위로 정한다. si 지금 그리는 글자의 차례(-1 은 표), sn 그 글자 안에서 몇 번째 ㅅ. ㅆ은 하나로 센다. S.ss 가 false 면 V와 A를 하나씩(뒤 글자는 차례에 .5를 더해 표시), true 면 같은 글자를 되풀이한다
let si=-1,sn=0,sT,sN;const nS=c=>{const k=c.charCodeAt(0)-0xAC00,f=j=>+(j=='ㅅ'||!!X[j]?.includes('ㅅ'));return k>=0&&k<11172?f(CH[k/588|0])+f(JO[k%28]):f(c)};
const sAt=i=>{if(sT!==S.text){sT=S.text;sN=[0];for(const c of chars(S.text.replace(/\n/g,'')))sN.push(sN.at(-1)+nS(c))}return sN[i]|0};
const sMix=(n,v)=>(n+(rnd((n>>1)+1,v*7+3)<.5))%2;
// ㄹ 섞기(S.alt['ㄹ']==3): 글에서 몇 번째 ㄹ인지 세어 Z·N·S 가운데 무작위로 고르되 바로 앞 ㄹ과는 다르게 한다. S.rv 는 누를 때마다 바뀐다
let rn=0,rT,rN;const nR=c=>{const k=c.charCodeAt(0)-0xAC00;return k>=0&&k<11172?+((k/588|0)==5)+ +/[ㄹㄺ-ㅀ]/.test(JO[k%28]):+/[ㄹㄺ-ㅀ]/.test(c)};
const rAt=i=>{if(rT!==S.text){rT=S.text;rN=[0];for(const c of chars(S.text.replace(/\n/g,'')))rN.push(rN.at(-1)+nR(c))}return rN[i]|0};
const rMix=(n,v)=>{let k=rnd(1,v*13+2)*3|0;for(let i=1;i<=n;i++)k=(k+1+(rnd(i+1,v*13+2)*2|0))%3;return k};
const pick=(j,n)=>S.ex.includes(j)?EX[j]:j=='ㄹ'&&S.alt[j]==3?M[j][si<0?0:rMix(rAt(si)+(n|0),S.rv)]:j=='ㅅ'&&S.alt[j]==2?M[j][((si<0?0:sMix(sAt(si)+Math.floor(n??0),S.sv))+(n%1>0))%2]:M[j][(S.alt[j]|0)%M[j].length];
function jamo(j,o){o??=j=='ㅅ'||j=='ㅆ'?sn++:j=='ㄹ'?rn++:0;const n=jam(j,o);if(M[j]||S.ex.includes(j)){const g='kpf'.includes(pick(j,o).d)?{}:0;n.a.forEach(p=>{p.j=j=='ㅆ'?'ㅅ':j;p.u=g})}return n}
function jam(j,o){
 if(LT[j])return col([sc(jamo(LT[j]),.8),sc(jamo('ㅇ'),.5)],.05);
 if(X[j]&&!S.ex.includes(j))return row([...X[j]].map((q,i)=>j=='ㅆ'?jamo(q,o+(i&&!S.ss?.5:0)):jamo(q)),.06);
 if(V2[j]){const[a,b]=V2[j];return row([col([jamo(a)]),jamo(b)],.08)}
 const s=pick(j,o),n=s.p.map(j=='ㆍ'?q=>{const e=eq;eq=false;const b=piece(q);eq=e;return b}:q=>piece(q));
 if(s.d=='c')return col(n,s.g??.05);
 if(s.d=='k'){const[a,b]=n;return{w:a.w,h:a.h,a:[...a.a,...at(b,-.04,a.h*.5-b.h/2+.04)]}}
 if(s.d=='f')return col([n[0],row(n.slice(1,3),.2),n[3]],-.04);
 if(s.d=='p')return col([row(n.slice(0,2),-.04),n[2]],-.03);
 return row(n)}
// 옛한글 온글자를 [첫소리들, 가온소리들, 끝소리들, 방점 수]로 나눈다. 영문 짝이 없는 낱자가 있으면 null
function split(ch){if(!old(ch))return null;const r=['','','',0];for(const c of ch){const k=c.charCodeAt(0),n=k-0xAC00;
  if(n>=0&&n<11172){const v=JU[(n%588)/28|0];r[0]+=CH[n/588|0];r[1]+=V2[v]||v;r[2]+=JO[n%28]}
  else if(k==0x302e||k==0x302f)r[3]=k-0x302d;else if(k==0x115f||k==0x1160);
  else{const x=OJ.get(c);if(!x)return null;r[k>0x3130&&k<0x3200?/[ㅏ-ㅣㆍ]/.test(x)?1:0:k<0x1160||k>=0xa960&&k<0xa97d?0:k<0x11a8||k>=0xd7b0&&k<0xd7c7?1:2]+=x}}
 return r[0]||r[1]?r:null}
function ol(ch,flat){const[a,v,f,d]=split(ch),cl=s=>row([...s].map(j=>jamo(j)),.06),vs=[...v].map(j=>{const n=j=='ㆍ'?big(jamo(j),.27):jamo(j);n.a.forEach(p=>p.v=1);return n}),lo=vs.filter((_,i)=>'ㅗㅛㅜㅠㅡㆍ'.includes(v[i])),hi=vs.filter((_,i)=>!'ㅗㅛㅜㅠㅡㆍ'.includes(v[i]));let b;
 const I=a?[cl(a)]:[],e=f?sc(cl(f),.9):0;if(e)e.a.forEach(p=>p.f=1);
 if(flat)b=row([...I,...vs,...(e?[e]:[])],.17);else{b=lo.length?col([...I,...lo.map(n=>sc(n,.9))]):I[0];if(hi.length)b=row([...(b?[b]:[]),...hi.map(n=>sc(n,lo.length?1.25:1))],.12);if(e)b=col([b,e],.13)}
 if(d){const t=col(Array.from({length:d},()=>big(jamo('ㆍ'),.22)),.16);b=row([t,b],.16)}return b}
// 점은 글꼴마다 크기가 달라, 작으면 보일 만큼 키운다
const big=(n,w)=>{const k=Math.max(1,w/n.w);return{w:n.w*k,h:n.h*k,a:n.a.map(p=>({...p,s:p.s*k,x:p.x*k,y:p.y*k}))}};
function syl(ch){sn=pn=rn=0;if(split(ch)&&!M[ch])return ol(ch);const n=ch.charCodeAt(0)-0xAC00;
 if(n<0||n>11171||isNaN(n))return M[ch]||X[ch]||V2[ch]?jamo(ch):old(ch)?whole(ch):piece([ch,0]);
 const c=CH[n/588|0],v=JU[(n%588)/28|0],f=JO[n%28];let b;const I=jamo(c);
 if(V2[v]){const[h,w]=V2[v];const L=col([I,sc(jamo(h),h=='ㅡ'?1:.85)]);b=row([L,sc(jamo(w),1.35)],.12)}
 else if('ㅗㅛㅜㅠㅡ'.includes(v))b=col([I,v=='ㅡ'?jamo(v):sc(jamo(v),.9)]);
 else b=row([I,jamo(v)],.12);
 if(f){const e=sc(jamo(f),.9);e.a.forEach(p=>p.f=1);b=col([b,e],.13)}
 return b}
// 풀어쓰기: 낱자를 옆으로 늘어놓고 밑줄을 맞춘다
function lin(ch){sn=pn=rn=0;if(split(ch)&&!M[ch])return ol(ch,1);const n=ch.charCodeAt(0)-0xAC00;if(!(n>=0&&n<=11171))return syl(ch);
 const f=JO[n%28],js=[CH[n/588|0],JU[(n%588)/28|0],...(f?[f]:[])].flatMap(j=>V2[j]?[...V2[j]]:[j]).map(j=>jamo(j)).map(b=>sc(b,Math.min(1,1.3/b.h)));if(f)js.at(-1).a.forEach(p=>p.f=1);
 const H=Math.max(1,...js.map(b=>b.h));let x=0,a=[];for(const b of js){a.push(...at(b,x,b.h<.8?H-.5-b.h/2:H-b.h));x+=b.w+.17}return{w:x-.17,h:H,a}}
// 반쯤 풀어쓰기: 모아쓴 자리와 풀어쓴 자리 사이에 낱자를 놓는다 (S.mid 0 모아쓰기, 100 풀어쓰기)
function half(ch,s){const A=syl(ch),B=lin(ch),k=s*(S.same?.42:.5);if(!/^[가-힣]$/.test(ch))return A;
 const q=S.same?1:Math.min(s/A.w,s/A.h,s*.62)/k,t=S.mid/100,m=(a,b)=>a+(b-a)*t,w=m(A.w*q,B.w),h=m(A.h*q,B.h);
 return{w,h,a:A.a.map((p,i)=>{const b=B.a[i];return{...p,s:m(p.s*q,b.s),x:w/2+m((p.x-A.w/2)*q,b.x-B.w/2),y:h/2+m((p.y-A.h/2)*q,b.y-B.h/2)}})}}
const letters=(ch,i=-1)=>{si=i;const t=syl(ch).a.map(p=>p.c).join('');si=-1;return t};
// 글을 낱말로 나누어 온글자마다 영문을 적는다. 낱말은 {w,t}, 사이 빈칸은 글자 그대로
const spell=()=>{let i=0;return S.text.split(/(\s+)/).map(w=>w.trim()?{w,t:chars(w).map(c=>letters(c,i++)).join(' ')}:(i+=w.replace(/\n/g,'').length,w))};
// 바로 쓴 영문을 글로. 문제만(qa), 한글 정답까지(qb). 댓글이나 카톡에 붙여 퀴즈로 쓴다
const plain=()=>spell().map(o=>o.t??(o.includes('\n')?o.replace(/[^\n]/g,''):o&&'   ')).join('').replace(/ ([!?.,~])/g,'$1').trim();
const rnd=(a,b)=>{const x=Math.sin(a*127.1+b*311.7+7)*43758.5453;return x-Math.floor(x)};
// ㅇ 모양: 1 미소, 2 하트, 3 꽃 하나, 5 꽃 여러 개 섞기, 4 전체 섞기, 6 태양, 7 태극(글자가 기울어도 바로 선다). S.ohc 0 이모티콘 색, 1 글자 색. S.ohw 0 모든 ㅇ, 1 첫소리 ㅇ만. S.fl 꽃 하나에서 쓰는 꽃(누를 때마다 다른 꽃)
const OHC=['#FFC91F','#FF4B7D'];
// 꽃 = [꽃잎 수, 꽃잎까지 거리, 꽃잎 길이, 꽃잎 너비, 꽃잎 색, 가운데 크기, 가운데 색]
const FL=[[5,.6,.43,.43,'#FF8AC2',.3,'#FFC91F'],[14,.66,.36,.16,'#FFB81C',.42,'#6B3A1E'],[4,.52,.48,.48,'#34B3F1',.24,'#FFE27A'],[8,.62,.4,.25,'#B44BE0',.26,'#FFD23F'],[6,.56,.44,.36,'#FF5A3C',.26,'#2B1A1A'],[11,.64,.37,.17,'#5B6CF0',.32,'#FFD23F']];
// 글에서 몇 번째 ㅇ인지 세어, 나란한 ㅇ이 같은 모양이 되지 않게 차례로 고른다
let oT,oN;const nth=(i,f)=>{if(i==null)return 0;if(oT!==S.ohw+S.text){oT=S.ohw+S.text;oN=[];let n=0;for(const c of chars(S.text.replace(/\n/g,''))){oN.push(n);const k=c.charCodeAt(0)-0xAC00;if(k>=0&&k<11172){n+=(k/588|0)==11;n+=!S.ohw&&k%28==21}else n+=c=='ㅇ'}}
 const k=chars(S.text.replace(/\n/g,''))[i]?.charCodeAt(0)-0xAC00;return(oN[i]|0)+(f&&(k/588|0)==11?1:0)};
// 태극: 태극기 가운데처럼 깃발의 대각선(3:2)만큼 기울인다. 위가 빨강, 아래가 파랑
const TG=['M-1 0A1 1 0 0 1 1 0A.5 .5 0 0 0 0 0A.5 .5 0 0 1-1 0Z','M1 0A1 1 0 0 1-1 0A.5 .5 0 0 0 0 0A.5 .5 0 0 1 1 0Z'];
function icon(c,k,r,own,n){const f=(x,y,q)=>{c.beginPath();c.arc(x*r,y*r,q*r,0,7);c.fill()},mark=own?S.bg:INK;c.fillStyle=own||see(OHC[k-1],1.5);
 if(k==1){f(0,0,1);c.fillStyle=c.strokeStyle=mark;for(const x of[-.34,.34]){c.beginPath();c.ellipse(x*r,-.24*r,.11*r,.18*r,0,0,7);c.fill()}c.lineWidth=.13*r;c.lineCap='round';c.beginPath();c.arc(0,.02*r,.56*r,.18*Math.PI,.82*Math.PI);c.stroke()}
 else if(k==2){c.beginPath();c.moveTo(0,r);c.bezierCurveTo(-.6*r,.74*r,-1.07*r,.32*r,-1.07*r,-.27*r);c.bezierCurveTo(-1.07*r,-1.03*r,-.26*r,-1.14*r,0,-.56*r);c.bezierCurveTo(.26*r,-1.14*r,1.07*r,-1.03*r,1.07*r,-.27*r);c.bezierCurveTo(1.07*r,.32*r,.6*r,.74*r,0,r);c.fill()}
 else if(k==6){c.fillStyle=own||see('#FF9100',1.5);for(let i=0;i<12;i++){const a=i/12*2*Math.PI,q=i%2?.98:1.1;c.beginPath();c.moveTo(Math.cos(a)*q*r,Math.sin(a)*q*r);for(const d of[-.2,.2])c.lineTo(Math.cos(a+d)*.74*r,Math.sin(a+d)*.74*r);c.fill()}c.fillStyle=own||see('#FFD21F',1.4);f(0,0,.66)}
 else if(k==7){c.save();c.rotate(Math.atan2(2,3));c.scale(r,r);if(own){c.beginPath();c.arc(0,0,1,0,7);c.fill();c.beginPath();c.arc(0,0,.88,0,7);c.clip();c.fillStyle=S.bg}else{if(S.bg!=WHITE){c.beginPath();c.arc(0,0,1.08,0,7);c.fillStyle='#fff';c.fill()}c.fillStyle='#CD2E3A';c.fill(new Path2D(TG[0]));c.fillStyle='#0047A0'}c.fill(new Path2D(TG[1]));c.restore()}
 else{const[q,d,l,w,pc,m,mc]=FL[n%6];c.fillStyle=own||see(pc,1.5);for(let i=0;i<q;i++){const a=(i/q*2-.5)*Math.PI;c.beginPath();c.ellipse(Math.cos(a)*d*r,Math.sin(a)*d*r,l*r,w*r,a,0,7);c.fill()}f(0,0,.4);c.fillStyle=own?S.bg:mc;f(0,0,m)}}
// 세모(ㅅ)와 네모(ㅁ) 자리에 넣는 그림. 가로세로 -1..1 안의 [색, 길, 무늬인가]. 무늬는 글자 색으로 쓸 때 희게 남긴다
const dot=(x,y,r)=>`M${x-r} ${y}a${r} ${r} 0 1 0 ${2*r} 0a${r} ${r} 0 1 0 ${-2*r} 0Z`;
const TRI=[
 [['#FF8A3D','M0-1L1.05.9H-1.05Z'],['#E0622A','M0-1L1.05.9H.62Z',1],['#5B2C16','M0-.3L.4.9H-.4Z',1]], // 텐트
 [['#8A5A2B','M-.15.6H.15V1H-.15Z'],['#1E9E55','M0-.95L.5-.3H.3L.74.24H.5L.98.76H-.98L-.5.24H-.74L-.3-.3H-.5Z'],['#FFC91F',dot(0,-.9,.15)],['#FF4B5C',dot(-.24,.05,.1)+dot(.42,.55,.1),1],['#FFE27A',dot(.2,-.2,.09)+dot(-.4,.55,.1)+dot(.04,.4,.09),1]], // 트리
 [['#FF5DA2','M0-.82L.82.9H-.82Z'],['#FFE066','M-.23-.33L.33-.12L.47.16L-.38-.16ZM-.5.24L.66.57L.78.82L-.63.5Z',1],['#FFC91F',dot(0,-.84,.2)]], // 고깔모자
 [['#22A45D','M0-1L1.05.62Q0 1.2-1.05.62Z'],['#F7FFF0','M0-1L.95.48Q0 1-.95.48Z',1],['#FF4B5C','M0-1L.86.36Q0 .84-.86.36Z'],['#3A1A1A',dot(0,-.25,.07)+dot(-.3,.25,.07)+dot(.3,.25,.07)+dot(0,.42,.07),1]], // 수박
 [['#FFC83D','M0 1L-.95-.55H.95Z'],['#D98A3A','M-1-.9Q0-1.15 1-.9Q1.1-.6.95-.5Q0-.72-.95-.5Q-1.1-.6-1-.9Z'],['#E0402F',dot(-.34,-.2,.19)+dot(.34,-.14,.19)+dot(0,.4,.17),1]], // 피자(그릴 때 거꾸로 세운다)
 [['#3F7FD6','M0-1L1.08.9H-1.08Z'],['#2A5FAE','M0-1L1.08.9H.3L.12-.1Z',1],['#D6EEFF','M0-1L.36-.36L.16-.48L0-.26L-.18-.48L-.36-.36Z',1]], // 눈 덮인 산
 [['#3F7FD6','M-.52.3L-.02.62V1H-1.02ZM.52.3L.02.62V1H1.02Z'],['#FFC98F','M-.03-1Q-.24-1.02-.27-.72L-.4-.08Q-.58.1-.62.42L-.03.76ZM.03-1Q.24-1.02.27-.72L.4-.08Q.58.1.62.42L.03.76Z'],['#D98A4A','M-.3.3Q-.34-.02-.1-.12L-.08-.04Q-.24.06-.21.32ZM.3.3Q.34-.02.1-.12L.08-.04Q.24.06.21.32Z',1],['#FFC91F','M-.5-.86L-.42-.9L-.34-.66L-.42-.63ZM-.84-.5L-.78-.57L-.56-.4L-.61-.33ZM.5-.86L.42-.9L.34-.66L.42-.63ZM.84-.5L.78-.57L.56-.4L.61-.33Z']]]; // 기도하는 손
const usd=(y,s,x0=0)=>{const n=v=>+(v*s).toFixed(3),q=(x,v)=>+(x0+x*s).toFixed(3)+' '+ +(y+v*s).toFixed(3),a=(r,w)=>`A${n(r)} ${n(r)} 0 1 ${w} `;return`M${q(.247,-.3625)}${a(.285,0)}${q(0,.065)}${a(.155,1)}${q(-.134,.2975)}L${q(-.247,.3625)}${a(.285,0)}${q(0,-.065)}${a(.155,1)}${q(.134,-.2975)}ZM${q(-.06,-.66)}H${+(x0+.06*s).toFixed(3)}V${+(y-.5*s).toFixed(3)}H${+(x0-.06*s).toFixed(3)}ZM${q(-.06,.5)}H${+(x0+.06*s).toFixed(3)}V${+(y+.66*s).toFixed(3)}H${+(x0-.06*s).toFixed(3)}Z`};
const SQ=[
 [['#FF4B5C','M-.95-.45H.95V.95H-.95Z'],['#FFD23F','M-.17-.45H.17V.95H-.17ZM-.95.12H.95V.4H-.95Z',1],['#FFD23F','M0-.45C-.2-1.05-.8-1.1-.72-.72C-.66-.45-.2-.42 0-.45C.2-.42.66-.45.72-.72C.8-1.1.2-1.05 0-.45Z']], // 선물
 [['#FF8FB3','M-1-.75H1V.75H-1Z'],['#FFD3E0','M-1-.75H1L0 .2Z',1],['#E5202B','M0 .5C-.5.12-.3-.16 0 .05C.3-.16.5.12 0 .5Z',1]], // 편지
 [['#FF9EC4','M-.95-.1H.95V.95H-.95Z'],['#FFF1D6','M-.95-.1H.95V.14Q.72.42.48.14Q.24.42 0 .14Q-.24.42-.48.14Q-.72.42-.95.14Z',1],['#3CA7E8','M-.52-.62H-.36V-.1H-.52ZM-.08-.62H.08V-.1H-.08ZM.36-.62H.52V-.1H.36Z'],['#FF9100',dot(-.44,-.78,.13)+dot(0,-.78,.13)+dot(.44,-.78,.13)]], // 케이크
 [['#C9792F','M-.72 1Q-.85 1-.85.85V0Q-1.1-.3-.95-.62Q-.8-.98 0-.98Q.8-.98.95-.62Q1.1-.3.85 0V.85Q.85 1 .72 1Z'],['#FFE3A6','M-.68.84V-.08Q-.9-.32-.78-.56Q-.66-.8 0-.8Q.66-.8.78-.56Q.9-.32.68-.08V.84Z',1],['#5B2C16',dot(-.26,.06,.08)+dot(.26,.06,.08)+'M-.22.3Q0 .58.22.3Q0 .42-.22.3Z',1]], // 웃는 식빵
 [['#2F9BE8','M-.7-.95H.7Q.95-.95.95-.7V.7Q.95.95.7.95H-.7Q-.95.95-.95.7V-.7Q-.95-.95-.7-.95Z'],['#FFFFFF',dot(-.48,-.48,.19)+dot(.48,-.48,.19)+dot(0,0,.19)+dot(-.48,.48,.19)+dot(.48,.48,.19),1]], // 주사위
 [['#5B4636','M-.06-.62L-.5-1.02L-.4-1.08L0-.72L.4-1.08L.5-1.02L.06-.62Z'],['#F0603A','M-.82-.66H.82Q1-.66 1-.48V.72Q1 .9.82.9H-.82Q-1 .9-1 .72V-.48Q-1-.66-.82-.66Z'],['#BDF0FF','M-.78-.44H.46V.68H-.78Z',1],['#FFE066',dot(.73,-.18,.12)+dot(.73,.2,.12),1]], // 텔레비전
 [['#1F7A45','M-.86-.86H1V.56H-.86Z'],['#FFFFFF','M-1-.73H.93V.56H-1Z',1],['#2FA360','M-1-.66H.86V.8H-1Z'],['#E6F8E4','M-.88-.54H.74V.68H-.88Z',1],['#2FA360',dot(-.07,.07,.5)],['#FFFFFF',usd(.07,.74,-.07),1]], // 지폐
 [['#3D4A66','M-.72.8H-.4V1H-.72ZM.4.8H.72V1H.4Z'],['#5B6B8C','M-.8-.95H.8Q.95-.95.95-.8V.72Q.95.87.8.87H-.8Q-.95.87-.95.72V-.8Q-.95-.95-.8-.95Z'],['#DCE6F2','M-.74-.74H.74V.66H-.74Z',1],['#FFC91F',dot(0,-.04,.56)],['#7A4A00',usd(-.04,.68),1]]]; // 금고
// 글에서 몇 번째 글자에 있는지로 골라, 이웃한 자리에 같은 그림이 오지 않게 한다
let jT,jN={};const jth=(i,j)=>{if(i==null)return 0;if(jT!==S.text){jT=S.text;jN={}}if(!jN[j]){let n=0;jN[j]=chars(S.text.replace(/\n/g,'')).map(c=>{const k=c.charCodeAt(0)-0xAC00,o=n;n+=+(k>=0&&k<11172?[CH[k/588|0],JO[k%28]]:[c]).some(x=>x==j||X[x]?.includes(j));return o})}return jN[j][i]|0};
const sticker=(c,list,r,own,flip)=>{c.scale(r,flip?-r:r);for(const[f,d,mark]of list){c.fillStyle=own?mark?S.bg:own:mark?f:see(f,1.4);c.fill(new Path2D(d))}};
function put(c,p,x,y,sx,sy,ang=0){const pic=p.j=='ㅅ'&&S.tri&&p.c!='W'?TRI:p.j=='ㅁ'&&S.sq?SQ:0;
 if(pic){const m=glyph(p.c,p.ft),a=m.w*p.s*sx/2,b=m.h*p.s*sy/2,q=pic==TRI?S.tri:S.sq,k=q==7?(jth(p.i,p.j)+(p.f?1:0))%pic.length:q>7?q-2:q-1;c.save();c.translate(x,y);c.rotate(ang);sticker(c,pic[k],Math.min(Math.min(a,b)*1.12,Math.max(a,b)),S.ohc?hue(p):0,pic==TRI&&k==4);c.restore();return}
 if(S.oh&&p.j=='ㅇ'&&!(S.ohw&&p.f)){const m=glyph(p.c,p.ft),a=m.w*p.s*sx/2,b=m.h*p.s*sy/2,n=nth(p.i,p.f),k=S.oh==4?[1,2,6,3,7][n%5]:S.oh==5?3:S.oh;c.save();c.translate(x,y);if(k!=7)c.rotate(ang);icon(c,k,Math.min(Math.min(a,b)*1.12,Math.max(a,b)),S.ohc?hue(p):0,S.oh==5?n:S.oh==4?n/5|0:S.fl);c.restore();return}
 const[w,f]=fam(p.ft),m=glyph(p.c,p.ft),z=p.s*100;c.save();c.translate(x,y);c.rotate(ang);c.scale(sx/100,sy/100);c.rotate(p.r*Math.PI/2);c.font=`${w} ${m.em*z}px ${f}`;c.fillStyle=hue(p);c.fillText(p.c,-m.x*z,-m.y*z);c.restore()}
const paint=(c,n,x,y,sx,sy)=>{for(const p of n.a)put(c,p,x+p.x*sx,y+p.y*sy,sx,sy)};
function fit(n,s){let sx=s/n.w,sy=s/n.h;const q=S.lay&1||S.lay>3?1.15:1.45,m=Math.min(sx,sy);sx=Math.min(sx,m*q,s*.62);sy=Math.min(sy,m*q,s*.62);return[sx,sy]}
// 영문처럼(S.lay 4): 옆으로 누운 영문을 S.up 만큼 바로 세운다(100 이면 똑바로). ㅏ의 T는 왼쪽으로, ㅓ의 T는 오른쪽으로 기울어 남아 서로 구별된다.
// 거꾸로 선 영문(ㅅㅂㄱㅗㅕ)과 눕힌 I(ㅡ), 두 조각으로 된 낱자는 그대로 둔다
const stand=u=>{const p=u.ps[0];return S.lay==4&&u.ps.length==1&&p.r%2&&p.c!='I'?(p.r==3?.9:-.9)*S.up:0};
// 삐뚤빼뚤: 글자마다 기울기를 엇갈려 주고, 겹치면 서로 밀어내어 틈을 고르게 한다
function shake(us,s,lim){const amt=S.amt/100,R=(i,k)=>rnd(i+S.seed*37,k+S.seed*5);let sg=R(1,9)<.5?-1:1;
 us.forEach((u,i)=>{const q=R(i+u.t*13,1),v=R(i+u.t*13,2);let d=q<.45?1+v*5:q<.8?8+v*8:17+v*10;if(!u.han)d*=.4;if(u.ps[0].c=='I')d*=.45;
  if(R(i,3)<.85)sg=-sg;const b=stand(u);u.a=(sg*d*amt*(b?.35:1)+b)*Math.PI/180;
  const k=S.same||!u.han?1:1+(R(i,4)-.5)*.22*amt;u.k=k;u.hw*=k*.95;u.hh*=k*.95;
  u.hx=u.x+=(R(i,5)-.5)*.07*s*amt;u.hy=u.y+=((R(i,6)-.5)*.07+Math.sin(u.t*1.9+S.seed)*.07)*s*amt});
 const ax=u=>[[Math.cos(u.a),Math.sin(u.a)],[-Math.sin(u.a),Math.cos(u.a)]];us.forEach(u=>u.ax=ax(u));
 const ext=(u,n)=>u.hw*Math.abs(u.ax[0][0]*n[0]+u.ax[0][1]*n[1])+u.hh*Math.abs(u.ax[1][0]*n[0]+u.ax[1][1]*n[1]);
 for(let it=0;it<90;it++){let hit=0;for(let i=0;i<us.length;i++)for(let j=i+1;j<Math.min(us.length,i+12);j++){const A=us[i],B=us[j],dx=B.x-A.x,dy=B.y-A.y,g=s*(A.t==B.t?.025:.12);let best=1e9,bn;
   for(const n of[...A.ax,...B.ax]){const d=dx*n[0]+dy*n[1],o=ext(A,n)+ext(B,n)+g-Math.abs(d);if(o<=0){best=0;break}if(o<best){best=o;bn=d<0?[-n[0],-n[1]]:n}}
   if(best>.2){hit=1;const m=best*.5;A.x-=bn[0]*m;A.y-=bn[1]*m;B.x+=bn[0]*m;B.y+=bn[1]*m}}
  if(!hit)break;if(it<60)for(const u of us){u.x+=(u.hx-u.x)*.04;u.y+=(u.hy-u.y)*.04}}
 let b=box(us,ext);const w=b[2]-b[0];if(w>lim){const k=lim/w;for(const u of us){u.x*=k;u.y*=k;u.k*=k;u.hw*=k;u.hh*=k}b=box(us,ext)}return b}
const box=(us,ext)=>{const X=[1,0],Y=[0,1];return[Math.min(...us.map(u=>u.x-ext(u,X))),Math.min(...us.map(u=>u.y-ext(u,Y))),Math.max(...us.map(u=>u.x+ext(u,X))),Math.max(...us.map(u=>u.y+ext(u,Y)))]};
const units=t=>{const m=new Map(),r=[];t.n.a.forEach((p,i)=>{const k=p.u||i;m.has(k)?m.get(k).push(p):m.set(k,[p])});
 for(const ps of m.values()){let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const p of ps){const g=glyph(p.c,p.ft),w=(p.r%2?g.h:g.w)*p.s/2,h=(p.r%2?g.w:g.h)*p.s/2;x0=Math.min(x0,p.x-w);x1=Math.max(x1,p.x+w);y0=Math.min(y0,p.y-h);y1=Math.max(y1,p.y+h)}
  const mx=(x0+x1)/2,my=(y0+y1)/2;r.push({ps,mx,my,x:t.px+mx*t.sx,y:t.py+my*t.sy,hw:(x1-x0)/2*t.sx,hh:(y1-y0)/2*t.sy,sx:t.sx,sy:t.sy,t:t.i,han:t.han,a:0,k:1})}return r};
// 결과 아래: 바로 쓴 영문과 돌린 영문. 온글자끼리 가로 자리를 맞춘다
const turned=ch=>row(syl(ch).a.map(p=>{const n=piece([p.c,p.r],p.ft);n.a[0]={...p,...n.a[0]};return n}),.16);
// S.one: 줄바꿈을 따르지 않고 정자 한 줄, 돌린 영문 한 줄로 쓴다. 길면 한 줄에 들어가게 줄이고, 6px 보다 작아지면 줄을 나눈다
function under(W,y,s,q=Math.max(14,Math.min(24,s*.15)),fit=S.one){const[w,f]=fam(),fl=`${w} ${q}px ${f}`,T=[],N=[];if(isK()||!S.cap&&!S.how)return{T,N,end:y};
 g.save();g.setTransform(1,0,0,1,0,0);g.font=fl;const cap=g.measureText('H').actualBoundingBoxAscent,lh=q*1.55,Ls=[];
 const flush=(L,wd)=>Ls.push([L,(W-wd)/2]);
 let no=0;for(const para of S.one?[S.text]:S.text.split('\n')){let L=[],x=0;
  for(const word of para.split(/(\s+)/))if(!word.trim())no+=word.replace(/\n/g,'').length;else chars(word).forEach((ch,k)=>{si=no;const n=turned(ch);n.a.forEach(p=>p.i=no);no++;let t=letters(ch,no-1),tw=g.measureText(t).width;if(S.mf){let X=0;t=n.a.map(p=>{const[w,f]=fam(p.ft),z=`${w} ${glyph(p.c,p.ft).em*cap}px ${f}`;g.save();g.setTransform(1,0,0,1,0,0);g.font=z;const o=[p.c,X,z];X+=g.measureText(p.c).width;g.restore();return o});tw=X}const cw=Math.max(S.cap?tw:0,S.how?n.w*cap:0),sp=L.length?q*(k?.55:1.4):0;
   if(!fit&&L.length&&x+sp+cw>W-32){flush(L,x);L=[{n,t,tw,w:cw,x:0}];x=cw}else{L.push({n,t,tw,w:cw,x:x+sp});x+=sp+cw}});
  if(L.length)flush(L,x);if(fit){g.restore();const big=x>W-32&&q>6;return under(W,y,s,big?Math.max(6,q*(W-32)/x*.99):q,big)}}
 g.restore();
 // 정자 영문을 모두 쓴 다음, 그 아래에 돌린 영문을 모두 쓴다
 if(S.cap){for(const[L,x0]of Ls){for(const t of L)for(const[a,b,z]of S.mf?t.t:[[t.t,0,fl]])T.push([a,x0+t.x+(t.w-t.tw)/2+b,y+cap,z]);y+=lh}if(S.how&&Ls.length>1)y+=q*.7}
 if(S.how)for(const[L,x0]of Ls){for(const t of L)N.push([t.n,x0+t.x+(t.w-t.n.w*cap)/2,y+cap/2-t.n.h*cap/2,cap]);y+=lh}
 return{T,N,end:y}}
// 바이라인 자리. 왼쪽에 사이트 주소, 오른쪽에 바이라인을 쓰고, 좁으면(너비 480 미만) 주소를 한 줄 위로 올린다
const sigH=W=>S.sig?(W<480?34:26):0;
const sign=(x,W,y,q,m,two)=>{if(!S.sig)return;x.fillStyle=see('#d0d2d6',1.7);x.font=`400 ${q}px "Gothic A1",sans-serif`;x.textAlign='right';x.fillText(SIGN[1],W-m,y);x.textAlign='left';x.fillText(SIGN[0],m,two?y-q*1.4:y)};
function layout(W,fs){let cut=0;const s=fs||Math.min(S.size,W<600?W*S.size/520:W-40),cap=s*.42,pad=Math.max(20,s*.3),lines=[];eq=S.same;
 const K=isK(),item=(ch,i)=>{si=i;if(K||old(ch)&&!M[ch]&&!split(ch)){const n=whole(ch),q=s*.84;n.a[0].i=i;return{n,sx:q,sy:q,w:n.w*q,h:n.h*q,i,han:true,ch}}const n=S.lay==2?lin(ch):S.lay>2?half(ch,s):syl(ch);n.a.forEach(p=>p.i=i);const han=old(ch)||/[가-힣ㄱ-ㅣㆍ]/.test(ch);let sx,sy,w;if(S.lay>1){sx=sy=s*(S.lay>2&&S.same?.42:.5);w=n.w*sx}else if(S.same||!han){sx=sy=cap*(S.same?1:1.08);w=n.w*sx;if(han&&!S.lay)w=Math.max(w,s*.84)}else{[sx,sy]=fit(n,s);w=S.lay?Math.max(n.w*sx,s*.6):s}return{n,sx,sy,w,h:n.h*sy,i,han,ch}};
 let i=0;const gap=s*(K?.02:S.lay==2?.24:.16),sp=s*.42;
 for(const para of S.text.split('\n')){let L=[],x=0;const push=()=>{lines.push({L,w:Math.max(0,x-gap)});L=[];x=0};
  for(const word of para.split(/(\s+)/)){if(!word)continue;if(!word.trim()){if(L.length)x+=sp*word.length;i+=word.length;continue}
   const its=chars(word).map(c=>item(c,i++)),ww=its.reduce((a,t)=>a+t.w+gap,-gap);
   if(L.length&&x+ww>W-2*pad)push();
   for(const t of its){if(L.length&&x+t.w>W-2*pad){push();cut=1}L.push({...t,x});x+=t.w+gap}}
  push()}
 eq=false;let y=pad;
 for(const l of lines){const h=S.lay==2?Math.max(...l.L.map(t=>t.h),s*.5):S.same?Math.max(cap,...l.L.map(t=>t.h)):s;
  for(const t of l.L){t.px=t.x+(t.w-t.n.w*t.sx)/2;t.py=(h-t.h)/2;if(!t.han&&'.,…'.includes(t.ch))t.py=h/2+cap/2-t.h;if(S.lay==2)t.py=h-t.h}
  l.us=l.L.flatMap(units);let b=[0,0,l.w,h];if((S.lay&1||S.lay>3)&&l.us.length)b=shake(l.us,s,W-24);
  l.dx=(W-b[0]-b[2])/2;l.dy=y-b[1];y+=b[3]-b[1]+s*(S.lay&1||S.lay>3?.24:.32)}
 const{T,N,end}=under(W,Math.max(y-s*.28+pad*.9,fs?0:170),s);si=-1;return{lines,T,N,cut,mw:Math.max(...lines.map(l=>l.w)),H:end+(sigH(W)||16)}}
function wall(c,W,dpr,o){const{lines,H,T,N}=o;c.setTransform(dpr,0,0,dpr,0,0);c.fillStyle=S.bg;c.fillRect(0,0,W,H);
 for(const l of lines)for(const u of l.us){const C=Math.cos(u.a),D=Math.sin(u.a);for(const p of u.ps){const x=(p.x-u.mx)*u.sx*u.k,y=(p.y-u.my)*u.sy*u.k;put(c,p,l.dx+u.x+x*C-y*D,l.dy+u.y+x*D+y*C,u.sx*u.k,u.sy*u.k,u.a)}}
 c.save();c.fillStyle=see(INK,4.5);for(const[t,x,y,f]of T){c.font=f;c.fillText(t,x,y)}c.restore();for(const[n,x,y,k]of N)paint(c,n,x,y,k,k)}
// 저장용 정사각형(2160×2160)과 핸드폰(너비 1440): 글이 가장 크게 들어가는 줄바꿈을 찾는다. 낱말이 잘리는 줄바꿈은 되도록 피한다
function fitted(P,Q,low,q=32){const s=S.size,B=S.sig?1-(q*2.5+low)/Q:1;let best;for(let W=s*1.7;W<s*400&&(!best||W/P<best.v);W*=1.05){const o=layout(W,s);if(o.mw>W-s*.3)continue;const h=o.H-sigH(W),D=Math.max(W/P,h/Q/B),v=D*(o.cut?1.35:1);if(!best||v<best.v)best={o,W,h,D,v}}
 const{o,W,h,D}=best,c=document.createElement('canvas'),x=c.getContext('2d'),k=1/D,off=document.createElement('canvas');c.width=P;c.height=Q;off.width=Math.ceil(W*k);off.height=Math.ceil(h*k);wall(off.getContext('2d'),W,k,o);
 x.fillStyle=S.bg;x.fillRect(0,0,P,Q);x.drawImage(off,(P-off.width)/2,Math.max(0,(Q*B-off.height)/2));sign(x,P,Q-q*.7-low,q,q);return c}
// 한글.love: 메신저 미리보기와 모아 보기에 쓰는 1200×630 그림
const card=()=>fitted(1200,630,0,20).toDataURL('image/jpeg',.84);
const square=()=>fitted(2160,2160,0);
// 핸드폰에서 열면 그 화면 비율, 컴퓨터에서는 9:19.5
// 저장용 화면 그대로

const set=(text,look)=>Object.assign(S,structuredClone(BASE),{text,size:120,one:true,how:false},look,{font:Math.max(0,F.findIndex(f=>f[0]==look.font))});
return{
 ready:async look=>{const f=F[Math.max(0,F.findIndex(f=>f[0]==look.font))];await Promise.allSettled(f[1].split(',').map(x=>document.fonts.load(`${f[2]||400} 40px ${x}`,'TFOL')));cache={}},
 draw:(text,look,w,h,q)=>{set(text,look);return fitted(w,h,0,q)},
 letters:(text,look)=>{set(text,look);return[...text].map((c,i)=>[c,letters(c,i)])},
 link:(text,look)=>{set(text,look);S.how=true;return'https://hangul.love/totlliz#s='+pack()}}})();