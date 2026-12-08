(function(){
const U=window.__USER||{id:'u1',email:'mestre@x'};const U2='u2';
const fichaDados={id:'pj1',nome:'Lia',jogador:'Ana',cla:'tor',nat:'Protetor',com:'Rebelde',conceito:'DJ',attr:{car:3,des:2,per:2},hab:{emp:3,perf:3,esq:2},disc:{pre:2,aus:1},antec:{},virt:{cons:3,auto:2,cor:2},b:{attr:{},hab:{},disc:{},antec:{},virt:{},hum:0,fdv:0},x:{attr:{car:1},hab:{},disc:{},antec:{},virt:{},hum:0,fdv:0},esp:{acar:'Charme'},q:{vida:'DJ'},sangue:5,pa:['soc','fis','men'],ph:['tal','per','con']};
const now=new Date().toISOString();
const DB={
 perfis:[{id:'u1',nome:'Mestre'},{id:'u2',nome:'Ana'}],
 campanhas:[{id:'c1',nome:'Noites sem Lua',descricao:'desc',destaque_titulo:null,destaque_texto:null,mestre_id:'u1'}],
 participantes:[{campanha_id:'c1',usuario_id:'u1',papel:'mestre',status:'aprovado',max_fichas:1,perfis:{nome:'Mestre'}},{campanha_id:'c1',usuario_id:'u2',papel:'jogador',status:'aprovado',max_fichas:2,perfis:{nome:'Ana'}},{campanha_id:'c1',usuario_id:'u3',papel:'jogador',status:'pendente',max_fichas:1,perfis:{nome:'Beto'}}],
 fichas:[{id:'f1',nome:'Lia',dados:fichaDados,atualizado_em:now,dono_id:'u2',campanha_id:'c1',travada:true,status:'ativa',estado:{sangue:4,fdv:3,dano:{c:1,l:1,a:0}}},{id:'f2',nome:'Novo',dados:{id:'pj2',nome:'Novo'},atualizado_em:now,dono_id:'u2',campanha_id:'c1',travada:false,status:'pendente',estado:{}}],
 rolagens_sessao:[{id:'r1',personagem:'Lia',descricao:'Percepção + Prontidão, dif. 6',dados:[3,7,10],extras:[],sucessos:2,resultado:'sucesso',rolado_em:now,dificuldade:6,autor:'jogador',visivel_para:null,npc_id:null,pedido_id:null,campanha_id:'c1'},{id:'r2',personagem:'Guarda',descricao:'Guarda: vigia',dados:[1,2],extras:[],sucessos:0,resultado:'falha crítica',rolado_em:now,dificuldade:6,autor:'mestre',visivel_para:[],campanha_id:'c1'}],
 log_campanha:[{id:'l1',tipo:'compra',texto:'Ana comprou attr:car 3→4',favorito:false,criado_em:now,campanha_id:'c1'},{id:'l2',tipo:'xp_enviado',texto:'5 XP para Lia',favorito:true,criado_em:now,campanha_id:'c1'}],
 xp_lancamentos:[{id:'x1',ficha_id:'f1',campanha_id:'c1',tipo:'ganho',valor:20,cat:null,chave:null,de:null,para:null,motivo:'Sessão 1',anulado:false,criado_em:'2026-12-01T10:00:00Z'},{id:'x2',ficha_id:'f1',campanha_id:'c1',tipo:'compra',valor:-12,cat:'attr',chave:'car',de:3,para:4,motivo:null,anulado:false,criado_em:'2026-12-02T10:00:00Z'}],
 pedidos_teste:[{id:'p1',ficha_id:'f1',campanha_id:'c1',jogador_id:'u1',atributo:'attr:per',habilidade:'hab:pro',dificuldade:7,texto:'passos',status:'aberto',criado_em:now}],
 golpes:[{id:'g1',campanha_id:'c1',atacante:'Guarda',alvo_ficha:'f1',alvo_npc:null,alvo_nome:'Lia',dano:4,tipo:'l',status:'aberto',criado_em:now},{id:'g2',campanha_id:'c1',atacante:'Lia',alvo_ficha:null,alvo_npc:'n1',alvo_nome:'Guarda',dano:3,tipo:'c',status:'aberto',criado_em:now}],
 npcs:[{id:'n1',campanha_id:'c1',nome:'Guarda',tipo:'simples',dados:{quem:'Ghoul',paradas:[['Soco',5],['Vigia',4]],sangue:3,fdv:4,notas:'x'}},{id:'n2',campanha_id:'c1',nome:'Príncipe',tipo:'completa',dados:{nome:'Príncipe',cla:'ven',attr:{car:3}}}]};
window.__FAKEDB=DB;window.__CALLS=[];
function Q(t){let rows=(DB[t]||[]).slice(),op='select',payload=null,single=0;const q={
 select(){return q},eq(k,v){rows=rows.filter(r=>r[k]===v);return q},in(k,v){rows=rows.filter(r=>v.includes(r[k]));return q},order(){return q},gte(k,v){rows=rows.filter(r=>r[k]>=v);return q},limit(n){rows=rows.slice(0,n);return q},
 maybeSingle(){single=1;return q},single(){single=2;return q},update(p){op='update';payload=p;return q},insert(p){op='insert';payload=p;return q},delete(){op='delete';return q},
 then(ok,no){__CALLS.push([t,op,payload]);let data=rows;if(op==='insert'){data=[{id:'new'+Math.random().toString(36).slice(2,6)}]}if(op==='update'){rows.forEach(r=>Object.assign(r,payload))}
  if(single)data=data[0]||null;return Promise.resolve({data,error:null}).then(ok,no)}};return q}
const RPC={minhas_campanhas:()=>[{campanha_id:'c1',nome:'Noites sem Lua',papel:'mestre',status:'aprovado',codigo:'NOITE-ABCDEFGH'},{campanha_id:'c2',nome:'Outra',papel:'mestre',status:'aprovado',codigo:'NOITE-XYZ'}],
 rolar_mestre:a=>({id:'rm',dados:[6,8,1],extras:[],acertos:2,uns:1,sucessos:1,resultado:'sucesso'}),
 rolar_dados:a=>({id:'rd',dados:[6,8,1,9],extras:[],acertos:3,uns:1,sucessos:2,resultado:'sucesso',parada:4}),
 equipamento:a=>{const f=DB.fichas.find(x=>x.id===a.p_ficha);let eq=(f.dados.eq||[]).slice();if(a.p_acao==='add')eq.push(Object.assign({},a.p_item,{id:'e'+eq.length+Math.random().toString(36).slice(2,5),origem:U.id===f.dono_id?'jogador':'mestre'}));const i=eq.findIndex(x=>x.id===a.p_id);if(a.p_acao==='del')eq.splice(i,1);if(a.p_acao==='qtd')eq[i]=Object.assign({},eq[i],{qtd:a.p_qtd});if(a.p_acao==='on')eq[i]=Object.assign({},eq[i],{on:a.p_on});if(a.p_acao==='edit')eq[i]=Object.assign({},a.p_item,{id:eq[i].id,origem:eq[i].origem});f.dados=Object.assign({},f.dados,{eq});f.atualizado_em=new Date(Date.now()+1000).toISOString();return eq},
 rolar_equip:a=>({id:'re'+Math.random().toString(36).slice(2,5),dados:[6,2,9],extras:[],acertos:2,uns:0,sucessos:2,resultado:'sucesso',parada:3,descricao:a.p_acao==='dano'?'Dano: Faca (letal), +1 do ataque':'Absorção de dano letal, armadura +3',tipo:'l'}),
 ajustar_estado:a=>{const f=DB.fichas.find(x=>x.id===a.p_ficha);const e=JSON.parse(JSON.stringify(f.estado||{}));e.dano=e.dano||{c:0,l:0,a:0};for(const k of['c','l','a'])if(a.p_mudancas[k])e.dano[k]+=a.p_mudancas[k];if(a.p_mudancas.sangue)e.sangue=(e.sangue||0)+a.p_mudancas.sangue;f.estado=e;return e},
 alvos_campanha:a=>[{tipo:'ficha',id:'f1',nome:'Lia'},{tipo:'ficha',id:'f9',nome:'Rui'},{tipo:'npc',id:'n1',nome:'Guarda'}],
 golpear:a=>({id:'g9',alvo_nome:'Guarda',dano:2,tipo:'l',status:'aberto'}),
 golpe_mestre:a=>({id:'g8',alvo_nome:'Lia',alvo_ficha:a.p_alvo_ficha,alvo_npc:a.p_alvo_npc,dano:3,tipo:a.p_tipo,status:'aberto',dados:[6,7,8,2]}),
 absorver_golpe:a=>{const g=DB.golpes.find(x=>x.id===a.p_golpe);g.status='resolvido';return Object.assign({},g,{absorvido:2,final:2,parada:4,dados:[6,9,3,2],sobra:0,estado:{sangue:4,fdv:3,dano:{c:1,l:3,a:0}}})},
 cancelar_golpe:a=>null,zerar_dano_npc:a=>({}),
 comprar_xp:a=>({dados:{x:{attr:{car:2},hab:{},disc:{},antec:{},virt:{},hum:0,fdv:0}},saldo:0})};
window.supabase={createClient(){return{
 auth:{onAuthStateChange(){},getSession:async()=>({data:{session:{user:U,access_token:'t'}}}),signOut(){}},
 from:t=>Q(t),rpc:async(n,a)=>{__CALLS.push(['rpc',n,a]);return{data:RPC[n]?RPC[n](a):null,error:null}},
 channel(n,o){const c={n,o,h:[],on(t,f,fn){c.h.push([t,f,fn]);return c},subscribe(){(window.__CH=window.__CH||{})[n]=c;return c}};return c},removeChannel(c){if(window.__CH&&c)delete window.__CH[c.n]}}}};
})();
