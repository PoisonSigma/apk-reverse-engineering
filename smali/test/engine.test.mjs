import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';

const {parse,simulate,examples,specs}=runInNewContext(readFileSync(new URL('../web/engine.js',import.meta.url),'utf8')+'\n;({parse,simulate,examples,specs})');
const run=(text,args)=>simulate(parse(text),args).at(-1);
test('所有课堂例题与参数',()=>{
  const expected=[true,7,null,5,true,15,42];
  examples.forEach(({source,args},i)=>{
    if(i===2)assert.throws(()=>parse(source.join('\n')),e=>e.line===4 && e.patch.join(' ')==='const/4 v0, 0x01 return v0');
    else assert.equal(run(source.join('\n'),args).result,expected[i]);
  });
  assert.equal(run(examples[4].source.join('\n'),[1]).result,false);
  assert.equal(specs.size,56);
});
test('寄存器编号、别名与 DEX 编码',()=>{
  const slot=parse(examples[1].source.join('\n'));
  assert.equal(slot.code.map(i=>i.bytes).join(' '),'12 10 12 71 0F 01');
  assert.equal(parse(examples[5].source.join('\n')).code.map(i=>i.bytes).join(' '),'12 00 3D 01 06 00 B0 10 D8 01 01 FF 28 FB 0F 00');
  assert.equal(run('.method private f(I)I\n.registers 3\nreturn v2\n.end method',[27]).result,27);
  assert.equal(run('.method static nothing()V\n.locals 0\nreturn-void\n.end method').result,'void');
});
test('整数、分支、错误定位与循环上限',()=>{
  assert.equal(run('const v0, 0x7fffffff\nadd-int/lit8 v0, v0, 1\nreturn v0').result,-2147483648);
  assert.equal(run('const/4 v0, -0x8\nmove v1, v0\nrsub-int/lit8 v1, v1, 1\nreturn v1').result,9);
  assert.throws(()=>parse('const/4 v0, 8'),/超出/);
  assert.throws(()=>parse('.locals 1\nreturn v1'),/超出/);
  assert.throws(()=>parse('goto :bad'),/标签/);
  assert.throws(()=>parse('.method static z()V\n.locals 0\n.end method'),/指令/);
  assert.match(run('.locals 1\nreturn v0').error.message,/尚未赋值/);
  assert.match(run('const/4 v0, 1\ndiv-int/lit8 v1, v0, 0').error.message,/除数/);
  assert.match(run(':back\nnop\ngoto :back').error.message,/暂停/);
});
