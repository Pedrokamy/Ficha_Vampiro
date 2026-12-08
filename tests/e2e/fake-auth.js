// Supabase falso sem sessão: só a parte de contas. window.__SIGNUP define a resposta do cadastro.
(function(){window.__CALLS=window.__CALLS||[];
window.supabase={createClient(){return{
 auth:{onAuthStateChange(){},getSession:async()=>({data:{session:null}}),signOut(){},
  signUp:async a=>{__CALLS.push(['signUp',a]);return window.__SIGNUP||{data:{user:{id:'n1',identities:[{id:'i1'}]}},error:null}}},
 from:()=>({select(){return this},eq(){return this},order(){return this},then:r=>r({data:[],error:null})}),rpc:async()=>({data:null,error:null}),
 channel(){const c={on(){return c},subscribe(){return c}};return c},removeChannel(){}}}};
})();
