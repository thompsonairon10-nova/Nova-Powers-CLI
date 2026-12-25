#!/usr/bin/env python3
"""Probe v2: render the actual visible screen after typing a slash command."""
import codecs, fcntl, os, pty, re, select, struct, subprocess, sys, tempfile, termios, time
REPO = '/Users/aironthompson/Nova-Powers-CLI'
COLS, ROWS = 100, 50

class Screen:
    def __init__(self, cols):
        self.cols=cols; self.rows={}; self.r=0; self.c=0
    def _line(self,r): return self.rows.setdefault(r,[])
    def putch(self,ch):
        if ch=='\r': self.c=0; return
        if ch=='\n': self._line(self.r); self.r+=1; return
        if ch=='\b':
            if self.c>0: self.c-=1
            return
        l=self._line(self.r)
        while len(l)<=self.c: l.append(' ')
        if len(l)>self.c: l[self.c]=ch
        else: l.append(ch)
        self.c+=1
    def feed(self,text):
        i=0
        while i<len(text):
            ch=text[i]
            if ch=='\x1b':
                if i+1<len(text) and text[i+1]=='7':
                    self.saved=(self.r,self.c); i+=2; continue
                if i+1<len(text) and text[i+1]=='8':
                    if getattr(self,'saved',None): self.r,self.c=self.saved
                    i+=2; continue
                m=re.match(r'\x1b\[([0-9;?]*)([A-Za-z])', text[i:])
                if m:
                    params,final=m.group(1),m.group(2)
                    nums=[int(x) for x in params.split(';') if x.isdigit()]
                    n=nums[0] if nums else 1
                    if final=='A': self.r=max(0,self.r-n)
                    elif final=='B': self.r+=n
                    elif final=='C': self.c+=n
                    elif final=='D': self.c=max(0,self.c-n)
                    elif final=='G': self.c=max(0,n-1)
                    elif final=='H':
                        rr=nums[0] if len(nums)>0 else 1
                        cc=nums[1] if len(nums)>1 else 1
                        self.r=rr-1; self.c=cc-1
                    elif final=='J':
                        mode=nums[0] if nums else 0
                        if mode==2: self.rows.clear()
                        elif mode==0:
                            line=self._line(self.r); del line[self.c:]
                            for r in [r for r in self.rows if r>self.r]: del self.rows[r]
                    elif final=='K':
                        mode=nums[0] if nums else 0
                        if mode==2: self.rows[self.r]=[]
                        elif mode==0:
                            line=self._line(self.r); del line[self.c:]
                    i+=m.end(); continue
                i+=1; continue
            self.putch(ch); i+=1
    def text(self):
        if not self.rows: return ''
        return '\n'.join(''.join(self.rows.get(r,[])).rstrip() for r in range(0,max(self.rows)+1))

def main():
    master, slave = pty.openpty()
    fcntl.ioctl(slave, termios.TIOCSWINSZ, struct.pack('HHHH', ROWS, COLS, 0, 0))
    tmp = tempfile.mkdtemp(prefix='nova-echo2-')
    env = dict(os.environ); env['NOVA_LINK_HOME']=tmp; env['NOVA_STORE']=tmp
    env['TERM']='xterm-256color'; env.pop('NOVA_POWERS_TERMINAL_ECHO', None)
    proc = subprocess.Popen(['node','nova-powers.mjs'], cwd=REPO, stdin=slave, stdout=slave, stderr=slave, env=env, preexec_fn=os.setsid, close_fds=True)
    os.close(slave)
    dec = codecs.getincrementaldecoder('utf-8')(errors='replace')
    parts=[]
    def drain(quiet=0.8, mx=8):
        end=time.time()+mx; last=time.time()
        while time.time()<end:
            r,_,_=select.select([master],[],[],0.1)
            if r:
                try: chunk=os.read(master,65536)
                except OSError: break
                if not chunk: break
                parts.append(dec.decode(chunk)); last=time.time()
            elif parts and time.time()-last>quiet: break
    deadline=time.time()+40
    while time.time()<deadline:
        drain(quiet=0.9,mx=5)
        if '>' in ''.join(parts): break
    typed=sys.argv[1] if len(sys.argv)>1 else '/help'
    # Phase A: type chars one at a time (no Enter), snapshot screen mid-typing
    for ch in typed:
        os.write(master, ch.encode())
        time.sleep(0.05)
    drain(quiet=0.4,mx=3)
    before_enter = Screen(COLS); before_enter.feed(''.join(parts))
    btxt = before_enter.text()
    cnt_typed = btxt.count(typed)
    print('=== while typing (no Enter): "%s" appears %d time(s) on the visible screen ===' % (typed, cnt_typed))
    for l in [l for l in btxt.split('\n') if typed in l][:5]:
        print('  line:', repr(l[:100]))
    # Phase B: press Enter
    os.write(master, b'\r')
    drain(quiet=1.2, mx=12)
    after = Screen(COLS); after.feed(''.join(parts))
    atxt = after.text()
    cnt_after = atxt.count(typed)
    print('=== after Enter: "%s" appears %d time(s) on the visible screen ===' % (typed, cnt_after))
    for l in [l for l in atxt.split('\n') if typed in l][:8]:
        print('  line:', repr(l[:110]))
    try: proc.terminate(); proc.wait(timeout=5)
    except Exception: pass

main()
