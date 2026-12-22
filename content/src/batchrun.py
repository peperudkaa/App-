# Führt viele Python-Schnipsel aus: stdin = JSON-Liste [{code, inputs}], stdout = JSON-Liste [{out, err}]
import json,sys,io,builtins,contextlib,signal,os,tempfile
items=json.load(sys.stdin);res=[]
class Need(Exception):pass
class TO(Exception):pass
def al(*a): raise TO()
signal.signal(signal.SIGALRM,al)
for it in items:
    q=list(it.get('inputs') or []);buf=io.StringIO()
    def inp(p=''):
        buf.write(str(p))
        if q: v=q.pop(0);buf.write(v+'\n');return v
        raise Need(p)
    old=builtins.input;builtins.input=inp;err=None
    os.chdir(tempfile.mkdtemp())
    signal.alarm(3)
    try:
        with contextlib.redirect_stdout(buf):
            exec(compile(it['code'],'main.py','exec'),{'__name__':'__main__'})
    except Need: err='NEED'
    except TO: err='TIMEOUT'
    except BaseException as e: err=type(e).__name__+': '+str(e)
    finally: signal.alarm(0);builtins.input=old
    res.append({'out':buf.getvalue()[:5000],'err':err})
print(json.dumps(res))
