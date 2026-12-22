// Prüft alle Musterlösungen + richtige/falsche/Randfall-Lösungen gegen die Code-Prüfung. Start: node tests/codecheck/ev.js
const vm=require('vm'),fs=require('fs'),cp=require('child_process');
const win={COURSES:[{id:'py'}]};
const exec=(lang,code,inputs)=>Promise.resolve(JSON.parse(cp.spawnSync('python3',['-I',__dirname+'/runner.py'],{input:JSON.stringify({code,inputs}),encoding:'utf8'}).stdout));
win.Notes={exec};
vm.runInNewContext(fs.readFileSync(require('path').join(__dirname,'../../')+'python.js','utf8'),{window:win});
vm.runInNewContext(fs.readFileSync(require('path').join(__dirname,'../../')+'py2.js','utf8'),{window:win});
vm.runInNewContext(fs.readFileSync(require('path').join(__dirname,'../../')+'codecheck.js','utf8'),{window:win,Notes:win.Notes,JSON,String,Promise,RegExp,Array,parseFloat});
const CC=win.CodeCheck,py=win.COURSES[0];
async function verdict(Q,code){
 const res=await exec('py',code+(Q.test?'\n\n'+Q.test:''),Q.inputs||[]);
 if(res.timeout)return'timeout';if(res.need)return'need';if(res.err)return'err:'+res.err.trim().split('\n').pop();
 if(Q.out!=null&&!CC.outEq(res.out,Q.out))return'out:'+JSON.stringify(res.out);
 if(Q.need&&Q.need.length){const ck=await CC.checkNeed(Q,code);if(ck.miss)return'miss:'+ck.miss}
 return'ok';
}
module.exports={verdict,py,CC};
if(require.main===module)(async()=>{
 const cases=require('./cases.js');let bad=0,n=0;
 // every sample solution must pass
 for(const[li,l]of py.L.entries())for(const[qi,Q]of l.Q.entries()){if(Q.k!=='w')continue;n++;const v=await verdict(Q,Q.sol);if(v!=='ok'){bad++;console.log('SOL FAIL',li+':'+qi,v)}
  if(Q.start!=null){const v2=await verdict(Q,Q.start);if(v2==='ok'){bad++;console.log('START PASSES',li+':'+qi)}}}
 for(const[k,code,exp]of cases){n++;const[li,qi]=k.split(':').map(Number);const Q=py.L[li].Q[qi];const v=await verdict(Q,code);
  const good=exp==='ok'?v==='ok':v!=='ok'&&(exp==='bad'||v.startsWith(exp));
  if(!good){bad++;console.log('CASE FAIL',k,'expected',exp,'got',v,'\n',code)}}
 console.log('checked',n,'bad',bad);
})();
