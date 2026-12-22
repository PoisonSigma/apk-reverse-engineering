'use strict';
function startLab(){
  const svg={
    book:'M12 6Q7 3 2 5V20Q7 18 12 21Q17 18 22 20V5Q17 3 12 6V21',
    screen:'M3 4H21V17H3ZM12 17V21M8 21H16M7 13L11 9L14 12L18 8',
    bulb:'M9 18C9 15 5 14 5 9A7 7 0 0 1 19 9C19 14 15 15 15 18ZM10 21H14',
    code:'M7 7L2 12L7 17M17 7L22 12L17 17M14 4L10 20',
    save:'M12 3V15M7 10L12 15L17 10M4 15V20H20V15',
    undo:'M3 4V10H9M3 10C8 -1 24 5 20 15C18 21 10 23 5 17',
    play:'M6 4L20 12L6 20Z',step:'M4 5L15 12L4 19ZM19 5V19',
    back:'M20 5L9 12L20 19ZM5 5V19',restart:'M4 5V19M19 5L8 12L19 19Z'
  };
  document.querySelectorAll('[data-icon]').forEach(el=>{
    const icon=document.createElementNS('http://www.w3.org/2000/svg','svg');
    icon.setAttribute('viewBox','0 0 24 24');icon.setAttribute('aria-hidden','true');
    const path=document.createElementNS(icon.namespaceURI,'path');
    path.setAttribute('d',svg[el.dataset.icon]);icon.append(path);el.replaceChildren(icon);
  });
  const text=(id,value)=>$(id).textContent=value;
  const source=$('source');
  const draft=i=>({source:examples[i].source.join('\n'),args:(examples[i].args||[]).map(String)});
  const drafts=examples.map((_,i)=>draft(i));
  let selected=0,program,frames=[],cursor=0,focusLine=0,compileError,trace=false,fieldKey='',activeError;
  function node(tag,str,cls){
    const el=document.createElement(tag);el.textContent=str;
    if(cls) el.className=cls;
    return el;
  }
  function choose(i){
    selected=i;
    [...$('lessons').children].forEach((b,k)=>b.setAttribute('aria-pressed',k===i));
    text('question',examples[i].caption);
    source.value=drafts[i].source;source.scrollTop=0;source.scrollLeft=0;
    fieldKey='';focusLine=0;
    $('inputs').replaceChildren();$('inputs').hidden=true;
    check();
  }
  examples.forEach((e,i)=>{
    const b=node('button',e.name);b.prepend(node('b',String(i+1).padStart(2,'0')));
    b.onclick=()=>choose(i);$('lessons').append(b);
  });
  function form(){
    if(!program){$('inputs').hidden=true;fieldKey='';return;}
    const key=program.stat+program.params.join('');
    if(key===fieldKey) return;
    fieldKey=key;
    $('inputs').replaceChildren(node('span','传入参数'));
    $('inputs').hidden=!program.params.length;
    program.params.forEach((type,i)=>{
      const lbl=node('label','p'+(i+(program.stat?0:1))+' ('+type+')');
      const input=document.createElement('input');
      input.value=drafts[selected].args[i]??'0';
      input.maxLength=24;input.spellcheck=false;
      input.oninput=()=>{drafts[selected].args[i]=input.value;check();};
      lbl.append(input);$('inputs').append(lbl);
    });
  }
  function check(){
    drafts[selected].source=source.value;
    program=null;compileError=null;frames=[];
    try{program=parse(source.value);}catch(e){compileError=e;}
    form();
    if(program) try{frames=simulate(program,drafts[selected].args);}catch(e){compileError=e;}
    if(!focusLine) focusLine=compileError?.line||program?.code.find(v=>v.op==='return')?.line||1;
    cursor=$('auto').checked && frames.length?frames.length-1:0;
    render();
  }
  function paint(){
    const body=document.createDocumentFragment(),nums=document.createDocumentFragment();
    const current=frames[cursor]?.ins?.line;
    const shown=source.value.substring(0,16001).split('\n').slice(0,401);
    shown.forEach((s,i)=>{
      const nth=i+1;
      const cls=activeError?.line===nth?'bad':nth===current?'running':nth===focusLine?'sel':'';
      const row=node('div','',cls);
      const tokens=s.match(/#.*|[^\s,()]+|[\s,()]+/gu)||[];
      for(const t of tokens){
        const color=t.startsWith('#')?'comment':t.startsWith('.')?'dir':t.startsWith(':')?'label':specs.has(t)?'op':/^[vp]\d+$/.test(t)?'reg':/^-?(0x[0-9a-f]+|\d+)$/i.test(t)?'num':'';
        row.append(node('span',t,color));
      }
      body.append(row);nums.append(node('div',nth,cls));
    });
    $('paint').replaceChildren(body);$('nums').replaceChildren(nums);
    scroll();
  }
  function scroll(){
    $('paint').scrollTop=$('nums').scrollTop=source.scrollTop;
    $('paint').scrollLeft=source.scrollLeft;
  }
  function reveal(n){
    const line=parseFloat(getComputedStyle(source).lineHeight);
    const y=(n-1)*line;
    if(y<source.scrollTop || y+line+34>source.scrollTop+source.clientHeight)
      source.scrollTop=Math.max(0,y-source.clientHeight*.38);
    scroll();
  }
  function explain(){
    const line=activeError?.line||focusLine;
    const raw=(source.value.split('\n')[line-1]||'').split('#')[0].trim();
    const op=raw.split(/\s/)[0];
    const instr=program?.code.find(o=>o.line===line);
    let title='为什么不能写 return 0x01？',
        how='DEX 规定 return 后只写寄存器。操作码 0F 后的 8 位表示寄存器编号，没有标志位把它改成常量。',
        syntax='0F 01  →  return v1  →  读取 v1 的内容',
        why='若 v1 里是 7，返回值就是 7。常量先载入，参数和计算结果可直接返回。这样三种来源共用一条返回指令。',
        next=selected===1?2:selected===2?6:1;
    if(!specs.has(op) && op && !op.startsWith('.') && !op.startsWith(':')){title='这条指令在练习范围内吗？';how='当前行的指令无法识别。检查拼写或在指令速查中查看本版支持的指令。';syntax=raw;why='示例只支持整数、布尔值、条件跳转等基础指令。';next=0;}else if(op==='.method'){
      title='方法会接收和返回什么？';syntax=raw;
      how='括号内按顺序列出参数类型，右括号后的字母表示返回类型。I 是整数，Z 是布尔值，V 表示没有返回值。';
      why='类型让调用方知道要传哪些值、如何理解返回值。实例方法还会隐式接收 this，占据 p0。';next=3;
    }else if(op==='.end'){
      title='声明边界和执行指令有什么区别？';syntax='return v0\n.end method';
      how='.end method 告诉汇编器方法定义在哪里结束。它没有自己的运行时指令字节。';
      why='返回时需要让调用方拿到结果，因此执行路径仍须遇到 return 或 return-void。';next=6;
    }else if(op==='.locals'||op==='.registers'){
      title='为什么要声明寄存器数量？';syntax=raw;
      how='.locals 只计算局部槽位，.registers 包含局部和参数槽位。虚拟机在调用时据此确定这次调用需要的空间。';
      why='参数排在末尾。静态 add(II)I 若写 .locals 1，v0 是局部变量，p0 与 v1 同槽，p1 与 v2 同槽。';next=3;
    }else if(op.startsWith('const')){
      title='常量如何进入寄存器？';syntax=raw+(instr?'  →  '+instr.bytes:'');
      how='const 把指令里直接写出的数值（立即数）装进寄存器。const/4 只用 4 位存数，范围是 −8 到 7。';
      why='短指令节省空间。更大的数可用 const/16 或 const。写入后，计算、判断和返回都能按寄存器编号读取它。';next=2;
    }else if(op==='return-void'){
      title='没有返回值怎么办？';syntax='return-void  →  0E 00';
      how='V 方法只需要交还执行权，无须指定装有结果的寄存器。';why='0E 和返回整数的 0F 是两条不同指令，前者的第二个字节固定为 00。';next=6;
    }else if(op==='return'&&instr?.args[0].startsWith('p')){
      title='什么时候可以省掉 const？';syntax=raw+'  →  '+instr.bytes;
      how='方法的参数在调用时已经放进参数寄存器。直接写 '+raw+'，就能读出该位置的值。';
      why='p 寄存器是别名，编码时使用对应的 v 编号。若前面已算出结果，也可以直接返回保存结果的寄存器。';next=1;
    }else if(op.startsWith('if-')||op.startsWith(':')||op.startsWith('goto')){
      title='怎样选择下一条指令？';syntax=raw;
      const cmp={eq:'等于',ne:'不等于',lt:'小于',ge:'大于等于',gt:'大于',le:'小于等于'};
      how=op.startsWith('if-')?'当首个寄存器的值'+cmp[op.slice(3,5)]+(op.endsWith('z')?' 0':'第二个寄存器的值')+'时跳到指定标签，否则继续下一条。':op.startsWith(':')?'标签给下一条指令起名字，供跳转指令引用。标签自身不占执行步骤。':'goto 会无条件跳到标签，向前跳可重复执行一段代码。';
      why='标签在汇编时换算成相对偏移，以 16 位代码单元为单位。跳转让同一段代码能够分支或循环。';next=selected===4?5:4;
    }else if(op==='move'){
      title='为什么复制一个值？';syntax=raw;how='把第二个寄存器的内容复制到第一个寄存器，源值保持不变。';why='需要保留原值，又要对副本运算时，可以先 move。';next=3;
    }else if(op==='nop'){
      title='nop 做了什么？';syntax='nop  →  00 00';how='这条指令只让执行位置前进。';why='有时需要一个占位置但不改寄存器内容的指令。';next=5;
    }else if(specs.has(op)&&op!=='return'){
      const sym={add:'加',sub:'减',rsub:'反向减',mul:'乘',div:'整数除法',rem:'取余',neg:'取负',not:'按位取反',and:'按位与',or:'按位或',xor:'按位异或',shl:'左移',shr:'算术右移',ushr:'逻辑右移'};
      title='结果存在哪里？';syntax=raw;
      how='这条指令执行'+sym[op.split('-')[0]]+'运算，把 32 位结果写入第一个寄存器。';
      why=op.endsWith('/2addr')?'第一个寄存器同时充当输入和输出。这样可缩短编码，但旧值会被覆盖。':op.endsWith('/lit8')?'最后一个数是有符号的 8 位立即数。此格式允许直接带常量，return 的格式则只允许寄存器。':'运算结果可以直接用于下一次计算，也可以直接 return，无须再装载常量。';next=5;
    }else if(!op){
      title='怎样读一段 Smali？';how='声明定义方法与寄存器布局，指令改变运行状态。空行和 # 后面的注释不参与执行。';
      syntax='const/4 v0, 0x1\nreturn v0';why='点击声明或指令，查看它的写法和用途。';next=1;
    }
    text('lessonTitle','语法讲解 · 第 '+line+' 行'+(instr?' · '+instr.spec.fmt:''));
    text('why',title);text('how',how);text('syntax',syntax);text('purpose',why);
    text('try','试一试「'+examples[next].name+'」 →');$('try').onclick=()=>choose(next);
  }

  function viewRows(){
    $('list').replaceChildren();
    const tr=node('tr','');
    const cols=trace?['步','执行的指令','变化']:['行','Smali 指令','DEX 字节'];
    cols.forEach(x=>tr.append(node('th',x)));$('head').replaceChildren(tr);
    $('trace').setAttribute('aria-pressed',trace);$('dex').setAttribute('aria-pressed',!trace);
    text('traceLabel',trace?'点选回看 · 最近 100 步':'点击指令查看讲解');
    const start=Math.max(1,cursor-99);
    const rows=trace?frames.slice(start,cursor+1):program?.code||[];
    $('emptyList').hidden=!!rows.length;
    text('emptyList',compileError?'修正后再查看指令。':'运行或单步执行后查看记录。');
    rows.forEach((entry,k)=>{
      const inst=trace?entry.ins:entry;
      const row=node('tr','',(!trace?inst.line===focusLine:start+k===cursor)?'changed':'');
      row.dataset.at=inst.line;row.tabIndex=0;
      row.append(node('td',trace?start+k:inst.line),node('td',inst.s),node('td',trace?entry.info:inst.bytes));
      row.onclick=()=>{
        focusLine=inst.line;
        if(trace)cursor=start+k;
        render();reveal(focusLine);
      };
      row.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();row.click();}};
      $('list').append(row);
    });
    if(trace) $('traceScroll').scrollTop=$('traceScroll').scrollHeight;
  }
  function render(){
    const frame=frames[cursor];
    activeError=compileError||frame?.error;
    const err=activeError;
    text('signature',program?.signature||'练习.smali');
    $('status').classList.toggle('error',!!err);
    text('status',err?(compileError?(err.line===0?'参数错误':'检查未通过'):'运行错误'):(program.method?'语法通过':'片段模式')+' · '+cursor+' 步');
    $('issue').hidden=!err;$('output').hidden=!!err;
    if(err){
      text('problem',(err.line?'第 '+err.line+' 行 · ':'')+err.message);
      text('reason',err.reason||'');$('fix').hidden=!err.patch;
      text('fixText',err.patch?.join('\n')||'');$('fixText').hidden=!err.patch;
      $('locate').hidden=!err.line;
    }else{
      const finished=frame.next===null;
      text('value',finished?String(frame.result):cursor?'第 '+cursor+' 步':'等待运行');
      text('type',!program.method?'snippet':{Z:'Z · boolean',I:'I · int',V:'V · void'}[program.ret]);
      text('detail',finished?(frame.read!=null?'第 '+frame.ins.line+' 行 · '+frame.ins.s+' 读取 '+frame.regs[frame.read]+'，返回 '+frame.result:frame.info):
        frame.info+'　→　下一条 '+program.code[frame.next].s);
    }
    const values=frame?.regs||[];
    text('regcount',program?program.locals+' 个局部 · '+program.slots+' 个参数槽':'');
    $('regs').replaceChildren();
    $('noregs').hidden=!!values.length;
    text('noregs',err?'修正后再查看寄存器。':'此方法没有使用寄存器。');
    values.forEach((v,i)=>{
      const row=node('tr','',frame.write===i||frame.read===i?'changed':'');
      const r=node('td','v'+i,'regname');
      if(i>=program.locals) r.append(node('span',' / p'+(i-program.locals),'alias'));
      row.append(r,node('td',v??'未赋值'),node('td',typeof v==='number'?'0x'+hex(v,8):'—'));
      $('regs').append(row);
    });
    text('hint',!program?'课堂版只检查支持范围内的写法。':program.implicit?'片段模式默认使用 4 个局部寄存器。':!program.stat?'实例方法的 p0 最初是 this，与 v'+program.locals+' 指向同一槽位。':program.slots?'静态方法的 p0 是第一个参数，与 v'+program.locals+' 共用槽位。':'先点击代码看讲解，再用单步观察每次读写。');
    for(const id of ['run','step','restart']) $(id).disabled=!frames.length;
    $('back').disabled=!cursor;
    paint();viewRows();explain();
  }
  function go(n){
    if(!frames.length) return;
    cursor=Math.max(0,Math.min(n,frames.length-1));
    focusLine=frames[cursor].ins?.line||program.code[0].line;
    render();reveal(focusLine);
  }
  function caret(){
    focusLine=source.value.slice(0,source.selectionStart).split('\n').length;
    paint();viewRows();explain();
  }
  source.oninput=()=>{focusLine=source.value.slice(0,source.selectionStart).split('\n').length;check();};
  source.onclick=caret;source.onkeyup=e=>{if(e.key.startsWith('Arrow'))caret();};
  source.onscroll=scroll;
  source.onkeydown=e=>{
    if(e.key==='Tab'&&!e.shiftKey){e.preventDefault();source.setRangeText('    ',source.selectionStart,source.selectionEnd,'end');source.oninput();}
  };
  $('run').onclick=()=>go(frames.length-1);
  $('step').onclick=()=>go(cursor===frames.length-1?1:cursor+1);
  $('back').onclick=()=>go(cursor-1);$('restart').onclick=()=>go(0);
  $('auto').onchange=check;
  $('original').onclick=()=>{drafts[selected]=draft(selected);choose(selected);};
  $('trace').onclick=()=>{trace=true;viewRows();};
  $('dex').onclick=()=>{trace=false;viewRows();};
  $('locate').onclick=()=>{
    const n=activeError.line;
    const lines=source.value.split('\n');
    const start=lines.slice(0,n-1).reduce((s,v)=>s+v.length+1,0);
    source.focus();source.setSelectionRange(start,start+(lines[n-1]||'').length);reveal(n);
  };
  $('fix').onclick=()=>{
    const lines=source.value.split('\n'),i=activeError.line-1;
    const indentation=lines[i].match(/^\s*/)[0];
    const note=lines[i].includes('#')?'  '+lines[i].slice(lines[i].indexOf('#')):'';
    lines[i]=activeError.patch.map(x=>indentation+x).join('\n')+note;
    source.value=lines.join('\n');focusLine=i+2;check();reveal(focusLine);
  };
  $('download').onclick=()=>{
    const link=document.createElement('a');
    link.href=URL.createObjectURL(new Blob([source.value],{type:'text/plain;charset=utf-8'}));
    link.download=(program?.signature.split('(')[0]||'exercise')+'.smali';link.click();
    setTimeout(()=>URL.revokeObjectURL(link.href),3000);
  };
  $('big').onclick=()=>{
    const big=document.body.classList.toggle('big');
    $('big').setAttribute('aria-pressed',big);text('bigText',big?'退出投影':'投影模式');
    scroll();
  };
  text('opcount','查看全部 '+specs.size+' 条支持的指令');
  text('allOps',[...specs.keys()].join(' · '));
  $('help').onclick=()=>$('guide').showModal();
  $('close').onclick=()=>$('guide').close();
  document.addEventListener('keydown',e=>{
    if($('guide').open) return;
    if(e.key==='F8'){e.preventDefault();$('step').click();}
    if(e.key==='Enter'&&(e.metaKey||e.ctrlKey)){e.preventDefault();$('run').click();}
  });
  choose(0);
}
if(!localFile) api('ping').then(profile=>{watchLogin(profile);startLab();}).catch(e=>{document.body.textContent=message(e);});
