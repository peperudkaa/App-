import json,sys,io,builtins,contextlib,signal,os,tempfile
os.chdir(tempfile.mkdtemp())
d=json.load(sys.stdin);q=list(d['inputs'])
class Buf(io.StringIO):
    def write(self,x):
        if self.tell()>100000: raise TimeoutError()
        return super().write(x)
buf=Buf()
class Need(Exception):pass
def inp(p=''):
    buf.write(str(p))
    if q: v=q.pop(0);buf.write(v+'\n');return v
    raise Need(p)
builtins.input=inp;err=None;need=False;to=False
def al(*a): raise TimeoutError()
signal.signal(signal.SIGALRM,al);signal.alarm(5)
try:
    with contextlib.redirect_stdout(buf):
        exec(compile(d['code'],'main.py','exec'),{'__name__':'__main__'})
except Need: need=True
except TimeoutError: to=True
except BaseException as e:
    import traceback;err=''.join(traceback.format_exception_only(type(e),e))
signal.alarm(0)
print(json.dumps({'out':buf.getvalue(),'err':err,'need':need,'timeout':to}))
