import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const code = readFileSync(new URL('../main.js', import.meta.url), 'utf8');
class File {}
class Stub {}
let now = new Date(2027,0,1,12);
class Clock extends Date { constructor(...args) { super(...(args.length ? args : [+now])); } }
const api = { TFile: File, Plugin: Stub, PluginSettingTab: Stub, ItemView: Stub, Notice: Stub };
const [parse,write,View,Plugin,toSolar,toLunar,cycle,fmt,valid,years,months,zodiac,sign,scan] = new Function('require','module','Date',code+'\nreturn [parseDays,applyDaysUpdate,ImportantDaysView,ImportantDaysPlugin,lunarToSolar,solarToLunar,getNextCycleDate,formatDate,validPath,getAnniversaryYears,getMonthsPassed,getZodiac,getConstellation,scanForDataFiles]')(()=>api,{},Clock);
const head='# 重要日子\n## 生日\n', text=head+'- A | 2000-1-2', item={name:'B',type:'birthday',year:2001,month:12,day:20};
const add=(s,d=item)=>write(s,[...parse(s),d],parse(s));
for(const sep of ['\n','\r\n']) {
  const raw=('\uFEFF---\ntitle: demo\n---\n'+text+'\n  note\n  - child\n# Other\n## 生日\n- X | 2003-01-02\n').replaceAll('\n',sep);
  const base=parse(raw);assert.equal(base.length,1);
  assert.equal(add(raw),raw.replace('# Other','- B | 2001-12-20'+sep+'# Other'));
  assert.equal(write(raw,[{...base[0],name:'AA'}],base),raw.replace('A | 2000-1-2','AA | 2000-01-02'));
  assert.throws(()=>write(raw,[],base));
  const move=write(raw,[{...base[0],type:'anniversary'}],base);
  assert.ok(move.includes(['## 纪念日','- A | 2000-01-02','  note','  - child'].join(sep)));
}
assert.equal(parse(add('')).length,1);
assert.equal(parse(write(text,[],parse(text))).length,0);
assert.throws(()=>add(text,{...item,name:'A',year:2000,month:1,day:2}));
assert.throws(()=>add('---\ntitle: x\n---oops\n'+text));
assert.throws(()=>add('# other\n## 生日\n'));
assert.throws(()=>add(text+'\n'+text));
assert.equal(parse('```\n'+text+'\n```').length,0);
assert.equal(parse(add(text+'\n```\n'+text)).length,2);
assert.equal(parse('    ## 生日\n- A | 2000-1-2').length,0);
assert.equal(parse(add('# Important Days\n## Birthdays\n- Test | 2000-02-03 | lunar')).length,2);
assert.equal(parse(add('# 重要日子\n## 紀念日\n- Test | 2000-02-03')).length,2);
for (const path of ['a/../b.md','a//b.md','C:/test.md','/a.md','a.txt','a/./x.md']) assert.equal(valid(path),false);
let file=new File(), body=text, reads=0,writes=0;
const vault={getAbstractFileByPath:()=>file,read:async()=>{reads++;return body;},process:async(f,fn)=>{body=fn(body); writes++;return body;}, modify:async()=>{writes++}};
const plugin=Object.assign(new Plugin(),{_epoch:0,settings:{dataFile:'A.md'},app:{vault, workspace:{getLeavesOfType:()=>[]}},refreshView(){}});
const view=Object.assign(new View({},plugin),{app:plugin.app});
const [s,t]=await Promise.all([plugin.readSnapshot(),plugin.readSnapshot()]);assert.equal(reads,1);assert.equal(s,t);
const draft=[...s.days,item];const pending=view.saveDays(s,draft);plugin.settings.dataFile='B.md';await assert.rejects(pending);plugin.settings.dataFile='A.md';
body=text+' | 农历';await assert.rejects(view.saveDays(s,[]));await assert.rejects(view.saveDays(s,draft));body=text;
file=new File();await assert.rejects(view.saveDays(s,draft));file=s.file;
assert.equal(writes,0);await view.saveDays(s,draft);assert.equal(writes,1);assert.equal(parse(body).length,2);
await assert.rejects(view.saveDays(s,draft));assert.equal(writes,1);
const snap=await plugin.readSnapshot();delete vault.process;let call=0;vault.read=async()=>call++?body+' external':body;
await assert.rejects(view.saveDays(snap,[]));assert.equal(writes,1);
let release;vault.read=()=>new Promise(r=>release=r);const pendingRead=plugin.readSnapshot();plugin._preloadDays();release(body);assert.equal(await pendingRead,null);
plugin.saveData=async()=>{throw Error('disk')};assert.equal(await plugin.switchPath('B.md'),false);assert.equal(plugin.settings.dataFile,'A.md');
assert.deepEqual(await scan({vault:{getMarkdownFiles:()=>[{path:'a'},{path:'b'}],cachedRead:async()=>text},metadataCache:{getFileCache:()=>null}}),['a','b']);
let count=0;
for(let d=new Date(1900,0,31,12);d.getFullYear()<=2100;d.setDate(d.getDate()+1)){
 const l=toLunar(d);assert.equal(fmt(toSolar(l.year,l.month,l.day,l.isLeap)),fmt(d));count++;
}
assert.equal(fmt(toSolar(2027,1,1)),'2027-02-06');assert.equal(fmt(toSolar(2024,1,1)),'2024-02-10');
assert.equal(fmt(toSolar(2023,2,1,true)),'2023-03-22');assert.equal(toLunar(toSolar(2023,2,30,true)).day,29);
assert.equal(zodiac(2027),'羊');assert.notEqual(sign(3,15),sign(8,15));
now=new Date(2027,1,28,12);assert.equal(years(new Date(2024,1,29)),3);assert.equal(months(new Date(2027,0,31)),1);
const leap={...item,year:2000,month:2,day:29};assert.equal(view.getDaysUntilNext(leap),0);assert.equal(view.getBirthdayAgeInfo(leap,view.getNextBirthday(leap)).completedAge,27);
now=new Date(2027,0,1);const lunar={...item,year:2000,isLunar:true,month:12,day:25};const next=view.getNextBirthday(lunar);assert.equal(toLunar(next).year,2026);assert.equal(view.getBirthdayAgeInfo(lunar,next).completedAge,25);
assert.equal(fmt(view.getNextBirthday({...item,year:2030})),'2030-12-20');
const end=d=>d.getDate()===new Date(d.getFullYear(),d.getMonth()+1,0).getDate();let cases=0;
for(now=new Date(2024,0,1,12);now.getFullYear()<=2031;now.setDate(now.getDate()+1)){
 for(const [type,val,ok] of [['monthly','31',end],['quarterly','2-31',d=>d.getMonth()%3===1&&end(d)],['yearly','2-29',d=>d.getMonth()===1&&end(d)],['weekly','7',d=>d.getDay()===0]]){
  const d=new Date(now);while(!ok(d))d.setDate(d.getDate()+1);assert.equal(fmt(cycle(type,val)),fmt(d));cases++;
 }
}
view.days=Array.from({length:500},(_,i)=>({...lunar,month:1+i%12,day:1+i%28}));let calls=0;view.getDaysUntilNext=function(d){calls++;return View.prototype.getDaysUntilNext.call(this,d)};view.getSortedDays();assert.equal(calls,500);
console.log(`PASS Markdown, stale edits, paths, sync, scanning, cache, ${count} lunar round trips, ${cases} cycles, ${calls} sort calls`);
