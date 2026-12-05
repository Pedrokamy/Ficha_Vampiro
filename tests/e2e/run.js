// Testes de navegador com asserções. Sobe o site a partir da pasta do repositório, troca o supabase-js
// por um Supabase falso (tests/e2e/fake-*.js) e verifica o comportamento. Nada vai para a internet.
// Uso: node tests/e2e/run.js   (precisa do pacote playwright; CHROME=/caminho/do/chrome é opcional)
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('fs'),path=require('path');
const RAIZ=path.resolve(__dirname,'../..');
const CFG="window.ROLAGENS_CONFIG={supabaseUrl:'https://x.supabase.co',supabaseAnonKey:'k'}";

async function pagina(b,fake){const p=await b.newPage({viewport:{width:1366,height:900}});const erros=[];
 p.on('pageerror',e=>erros.push(e.message));p.on('console',m=>{if(/Content Security Policy/i.test(m.text()))erros.push('CSP: '+m.text())});
 await p.route(/^https?:\/\/(?!site\.test)/,r=>r.abort());
 await p.route('http://site.test/**',r=>{const u=new URL(r.request().url());
  if(u.pathname.includes('vendor/supabase'))return r.fulfill({contentType:'application/javascript',body:fs.readFileSync(path.join(__dirname,fake))});
  if(u.pathname.endsWith('config.js'))return r.fulfill({contentType:'application/javascript',body:CFG});
  const f=path.join(RAIZ,decodeURIComponent(u.pathname));if(!f.startsWith(RAIZ)||!fs.existsSync(f))return r.fulfill({status:404,body:''});
  r.fulfill({contentType:f.endsWith('.html')?'text/html':f.endsWith('.js')?'application/javascript':'application/octet-stream',body:fs.readFileSync(f)})});
 await p.goto('http://site.test/index.html');await p.waitForTimeout(400);
 await p.evaluate(()=>{sessionStorage.setItem('gm','c1');sessionStorage.setItem('inicio','ok')});await p.reload();await p.waitForTimeout(800);
 return {p,erros}}
const xss=p=>p.evaluate(()=>(window.__XSS||0)+(window.__XSS2||0));
const roller=p=>p.evaluate(()=>{const f=document.getElementById('f-mroll');return{desc:f.desc.value,src:f.src?f.src.value:'',sec:f.sec?f.sec.value:'',npc:f.npc.value}});

const CASOS={
 async 'jogador hostil não executa código na tela do mestre'(b){const {p,erros}=await pagina(b,'fake-xss.js');
  await p.click('[data-gmtab="mesa"]');await p.waitForTimeout(600);assert.equal(await xss(p),0,'XSS ao abrir a Mesa');
  await p.click('[data-gdest="f1"]');await p.waitForTimeout(400);assert.equal(await xss(p),0,'XSS ao abrir a ficha');
  await p.click('[data-gmtab="jog"]');await p.waitForTimeout(600);const v=await p.$('[data-gver="f2"]');if(v){await v.click();await p.waitForTimeout(500)}
  assert.equal(await xss(p),0,'XSS ao ver ficha pendente');
  assert.equal(await p.evaluate(()=>document.querySelectorAll('#stage img[src="x"]').length),0,'HTML do jogador chegou à página');
  assert.deepEqual(erros,[])},
 async 'Mesa mostra jogadores e alterna para NPCs ativos'(b){const {p,erros}=await pagina(b,'fake-npc.js');
  await p.click('[data-gmtab="mesa"]');await p.waitForTimeout(600);
  assert.match(await p.innerText('[data-gmv="jog"]'),/Jogadores \(1\)/);
  await p.click('[data-gmv="npc"]');await p.waitForTimeout(600);
  const t=await p.innerText('#ngrid');assert.match(t,/Guarda/);assert.match(t,/Príncipe/);
  const ult=()=>p.evaluate(()=>(window.__CALLS||[]).filter(x=>x[1]==='rolar_mestre').pop()[2]);
  await p.click('[data-gnroll="n1"][data-i="1"]');await p.waitForTimeout(300);
  let c=await ult();assert.equal(c.p_parada,4,'atalho do NPC simples rola a parada');assert.equal(c.p_npc,'n1');assert.deepEqual(c.p_visivel,[],'atalho padrão é secreto');assert.equal(c.p_forca_vontade,false);assert.equal(c.p_dificuldade,6);
  assert.match(c.p_descricao,/^Guarda: Vigia, dif\. 6$/);assert.match(await p.innerText('#nresf'),/sucesso/,'resultado do atalho aparece');
  await p.click('[data-gnvis="n2"][data-v="ficha"]');await p.waitForTimeout(300);
  assert.ok(await p.$$eval('#nc-n2 [data-gnrl]',x=>x.length)>=12,'NPC completo precisa de 🎲 nas características');
  await p.click('#nc-n2 [data-gnrl="hab:lab"]');await p.waitForTimeout(300);
  c=await ult();assert.equal(c.p_parada,4,'Lábia 3 + Manipulação 1');assert.match(c.p_descricao,/^Príncipe: Manipulação \+ Lábia, dif\. 6$/);
  await p.click('#nc-n2 [data-gnrl="vir:cor"]');await p.waitForTimeout(300);
  assert.equal((await ult()).p_parada,4,'Coragem limitada pela Humanidade');
  await p.click('#nc-n2 [data-gnrl="vir:cons"]');await p.waitForTimeout(300);assert.equal((await ult()).p_dificuldade,8,'Consciência usa dif. 8');
  await p.click('[data-gatv="todos"]');await p.click('#nc-n2 [data-gnrl="attr:car"]');await p.waitForTimeout(300);
  c=await ult();assert.deepEqual(c.p_visivel,['u2'],'atalho para a mesa');assert.equal(c.p_parada,4,'Carisma 4');
  await p.click('#nc-n2 [data-gnrl="hab:lab"]');await p.waitForTimeout(300);await p.click('[data-gnpan]');await p.waitForTimeout(300);
  assert.deepEqual(await roller(p),{desc:'',src:'attr:man',sec:'hab:lab',npc:'n2'},'mais opções leva ao painel preenchido');
  await p.selectOption('#f-mroll [name="sec"]','hab:bri');await p.waitForTimeout(200);
  assert.equal((await roller(p)).src,'attr:des','Habilidade puxa o Atributo vinculado');assert.equal(await p.innerText('#mrq'),'5','Destreza 3 + Briga 2');
  await p.selectOption('#f-mroll [name="src"]','attr:car');await p.fill('#f-mroll [name="mod"]','-1');await p.dispatchEvent('#f-mroll [name="mod"]','input');
  assert.equal(await p.innerText('#mrq'),'5','Carisma 4 + Briga 2 − 1');
  await p.click('#f-mroll button[value="todos"]');await p.waitForTimeout(300);
  c=await ult();assert.equal(c.p_parada,5);assert.deepEqual(c.p_visivel,['u2'],'botão branco = mesa');assert.match(c.p_descricao,/Carisma \+ Briga −1, dif\. 6/);
  await p.click('#f-mroll button[value="eu"]');await p.waitForTimeout(300);
  assert.deepEqual((await ult()).p_visivel,[],'botão vermelho = só o mestre');
  await p.selectOption('#f-mroll [name="npc"]','n1');await p.waitForTimeout(200);await p.selectOption('#f-mroll [name="sec"]','1');
  await p.press('#f-mroll [name="desc"]','Enter');await p.waitForTimeout(300);
  c=await ult();assert.equal(c.p_parada,9,'NPC simples soma duas paradas');assert.deepEqual(c.p_visivel,[],'Enter no formulário rola em segredo');
  assert.deepEqual(erros,[])},
 async 'ficha aberta na Mesa esconde habilidades zeradas'(b){const {p,erros}=await pagina(b,'fake-sb.js');
  await p.click('[data-gmtab="mesa"]');await p.waitForTimeout(600);await p.click('[data-gdest="f1"]');await p.waitForTimeout(300);
  const t=await p.innerText('#fc-f1 .fbody');assert.match(t,/Habilidades zeradas ficam ocultas/);assert.doesNotMatch(t,/Ciência/);
  assert.deepEqual(erros,[])},
 async 'mestre põe e tira do torpor pelo painel Contadores'(b){const {p,erros}=await pagina(b,'fake-sb.js');
  await p.click('[data-gmtab="mesa"]');await p.waitForTimeout(600);await p.click('[data-gpa="estado"]');await p.waitForTimeout(200);
  await p.selectOption('[data-gform="estado"] select[name="campo"]','torpor:1');await p.click('[data-gform="estado"] button.pri');await p.waitForTimeout(500);
  const c=await p.evaluate(()=>(window.__CALLS||[]).filter(x=>x[1]==='ajustar_estado').pop());
  assert.deepEqual(c&&c[2].p_mudancas,{torpor:1});
  assert.deepEqual(erros,[])},
 async 'CSP sem script inline e PDF da ficha gerado'(b){const {p,erros}=await pagina(b,'fake-sb.js');
  const csp=await p.getAttribute('meta[http-equiv="Content-Security-Policy"]','content');assert.doesNotMatch(csp.match(/script-src[^;]*/)[0],/unsafe-inline/);
  assert.equal(await p.$$eval('script:not([src])',x=>x.length),0,'não pode haver <script> inline');
  await p.evaluate(()=>{sessionStorage.removeItem('gm')});await p.reload();await p.waitForTimeout(600);
  await p.evaluate(()=>{const x=document.querySelector('#steps button[data-go="12"]');x&&x.click()});await p.waitForTimeout(300);
  const dl=p.waitForEvent('download',{timeout:15000}).catch(()=>null);const pdf=await p.$('#pdf');assert.ok(pdf,'botão do PDF não apareceu');await pdf.click();const d=await dl;assert.ok(d,'PDF não foi baixado');assert.match(d.suggestedFilename(),/\.pdf$/)
  assert.deepEqual(erros,[])},
 async 'criação da ficha percorre os 13 passos sem erro'(b){const {p,erros}=await pagina(b,'fake-sb.js');
  await p.evaluate(()=>{sessionStorage.removeItem('gm')});await p.reload();await p.waitForTimeout(600);
  for(let i=0;i<13;i++){await p.evaluate(i=>{const x=document.querySelector(`#steps button[data-go="${i}"]`);x&&x.click()},i);await p.waitForTimeout(60)}
  assert.ok(await p.$('#steps button[data-go="12"]'),'passo 13 existe');
  assert.deepEqual(erros,[])},
};

(async()=>{const b=await chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME,args:['--no-sandbox']}:{});let falhas=0;
 for(const[nome,fn]of Object.entries(CASOS)){try{await fn(b);console.log('ok   '+nome)}catch(e){falhas++;console.log('FALHOU '+nome+'\n  '+String(e.message).split('\n').slice(0,6).join('\n  '))}}
 await b.close();console.log(falhas?`Navegador: ${falhas} teste(s) com falha.`:'Navegador: todos os testes passaram.');process.exit(falhas?1:0)})();
