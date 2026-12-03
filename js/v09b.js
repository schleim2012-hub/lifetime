// Lifetime 0.9 – Teil B: Möbel & Objekte neu (mehrfeldrig, klare Silhouetten, dunkle Kontur) + Funktionen
'use strict';
// ---------- Zeichen-Helfer ----------
function cv9(w,h){ const c=mkCanvas(w,h); const g=c.getContext('2d'); g.imageSmoothingEnabled=false; return [c,g]; }
function R9(g,c,x,y,w,h){ g.fillStyle=c; g.fillRect(x,y,w,h); }
function outline9(c,col){ const w=c.width,h=c.height,g=c.getContext('2d'); const D=g.getImageData(0,0,w,h); const s=D.data; const A=new Uint8Array(w*h); for(let i=0;i<w*h;i++) A[i]=s[i*4+3]>0?1:0;
  const [r,gg,b]=[parseInt(col.slice(1,3),16),parseInt(col.slice(3,5),16),parseInt(col.slice(5,7),16)];
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){ const i=y*w+x; if(A[i]) continue; if((x>0&&A[i-1])||(x<w-1&&A[i+1])||(y>0&&A[i-w])||(y<h-1&&A[i+w])){ s[i*4]=r; s[i*4+1]=gg; s[i*4+2]=b; s[i*4+3]=255; } }
  g.putImageData(D,0,0); return c; }
const W9={d:'#3a2210',m:'#6e4220',l:'#9a6232',h:'#c48a4c',x:'#dcaa6a'}; // Holz
const S9={d:'#3a3a42',m:'#5e5e68',l:'#8a8a94',h:'#b4b4bc'}; // Stein/Metall
function plank9(g,x,y,w,h,horiz){ R9(g,W9.m,x,y,w,h); if(horiz){ R9(g,W9.h,x,y,w,1); R9(g,W9.d,x,y+h-1,w,1); for(let i=x+5;i<x+w-1;i+=9) R9(g,W9.l,i,y+1,1,Math.max(1,h-2)); } else { R9(g,W9.h,x,y,1,h); R9(g,W9.d,x+w-1,y,1,h); } }
// ---------- Möbel-Grafiken (Pixel, 16 px je Feld) ----------
const FART9={
 bett(){ const [c,g]=cv9(64,32); // Kopfteil links
   R9(g,W9.m,0,4,8,26); R9(g,W9.h,1,5,2,24); R9(g,W9.d,6,4,2,26); R9(g,W9.l,0,2,8,3); R9(g,W9.x,1,2,6,1); R9(g,W9.d,2,10,4,1); R9(g,W9.d,2,16,4,1);
   R9(g,W9.m,56,12,8,18); R9(g,W9.h,57,13,1,16); R9(g,W9.d,62,12,2,18); R9(g,W9.l,56,11,8,2);
   R9(g,W9.m,8,22,48,4); R9(g,W9.h,8,22,48,1); R9(g,W9.d,8,25,48,1); // Rahmen
   R9(g,'#e8e4da',8,15,48,7); R9(g,'#c8c2b4',8,20,48,2); // Matratze
   R9(g,'#f4f2ec',9,11,13,6); R9(g,'#d0ccc0',9,15,13,2); R9(g,'#ffffff',10,12,6,2); // Kissen
   R9(g,'#a8282a',22,12,34,9); R9(g,'#d04040',22,12,34,2); R9(g,'#7a1a1c',22,19,34,2); R9(g,'#e8e0d0',22,12,3,9); for(let x=28;x<54;x+=8) R9(g,'#8a2022',x,14,1,5);
   R9(g,W9.d,1,28,4,4); R9(g,W9.d,58,28,4,4); return outline9(c,'#1a0e06'); },
 tisch(){ const [c,g]=cv9(48,32); plank9(g,0,12,48,4,true); R9(g,W9.d,1,16,46,2); R9(g,W9.m,3,18,4,14); R9(g,W9.h,3,18,1,14); R9(g,W9.m,41,18,4,14); R9(g,W9.h,41,18,1,14); R9(g,W9.d,7,18,34,1);
   R9(g,'#e8e0c8',18,9,10,3); R9(g,'#c8b890',18,11,10,1); R9(g,'#7a5a3a',30,7,4,5); R9(g,'#a07a50',30,7,4,1); return outline9(c,'#1a0e06'); },
 stuhl(){ const [c,g]=cv9(16,32); R9(g,W9.m,2,2,3,28); R9(g,W9.h,2,2,1,28); R9(g,W9.l,1,1,5,2); R9(g,W9.m,5,6,1,2); R9(g,W9.m,5,11,1,2); // Lehne links (Blick nach rechts)
   plank9(g,2,17,13,3,true); R9(g,W9.m,12,20,2,10); R9(g,W9.h,12,20,1,10); R9(g,W9.d,5,24,8,1); R9(g,'#8a2a2a',5,15,9,2); return outline9(c,'#1a0e06'); },
 sofa(){ const [c,g]=cv9(48,32); const r='#6a2a3a', rl='#8e3c50', rd='#4a1a28'; R9(g,r,2,6,44,14); R9(g,rl,2,6,44,2); for(let x=10;x<44;x+=12) R9(g,rd,x,8,1,10);
   R9(g,r,0,12,7,16); R9(g,rl,0,12,7,2); R9(g,r,41,12,7,16); R9(g,rl,41,12,7,2); R9(g,rl,7,18,34,5); R9(g,r,7,22,34,6); R9(g,rd,7,27,34,1); R9(g,rd,24,18,1,5); R9(g,W9.d,2,28,3,4); R9(g,W9.d,43,28,3,4); return outline9(c,'#140608'); },
 tuer(open){ const [c,g]=cv9(16,48); if(open){ R9(g,W9.d,0,0,3,48); R9(g,W9.m,3,0,4,48); R9(g,W9.h,3,0,1,48); R9(g,'#c8a040',6,22,1,3); return outline9(c,'#1a0e06'); }
   R9(g,W9.d,0,0,16,48); R9(g,W9.m,2,2,12,44); for(let x=2;x<14;x+=4){ R9(g,W9.l,x,2,1,44); R9(g,W9.d,x+3,2,1,44); } R9(g,W9.h,2,2,12,1); R9(g,W9.d,2,12,12,2); R9(g,W9.d,2,34,12,2); R9(g,W9.l,2,11,12,1); R9(g,W9.l,2,33,12,1);
   R9(g,'#d8b050',11,22,3,3); R9(g,'#8a6a20',12,24,2,1); return outline9(c,'#1a0e06'); },
 kiste(){ const [c,g]=cv9(32,32); R9(g,W9.m,1,12,30,19); for(let y=14;y<30;y+=5) R9(g,W9.l,1,y,30,1); R9(g,W9.d,1,30,30,1);
   R9(g,W9.l,1,4,30,8); R9(g,W9.h,2,3,28,2); R9(g,W9.d,1,11,30,1); R9(g,'#c8a040',4,3,3,28); R9(g,'#c8a040',25,3,3,28); R9(g,'#f0d070',4,3,1,28); R9(g,'#f0d070',25,3,1,28); R9(g,'#c8a040',13,9,6,7); R9(g,'#3a2a10',15,12,2,3); R9(g,'#f0d070',13,9,6,1); return outline9(c,'#1a0e06'); },
 kommode(){ const [c,g]=cv9(48,32); R9(g,W9.m,1,6,46,24); R9(g,W9.h,1,6,46,2); for(let y=10;y<28;y+=7){ R9(g,W9.l,4,y,40,5); R9(g,W9.d,4,y+5,40,1); R9(g,'#d8b050',22,y+2,4,1); } R9(g,W9.d,2,29,4,3); R9(g,W9.d,42,29,4,3); R9(g,'#7ac0e0',8,1,6,5); R9(g,'#bde',9,2,2,2); return outline9(c,'#1a0e06'); },
 werkbank(){ const [c,g]=cv9(32,16); plank9(g,0,3,32,4,true); R9(g,W9.m,2,7,3,9); R9(g,W9.m,27,7,3,9); R9(g,W9.d,5,11,22,2); R9(g,S9.m,20,0,8,3); R9(g,S9.h,20,0,8,1); R9(g,'#555',4,1,6,2); R9(g,'#8a5a2a',9,1,2,2); return outline9(c,'#1a0e06'); },
 amboss(){ const [c,g]=cv9(32,16); R9(g,W9.m,10,10,12,6); R9(g,W9.h,10,10,12,1); R9(g,S9.d,6,6,20,4); R9(g,S9.m,2,2,26,4); R9(g,S9.h,2,2,26,1); R9(g,S9.m,26,3,5,2); R9(g,S9.d,10,6,12,1); return outline9(c,'#101014'); },
 ofen(lit){ const [c,g]=cv9(48,32); for(let y=6;y<32;y+=4) for(let x=((y/4)&1)*4;x<48;x+=8){ R9(g,S9.m,x,y,7,3); R9(g,S9.l,x,y,7,1); } R9(g,S9.d,0,6,48,1);
   R9(g,S9.m,4,2,40,4); R9(g,S9.l,4,2,40,1); R9(g,S9.m,32,0,8,2); R9(g,'#1a1010',14,14,20,14); R9(g,lit?'#ff9a20':'#3a2a20',16,18,16,10); if(lit){ R9(g,'#ffe070',19,22,10,6); R9(g,'#fff4c0',22,25,4,3); } R9(g,S9.d,12,12,24,2); return outline9(c,'#101014'); },
 esse(lit){ const [c,g]=cv9(32,32); for(let y=12;y<32;y+=4) for(let x=((y/4)&1)*4;x<32;x+=8){ R9(g,S9.m,x,y,7,3); R9(g,S9.l,x,y,7,1); } R9(g,'#2a1a14',3,8,26,5); R9(g,lit?'#ff6a10':'#3a2a20',5,9,22,3); if(lit){ R9(g,'#ffd040',9,9,8,2); } R9(g,'#6a4a2a',22,0,8,8); R9(g,'#8a6a3a',22,0,8,1); R9(g,'#4a3020',24,3,4,1); return outline9(c,'#101014'); },
 fackel(lit){ const [c,g]=cv9(16,16); R9(g,W9.m,7,7,2,9); R9(g,W9.h,7,7,1,9); R9(g,'#5a5a5a',6,6,4,2); if(lit){ R9(g,'#ff7a10',6,2,4,4); R9(g,'#ffd040',7,1,2,4); R9(g,'#fff8d0',7,3,2,2); R9(g,'#ff5010',5,4,1,2); } return outline9(c,'#1a0e06'); },
 laterne(lit){ const [c,g]=cv9(16,32); R9(g,S9.d,7,0,2,8); R9(g,S9.m,3,8,10,2); R9(g,S9.m,4,10,1,10); R9(g,S9.m,11,10,1,10); R9(g,lit?'#ffd870':'#4a4a3a',5,10,6,10); if(lit) R9(g,'#fff6d0',7,13,2,4); R9(g,S9.m,3,20,10,2); R9(g,S9.l,3,8,10,1); return outline9(c,'#101014'); },
 kronleuchter(lit){ const [c,g]=cv9(48,32); R9(g,S9.d,23,0,2,10); R9(g,'#c8a040',14,10,20,3); R9(g,'#f0d070',14,10,20,1); R9(g,'#c8a040',4,16,40,2); R9(g,'#c8a040',8,13,2,3); R9(g,'#c8a040',38,13,2,3); R9(g,'#c8a040',23,13,2,6);
   for(const x of [4,14,24,34,43]){ R9(g,'#efe6d0',x,18,3,6); R9(g,'#c8a040',x-1,24,5,2); if(lit){ R9(g,'#ffb030',x,14,3,4); R9(g,'#fff4b0',x+1,15,1,2); } } return outline9(c,'#1a1008'); },
 kerze(lit){ const [c,g]=cv9(16,16); R9(g,'#c8a040',3,13,10,3); R9(g,'#c8a040',7,9,2,4); R9(g,'#c8a040',3,9,10,1); for(const x of [3,7,11]){ R9(g,'#efe6d0',x,4,2,5); if(lit){ R9(g,'#ffb030',x,1,2,3); R9(g,'#fff4b0',x,2,1,1); } } return outline9(c,'#1a1008'); },
 wandkerze(lit){ const [c,g]=cv9(16,16); R9(g,S9.m,2,7,4,6); R9(g,S9.m,5,11,6,2); R9(g,'#efe6d0',8,6,3,5); if(lit){ R9(g,'#ffb030',8,2,3,4); R9(g,'#fff4b0',9,3,1,2); } return outline9(c,'#101014'); },
 schaedelkerze(lit){ const [c,g]=cv9(16,16); R9(g,'#e8e0c8',3,8,10,8); R9(g,'#c8c0a8',3,13,10,3); R9(g,'#1a1010',5,10,2,2); R9(g,'#1a1010',9,10,2,2); R9(g,'#1a1010',7,13,2,1); R9(g,'#efe6d0',7,4,2,4); if(lit){ R9(g,'#ff4020',7,1,2,3); R9(g,'#ffa080',7,2,1,1); } return outline9(c,'#140808'); },
 uhr(){ const [c,g]=cv9(16,48); R9(g,W9.m,1,4,14,42); R9(g,W9.h,1,4,1,42); R9(g,W9.d,14,4,1,42); R9(g,W9.l,0,2,16,3); R9(g,W9.x,2,1,12,1); R9(g,'#f0ead8',3,7,10,10); R9(g,'#c8a040',3,7,10,1); R9(g,'#1a1010',8,8,1,5); R9(g,'#1a1010',8,12,3,1);
   R9(g,'#2a1a10',4,21,8,18); R9(g,'#c8a040',7,22,2,12); R9(g,'#f0d070',6,33,4,4); R9(g,W9.d,0,45,16,3); return outline9(c,'#1a0e06'); },
 regal(){ const [c,g]=cv9(32,48); R9(g,W9.m,0,0,32,48); R9(g,'#2a1808',3,3,26,42); const cols=['#8a2a2a','#2a5a8a','#3a7a3a','#c8a040','#6a3a7a','#a85a20'];
   for(let s=0;s<3;s++){ const y=3+s*14; R9(g,W9.l,2,y+12,28,2); let x=4; let k=s*2; while(x<27){ const bw=2+((x+k)%3); const bh=8+((x*7+s)%4); R9(g,cols[(k++)%6],x,y+12-bh,bw,bh); R9(g,'#00000040',x+bw-1,y+12-bh,1,bh); x+=bw+(k%4===0?2:0); } } R9(g,W9.h,0,0,32,1); return outline9(c,'#1a0e06'); },
 fass(){ const [c,g]=cv9(32,32); R9(g,W9.m,4,2,24,30); R9(g,W9.l,2,6,28,22); for(let x=6;x<28;x+=5) R9(g,W9.h,x,3,1,28); R9(g,S9.m,2,7,28,2); R9(g,S9.m,2,23,28,2); R9(g,S9.h,2,7,28,1); R9(g,W9.d,4,1,24,2); R9(g,'#4a2a10',13,14,6,4); return outline9(c,'#1a0e06'); },
 wandregal(){ const [c,g]=cv9(32,16); plank9(g,0,11,32,3,true); R9(g,W9.d,3,14,2,2); R9(g,W9.d,27,14,2,2); const j=[['#7ac0a0',3],['#c8a040',10],['#a03030',17],['#7aa0d0',24]]; for(const [col,x] of j){ R9(g,'#d8e8f0',x,3,5,8); R9(g,col,x+1,5,3,5); R9(g,'#8a6a40',x,2,5,2); } return outline9(c,'#1a0e06'); },
 bild(kind){ const [c,g]=cv9(32,32); R9(g,'#8a6020',0,0,32,32); R9(g,'#d8a840',1,1,30,30); R9(g,'#6a4810',3,3,26,26);
   if(kind==='land'){ R9(g,'#8ac0e8',4,4,24,12); R9(g,'#fff0a0',20,6,4,4); R9(g,'#5a9a3a',4,16,24,12); R9(g,'#3a7a2a',4,13,10,6); R9(g,'#3a7a2a',14,15,14,4); R9(g,'#6a4a2a',8,20,2,6); R9(g,'#2a6a2a',6,16,6,5); }
   else if(kind==='mann'){ R9(g,'#3a2a3a',4,4,24,24); R9(g,'#e0b090',12,8,8,9); R9(g,'#4a2a10',11,6,10,4); R9(g,'#1a1010',13,11,2,1); R9(g,'#1a1010',17,11,2,1); R9(g,'#8a4a3a',14,15,4,1); R9(g,'#2a3a5a',8,17,16,11); R9(g,'#e8e8e8',14,17,4,5); R9(g,'#a02020',15,18,2,4); }
   else if(kind==='meer'){ R9(g,'#3a4050',4,4,24,12); R9(g,'#2a2a34',4,4,12,5); R9(g,'#f8f0a0',18,6,1,5); R9(g,'#f8f0a0',19,10,1,3); R9(g,'#1a4a6a',4,16,24,12); R9(g,'#c8e0f0',6,17,5,1); R9(g,'#c8e0f0',16,20,6,1); R9(g,'#6a4a2a',12,13,6,3); R9(g,'#e8e0d0',14,8,1,5); }
   else { R9(g,'#e8d8a8',4,4,24,24); R9(g,'#a08050',6,8,8,1); R9(g,'#a08050',12,8,1,10); R9(g,'#a08050',12,18,10,1); R9(g,'#4a8a4a',16,10,6,5); R9(g,'#4a6a9a',6,20,5,5); R9(g,'#c02020',20,20,2,2); R9(g,'#c02020',22,22,2,2); }
   return outline9(c,'#1a1008'); },
 generator(){ const [c,g]=cv9(32,32); R9(g,'#2a2a20',2,8,28,22); R9(g,'#c89a20',3,9,26,16); R9(g,'#f0c040',3,9,26,2); R9(g,'#8a6a10',3,23,26,2); R9(g,'#3a3a3a',6,13,12,8); for(let y=14;y<21;y+=2) R9(g,'#6a6a6a',7,y,10,1); R9(g,'#c02020',21,13,4,4); R9(g,'#2a2a2a',22,19,3,3); R9(g,'#555',22,2,4,7); R9(g,'#888',22,2,4,1); R9(g,'#2a2a2a',3,28,5,4); R9(g,'#2a2a2a',24,28,5,4); return outline9(c,'#101010'); },
 generator2(){ const [c,g]=cv9(32,32); R9(g,'#1a2a3a',1,6,30,24); R9(g,'#3f6e9e',2,7,28,18); R9(g,'#6aa0d0',2,7,28,2); R9(g,'#1d2a36',5,11,12,10); for(let y=12;y<21;y+=2) R9(g,'#4a6a8a',6,y,10,1); R9(g,'#ffd54f',21,11,5,3); R9(g,'#4cf',21,16,5,2); R9(g,'#555',24,0,4,6); R9(g,'#1a2a3a',2,28,5,4); R9(g,'#1a2a3a',25,28,5,4); R9(g,'#ffd54f',4,26,24,1); return outline9(c,'#0a1018'); },
 labor(){ const [c,g]=cv9(48,32); R9(g,'#2a3a2a',0,14,48,18); R9(g,'#4a5a48',0,12,48,4); R9(g,'#6a7a68',0,12,48,1); R9(g,'#1a2a1a',4,18,18,10); R9(g,'#3a4a3a',26,18,18,10); R9(g,'#c8a040',12,22,2,2); R9(g,'#c8a040',34,22,2,2);
   R9(g,'#bfe',5,2,6,10); R9(g,'#9be37a',6,6,4,6); R9(g,'#bfe',16,4,5,8); R9(g,'#e070ff',17,7,3,5); R9(g,'#bfe',30,0,3,8); R9(g,'#bfe',27,6,9,6); R9(g,'#7ff',28,8,7,4); R9(g,'#555',40,4,4,8); R9(g,'#9f5',41,5,2,2); return outline9(c,'#0a140a'); },
 chemie(){ const [c,g]=cv9(48,32); plank9(g,0,13,48,4,true); R9(g,W9.m,2,17,4,15); R9(g,W9.m,42,17,4,15); R9(g,W9.d,6,22,36,2); R9(g,'#bfe',6,4,6,9); R9(g,'#4c8',7,8,4,5); R9(g,'#bfe',16,6,10,7); R9(g,'#c8a',17,9,8,4); R9(g,'#bfe',30,2,4,11); R9(g,'#fa5',31,7,2,6); R9(g,'#888',38,6,6,7); R9(g,'#f44',40,4,2,2); return outline9(c,'#1a0e06'); },
 tonne(){ const [c,g]=cv9(32,32); R9(g,'#2a4a6a',4,4,24,28); R9(g,'#3d6a9a',5,5,22,26); R9(g,'#5a8aba',5,5,3,26); R9(g,'#1a3a5a',4,10,24,2); R9(g,'#1a3a5a',4,24,24,2); R9(g,'#2a4a6a',2,2,28,3); R9(g,'#80c8f0',6,3,20,1); return outline9(c,'#0a1420'); },
 kuehl(){ const [c,g]=cv9(16,32); R9(g,'#d8d8d8',1,0,14,32); R9(g,'#f4f4f4',1,0,2,32); R9(g,'#a8a8a8',1,11,14,1); R9(g,'#888',11,4,2,5); R9(g,'#888',11,14,2,8); R9(g,'#a8a8a8',13,0,2,32); return outline9(c,'#202020'); },
 akten(){ const [c,g]=cv9(16,32); R9(g,'#5d6a70',1,0,14,32); R9(g,'#7d8a90',1,0,14,1); for(let y=2;y<30;y+=10){ R9(g,'#6d7a80',2,y,12,8); R9(g,'#9aa',6,y+3,4,1); R9(g,'#4a5a60',2,y+8,12,1); } return outline9(c,'#101418'); },
 walkie(){ const [c,g]=cv9(16,16); R9(g,'#2a2a2a',4,4,8,12); R9(g,'#4a4a4a',5,5,6,5); R9(g,'#7f7',6,6,4,2); R9(g,'#1a1a1a',10,0,2,5); R9(g,'#c02020',6,11,2,2); R9(g,'#888',9,11,2,2); return outline9(c,'#080808'); },
 spuele(){ const [c,g]=cv9(32,32); R9(g,W9.m,0,14,32,18); R9(g,W9.h,0,14,32,1); R9(g,W9.l,3,18,12,11); R9(g,W9.l,17,18,12,11); R9(g,'#d8b050',13,22,1,3); R9(g,'#d8b050',18,22,1,3); R9(g,S9.l,0,11,32,3); R9(g,S9.h,0,11,32,1); R9(g,'#4a6a8a',6,12,20,2); R9(g,S9.m,22,2,2,9); R9(g,S9.m,18,2,6,2); R9(g,S9.h,18,2,6,1); return outline9(c,'#101014'); },
 topf(){ const [c,g]=cv9(16,16); R9(g,'#a0522d',4,10,8,6); R9(g,'#c0703a',3,9,10,2); R9(g,'#3a8a3a',7,3,2,7); R9(g,'#4aaa4a',3,4,5,3); R9(g,'#4aaa4a',8,2,5,3); R9(g,'#e05080',6,0,4,3); R9(g,'#ffd040',7,1,2,1); return outline9(c,'#140a06'); },
};
// ---------- Mehrfeld-Definitionen ----------
// w/h in Feldern; hang = hängt von der Decke (wächst nach unten), wall = braucht keinen Boden
const FURN9={}; const FURNIMG9={};
function furn9(id,w,h,art,o){ FURN9[id]=Object.assign({w,h,art},o||{}); }
const LAMP9={21:95,57:96,58:97,59:98,60:99,72:100}; const LAMPOFF9={}; for(const k in LAMP9) LAMPOFF9[LAMP9[k]]=+k;
defT(88,{n:'Möbelteil',s:false,h:0.6,tool:'hand',drop:null,c:'#7a5a3a',filler9:true});
defT(89,{n:'Amboss',s:false,h:3,tool:'pick',drop:['amboss',1],station:'amboss',c:'#5e5e68'});
defT(90,{n:'Walkie-Talkie',s:false,h:0.6,tool:'hand',drop:['walkie',1],c:'#2a2a2a',walkie9:true});
defT(91,{n:'Sofa',s:false,h:1.5,tool:'axe',drop:['sofa',1],c:'#6a2a3a',seat9:true});
defT(92,{n:'Kommode',s:false,h:2,tool:'axe',drop:['kommode',1],chest:true,c:'#6e4220'});
defT(93,{n:'Spüle',s:false,h:2,tool:'pick',drop:['spuele',1],station:'tonne',c:'#8a8a94'});
defT(94,{n:'Blumentopf',s:false,h:0.4,tool:'hand',drop:['blumentopf',1],c:'#a0522d',furn9deco:true});
for(const on in LAMP9){ const off=LAMP9[on]; const d=TILES[on]; defT(off,Object.assign({},d,{id:off,n:d.n+' (aus)',light:0})); }
STATIONS.amboss='Amboss';
I('amboss',{n:'Amboss',type:'block',tile:89,st:5,ic:'pick',col:'#5e5e68',d:'Schwere Metall-Werkbank für Strom-Geräte und Fallen.'});
I('walkie',{n:'Walkie-Talkie',type:'block',tile:90,st:5,ic:'radio',col:'#2a2a2a',d:'Aufstellen und antippen: ruft den Frosch-Händler (einmal am Tag).'});
I('sofa',{n:'Sofa',type:'block',tile:91,st:5,ic:'bed',col:'#6a2a3a',d:'Hinsetzen (antippen): schnellere Erholung.'});
I('kommode',{n:'Kommode',type:'block',tile:92,st:5,ic:'chest',col:'#6e4220',d:'Lager mit Schubladen.'});
I('spuele',{n:'Spüle',type:'block',tile:93,st:5,ic:'bottle',col:'#8a8a94',d:'Wasserquelle: Flaschen auffüllen. Zählt als Wasserstelle.'});
I('blumentopf',{n:'Blumentopf',type:'block',tile:94,st:20,ic:'plant',col:'#a0522d',d:'Ein bisschen Grün. Macht ein Haus wohnlich.'});
RECIPES.push({o:'amboss',i:{eisen:8},at:'esse'},{o:'walkie',i:{elektronik:3,kabel:2,akku:2},at:'werkbank'},{o:'sofa',i:{bretter:6,stoff:6},at:'werkbank'},{o:'kommode',i:{bretter:10,eisen:1},at:'werkbank'},{o:'spuele',i:{eisen:4,schrott:4},at:'werkbank'},{o:'blumentopf',i:{stein:2,faser:2},at:'werkbank'});
furn9(28,4,2,()=>FART9.bett()); furn9(65,3,2,()=>FART9.tisch()); furn9(66,1,2,()=>FART9.stuhl(),{seat:true}); furn9(91,3,2,()=>FART9.sofa(),{seat:true});
furn9(26,2,2,()=>FART9.kiste()); furn9(92,3,2,()=>FART9.kommode()); furn9(23,2,1,()=>FART9.werkbank()); furn9(89,2,1,()=>FART9.amboss());
furn9(70,3,2,()=>FART9.ofen(true)); furn9(24,2,2,()=>FART9.esse(true)); furn9(68,1,3,()=>FART9.uhr(),{clock:true}); furn9(67,2,3,()=>FART9.regal()); furn9(69,2,2,()=>FART9.fass());
furn9(60,1,2,()=>FART9.laterne(true),{hang:true}); furn9(99,1,2,()=>FART9.laterne(false),{hang:true}); furn9(57,3,2,()=>FART9.kronleuchter(true),{hang:true}); furn9(96,3,2,()=>FART9.kronleuchter(false),{hang:true});
furn9(61,2,2,()=>FART9.bild('land'),{wall:true}); furn9(62,2,2,()=>FART9.bild('mann'),{wall:true,luck:true}); furn9(63,2,2,()=>FART9.bild('meer'),{wall:true}); furn9(64,2,2,()=>FART9.bild('karte'),{wall:true}); furn9(71,2,1,()=>FART9.wandregal(),{wall:true});
furn9(84,2,2,()=>FART9.generator()); furn9(86,2,2,()=>FART9.generator2()); furn9(85,3,2,()=>FART9.labor()); furn9(25,3,2,()=>FART9.chemie()); furn9(37,2,2,()=>FART9.tonne()); furn9(93,2,2,()=>FART9.spuele());
furn9(43,1,2,()=>FART9.kuehl()); furn9(42,1,2,()=>FART9.akten());
// Einfeldrige, nur neu gezeichnet
const SINGLE9={21:()=>FART9.fackel(true),95:()=>FART9.fackel(false),59:()=>FART9.kerze(true),98:()=>FART9.kerze(false),58:()=>FART9.wandkerze(true),97:()=>FART9.wandkerze(false),72:()=>FART9.schaedelkerze(true),100:()=>FART9.schaedelkerze(false),90:()=>FART9.walkie(),94:()=>FART9.topf()};
for(const k of [21,95,59,98,58,97,72,100,90,94]) NEEDS_FLOOR.add(k);
NEEDS_FLOOR.delete(84); NEEDS_FLOOR.delete(85); NEEDS_FLOOR.delete(86);
function furnImg9(id){ let c=FURNIMG9[id]; if(c) return c; const f=FURN9[id]; c=f?f.art():SINGLE9[id]?SINGLE9[id]():null; FURNIMG9[id]=c; return c; }
// Kachel-Texturen: Möbel werden extra gezeichnet → leere Kacheln
(function(){ const empty=[0,1,2,3].map(()=>mkCanvas(T,T)); const set=()=>{ for(const id of [...Object.keys(FURN9),88,19,20,...Object.keys(SINGLE9)]) GFX.tiles[id]=empty; };
  const _b=buildTileTex; buildTileTex=function(){ _b(); set(); }; if(GFX.tiles&&GFX.tiles[1]) set(); })();
// Rechteck eines Möbels (Anker = unten links bzw. oben links bei hängenden)
function frect9(id,x,y){ const f=FURN9[id]; if(!f) return null; return f.hang?{x0:x,y0:y,x1:x+f.w-1,y1:y+f.h-1}:{x0:x,y0:y-f.h+1,x1:x+f.w-1,y1:y}; }
function findMain9(x,y){ for(let dx=0;dx<=3;dx++)for(let dy=-3;dy<=3;dy++){ const mx=x-dx,my=y+dy; const t=tget(mx,my); if(!FURN9[t]) continue; const r=frect9(t,mx,my); if(x>=r.x0&&x<=r.x1&&y>=r.y0&&y<=r.y1) return {x:mx,y:my,t}; } return null; }
function furnComplete9(id,x,y){ const r=frect9(id,x,y); for(let yy=r.y0;yy<=r.y1;yy++)for(let xx=r.x0;xx<=r.x1;xx++){ if(xx===x&&yy===y) continue; if(tget(xx,yy)!==88) return false; } return true; }
function fillFurn9(id,x,y){ const r=frect9(id,x,y); for(let yy=r.y0;yy<=r.y1;yy++)for(let xx=r.x0;xx<=r.x1;xx++){ if(xx===x&&yy===y) continue; const t=tget(xx,yy); if(t===0||t===35||t===88) V09.raw9(xx,yy,88); } }
function clearFurn9(id,x,y){ const r=frect9(id,x,y); for(let yy=r.y0;yy<=r.y1;yy++)for(let xx=r.x0;xx<=r.x1;xx++){ if(xx===x&&yy===y) continue; if(tget(xx,yy)===88){ const m=findMain9(xx,yy); if(!m||(m.x===x&&m.y===y)||!(m.x!==x||m.y!==y)) V09.raw9(xx,yy,0); } } }
V09.raw9=function(x,y,t){ V09.noHook=true; try{ tset(x,y,t); } finally { V09.noHook=false; } };
const _tset9=tset; tset=function(x,y,t){ if(V09.noHook||!G.w) return _tset9(x,y,t); const old=tget(x,y); _tset9(x,y,t);
  if(old===t) return; const lampSwap=(LAMP9[old]===t)||(LAMPOFF9[old]===t);
  if(FURN9[old]&&!lampSwap){ // Möbel entfernt → Teile weg
    const r=frect9(old,x,y); for(let yy=r.y0;yy<=r.y1;yy++)for(let xx=r.x0;xx<=r.x1;xx++) if(tget(xx,yy)===88) V09.raw9(xx,yy,0); }
  if(FURN9[t]&&!lampSwap) fillFurn9(t,x,y);
  if(old===88&&t===0){ /* Teil abgebaut → ganzes Möbel weg */ } };
// Abbauen/Treffen eines Teils → Hauptfeld
const _breakTile9=breakTile; breakTile=function(tx,ty,byP){ if(tget(tx,ty)===88){ const m=findMain9(tx,ty); if(m) return _breakTile9(m.x,m.y,byP); V09.raw9(tx,ty,0); return; } return _breakTile9(tx,ty,byP); };
const _mineTick9=mineTick; mineTick=function(tx,ty,dt){ if(tget(tx,ty)===88){ const m=findMain9(tx,ty); if(m) return _mineTick9(m.x,m.y,dt); } return _mineTick9(tx,ty,dt); };
const _dmgTile9=dmgTile; dmgTile=function(tx,ty,amt){ if(tget(tx,ty)===88){ const m=findMain9(tx,ty); if(m) return _dmgTile9(m.x,m.y,amt); } return _dmgTile9(tx,ty,amt); };
// Aufstellen: Platz prüfen, Boden nötig (außer Wand/Decke), Anker probieren
const _placeAt9=placeAt; placeAt=function(tx,ty){ const id=heldItem(); const d=ITEMS[id]; if(!d||d.type!=='block'||!FURN9[d.tile]) return _placeAt9(tx,ty); if(!reachOK(tx,ty,6.5)) return false;
  const f=FURN9[d.tile]; const P=G.player;
  for(let ox=0;ox<f.w;ox++)for(let oy=0;oy<f.h;oy++){ const ax=tx-ox, ay=f.hang?ty-oy:ty+oy; const r=frect9(d.tile,ax,ay); let ok=true;
    for(let yy=r.y0;yy<=r.y1&&ok;yy++)for(let xx=r.x0;xx<=r.x1;xx++){ const t=tget(xx,yy); if(!(t===0||t===35)){ ok=false; break; } }
    if(!ok) continue;
    if(f.hang){ for(let xx=r.x0;xx<=r.x1;xx++) if(!TILES[tget(xx,r.y0-1)].s){ ok=false; break; } if(!ok) continue; }
    else if(!f.wall){ for(let xx=r.x0;xx<=r.x1;xx++){ const b=TILES[tget(xx,r.y1+1)]; if(!(b&&(b.s||b.plat))){ ok=false; break; } } if(!ok) continue; }
    else { let back=false; for(let yy=r.y0;yy<=r.y1;yy++)for(let xx=r.x0;xx<=r.x1;xx++) if(bget(xx,yy)) back=true; if(!back){ continue; } }
    tset(ax,ay,d.tile); removeItem(id,1); sfx('place');
    if(d.tile===28){ P.spawn={x:ax,y:ay}; msg('Bett aufgestellt: Hier wachst du ab jetzt auf. Nachts antippen = schlafen.','#a5d6a7'); }
    return true; }
  const what=f.hang?'Decke darüber':f.wall?'eine Hintergrundwand':'festen Boden';
  if(!V09.placeHintT||G.clock-V09.placeHintT>2){ V09.placeHintT=G.clock; msg(`${ITEMS[id].n} braucht ${f.w}×${f.h} Felder Platz und ${what}.`,'#ffab91'); } return false; };
// Interaktion über Teile + neue Funktionen
const _interactAt9=interactAt; interactAt=function(tx,ty,wx,wy){ const rx=tx, ry=ty; let t=tget(tx,ty); if(t===88){ const m=findMain9(tx,ty); if(m){ tx=m.x; ty=m.y; t=m.t; } }
  const e=wx!=null?entAt(wx,wy,6):null; if(e) return _interactAt9(tx,ty,wx,wy);
  if(!reachOK(rx,ry,5.5)&&!reachOK(tx,ty,5.5)) return _interactAt9(tx,ty,wx,wy);
  if(LAMP9[t]||LAMPOFF9[t]){ V09.raw9(tx,ty,LAMP9[t]||LAMPOFF9[t]); sfx('click'); return true; }
  const f=FURN9[t];
  if(f&&f.seat){ sit9(tx,ty,t); return true; }
  if(f&&f.clock){ const h=hour(); const hh=Math.floor(h), mm=Math.floor((h-hh)*60); const toN=isNight()?((5-h+24)%24):(20-h); msg(`Die Standuhr schlägt: ${String(hh).padStart(2,'0')}:${String(mm).padStart(2,'0')} Uhr. ${isNight()?'Noch '+toN.toFixed(1).replace('.',',')+' Std. bis zum Morgen.':'Noch '+toN.toFixed(1).replace('.',',')+' Std. bis zur Nacht.'} ${G.day%7===0?'Heute ist Blutmond!':'Blutmond in '+((7-G.day%7)%7)+' Tag(en).'}`,'#fff59d'); sfx('click'); return true; }
  if(t===90){ if(typeof callFrog9==='function') callFrog9(); else msg('Rauschen…','#ccc'); return true; }
  if(f&&f.luck){ msg('Das Ahnenporträt wacht über dich. (Kleiner Glücksbonus im Umkreis: bessere Beute)','#e6ce8a'); return true; }
  return _interactAt9(tx,ty,wx,wy); };
const _findInteract9=findInteract; findInteract=function(){ const r=_findInteract9(); if(r&&r.e) return r; const P=G.player; if(!P||P.dead) return r; const cx=Math.floor((P.x+P.w/2)/T), cy=Math.floor((P.y+P.h/2)/T); let best=null, bd=r?((r.x-cx)**2+(r.y-cy)**2):9;
  for(let y=cy-2;y<=cy+2;y++)for(let x=cx-2;x<=cx+2;x++){ let t=tget(x,y); let mx=x,my=y; if(t===88){ const m=findMain9(x,y); if(!m) continue; t=m.t; mx=m.x; my=m.y; } const f=FURN9[t]; let l=null;
    if(f&&f.seat) l='Sitzen'; else if(f&&f.clock) l='Uhrzeit'; else if(t===90) l='Funken'; else if(LAMP9[t]||LAMPOFF9[t]) l=LAMP9[t]?'Aus':'An'; else if(t===88||(f&&!r)){ const d=TILES[t]; if(d.door) l='Tür'; else if(d.chest||d.loot) l='Öffnen'; else if(d.station==='tonne') l='Wasser'; else if(d.station) l='Herstellen'; else if(d.bed) l='Schlafen'; }
    if(l){ const dd=(x-cx)**2+(y-cy)**2; if(dd<bd){ bd=dd; best={lbl:l,x:mx,y:my}; } } }
  return best||r; };
// Sitzen: schnellere Erholung
function sit9(tx,ty,t){ const P=G.player; const f=FURN9[t]; P.sit9={x:tx,y:ty,t}; P.x=(tx+f.w/2)*T-P.w/2; P.y=(ty+1)*T-P.h; P.vx=P.vy=0; P.dir=1; msg('Du setzt dich. Ahh… (Bewegen = aufstehen)','#c5e1a5'); sfx('click'); }
const _update9b=update; update=function(dt){ _update9b(dt); const P=G.player; if(G.state!=='play'||!P) return; if(P.sit9){ const f=FURN9[P.sit9.t]; if(!f||tget(P.sit9.x,P.sit9.y)!==P.sit9.t||Math.abs(INPUT.jx)>0.3||INPUT.jump||P.dead){ P.sit9=null; } else { P.vx=0; P.x=(P.sit9.x+f.w/2)*T-P.w/2; P.y=(P.sit9.y+1)*T-P.h; P.hp=Math.min(maxHp(),P.hp+dt*1.6); P.stam=Math.min(maxStam(),P.stam+dt*18); if(P.fe!=null&&typeof feMax8==='function') P.fe=Math.min(feMax8(),P.fe+dt*3); } }
  V09.luckT=(V09.luckT||0)-dt; if(V09.luckT<=0){ V09.luckT=2; V09.luck=nearTile9([62],20); } };
function nearTile9(ids,r){ const P=G.player; const cx=Math.floor(P.x/T), cy=Math.floor(P.y/T); for(let y=cy-r;y<=cy+r;y+=1)for(let x=cx-r;x<=cx+r;x++){ if(ids.includes(tget(x,y))) return true; } return false; }
// Glück (Porträt): bessere Beute bei Kisten/Gegnern
const _killMob9=killMob; killMob=function(e,src){ const was=e.dead; _killMob9(e,src); if(!was&&V09.luck&&(src===G.player||src==='player')&&Math.random()<0.12){ const d=MOBS[e.t]; if(d&&d.drop&&d.drop.length){ const [id,n]=d.drop[Math.random()*d.drop.length|0]; spawnDrop(id,Math.max(1,n>>1),e.x+e.w/2,e.y); } else spawnDrop('kronkorken',2+Math.random()*4|0,e.x+e.w/2,e.y); } };
// Tür: nur Blutmond-Zombies (und Mutanten/Bosse) können sie einschlagen
const _doorBang9=doorBang; doorBang=function(e,tx,ty,amt){ const t=tget(tx,ty); if(TILES[t]&&TILES[t].door&&!G.bloodmoon&&!(V09.bossNight)&&!MOBS[e.t].mutant&&!MOBS[e.t].boss){ const P=G.player; if(Math.abs(P.x-tx*T)<14*T&&Math.random()<0.5) sfx('woodthud'); if(!V09.doorMsg||G.clock-V09.doorMsg>30){ V09.doorMsg=G.clock; if(Math.abs(P.x-tx*T)<20*T) msg('Ein Zombie kratzt an der Tür – sie hält. (Nur Blutmond-Horden schlagen Türen ein.)','#ffcc80'); } return; } return _doorBang9(e,tx,ty,amt); };
// ---------- Zeichnen ----------
furnDraw=function(ox,oy){ const cam=G.cam; const x0=Math.floor(cam.x/T)-4, y0=Math.floor(cam.y/T)-4, x1=x0+Math.ceil(G.VW/T)+8, y1=y0+Math.ceil(G.VH/T)+8;
  for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){ const t=tget(x,y); if(!t) continue;
    if(t===19||t===20){ if(tget(x,y-1)===t) continue; const img=furnImg9(t===19?'door':'dooro'); ctx.drawImage(img,x*T+ox,y*T+oy); continue; }
    const f=FURN9[t]; if(f){ const img=furnImg9(t); const r=frect9(t,x,y); if(furnComplete9(t,x,y)) ctx.drawImage(img,r.x0*T+ox,r.y0*T+oy); else { const s=Math.min(T/img.width,T/img.height)*1.6; const w=img.width*s, h=img.height*s; ctx.drawImage(img,x*T+ox+8-w/2,f.hang?y*T+oy:y*T+oy+T-h,w,h); }
      if(TILES[t].light) glow9(x,y,t,ox,oy,r); continue; }
    if(SINGLE9[t]){ const img=furnImg9(t); ctx.drawImage(img,x*T+ox,y*T+oy); if(TILES[t].light) glow9(x,y,t,ox,oy,null); continue; }
    const d=TILES[t]; if(d.furn&&!FURN9[t]&&!SINGLE9[t]){ const img=ARTI.furn&&ARTI.furn[d.furn]; if(img&&img.complete){ const w=img.naturalWidth,h=img.naturalHeight; ctx.drawImage(img,x*T+ox+8-(w>>1),d.fa==='ceil'?y*T+oy:d.fa==='wall'?y*T+oy+8-(h>>1):y*T+oy+T-h); } } } };
FURNIMG9.door=FART9.tuer(false); FURNIMG9.dooro=FART9.tuer(true);
function glow9(x,y,t,ox,oy,r){ const fl=0.75+Math.sin(G.clock*9+x*3)*0.08+Math.sin(G.clock*23+y)*0.05; ctx.save(); ctx.globalCompositeOperation='lighter'; ctx.globalAlpha=0.25*fl; const gl=LOOK.glow[TILES[t].lcol]||LOOK.glow.warm; const cx=r?(r.x0+r.x1+1)/2*T+ox:x*T+ox+8, cy=r?(FURN9[t].hang?(r.y1)*T+oy+6:r.y0*T+oy+8):y*T+oy+4; ctx.drawImage(gl,cx-20,cy-20,40,40); ctx.restore();
  if((t===21||t===59||t===57||t===72)&&Math.random()<0.04) G.parts.push({x:cx-ox+(Math.random()-0.5)*4,y:cy-oy-4,vx:(Math.random()-0.5)*8,vy:-18,life:0.6,col:Math.random()<0.5?'#ffb300':'#ff6a00',sz:1}); }
// Icons der Möbel aus den neuen Grafiken
function furnIcons9(){ if(!GFX.icons||!GFX.icons.hand) return false; const map={bett:28,tisch:65,stuhl:66,sofa:91,kiste:26,kommode:92,werkbank:23,amboss:89,ofen:70,uhr:68,regal:67,fass:69,laterne:60,kronleuchter:57,bild_land:61,bild_mann:62,bild_meer:63,karte:64,wandregal:71,generator:84,generator2:86,labor:85,tonne:37,spuele:93,fackel:21,kerze:59,wandkerze:58,schaedelkerze:72,walkie:90,blumentopf:94,tuer:'door'};
  for(const k in map){ if(!ITEMS[k]) continue; const img=furnImg9(map[k]); if(!img) continue; let c=GFX.icons[k]; if(!c){ c=mkCanvas(16,16); GFX.icons[k]=c; } const g=c.getContext('2d'); g.clearRect(0,0,16,16); g.imageSmoothingEnabled=false; const s=Math.min(16/img.width,16/img.height); const w=Math.max(1,Math.round(img.width*s)), h=Math.max(1,Math.round(img.height*s)); g.drawImage(img,(16-w)>>1,16-h,w,h); GFX.iconURL[k]=c.toDataURL(); }
  return true; }
(function wait(){ if(!furnIcons9()) setTimeout(wait,300); else setTimeout(furnIcons9,3000); })();
// Alte Welten / Weltgenerator: vorhandene Möbel bekommen ihre Teile, wo Platz ist
function migrateFurn9(){ if(!G.w) return; const W=G.w.W,H=G.w.H,a=G.w.tiles; for(let i=0;i<a.length;i++){ const t=a[i]; if(FURN9[t]){ const x=i%W, y=(i/W)|0; fillFurn9(t,x,y); } } }
const _newGame9b=newGame; newGame=function(){ _newGame9b(); migrateFurn9(); };
const _loadGame9b=loadGame; loadGame=function(){ const r=_loadGame9b.apply(this,arguments); if(r) migrateFurn9(); return r; };
