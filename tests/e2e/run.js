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
const SBR='https://rziemhkpjzsedtntskvf.supabase.co',CFGJ=`window.ROLAGENS_CONFIG={supabaseUrl:'${SBR}',supabaseAnonKey:'k'}`;
async function jogador(b){const p=await b.newPage({viewport:{width:1366,height:900}});const erros=[];
 p.on('pageerror',e=>erros.push(e.message));await p.addInitScript(()=>{window.__USER={id:'u2',email:'ana@x'}});
 await p.route(/^https?:\/\/(?!site\.test)/,r=>r.abort());
 await p.route(SBR+'/rest/v1/rpc/rolar_dados',r=>{const CO={'access-control-allow-origin':'*','access-control-allow-headers':'apikey, authorization, content-type','access-control-allow-methods':'POST, OPTIONS'};if(r.request().method()==='OPTIONS')return r.fulfill({status:204,headers:CO});const a=JSON.parse(r.request().postData()||'{}');return p.evaluate(a=>window.__CALLS.push(['rpc','rolar_dados',a]),a).then(()=>r.fulfill({headers:CO,contentType:'application/json',body:JSON.stringify({id:'rd',dados:[6,8,1,9],extras:[],acertos:3,uns:1,sucessos:2,resultado:'sucesso',parada:4})}))});
 await p.route('http://site.test/**',r=>{const u=new URL(r.request().url());
  if(u.pathname.includes('vendor/supabase'))return r.fulfill({contentType:'application/javascript',body:fs.readFileSync(path.join(__dirname,'fake-sb.js'))});
  if(u.pathname.endsWith('config.js'))return r.fulfill({contentType:'application/javascript',body:CFGJ});
  const f=path.join(RAIZ,decodeURIComponent(u.pathname));if(!f.startsWith(RAIZ)||!fs.existsSync(f))return r.fulfill({status:404,body:''});
  r.fulfill({contentType:f.endsWith('.html')?'text/html':f.endsWith('.js')?'application/javascript':'application/octet-stream',body:fs.readFileSync(f)})});
 await p.goto('http://site.test/index.html');await p.waitForTimeout(300);
 await p.evaluate(()=>{sessionStorage.setItem('inicio','ok');localStorage.setItem('jejum-fichas-v1',JSON.stringify({cur:'pj1',list:{}}))});await p.reload();await p.waitForTimeout(900);
 await p.selectOption('#roster','pj1');await p.waitForTimeout(400);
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
 async 'jogador cadastra equipamento, ataca, rola dano e usa armadura'(b){const {p,erros}=await jogador(b);
  assert.match(await p.innerText('#stage'),/Equipamentos/);
  await p.click('[data-eqcat]');await p.waitForTimeout(300);await p.click('[data-eqadd="faca"]');await p.waitForTimeout(400);
  let c=await p.evaluate(()=>(window.__CALLS||[]).filter(x=>x[1]==='equipamento').pop()[2]);assert.equal(c.p_acao,'add');assert.equal(c.p_item.nome,'Faca');assert.equal(c.p_item.dano,1);
  await p.click('[data-eqcat]');await p.waitForTimeout(300);await p.click('[data-eqadd="arm3"]');await p.waitForTimeout(400);
  // item customizável com bônus em Destreza
  await p.click('[data-eqnovo]');await p.waitForTimeout(300);await p.fill('#f-equip [name=nome]','Anel');await p.selectOption('#f-equip [name=br0]','attr:des');await p.fill('#f-equip [name=bn0]','2');
  await p.click('#f-equip button.pri');await p.waitForTimeout(400);
  c=await p.evaluate(()=>(window.__CALLS||[]).filter(x=>x[1]==='equipamento').pop()[2]);assert.deepEqual(c.p_item.bon,[{ref:'attr:des',n:2}]);
  const t=await p.innerText('.eqsec');assert.match(t,/Faca/);assert.match(t,/Colete/);assert.match(t,/Destreza \+2/);
  // ataque com a faca: Destreza 3 (2+1... + bônus 2) + Armas Brancas
  const fid=await p.locator('.eqr',{hasText:'Faca'}).locator('[data-eqatk]').getAttribute('data-eqatk');
  await p.click(`[data-eqatk="${fid}"]`);await p.waitForTimeout(300);await p.click('#d-roll');await p.waitForTimeout(400);
  const at=await p.evaluate(()=>(window.__CALLS||[]).filter(x=>x[1]==='rolar_dados').pop()[2]);assert.equal(at.p_atributo,'attr:des');assert.equal(at.p_habilidade,'hab:bra');assert.match(at.p_descricao,/^Ataque: Faca/);
  assert.match(await p.innerText('#dmini'),/Rolar dano/);await p.click('#d-dano');await p.waitForTimeout(400);
  const dn=await p.evaluate(()=>(window.__CALLS||[]).filter(x=>x[1]==='rolar_equip').pop()[2]);assert.equal(dn.p_acao,'dano');assert.equal(dn.p_ataque,'rd');assert.equal(dn.p_item,fid);
  assert.match(await p.innerText('#dmini'),/2 níveis de dano letal/);
  // absorção com armadura marcada
  await p.click('[data-aju="dano"]');await p.waitForTimeout(300);assert.match(await p.innerText('#contam'),/Somar Colete/);
  await p.selectOption('#f-ajuste [name=tipo]','l');await p.fill('#f-ajuste [name=n]','3');await p.click('#f-ajuste button.pri');await p.waitForTimeout(500);
  const ab=await p.evaluate(()=>(window.__CALLS||[]).filter(x=>x[1]==='rolar_equip').pop()[2]);assert.equal(ab.p_acao,'absorver');assert.equal(ab.p_tipo,'l');assert.equal(ab.p_armaduras.length,1);
  const aj=await p.evaluate(()=>(window.__CALLS||[]).filter(x=>x[1]==='ajustar_estado').pop()[2]);assert.deepEqual(aj.p_mudancas,{l:1},'3 de dano − 2 absorvidos');
  assert.deepEqual(erros,[])},
 async 'jogador usa consumível e o bônus entra na parada'(b){const {p,erros}=await jogador(b);
  await p.click('[data-eqcat]');await p.waitForTimeout(300);await p.click('[data-eqadd="bolsa"]');await p.waitForTimeout(400);
  await p.locator('.eqr',{hasText:'Bolsa de sangue'}).locator('[data-equsar]').click();await p.waitForTimeout(500);
  const aj=await p.evaluate(()=>(window.__CALLS||[]).filter(x=>x[1]==='ajustar_estado').pop()[2]);assert.deepEqual(aj.p_mudancas,{sangue:1});
  const q=await p.evaluate(()=>(window.__CALLS||[]).filter(x=>x[1]==='equipamento').pop()[2]);assert.equal(q.p_acao,'qtd');assert.equal(q.p_qtd,0);
  const pool=async()=>{await p.click('[data-rl="attr:car"]');await p.waitForTimeout(200);return +(await p.innerText('#d-roll')).match(/\d+/)[0]};
  const antes=await pool();
  await p.click('[data-eqnovo]');await p.waitForTimeout(300);await p.fill('#f-equip [name=nome]','Broche');await p.selectOption('#f-equip [name=br0]','attr:car');await p.fill('#f-equip [name=bn0]','1');await p.click('#f-equip button.pri');await p.waitForTimeout(400);
  assert.equal(await pool(),antes+1,'bônus em uso soma');
  await p.locator('.eqr',{hasText:'Broche'}).locator('[data-eqon]').click();await p.waitForTimeout(300);
  assert.equal(await pool(),antes,'item guardado não soma');
  assert.deepEqual(erros,[])},
 async 'mestre envia equipamento pelo painel da Mesa'(b){const {p,erros}=await pagina(b,'fake-sb.js');
  await p.click('[data-gmtab="mesa"]');await p.waitForTimeout(600);await p.click('[data-gpa="equip"]');await p.waitForTimeout(200);
  await p.selectOption('[data-gform="equip"] select[name="fid"]','f1');await p.selectOption('[data-gform="equip"] select[name="cod"]','espada');await p.click('[data-gform="equip"] button.pri');await p.waitForTimeout(500);
  const c=await p.evaluate(()=>(window.__CALLS||[]).filter(x=>x[1]==='equipamento').pop()[2]);assert.equal(c.p_ficha,'f1');assert.equal(c.p_item.nome,'Espada');
  await p.click('[data-gdest="f1"]');await p.waitForTimeout(400);assert.match(await p.innerText('#fc-f1'),/Espada/);
  assert.deepEqual(erros,[])},

 async 'jogador atingido rola absorção com armadura e manda dano para um alvo'(b){const {p,erros}=await jogador(b);
  await p.click('[data-eqcat]');await p.waitForTimeout(300);await p.click('[data-eqadd="arm2"]');await p.waitForTimeout(400);
  await p.click('[data-jtab="dados"]');await p.waitForTimeout(200);await p.click('[data-jtab="ficha"]');await p.waitForTimeout(500);
  assert.match(await p.innerText('.golp'),/Guarda acertou você: 4 de dano letal/);
  await p.click('[data-golabs="g1"]');await p.waitForTimeout(500);
  const c=await p.evaluate(()=>(window.__CALLS||[]).filter(x=>x[1]==='absorver_golpe').pop()[2]);assert.equal(c.p_golpe,'g1');assert.equal(c.p_armaduras.length,1);
  assert.match(await p.innerText('#contam'),/Dano recebido/);await p.click('#contax2');assert.equal(await p.$('.golp'),null,'aviso some');
  await p.locator('.eqr',{hasText:'Jaqueta'}).locator('[data-eqon]').click();await p.waitForTimeout(300);// guarda a jaqueta: a penalidade zerava a parada ferida
  await p.locator('.eqr',{hasText:'Soco'}).locator('[data-eqatk]').click();await p.waitForTimeout(300);await p.click('#d-roll');await p.waitForTimeout(400);await p.click('#d-dano');await p.waitForTimeout(600);
  const op=await p.$$eval('#d-alvo option',x=>x.map(o=>o.value));assert.deepEqual(op,['f:f9','n:n1'],'alvos sem a própria ficha');
  await p.selectOption('#d-alvo','n:n1');await p.click('#d-golpe');await p.waitForTimeout(400);
  const g=await p.evaluate(()=>(window.__CALLS||[]).filter(x=>x[1]==='golpear').pop()[2]);assert.equal(g.p_alvo_npc,'n1');assert.ok(g.p_rolagem);
  assert.match(await p.innerText('#dmini'),/Dano enviado para Guarda/);
  assert.deepEqual(erros,[])},
 async 'mestre ataca com alvo e resolve absorção do NPC'(b){const {p,erros}=await pagina(b,'fake-sb.js');
  await p.click('[data-gmtab="mesa"]');await p.waitForTimeout(700);assert.match(await p.innerText('.golm'),/Lia → Guarda/);
  await p.click('[data-gpa="golpe"]');await p.waitForTimeout(200);await p.selectOption('[data-gform="golpe"] select[name="alvo"]','f:f1');await p.fill('[data-gform="golpe"] [name=at]','Guarda');await p.click('[data-gform="golpe"] button.pri');await p.waitForTimeout(500);
  const c=await p.evaluate(()=>(window.__CALLS||[]).filter(x=>x[1]==='golpe_mestre').pop()[2]);assert.equal(c.p_alvo_ficha,'f1');assert.equal(c.p_atacante,'Guarda');assert.equal(c.p_tipo,'l');
  assert.match(await p.innerText('#stage'),/Esperando o jogador rolar a absorção/);
  await p.fill('[data-ggp="g2"]','2');await p.click('[data-ggabs="g2"]');await p.waitForTimeout(500);
  const a=await p.evaluate(()=>(window.__CALLS||[]).filter(x=>x[1]==='absorver_golpe').pop()[2]);assert.equal(a.p_parada,2);assert.equal(a.p_vampiro,true);
  assert.deepEqual(erros,[])},

 async 'editar item, penalidade da armadura, aviso na aba e PDF com equipamentos'(b){const {p,erros}=await jogador(b);
  assert.match(await p.innerText('#steps'),/Ficha •/,'aba marca golpe pendente');
  const pool=async()=>{await p.click('[data-rl="attr:des"]');await p.waitForTimeout(200);return +(await p.innerText('#d-roll')).match(/\d+/)[0]};
  const antes=await pool();
  await p.click('[data-eqcat]');await p.waitForTimeout(300);await p.click('[data-eqadd="arm4"]');await p.waitForTimeout(400);
  assert.equal(await pool(),Math.max(0,antes-2),'colete pesado tira 2 da Destreza');
  await p.locator('.eqr',{hasText:'Colete pesado'}).locator('[data-eqon]').click();await p.waitForTimeout(300);
  assert.equal(await pool(),antes,'guardado não pesa');
  await p.locator('.eqr',{hasText:'Colete pesado'}).locator('[data-eqedit]').click();await p.waitForTimeout(300);
  assert.equal(await p.inputValue('#f-equip [name=abs]'),'4');await p.fill('#f-equip [name=nome]','Colete do Tio');await p.fill('#f-equip [name=pen]','1');await p.click('#f-equip button.pri');await p.waitForTimeout(400);
  const c=await p.evaluate(()=>(window.__CALLS||[]).filter(x=>x[1]==='equipamento').pop()[2]);assert.equal(c.p_acao,'edit');assert.equal(c.p_item.nome,'Colete do Tio');assert.equal(c.p_item.pen,1);assert.equal(c.p_item.on,false,'mantém guardado');
  assert.match(await p.innerText('.eqsec'),/Colete do Tio/);
  const dl=p.waitForEvent('download',{timeout:15000}).catch(()=>null);await p.click('#pdf');const d=await dl;assert.ok(d,'PDF não foi baixado');
  assert.deepEqual(erros,[])},
 async 'cadastro mostra requisitos da senha e traduz erros'(b){const {p,erros}=await pagina(b,'fake-auth.js');
  await p.evaluate(()=>sessionStorage.clear());await p.reload();await p.waitForTimeout(800);
  await p.click('[data-ctela="criar"]');await p.waitForTimeout(200);
  const btn='#f-criar button.pri';assert.equal(await p.$eval(btn,x=>x.disabled),true,'botão começa bloqueado');
  assert.match(await p.innerText('#sreq'),/maiúscula[\s\S]*número[\s\S]*símbolo/);
  await p.fill('#f-criar [name=nome]','Ana');await p.fill('#f-criar [name=email]','ana@x.com');
  await p.fill('#f-criar [name=senha]','Abcdefg1');assert.equal(await p.$eval(btn,x=>x.disabled),true,'sem símbolo continua bloqueado');
  assert.equal(await p.$$eval('#sreq li.ok',x=>x.length),4);assert.equal(await p.innerText('#sok'),'');
  await p.fill('#f-criar [name=senha]','Abcdefg1!');assert.equal(await p.$eval(btn,x=>x.disabled),false,'senha válida libera');
  assert.match(await p.innerText('#sok'),/Senha válida/);
  await p.evaluate(()=>{window.__SIGNUP={data:{user:null},error:{message:'email rate limit exceeded',code:'over_email_send_rate_limit'}}});
  await p.click(btn);await p.waitForTimeout(300);assert.match(await p.innerText('.cerro'),/limite de emails/);
  assert.equal(await p.inputValue('#f-criar [name=email]'),'ana@x.com','email preservado após erro');
  await p.evaluate(()=>{window.__SIGNUP={data:{user:{id:'n1',identities:[]}},error:null}});
  await p.fill('#f-criar [name=senha]','Abcdefg1!');await p.click(btn);await p.waitForTimeout(300);assert.match(await p.innerText('.cerro'),/Já existe uma conta/);
  await p.evaluate(()=>{window.__SIGNUP=null});
  await p.fill('#f-criar [name=senha]','Abcdefg1!');await p.click(btn);await p.waitForTimeout(300);assert.match(await p.innerText('.cok'),/Conta criada/);
  assert.equal(await p.evaluate(()=>__CALLS.filter(x=>x[0]==='signUp').length),3);
  assert.deepEqual(erros,[])},
};

(async()=>{const b=await chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME,args:['--no-sandbox']}:{});let falhas=0;
 for(const[nome,fn]of Object.entries(CASOS)){try{await fn(b);console.log('ok   '+nome)}catch(e){falhas++;console.log('FALHOU '+nome+'\n  '+String(e.message).split('\n').slice(0,6).join('\n  '))}}
 await b.close();console.log(falhas?`Navegador: ${falhas} teste(s) com falha.`:'Navegador: todos os testes passaram.');process.exit(falhas?1:0)})();
