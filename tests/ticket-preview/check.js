// Run the actual front-end code against a minimal simulated DOM.
const assert=require('node:assert/strict');
const nodes={};
function node(id){
 return nodes[id]??={events:{},options:[],elements:{consent:{},token:{value:'server-token'}},textContent:'',
 addEventListener(k,f){this.events[k]=f},focus(){},close(){this.open=false},showModal(){this.open=true},
 reset(){this.cleared=true},scrollHeight:800,clientHeight:300,scrollTop:0};
}
global.document={getElementById:node,body:{dataset:{}}};
global.window=node('window');
global.location={hash:'',replace(s){this.next=s}};
node('issue').value='Fictional ticket';
require('./ticket.js');
function submit(){
 let stopped=false;
 node('ticket').events.submit({preventDefault(){stopped=true}});
 assert(stopped);
}
function accept(){
 node('terms').events.click();
 assert(node('agree').disabled);
 node('agree').events.click();
 assert(node('send').disabled);
 node('scrollbox').scrollTop=500;
 node('scrollbox').events.scroll();
 assert(!node('agree').disabled && node('send').disabled);
 node('agree').events.click();
 assert(!node('send').disabled && !node('terms-dialog').open);
}
assert(node('send').disabled);
submit();
accept();
node('issue').value='  ';
submit();
assert(!node('ticket').cleared);
node('issue').value='Demo job';
submit();
assert(node('ticket').cleared && node('send').disabled);
assert(node('result').textContent.includes('Nothing was saved'));
accept();
node('window').events.pageshow();
assert(node('send').disabled);
accept();
node('terms').events.click();
node('terms-dialog').events.cancel();
assert(node('send').disabled);
node('terms').events.click();
node('deny').events.click();
assert(node('ticket').hidden && !node('exit').hidden && node('send').disabled);
console.log('PASS: preview consent, scroll, send, whitespace, reset, cancel and deny');
