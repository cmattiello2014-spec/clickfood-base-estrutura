import {test} from 'node:test';
import assert from 'node:assert/strict';
import {storeSettings} from '../backend/store-settings.mjs';
const cfg={serviceModes:['delivery'],deliveryFeeCents:350,openingHours:[{day:'Mon',open:true,from:'18:00',to:'01:00'}]};
for(const [time,open] of [['2026-12-14T20:59Z',false],['2026-12-14T21:00Z',true],['2026-12-15T03:59Z',true],['2026-12-15T04:00Z',false]]){
 test(time,()=>assert.deepEqual(storeSettings({STORE_CONFIG:JSON.stringify(cfg)},new Date(time)),{open,deliveryFeeCents:350,serviceModes:['delivery']}));
}
test('configuração inválida fecha o cardápio',()=>assert.equal(storeSettings({STORE_CONFIG:'{'}).open,false));
test('sem modalidade permanece fechado',()=>assert.equal(storeSettings({STORE_CONFIG:{...cfg,serviceModes:[]},TEST_MODE:'true'}).open,false));
test('distingue frete grátis de ausência',()=>{assert.equal(storeSettings({STORE_CONFIG:{...cfg,deliveryFeeCents:0}}).deliveryFeeCents,0);assert.equal(storeSettings({STORE_CONFIG:{...cfg,deliveryFeeCents:-1}}).deliveryFeeCents,null)});

import worker from '../backend/worker.mjs';
test('API pública mostra configuração sem acessar o banco',async()=>{
 const r=await worker.fetch(new Request('https://example.test/api/store'),{STORE_CONFIG:cfg,TEST_MODE:'true'});
 assert.equal(r.status,200);
 assert.deepEqual(await r.json(),{open:true,deliveryFeeCents:350,serviceModes:['delivery']});
});
test('API recusa pedido enquanto loja não está configurada',async()=>{
 const r=await worker.fetch(new Request('https://example.test/api/orders',{method:'POST'}),{});
 assert.equal(r.status,409);
});
