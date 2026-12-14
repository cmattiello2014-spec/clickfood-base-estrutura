import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import {test} from 'node:test';
function element(tag){
 return {tag,children:[],attributes:{},dataset:{},style:{setProperty(){}},append(...nodes){this.children.push(...nodes)},setAttribute(k,v){this.attributes[k]=v}};
}
const sandbox={window:{},document:{createElement:element}};
runInNewContext(readFileSync(new URL('../js/tracking-journey.js',import.meta.url),'utf8'),sandbox);
const view=sandbox.window.ClickFoodJourney;
test('delivery: o motoboy segue só o estado da API',()=>{
 for(const [i,status] of ['new','preparing','delivery','completed'].entries()){
  const result=view.render({mode:'delivery',status});
  assert.equal(result.children[1].children[0].dataset.stage,String(i));
  assert.equal(result.children.at(-1).children[i].attributes['aria-current'],'step');
  assert.match(result.children[2].textContent,/sem localização/);
 }
 assert.equal(view.state({mode:'delivery',status:'completed'}).label,'Entregue');
});
test('retirada não mostra motoboy; cancelamento não parece entrega',()=>{
 const pickup=view.render({mode:'pickup',status:'ready'});
 assert.equal(pickup.children.length,2);
 assert.equal(pickup.children[0].textContent,'Pronto para retirada');
 const canceled=view.render({mode:'delivery',status:'cancelled'});
 assert.equal(canceled.children.length,2);
 assert.equal(canceled.children[0].textContent,'Cancelado');
});
