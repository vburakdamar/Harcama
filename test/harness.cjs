const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

module.exports = function harness(){
  const html = fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
  const src = html.match(/<script>([\s\S]*?)<\/script>/)[1];
  const init = src.indexOf('(function init(){');
  if(init < 0) throw Error('App startup marker missing');
  const map=new Map();
  const toast={classList:{add(){},remove(){}},textContent:''};
  const ctx=vm.createContext({
    Blob, Date, console, document:{querySelector:s=>s==='#toast'?toast:{}},
    setTimeout:()=>0, clearTimeout:()=>{},
    localStorage:{getItem:key=>map.get(key)??null,setItem:(key,value)=>map.set(key,value)}
  });
  new vm.Script(src); // compile the full inline script, including startup
  new vm.Script(src.slice(0,init)).runInContext(ctx);
  return {run:code=>vm.runInContext(code,ctx),ctx,map,toast};
};
