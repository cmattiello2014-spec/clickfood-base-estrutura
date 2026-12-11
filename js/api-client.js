// Cliente HTTP do ClickFood; configure apiBase para o endpoint do estabelecimento, sem credenciais no código público.
(function(){
  const base=window.ClickFoodConfig.apiBase||'';
  const sessionKey='clickfood-server-session-v1';
  const getToken=()=>{try{return sessionStorage.getItem(sessionKey)||''}catch{return ''}};
  const setToken=value=>{try{if(value)sessionStorage.setItem(sessionKey,value);else sessionStorage.removeItem(sessionKey)}catch{}};
  async function request(path,{method='GET',body,auth=false,waiterToken='',financeToken='',timeout=12000}={}){
    const headers={'Accept':'application/json'};
    if(body!==undefined)headers['Content-Type']='application/json';
    if(waiterToken)headers.Authorization='Bearer '+waiterToken;else if(auth){const token=getToken();if(!token)throw Object.assign(new Error('Entre novamente no painel.'),{status:401});headers.Authorization='Bearer '+token}
    if(financeToken)headers['X-Finance-Token']=financeToken;
    const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),timeout);
    try{const response=await fetch(base+path,{method,headers,body:body===undefined?undefined:JSON.stringify(body),signal:controller.signal,cache:'no-store'});let data;try{data=await response.json()}catch{data={}}if(!response.ok)throw Object.assign(new Error(data.error||'Não foi possível concluir. Tente novamente.'),{status:response.status});return data}
    catch(e){if(e.status)throw e;throw new Error('Sem conexão com o servidor. Verifique a internet e tente novamente.')}
    finally{clearTimeout(timer)}
  }
  window.ClickFoodApi={request,getToken,setToken};
})();
