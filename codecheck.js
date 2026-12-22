/* Orbitcode – intelligente Code-Prüfung.
   1) Der Code des Lernenden läuft in der Sandbox (Pyodide im Web Worker, siehe notes.js).
   2) Die Ausgabe wird tolerant verglichen (Leerzeichen am Rand, mehrfache Leerzeichen, 15 == 15.0).
   3) Das Lernziel (Q.need) wird per Syntaxbaum (Python-Modul ast) geprüft, nie per Textsuche.
   4) Zusätzliche Tests (Q.test) prüfen Funktionen mit anderen Werten.
   Q.need: Liste von Anforderungen. Jede Anforderung: "a|b" = a ODER b, "a+b" = a UND b, "!x" = x darf nicht vorkommen.
   Bausteine: loop, for, while, if, else, elif, and, compare, in, break, return, try, comp_if, revslice, list, dict, set,
   var:NAME (zugewiesen), use:NAME (gelesen), func:NAME, call:NAME, call2:NAME (mind. zweimal oder in einer Schleife), meth:NAME, op:Mod, op:FloorDiv, op:GtE …, star_print */
(function(){
const PY=String.raw`
import ast, json
def _facts(src):
    f=set()
    try:
        tree=ast.parse(src)
    except SyntaxError as e:
        return {'syntax': (e.msg or 'SyntaxError'), 'line': e.lineno or 0}
    calls={}
    loops=(ast.For,ast.While,ast.AsyncFor)
    comps=(ast.ListComp,ast.SetComp,ast.DictComp,ast.GeneratorExp)
    def inloop(node,parents):
        return any(isinstance(p,loops+comps) for p in parents)
    def walk(node,parents):
        t=type(node).__name__
        if isinstance(node,ast.For): f.update(['for','loop'])
        if isinstance(node,ast.While): f.update(['while','loop'])
        if isinstance(node,comps):
            f.update(['for','loop','comp'])
            if any(g.ifs for g in node.generators): f.add('comp_if')
        if isinstance(node,ast.If):
            f.add('if')
            if node.orelse:
                f.add('else')
                if len(node.orelse)==1 and isinstance(node.orelse[0],ast.If): f.add('elif')
            if any(isinstance(b,ast.If) for b in node.body): f.add('and')
        if isinstance(node,ast.IfExp): f.update(['if','else'])
        if isinstance(node,ast.Match): f.update(['if','else','elif'])
        if isinstance(node,ast.BoolOp): f.add('and' if isinstance(node.op,ast.And) else 'or')
        if isinstance(node,ast.Compare):
            f.add('compare')
            for o in node.ops:
                f.add('op:'+type(o).__name__)
                if isinstance(o,(ast.In,ast.NotIn)): f.add('in')
        if isinstance(node,(ast.BinOp,ast.AugAssign)): f.add('op:'+type(node.op).__name__)
        if isinstance(node,ast.Break): f.add('break')
        if isinstance(node,ast.Continue): f.add('continue')
        if isinstance(node,ast.Return): f.add('return')
        if isinstance(node,ast.Try) or t=='TryStar': f.add('try')
        if isinstance(node,ast.Import):
            for a in node.names: f.add('import:'+a.name.split('.')[0])
        if isinstance(node,ast.ImportFrom) and node.module: f.add('import:'+node.module.split('.')[0])
        if isinstance(node,(ast.With,ast.AsyncWith)): f.add('with')
        if isinstance(node,ast.Lambda): f.add('lambda')
        if isinstance(node,ast.Raise): f.add('raise')
        if isinstance(node,ast.ClassDef):
            for b in node.bases:
                if isinstance(b,ast.Name): f.add('inherit:'+b.id)
                elif isinstance(b,ast.Attribute): f.add('inherit:'+b.attr)
        if isinstance(node,(ast.FunctionDef,ast.AsyncFunctionDef,ast.ClassDef)):
            for d in node.decorator_list:
                dn=d.func if isinstance(d,ast.Call) else d
                if isinstance(dn,ast.Name): f.add('deco:'+dn.id)
                elif isinstance(dn,ast.Attribute): f.add('deco:'+dn.attr)
        if isinstance(node,ast.Call) and isinstance(node.func,ast.Name) and any(isinstance(p,(ast.FunctionDef,ast.AsyncFunctionDef)) and p.name==node.func.id for p in parents): f.add('recur:'+node.func.id)
        if isinstance(node,(ast.List,ast.ListComp)): f.add('list')
        if isinstance(node,(ast.Dict,ast.DictComp)): f.add('dict')
        if isinstance(node,(ast.Set,ast.SetComp)): f.add('set')
        if isinstance(node,ast.JoinedStr): f.add('fstring')
        if isinstance(node,ast.Name) and isinstance(node.ctx,ast.Load): f.add('use:'+node.id)
        if isinstance(node,ast.ClassDef): f.add('class:'+node.name)
        if isinstance(node,(ast.FunctionDef,ast.AsyncFunctionDef)): f.add('func:'+node.name)
        if isinstance(node,ast.Subscript) and isinstance(node.slice,ast.Slice):
            st=node.slice.step
            if st is not None and isinstance(st,ast.UnaryOp) and isinstance(st.op,ast.USub): f.add('revslice')
        def target(tg):
            if isinstance(tg,ast.Name): f.add('var:'+tg.id)
            elif isinstance(tg,(ast.Tuple,ast.List)):
                for e in tg.elts: target(e)
        if isinstance(node,ast.Assign):
            for tg in node.targets: target(tg)
        if isinstance(node,(ast.AnnAssign,ast.AugAssign,ast.NamedExpr)): target(node.target)
        if isinstance(node,(ast.For,ast.comprehension)): target(node.target)
        if isinstance(node,ast.Call):
            fn=node.func
            name=fn.id if isinstance(fn,ast.Name) else fn.attr if isinstance(fn,ast.Attribute) else None
            if isinstance(fn,ast.Name):
                f.add('call:'+name)
                calls[name]=calls.get(name,0)+(2 if inloop(node,parents) else 1)
                if name in ('list',): f.add('list')
                if name in ('dict',): f.add('dict')
                if name in ('set','frozenset'): f.add('set')
                if name=='reversed': f.add('revslice')
                if name=='print' and any(isinstance(a,ast.Starred) for a in node.args): f.add('star_print')
            if isinstance(fn,ast.Attribute): f.add('meth:'+name)
        for ch in ast.iter_child_nodes(node): walk(ch,parents+[node])
    walk(tree,[])
    for n,c in calls.items():
        if c>=2: f.add('call2:'+n)
    return sorted(f)
print('@@FACTS@@'+json.dumps(_facts(__SRC__)))
`;
function facts(src){return Notes.exec('py',PY.replace('__SRC__',JSON.stringify(src)),[]).then(r=>{const m=(r.out||'').match(/@@FACTS@@(.*)/);if(!m)return null;try{return JSON.parse(m[1])}catch(e){return null}}).catch(()=>null)}
/* Einfache Textprüfung nur als Notlösung, falls die Strukturprüfung nicht laufen kann */
const FALL={loop:/\b(for|while)\b/,for:/\bfor\b/,while:/\bwhile\b/,if:/\bif\b/,else:/\belse\b/,elif:/\belif\b/,and:/\band\b/,compare:/[<>]=?|==|!=/,in:/\bin\b/,break:/\bbreak\b/,return:/\breturn\b/,try:/\btry\b/,comp_if:/\[[^\]]*\bfor\b[^\]]*\bif\b/,revslice:/::-1|reversed\(/,list:/\[|list\(/,dict:/\{|dict\(/,set:/set\(|\{/,with:/\bwith\b/,lambda:/\blambda\b/,raise:/\braise\b/};
function has1(tok,F,src){
 if(tok.startsWith('!'))return !has1(tok.slice(1),F,src);
 if(F)return F.includes(tok);
 if(FALL[tok])return FALL[tok].test(src);
 const [k,n]=tok.split(':');if(!n)return true;
 if(k==='op')return true;return new RegExp('\\b'+n.replace(/\W/g,'')+'\\b').test(src);
}
const sat=(req,F,src)=>req.split('|').some(alt=>alt.split('+').every(tok=>has1(tok,F,src)));
/* Prüft alle Anforderungen, gibt die erste nicht erfüllte zurück (oder null) */
async function checkNeed(Q,src){
 const need=Q.need||[];if(!need.length||(Q.lang&&Q.lang!=='py'))return{miss:null,F:null};
 const F=await facts(src);if(F&&!Array.isArray(F))return{miss:null,F:null,syntax:F};
 for(const r of need)if(!sat(r,F,src))return{miss:r,F};
 return{miss:null,F};
}
/* Toleranter Ausgabevergleich */
const lines=s=>String(s??'').replace(/\r/g,'').split('\n').map(l=>l.trim().replace(/[ \t]+/g,' ')).join('\n').trim();
const num=s=>/^-?\d+(\.\d+)?$/.test(s)?parseFloat(s):null;
function outEq(got,exp){
 const a=lines(got).split('\n'),b=lines(exp).split('\n');
 if(a.length!==b.length)return false;
 return a.every((x,i)=>{if(x===b[i])return true;const p=num(x),q=num(b[i]);return p!==null&&q!==null&&p===q});
}
/* Gleicher Ansatz wie die Musterlösung? Vergleicht die wichtigsten Bausteine */
const KEY=['loop','for','while','if','elif','comp','try','return','revslice','in','star_print','dict','set','list'];
const sameApproach=(F1,F2)=>!F1||!F2||KEY.every(k=>F1.includes(k)===F2.includes(k));
const normCode=s=>String(s||'').replace(/'/g,'"').replace(/#.*$/gm,'').replace(/\s+/g,'');
window.CodeCheck={facts,checkNeed,sat,outEq,sameApproach,normCode,PY};
})();
