/* Portal Para Todos — evolução (evolucao.js)
   Acrescenta ao index.html: Direitos, Desinformação, Como o Portal ajuda e Vídeos.
   Não altera o chat, a voz, a conta nem o apoio. Reaproveita data-unit / data-say / data-listen,
   então o "Ouvir" e a "Voz ao tocar" já funcionam nas seções novas. */
(function(){
'use strict';
if(document.getElementById('direitos')||!document.getElementById('main'))return;
const $=(s,r)=>(r||document).querySelector(s),$$=(s,r)=>Array.from((r||document).querySelectorAll(s));
const R=document.documentElement;
const still=()=>matchMedia('(prefers-reduced-motion: reduce)').matches||R.hasAttribute('data-motion');
const SP={speaker:'<path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/>',left:'<path d="M20 12H4M10 6l-6 6 6 6"/>',right:'<path d="M4 12h16M14 6l6 6-6 6"/>',play:'<path d="M8 5l11 7-11 7z" fill="currentColor"/>',spark:'<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/>',doc:'<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4M9.5 12h5M9.5 16h5"/>',chat:'<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9.5h8M8 12.5h5"/>',access:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="7.5" r="1.2" fill="currentColor"/><path d="M7 10h10M12 10v4.5M12 14.5l-2.5 4M12 14.5l2.5 4"/>',help:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.5"/><path d="M5.6 5.6l3.9 3.9M14.5 14.5l3.9 3.9M18.4 5.6l-3.9 3.9M9.5 14.5l-3.9 3.9"/>',scale:'<path d="M12 4v16M7 20h10M5 7h14"/><path d="M5 7l-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0z"/>',search:'<circle cx="11" cy="11" r="6.5"/><path d="M16 16l5 5"/>'};
document.body.insertAdjacentHTML('beforeend','<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>'+Object.keys(SP).map(k=>'<symbol id="px-'+k+'" viewBox="0 0 24 24">'+SP[k]+'</symbol>').join('')+'</defs></svg>');
const ic=n=>'<svg class="i" aria-hidden="true"><use href="#px-'+n+'"/></svg>';
const head=(e,h,p)=>'<div class="sec-head" data-unit><div><p class="eyebrow">'+e+'</p><h2 data-say>'+h+'</h2><p>'+p+'</p></div><button class="btn ghost" data-listen="self">'+ic('speaker')+'<span>Ouvir</span></button></div>';
const ouvir='<button class="btn small ghost" data-listen="self">'+ic('speaker')+'<span>Ouvir</span></button>';

/* ---------- 1. Nossos direitos ---------- */
const CF='https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm';
const LAI='https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2011/lei/l12527.htm';
const LGPD='https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm';
const PIL=[['doc','Acesso à informação','Saber o que o poder público faz e entender as informações que afetam a sua vida.'],['chat','Liberdade de expressão','Poder pensar, falar e criar, com responsabilidade.'],['access','Inclusão digital','Ter meios e conhecimento para usar a internet e os serviços digitais.'],['help','Conscientização','Entender os riscos da desinformação e saber se proteger.']];
const LAWS=[
['Constituição Federal de 1988','Art. 5º, inciso IV','É livre a manifestação do pensamento, e o anonimato é proibido. Assim, quem fala pode responder pelo que diz.','Liberdade de pensar e de dizer o que pensa.','Para participar do debate público, a pessoa precisa de informação de qualidade. O Portal ajuda a formar opinião com base em fontes confiáveis.',CF],
['Constituição Federal de 1988','Art. 5º, inciso IX','É livre a expressão da atividade intelectual, artística, científica e de comunicação, sem censura nem licença.','Liberdade de se expressar e de criar.','O Portal é um espaço de comunicação livre e educativo: explica, orienta e não censura.',CF],
['Constituição Federal de 1988','Art. 5º, inciso XIV','É assegurado a todos o acesso à informação. O sigilo da fonte fica protegido quando for necessário ao trabalho de quem produz a informação.','Direito de ter acesso à informação.','É a base do projeto: tornar a informação possível de encontrar e de entender por todas as pessoas.',CF],
['Constituição Federal de 1988','Art. 220','A manifestação do pensamento, a criação, a expressão e a informação, sob qualquer forma ou veículo, não sofrem restrição, respeitadas as regras da própria Constituição.','Liberdade de informação por qualquer meio.','O Portal usa o meio digital para levar informação a quem mais precisa dela.',CF],
['Lei nº 12.527/2011 — Lei de Acesso à Informação','Art. 3º, inciso I; art. 10 e art. 11','A regra é a informação pública ser aberta, e o sigilo é a exceção. Qualquer pessoa pode pedir informações a órgãos públicos sem explicar o motivo. O órgão responde em até 20 dias, que podem ser prorrogados por mais 10 com justificativa.','Direito de pedir e receber informações públicas.','O Portal explica como usar esse direito e indica as fontes oficiais, para que ninguém dependa de boatos.',LAI],
['Lei nº 13.709/2018 — Lei Geral de Proteção de Dados (LGPD)','Art. 1º e art. 18','Protege a liberdade e a privacidade no uso de dados pessoais. A pessoa pode, por exemplo, saber se seus dados são tratados, ter acesso a eles e pedir a correção.','Direito à proteção dos dados pessoais.','Acesso à informação inclui saber se proteger. O Portal ensina a cuidar dos dados e não pede senhas.',LGPD]];
const lawCard=l=>'<article class="glass card law rv" data-unit data-say><div class="card-top"><span class="ico">'+ic('scale')+'</span><span class="tag">'+l[1]+'</span></div><h3>'+l[0]+'</h3><dl><dt>O que diz, em palavras simples</dt><dd>'+l[2]+'</dd><dt>Direito garantido</dt><dd>'+l[3]+'</dd></dl><details class="more"><summary data-noread>Relação com o Portal</summary><p class="rel">'+l[4]+'</p></details><div class="card-act">'+ouvir+'<a class="btn small" href="'+l[5]+'" target="_blank" rel="noopener noreferrer" aria-label="Ler o texto oficial: '+l[0]+', '+l[1]+' (abre em nova aba)">'+ic('doc')+'<span>Texto oficial</span></a></div></article>';
const views=(labels,panels)=>'<div class="chips" role="group" aria-label="Escolher o que ver">'+labels.map((l,i)=>'<button class="chip" data-pxv="'+i+'" aria-pressed="'+(i?'false':'true')+'"><span>'+l+'</span></button>').join('')+'</div>'+panels.map((p,i)=>'<div data-pxp="'+i+'"'+(i?' hidden':'')+'>'+p+'</div>').join('');
const tabSec=(id,h)=>'<section class="sec" id="'+id+'" data-tab="'+id+'" hidden>'+h+'</section>';
const direitos=tabSec('direitos',head('Nossos direitos','O direito de ter acesso à informação','O Portal Para Todos foi feito com base em quatro ideias, todas ligadas a direitos garantidos na lei brasileira.')+
views(['Por que é um direito','Constituição Federal','Leis: LAI e LGPD'],[
'<div class="pillars">'+PIL.map(p=>'<div class="glass pillar rv" data-unit data-say><span class="ico">'+ic(p[0])+'</span><h3>'+p[1]+'</h3><p>'+p[2]+'</p></div>').join('')+'</div>',
'<div class="grid">'+LAWS.slice(0,4).map(lawCard).join('')+'</div>',
'<div class="grid">'+LAWS.slice(4).map(lawCard).join('')+'</div>'])+
'<p class="note">Resumos educativos em linguagem simples, não substituem o texto da lei nem orientação de advogado. Para o texto completo e atualizado, use o link oficial de cada lei.</p>');

/* ---------- 2. Animações (desinformação e Portal) ---------- */
const STORIES=[
{id:'falso',t:'O caminho da informação falsa',col:'#A3201A',icons:['📰','📱','🔁','🌐','😟','⚠️'],crowd:[1,3,7,14,24,30],lab:'Pessoas alcançadas',alt:'Uma notícia falsa passa por seis etapas e alcança cada vez mais pessoas.',
 steps:['Uma informação falsa é criada: alguém inventa ou muda um fato.','Alguém publica essa informação na internet e ela ganha cara de notícia.','Outras pessoas compartilham sem verificar. Basta um toque para a mensagem chegar a muita gente.','A informação alcança grupos e redes sociais. Cada pessoa envia para os seus contatos e o alcance cresce rápido.','Mais pessoas acreditam nela. De tanto ver a mesma mensagem, ela parece verdadeira.','A desinformação provoca consequências: medo, golpes, decisões erradas e prejuízo para a saúde e o dinheiro.']},
{id:'checa',t:'O caminho contrário: como interromper',col:'#0A6B37',icons:['🤔','🔎','⚖️','📅','✋','🛡️'],crowd:[2,6,10,16,22,30],lab:'Pessoas bem informadas',alt:'Uma pessoa verifica a informação em seis etapas e ajuda mais pessoas a ficarem bem informadas.',
 steps:['Uma pessoa encontra uma informação suspeita: algo exagerado, urgente ou bom demais para ser verdade.','Ela procura a fonte original. Quem publicou primeiro? Existe um autor, um órgão ou um documento?','Ela compara com fontes confiáveis, como sites oficiais e veículos de imprensa sérios.','Ela verifica a data e o contexto. Uma notícia velha ou fora de contexto também engana.','Na dúvida, ela evita compartilhar o que não foi verificado.','Ela ajuda a combater a desinformação: explica para os outros e mais gente fica bem informada.']},
{id:'ajuda',t:'Como o Portal Para Todos pode ajudar',col:'#6A2BD9',icons:['😕','🏠','🧭','▶️','💡','🌟'],bar:1,lab:'Autonomia digital',alt:'Uma pessoa com dificuldade chega ao Portal, recebe orientações e tutoriais, aprende e ganha autonomia digital.',
 steps:['Uma pessoa não consegue achar ou entender uma informação. Há muitos sites e palavras difíceis.','Ela chega ao Portal Para Todos: uma página simples, com voz e letras que se ajustam.','Ela recebe orientações e conteúdos em textos curtos, com palavras fáceis e números úteis.','Ela acessa tutoriais em vídeo e fontes confiáveis, passo a passo.','Ela aprende e passa a entender o que antes parecia difícil.','Ela conquista autonomia digital: procura, entende e confere as informações sozinha.']}];
function story(c){
 let s='<svg class="scene" viewBox="0 0 600 250" role="img" aria-label="'+c.alt+'"><line x1="50" y1="95" x2="550" y2="95" style="stroke:var(--line)" stroke-width="4" stroke-dasharray="2 10" stroke-linecap="round"/>';
 c.icons.forEach((e,i)=>{s+='<g class="st off" transform="translate('+(50+i*100)+' 95)"><circle r="32" style="fill:var(--glass)" stroke="'+c.col+'" stroke-width="3"/><text text-anchor="middle" dy=".35em" font-size="30">'+e+'</text><circle cx="24" cy="-24" r="11" fill="'+c.col+'"/><text x="24" y="-24" text-anchor="middle" dy=".35em" font-size="13" font-weight="700" fill="#fff">'+(i+1)+'</text></g>';});
 s+='<g class="ch" style="transform:translate(50px,0)"><circle cy="16" r="10" fill="#F2C48D" stroke="#1D1038" stroke-width="2"/><circle cx="-3.5" cy="14" r="1.4" fill="#1D1038"/><circle cx="3.5" cy="14" r="1.4" fill="#1D1038"/><path d="M-4 20q4 3 8 0" fill="none" stroke="#1D1038" stroke-width="1.6" stroke-linecap="round"/><path d="M-13 56V44a13 13 0 0 1 26 0v12z" fill="'+c.col+'" stroke="#1D1038" stroke-width="2"/></g>';
 s+='<text x="50" y="152" font-size="15" font-weight="700" style="fill:var(--fg)">'+c.lab+'</text><text class="cnt" x="550" y="152" text-anchor="end" font-size="15" font-weight="700" style="fill:var(--fg)"></text>';
 if(c.bar)s+='<rect x="50" y="176" width="500" height="22" rx="11" style="fill:var(--line)"/><rect class="bar" x="50" y="176" width="0" height="22" rx="11" fill="'+c.col+'"/>';
 else for(let j=0;j<30;j++)s+='<circle class="cd" cx="'+(70+(j%10)*51)+'" cy="'+(180+Math.floor(j/10)*26)+'" r="8" fill="'+c.col+'" opacity=".12"/>';
 s+='</svg>';
 return '<div class="glass story rv" id="'+c.id+'" role="group" aria-label="'+c.t+'">'+s+'<div class="cap" data-unit><h3>'+c.t+'</h3><p class="step-count sc"></p><p class="sx" aria-live="polite"></p></div><div class="dots" role="group" aria-label="Ir para uma etapa">'+c.steps.map((x,i)=>'<button class="dot" data-i="'+i+'" aria-label="Etapa '+(i+1)+'"><span></span></button>').join('')+'</div><div class="row"><button class="btn" data-d="-1">'+ic('left')+'<span>Voltar</span></button><button class="btn primary" data-p aria-pressed="false">'+ic('play')+'<span>Reproduzir</span></button><button class="btn" data-d="1"><span>Próxima</span>'+ic('right')+'</button><button class="btn ghost" data-listen="#'+c.id+' .cap">'+ic('speaker')+'<span>Ouvir</span></button></div></div>';
}
function mount(c){
 const b=document.getElementById(c.id),n=c.steps.length,st=$$('.st',b),cd=$$('.cd',b),dots=$$('.dot',b),pb=$('[data-p]',b),sx=$('.sx',b);
 let i=0,tm=0,seen=false;
 function go(k){
  i=Math.max(0,Math.min(n-1,k));
  st.forEach((g,j)=>{g.classList.toggle('off',j>i);g.classList.toggle('cur',j===i);});
  $('.ch',b).style.transform='translate('+(50+i*100)+'px,0)'+(c.bar?' scale('+(1+i*.12)+')':'');
  const v=(i+1)/n;
  if(c.bar){$('.bar',b).style.width=Math.round(v*500)+'px';$('.cnt',b).textContent=Math.round(v*100)+'%';}
  else{cd.forEach((d,j)=>{d.style.opacity=j<c.crowd[i]?1:.12;});$('.cnt',b).textContent=c.crowd[i]+' de 30';}
  $('.sc',b).textContent='Etapa '+(i+1)+' de '+n;sx.textContent=c.steps[i];
  dots.forEach((d,j)=>j===i?d.setAttribute('aria-current','step'):d.removeAttribute('aria-current'));
 }
 function stop(){clearInterval(tm);tm=0;pb.setAttribute('aria-pressed','false');$('span',pb).textContent='Reproduzir';sx.setAttribute('aria-live','polite');}
 function run(){
  if(i>=n-1)go(0);
  pb.setAttribute('aria-pressed','true');$('span',pb).textContent='Pausar';sx.setAttribute('aria-live','off');
  tm=setInterval(()=>{if(i>=n-1)stop();else go(i+1);},4200);
 }
 b.addEventListener('click',e=>{
  const x=e.target.closest('[data-d],[data-p],.dot');if(!x)return;
  if(x.dataset.d){stop();go(i+Number(x.dataset.d));}
  else if(x.dataset.i!==undefined){stop();go(Number(x.dataset.i));}
  else if(tm)stop();else run();
 });
 go(0);
 if('IntersectionObserver' in window)new IntersectionObserver(es=>es.forEach(en=>{
  if(en.isIntersecting&&!seen&&!still()){seen=true;run();}
  else if(!en.isIntersecting&&tm)stop();
 }),{threshold:.6}).observe(b);
}
const entenda=tabSec('entenda',head('Entenda','Como a desinformação se espalha e como o Portal ajuda','Escolha uma das três telas e use os botões para avançar no seu ritmo.')+views(['1. O boato se espalha','2. Como interromper','3. O Portal ajuda'],[story(STORIES[0]),story(STORIES[1]),story(STORIES[2])]));

/* ---------- 3. Biblioteca de vídeos ----------
   Cada linha: [categoria, título, descrição, link ou código do YouTube].
   Deixe o último campo vazio ('') até escolher e conferir o vídeo. Cole o link inteiro ou só o código. */
const VCATS=['Cadastros','Serviços públicos','Fontes oficiais','Ferramentas digitais','Notícias falsas','Dados pessoais','Navegação segura'];
const VIDEOS=[
['Cadastros','Como fazer um cadastro em uma plataforma','Passo a passo para criar uma conta com e-mail e senha forte.',''],
['Serviços públicos','Como criar e usar a conta gov.br','Acessar serviços do governo pelo celular.',''],
['Fontes oficiais','Como consultar informações em sites oficiais','Reconhecer páginas do governo e achar dados públicos.',''],
['Ferramentas digitais','Como usar buscadores e aplicativos no dia a dia','Pesquisar, baixar e organizar arquivos.',''],
['Notícias falsas','Como identificar notícias falsas','Conferir fonte, data e contexto antes de compartilhar.',''],
['Dados pessoais','Como proteger os seus dados pessoais','Senhas, golpes e o que a LGPD garante.',''],
['Navegação segura','Como navegar com segurança na internet','Cuidados com links, Wi-Fi público e downloads.','']];
const yid=s=>{s=String(s||'').trim();const m=s.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([\w-]{11})/)||s.match(/^([\w-]{11})$/);return m?m[1]:'';};
const vidCard=v=>{const id=yid(v[3]);return '<article class="glass card rv" data-vcat="'+v[0]+'"'+(v[0]===VCATS[0]?'':' hidden')+' data-unit data-say><div class="card-top"><span class="ico">'+ic('play')+'</span><span class="tag">'+v[0]+'</span></div><div class="vid">'+(id?'<button class="btn primary" data-yt="'+id+'" data-yt-t="'+v[1]+'">'+ic('play')+'<span>Assistir ao vídeo</span></button>':'<p class="muted">Vídeo a ser adicionado em breve.</p>')+'</div><h3>'+v[1]+'</h3><p>'+v[2]+'</p><div class="card-act">'+ouvir+'</div></article>';};
const videos=tabSec('videos',head('Tutoriais em vídeo','Aprenda vendo, no seu tempo','Vídeos educativos do YouTube, separados por assunto. O vídeo só carrega quando você toca em “Assistir”.')+
'<div class="chips" role="group" aria-label="Escolher a categoria de vídeo">'+VCATS.map((c,i)=>'<button class="chip" data-vc="'+c+'" aria-pressed="'+(i?'false':'true')+'"><span>'+c+'</span></button>').join('')+'<button class="chip" data-vc="all" aria-pressed="false">'+ic('spark')+'<span>Todos</span></button></div><p class="count" id="vcount" aria-live="polite"></p><div class="grid" id="vgrid">'+VIDEOS.map(vidCard).join('')+'</div>');

/* ---------- Perguntas e respostas (funciona sem internet e sem IA) ---------- */
const FAQ=[
['Como sei se uma notícia é falsa?','Veja quem publicou, a data e se sites confiáveis dizem a mesma coisa. Desconfie de mensagens urgentes, com muitas exclamações ou que pedem para repassar a todos. Na dúvida, não compartilhe.'],
['Como evitar golpes por mensagem?','Não passe senhas nem códigos que chegam por mensagem. Banco e governo não pedem sua senha ou código por mensagem. Não toque em links de quem você não conhece e, na dúvida, procure o telefone ou o site oficial.'],
['Como saber se um site do governo é de verdade?','Olhe o endereço na parte de cima do navegador. Os sites oficiais do governo brasileiro terminam em .gov.br. Cuidado com endereços parecidos, com letras trocadas ou palavras a mais.'],
['O que é a conta gov.br?','É um cadastro único para entrar em vários serviços do governo pela internet, sem precisar de um cadastro para cada serviço. Crie a conta somente no site oficial, que termina em .gov.br.'],
['Como criar uma senha segura?','Use uma frase longa que só você conhece, diferente para cada serviço. Evite data de nascimento e nomes de família. Quando o serviço oferecer verificação em duas etapas, ative.'],
['Informação é um direito?','Sim. A Constituição Federal garante a todos o acesso à informação (art. 5º, inciso XIV). Veja mais na aba Direitos.'],
['Como peço uma informação a um órgão público?','A Lei de Acesso à Informação (Lei 12.527/2011) permite pedir informações públicas sem explicar o motivo. O órgão deve responder em até 20 dias, que podem ser prorrogados por mais 10 com justificativa. Procure o canal de acesso à informação do órgão. No governo federal existe o Fala.BR.'],
['O que a LGPD protege?','A Lei Geral de Proteção de Dados (Lei 13.709/2018) protege seus dados pessoais, como nome, CPF e telefone. Você pode, por exemplo, perguntar se uma empresa usa seus dados, ter acesso a eles e pedir a correção.'],
['Como deixar as letras maiores e ouvir o texto?','Use os botões A+ e A− no topo da página e o botão Preferências de leitura. Nos textos, toque em Ouvir para escutar.'],
['Como falo com a equipe do Portal?','Abra a aba Ajuda e use a opção Falar com a equipe.']];
const nrm=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const perguntas=tabSec('perguntas',head('Perguntas e respostas','Tire suas dúvidas','Toque na pergunta para ver a resposta. Para procurar, digite uma palavra.')+
'<label class="pxlab" for="pxq">Procurar uma dúvida</label><input id="pxq" class="pxin" type="search" placeholder="Exemplo: golpe, senha, gov.br" autocomplete="off"><p class="count" id="pxn" aria-live="polite"></p><div class="pxfaq">'+FAQ.map(f=>'<details class="glass card more pxitem" data-unit data-say><summary>'+f[0]+'</summary><p>'+f[1]+'</p><div class="card-act">'+ouvir+'</div></details>').join('')+'</div><p class="note">Não achou a resposta? Abra a aba Ajuda e fale com a equipe.</p>');
document.addEventListener('input',e=>{
 if(e.target.id!=='pxq')return;
 const q=nrm(e.target.value.trim());let n=0;
 $$('.pxitem').forEach(d=>{const ok=!q||nrm(d.textContent).indexOf(q)>=0;d.hidden=!ok;if(ok)n++;});
 $('#pxn').textContent=n?n+' resposta(s) encontrada(s).':'Nenhuma resposta encontrada. Abra a aba Ajuda para falar com a equipe.';
});

/* ---------- montagem ---------- */
const put=(id,h)=>{const t=document.getElementById(id);if(t)t.insertAdjacentHTML('beforebegin',h);else $('#main').insertAdjacentHTML('beforeend',h);};
put('guia',direitos+entenda+perguntas);
put('assistente',videos);
STORIES.forEach(mount);
const g=$('nav a[href="#guia"]')||$('a[href="#guia"]'),nav=g&&g.parentElement;
if(nav){
 const L=(h,i,t)=>'<a class="'+g.className+'" href="#'+h+'">'+ic(i)+t+'</a>';
 g.insertAdjacentHTML('beforebegin',L('direitos','scale','Direitos')+L('entenda','search','Entenda'));
 (nav.querySelector('a[href="#informacoes"]')||g).insertAdjacentHTML('afterend',L('videos','play','Vídeos'));
}
document.addEventListener('click',e=>{
 const y=e.target.closest('[data-yt]'),c=e.target.closest('[data-vc]');
 if(y){
  const f=document.createElement('iframe');
  f.src='https://www.youtube-nocookie.com/embed/'+y.dataset.yt+'?rel=0';
  f.title='Vídeo: '+y.dataset.ytT;f.loading='lazy';f.allowFullscreen=true;
  f.allow='accelerometer; encrypted-media; gyroscope; picture-in-picture';
  f.referrerPolicy='strict-origin-when-cross-origin';
  const box=y.parentNode;box.textContent='';box.appendChild(f);
 }
 if(c){
  const k=c.dataset.vc;let n=0;
  $$('[data-vc]').forEach(b=>b.setAttribute('aria-pressed',b===c?'true':'false'));
  $$('#vgrid [data-vcat]').forEach(a=>{const ok=k==='all'||a.dataset.vcat===k;a.hidden=!ok;if(ok)n++;});
  $('#vcount').textContent='Mostrando '+n+' de '+VIDEOS.length+' vídeos.';
 }
});
$('#vcount').textContent='Mostrando '+VIDEOS.filter(v=>v[0]===VCATS[0]).length+' de '+VIDEOS.length+' vídeos.';

/* ---------- telas internas e abas do site ---------- */
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-pxv]');if(!b)return;
 const sec=b.closest('section');
 $$('[data-pxv]',sec).forEach(x=>x.setAttribute('aria-pressed',x===b?'true':'false'));
 $$('[data-pxp]',sec).forEach(p=>{p.hidden=p.dataset.pxp!==b.dataset.pxv;});
});
const MY=['direitos','entenda','videos','perguntas'];let forced='';
function show(id){forced=id;$$('[data-tab]').forEach(x=>{const mine=x.dataset.tab===id;x.classList.toggle('px-off',!mine);if(mine)x.hidden=false;});scrollTo(0,0);}
function after(id){setTimeout(()=>{
 const s=document.getElementById(id);
 if(MY.indexOf(id)>=0){if(s&&s.hidden)show(id);}
 else if(forced){forced='';$$('.px-off').forEach(x=>x.classList.remove('px-off'));MY.forEach(k=>{const m=document.getElementById(k);if(m)m.hidden=true;});}
},150);}
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(a)after(a.getAttribute('href').slice(1));});
addEventListener('hashchange',()=>after(location.hash.slice(1)));
if(MY.indexOf(location.hash.slice(1))>=0)after(location.hash.slice(1));

/* ---------- menu simples: 5 abas grandes + linha de sub-abas ---------- */
const GR=[
['Início',[['inicio','Início']]],
['Guias',[['guia','Guia passo a passo'],['informacoes','Informações'],['palavras','Aprender'],['videos','Vídeos']]],
['Direitos',[['direitos','Seus direitos'],['entenda','Notícias falsas']]],
['Perguntas',[['perguntas','Perguntas frequentes'],['assistente','Assistente']]],
['Ajuda',[['emergencia','Contatos e emergência']]]];
const ALL=[].concat(...GR.map(x=>x[1].map(y=>y[0])));
const gl=$('nav a[href="#guia"]'),oldNav=gl&&gl.closest('nav'),px=document.createElement('nav');
px.id='pxnav';px.setAttribute('aria-label','Menu principal');
let cur=ALL.indexOf(location.hash.slice(1))>=0?location.hash.slice(1):'inicio';
function pxRender(){
 const gi=Math.max(0,GR.findIndex(x=>x[1].some(y=>y[0]===cur)));
 const u=$('button use[href="#i-access"]'),ab=u&&u.closest('button');
 px.innerHTML='<div class="pxt">'+GR.map((x,i)=>'<a href="#'+x[1][0][0]+'"'+(i===gi?' aria-current="page"':'')+'>'+x[0]+'</a>').join('')+'</div>'+
 (GR[gi][1].length>1?'<div class="pxs">'+GR[gi][1].map(y=>'<a href="#'+y[0]+'"'+(y[0]===cur?' aria-current="page"':'')+'>'+y[1]+'</a>').join('')+'</div>':'')+
 (ab?'<button class="btn pxpref" type="button">'+ic('access')+'<span>Preferências de leitura</span></button>':'');
}
px.addEventListener('click',e=>{if(!e.target.closest('.pxpref'))return;const u=$('button use[href="#i-access"]'),b=u&&u.closest('button');if(b)b.click();});
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;const id=a.getAttribute('href').slice(1);if(ALL.indexOf(id)>=0){cur=id;pxRender();}});
addEventListener('hashchange',()=>{const id=location.hash.slice(1);if(ALL.indexOf(id)>=0){cur=id;pxRender();}});
if(oldNav){oldNav.classList.add('px-hide');oldNav.insertAdjacentElement('afterend',px);pxRender();}

/* ---------- aparecer ao rolar + barra de progresso ---------- */
const rv=$$('.rv');
if(still()||!('IntersectionObserver' in window))rv.forEach(x=>x.classList.add('in'));
else{const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target);}}),{threshold:.12});rv.forEach(x=>io.observe(x));}
const bar=document.createElement('div');bar.id='prog';bar.setAttribute('aria-hidden','true');document.body.appendChild(bar);
let tk=0;
const upd=()=>{tk=0;const h=R.scrollHeight-innerHeight;bar.style.transform='scaleX('+(h>0?Math.min(1,scrollY/h):0)+')';};
addEventListener('scroll',()=>{if(!tk)tk=requestAnimationFrame(upd);},{passive:true});upd();
})();
