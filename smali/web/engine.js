
'use strict';
// Smali Playground • 只解释下面列出的整数指令，输入永远不会作为 JavaScript 执行。
const examples = [
  {name:'布尔返回', caption:'把 0x1 改为 0x0，观察返回值和 DEX 字节。', source:[
    '.method private final isVip()Z',
    '    .locals 1',
    '',
    '    const/4 v0, 0x1  # 写入 1',
    '    return v0        # 读出值',
    '.end method']},
  {name:'寄存器编号', caption:'先猜结果，再将 return v1 换成 return v0。', source:[
    '.method public static readSlot()I',
    '    .locals 2','',
    '    const/4 v0, 0x1',
    '    const/4 v1, 0x7',
    '    return v1',
    '.end method']},
  {name:'纠错练习', caption:'尝试修复 return 0x01，让方法返回整数 1。', source:[
    '.method public static one()I',
    '    .locals 1','',
    '    return 0x01',
    '.end method']},
  {name:'参数相加', caption:'修改两个参数，观察 p0、p1 各自对应哪个 v 寄存器。', args:[2,3], source:[
    '.method public static add(II)I',
    '    .locals 1','',
    '    add-int v0, p0, p1',
    '    return v0',
    '.end method']},
  {name:'条件跳转', caption:'把参数从 0 改为 5，单步观察 if-eqz 走哪条路径。', args:[0],source:[
    '.method public static isZero(I)Z',
    '    .locals 1','',
    '    if-eqz p0, :zero',
    '    const/4 v0, 0x0',
    '    return v0','',
    '    :zero',
    '    const/4 v0, 0x1',
    '    return v0',
    '.end method']},
  {name:'循环求和', caption:'计算 1 到 n 的和。点击单步，观察 v0 累加和 p0 递减。', args:[5],source:[
    '.method public static sum(I)I',
    '    .locals 1',
    '    const/4 v0, 0x0','',
    '    :loop',
    '    if-lez p0, :done',
    '    add-int/2addr v0, p0',
    '    add-int/lit8 p0, p0, -0x1',
    '    goto :loop','',
    '    :done',
    '    return v0',
    '.end method']},
  {name:'直接返回参数', caption:'参数已经在寄存器里。这里没有 const 指令，也可以直接 return p0。', args:[42],source:[
    '.method public static echo(I)I',
    '    .locals 0','',
    '    return p0',
    '.end method']}
];
const LIMIT = 5000;
const hex = (x,width=2) => (x>>>0).toString(16).toUpperCase().padStart(width,'0');
const specs = new Map();
function define(name, opcode, fmt, pattern='', kind=name) {
  specs.set(name,{opcode,fmt,pattern,kind});
}
define('nop',0,'10x');
define('move',1,'12x','rr');
define('return-void',14,'10x');
define('return',15,'11x','r');
define('const/4',18,'11n','rn','load');
define('const/16',19,'21s','rn','load');
define('const',20,'31i','rn','load');
define('goto',40,'10t','t','jump');
define('goto/16',41,'20t','t','jump');
const cond = ['eq','ne','lt','ge','gt','le'];
cond.forEach((op,i)=>{
  define('if-'+op,50+i,'22t','rrt',op);
  define('if-'+op+'z',56+i,'21t','rt',op);
});
define('neg-int',123,'12x','rr');
define('not-int',124,'12x','rr');
const binary = ['add','sub','mul','div','rem','and','or','xor','shl','shr','ushr'];
binary.forEach((op,i)=>{
  define(op+'-int',144+i,'23x','rrr',op);
  define(op+'-int/2addr',176+i,'12x','rr',op);
  define((i===1?'rsub':op)+'-int/lit8',216+i,'22b','rrn',i===1?'rsub':op);
});
const labelRE = /^:[a-zA-Z_0-9$]+$/;
function fail(line, message, reason='', patch=null) {
  throw Object.assign(new Error(message), {line,reason,patch});
}
function integer(token,line,bit=32) {
  if (!/^-?(?:0x[0-9a-fA-F]+|0|[1-9]\d*)$/.test(token))
    fail(line,'需要整数，收到 '+token,'可写十进制 7、十六进制 0x7 或负数 -0x1。');
  let n = token.startsWith('-') ? -Number(token.slice(1)) : Number(token);
  if (n>=2147483648 && n<=4294967295 && token.startsWith('0x')) n=n|0;
  const max=2**(bit-1);
  if (n < -max || n >= max)
    fail(line,bit+' 位有符号整数超出范围','可用范围为 '+(-max)+' 到 '+(max-1)+'。'+(bit===4?'更大的常量可用 const/16 或 const。':''));
  return n;
}
function encode(ins,delta=0) {
  const {opcode:x,fmt}=ins.spec, [a,b,c]=ins.values;
  const word=x=>[x&255,x>>>8&255];
  switch(fmt) {
    case '10x': return [x,0];
    case '11x': return [x,a];
    case '12x': case '11n': return [x, (b&15)<<4|a];
    case '21s': return [x,a,...word(b)];
    case '31i': return [x,a,...word(b),...word(b>>>16)];
    case '23x': case '22b': return [x,a,b,c&255];
    case '21t': return [x,a,...word(delta)];
    case '22t': return [x,b<<4|a,...word(delta)];
    case '10t': return [x,delta&255];
    case '20t': return [x,0,...word(delta)];
  }
}
function parse(source) {
  if (source.length>16000) fail(1,'本练习最多支持 16,000 个字符。');
  const lines=source.split(/\r?\n/);
  if (lines.length>400) fail(401,'本练习最多支持 400 行。');
  const rows=lines.map((s,i)=>({s:s.split('#')[0].trim(),line:i+1})).filter(r=>r.s);
  if (!rows.length) fail(1,'请输入一段 Smali 代码。','可以从上方切换到任意示例。');
  let stat=true, params=[], ret='I', signature='代码片段', regs=4, countLine=0;
  const method=rows[0].s.startsWith('.method');
  if(method) {
    const {s,line}=rows.shift();
    const header=s.match(/^\.method\s+((?:(?:public|private|protected|final|static|synchronized|synthetic)\s+)*)([a-zA-Z_$\u4e00-\u9fff][\w$\u4e00-\u9fff]*)\(([IZ]*)\)([IZV])$/);
    if (!header) fail(line,'方法声明格式错误或超出支持范围','例如 .method public static add(II)I。参数支持 I、Z，返回类型支持 I、Z、V。');
    const flags=header[1].trim().split(/\s+/).filter(Boolean);
    if(new Set(flags).size!==flags.length || flags.filter(f=>['public','private','protected'].includes(f)).length>1)
      fail(line,'方法修饰符重复或冲突。');
    stat=flags.includes('static');
    params=[...header[3]];
    ret=header[4];
    signature=header[2]+'('+header[3]+')'+ret;
    if(!rows.length || !/^\.end\s+method$/.test(rows[rows.length-1].s)) fail(lines.length,'方法末尾缺少 .end method。');
    rows.pop();
  }
  const slots=params.length+(stat?0:1);
  const declaration=rows.length && rows[0].s.match(/^\.(locals|registers)\s+(0x[0-9A-Fa-f]+|0|[1-9]\d*)$/);
  if(declaration) {
    countLine=rows.shift().line;
    regs=Number(declaration[2])+(declaration[1]==='locals'?slots:0);
  } else if(method || (rows.length && /^\.(?:locals|registers)/.test(rows[0].s))) {
    fail(rows.length?rows[0].line:lines.length,'请声明寄存器数量。','例如 .locals 1。也可以用 .registers 指定含参数在内的总数。');
  }
  if(regs<slots || regs>32) fail(countLine,'寄存器数量不合适','需要为参数预留 '+slots+' 个槽位，课堂版总共支持 32 个。');
  const locals=regs-slots, labels=new Map(), code=[];
  let pc=0;
  for (const {s,line} of rows) {
    if(labelRE.test(s)) {
      if(labels.has(s)) fail(line,'重复的标签 '+s);
      labels.set(s,code.length);
      continue;
    }
    const op=s.split(/\s/)[0], spec=specs.get(op);
    if (!spec) fail(line,'不支持的指令或声明 '+op,'每行一条指令。点右上角「指令速查」查看课堂版支持的范围。');
    const rest=s.slice(op.length).trim();
    const args=rest?rest.split(/\s*,\s*/):[];
    if(args.length!==spec.pattern.length || args.includes('')) fail(line,op+' 需要 '+spec.pattern.length+' 个操作数。','操作数之间用英文逗号分隔。');
    if(method && ((op==='return-void' && ret!=='V') || (op==='return' && ret==='V')))
      fail(line,'返回指令和 '+signature+' 的返回类型不匹配。',ret==='V'?'无返回值时写 return-void。':'整数或布尔值应写 return 加寄存器名。');
    if(op==='return' && /^(?:-?\d|true$|false$)/.test(args[0])) {
      let patch=null;
      if(locals>0 && args[0].length<16) {
        const num=args[0]==='true'?'1':args[0]==='false'?'0':args[0];
        try {
          const n=integer(num,line);
          if(!method || ret!=='Z' || n===0 || n===1)
            patch=[(n>=-8 && n<8?'const/4':n>=-32768 && n<32768?'const/16':'const')+' v0, '+num,'return v0'];
        } catch {}
      }
      fail(line,'return 需要寄存器，不能直接写 '+args[0],'DEX 的 0F 后面是寄存器编号。0F 01 读取 v1 的内容。要返回常量，先把它写进寄存器。',patch);
    }
    const values=args.map((arg,k)=>{
      switch(spec.pattern[k]) {
        case 'r': {
          if(!/^[vp](?:0|[1-9]\d*)$/.test(arg)) fail(line,'需要寄存器，收到 '+arg,'寄存器写作 v0、v1 或参数别名 p0。');
          const r=Number(arg.slice(1))+(arg[0]==='p'?locals:0);
          if(r>=regs) fail(line,arg+' 超出了寄存器范围。','本方法有 '+locals+' 个局部寄存器和 '+slots+' 个参数槽位。');
          if(r>15 && ['11n','12x','22t'].includes(spec.fmt)) fail(line,op+' 的寄存器编号只占 4 位。','这里必须使用 v0 到 v15，含参数别名所对应的编号。');
          return r;
        }
        case 'n': return integer(arg,line,{'11n':4,'21s':16,'22b':8}[spec.fmt]||32);
        case 't': if(!labelRE.test(arg)) fail(line,'跳转目标要写成 :标签名，例如 :done。'); return arg;
      }
    });
    const ins={line,pc,op,spec,values,args,s};
    code.push(ins);
    pc+=Number(spec.fmt[0]);
  }
  if(!code.length) fail(countLine||1,'还没有可执行指令。');
  for(const ins of code) {
    let delta=0;
    if(ins.spec.pattern.endsWith('t')) {
      const name=ins.args[ins.args.length-1];
      ins.to=labels.get(name);
      if(!code[ins.to]) fail(ins.line,'标签 '+name+' 没有对应的指令。');
      delta=code[ins.to].pc-ins.pc;
      if(!delta) fail(ins.line,'跳转偏移不能为 0。');
      if(ins.op==='goto'&&(delta < -128 || delta>127)) fail(ins.line,'偏移超出 goto 的范围，请改用 goto/16。');
    }
    ins.bytes=encode(ins,delta).map(n=>hex(n)).join(' ');
  }
  const last=code[code.length-1];
  if(method && !['return','return-void','jump'].includes(last.spec.kind))
    fail(last.line,'方法可能执行到末尾，请补上返回指令。',ret==='V'?'使用 return-void。':'例如 return v0。');
  return {method,signature,params,ret,stat,regs,slots,locals,code,implicit:!countLine};
}

function calculate(kind,a,b,line) {
  if ((kind==='div'||kind==='rem') && b===0) fail(line,'除数不能为 0。','这是执行时错误，指令的写法本身成立。');
  switch(kind) {
    case 'add': return a+b|0;
    case 'sub': return a-b|0;
    case 'rsub': return b-a|0;
    case 'mul': return Math.imul(a,b);
    case 'div': return a/b|0;
    case 'rem': return a%b|0;
    case 'and': return a&b;
    case 'or': return a|b;
    case 'xor': return a^b;
    case 'shl': return a<<b;
    case 'shr': return a>>b;
    case 'ushr': return (a>>>b)|0;
    default: throw Error('未知运算');
  }
}
function simulate(prog,inputs=[]) {
  const regs=Array(prog.regs).fill(null);
  if(!prog.stat) regs[prog.locals]='this';
  prog.params.forEach((type,i)=>{
    const arg=String(inputs[i]??0).trim(), idx=prog.regs-prog.params.length+i;
    const value=integer(arg,0);
    if(type==='Z' && value!==0 && value!==1) fail(0,'布尔参数仅支持 0 或 1。');
    regs[idx]=value;
  });
  const history=[{regs:regs.slice(),next:0,write:-1,info:'方法入口'}];
  let pc=0;
  while(pc<prog.code.length) {
    const ins=prog.code[pc];
    const {line,values:[a,b,c],spec:{kind,fmt},args}=ins;
    const step={ins,write:-1,next:pc+1,info:''};
    function read(r) {
      if(regs[r]===null) fail(line,'v'+r+' 尚未赋值。','执行到这里时，寄存器中还没有可读的整数。');
      if(regs[r]==='this') fail(line,'不能把 this 当成整数。','实例方法中的 p0 最初指向当前对象，第一个显式参数从 p1 开始。');
      return regs[r];
    }
    function write(value) {
      step.write=a;
      regs[a]=value|0;
      step.info=args[0]+' ← '+regs[a];
    }
    try {
      if(history.length>LIMIT) fail(line,'已暂停，执行超过 '+LIMIT+' 步。','请检查循环的结束条件，或调小输入参数。');
      switch(kind) {
        case 'return': {
          const val=read(a);
          if (prog.method && prog.ret==='Z' && val!==0 && val!==1)
            fail(line,'课堂版的 Z 返回值仅支持 0 和 1。','要返回普通整数，可将返回类型声明为 I。');
          step.result=prog.ret==='Z'?Boolean(val):val;
          step.info='返回 '+step.result;
          step.read=a;
          step.next=null;
          break;
        }
        case 'return-void': step.result='void'; step.info='无返回值'; step.next=null; break;
        case 'nop': step.info='无操作'; break;
        case 'load': write(b); break;
        case 'move': write(read(b)); break;
        case 'neg-int': write(-read(b)); break;
        case 'not-int': write(~read(b)); break;
        case 'jump': step.next=ins.to; step.info='跳至 '+args[0]; break;
        case 'eq': case 'ne': case 'lt': case 'ge': case 'gt': case 'le': {
          const x=read(a),y=fmt==='21t'?0:read(b);
          const take={eq:x===y,ne:x!==y,lt:x<y,ge:x>=y,gt:x>y,le:x<=y}[kind];
          if(take) step.next=ins.to;
          step.info=take?'跳至 '+args[args.length-1]:'不跳转';
          break;
        }
        default: {
          const x=read(fmt==='12x'?a:b);
          const y=fmt==='22b'?c:read(fmt==='12x'?b:c);
          write(calculate(kind,x,y,line));
        }
      }
      if(step.next===prog.code.length) {step.next=null;step.result='片段结束';}
    } catch(err) {
      step.error=err;
      step.info='执行暂停';
      step.next=null;
    }
    step.regs=regs.slice();
    history.push(step);
    if(step.next===null) break;
    pc=step.next;
  }
  return history;
}
