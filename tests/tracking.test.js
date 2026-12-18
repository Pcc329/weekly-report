'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const tracking = require('../tracking.js');
const root = path.join(__dirname, '..');
const md = fs.readFileSync(path.join(root, 'status.md'), 'utf8');
const today = new Date('2026-12-18T04:00:00Z');
let passed = 0;
function test(name, run) { run(); passed++; console.log('PASS ' + name); }
const {items, skipped} = tracking.parse(md, today);
const p1 = items.filter(i => i.priority === 'P1');
test('新表 P0=0、P1=26、P2=30、skipped=0', () => {
 assert.equal(items.filter(i => i.priority === 'P0').length,0); assert.equal(p1.length,26);
 assert.equal(items.filter(i => i.priority === 'P2').length,30); assert.equal(skipped,0);
});
test('P1 分組：需要決策=7、進行中=13、可結案=6', () => {
 for(const [stage,n] of [['需要決策',7],['進行中',13],['可結案',6]]) assert.equal(p1.filter(i=>i.stage===stage).length,n);
});
test('P1 超過兩週=10、本週有動=7', () => {
 assert.equal(p1.filter(i=>i.stale).length,10); assert.equal(p1.filter(i=>i.thisWeek).length,7);
});
test('需要決策等誰：主任=1、組長=4、PPC=2', () => {
 for (const [who,n] of [['主任',1],['組長',4],['PPC',2]]) assert.equal(p1.filter(i=>i.stage==='需要決策'&&i.waiting===who).length,n);
});
test('舊格式快照 P0=0、P1=27、P2=31，刪除線佔位排除', () => {
 const old = tracking.parse(fs.readFileSync(path.join(root,'status/待追蹤事項_快照_20261218.md'),'utf8'),today);
 assert.equal(old.items.filter(i=>i.priority==='P0').length,0); assert.equal(old.items.filter(i=>i.priority==='P1').length,27);
 assert.equal(old.items.filter(i=>i.priority==='P2').length,31); assert.equal(old.skipped,0);
 assert.ok(old.items.some(i=>i.waiting==='Alex'));
});
const fixture = '## 待追蹤事項\n### P1 進行中\n| 項目 | 分類 | 執行人 | 等誰 | 更新日 | 狀態 |\n|---|---|---|---|---|---|\n';
test('反向：新增一列少一欄，skipped=1，既有列不變', () => {
 const changed = md.replace('| 項目 | 分類 | 執行人 | 等誰 | 更新日 | 狀態 |\n|---|---|---|---|---|---|', '| 項目 | 分類 | 執行人 | 等誰 | 更新日 | 狀態 |\n|---|---|---|---|---|---|\n| 壞資料 | 分類 | 執行人 | — | 少一欄 |');
 const result = tracking.parse(changed,today); assert.equal(result.skipped,1); assert.deepEqual(result.items,items);
});
test('缺項目跳過；無分類與破折號不產生分類', () => {
 const result=tracking.parse(fixture+'| | 測試 | A | — | — | 現況 |\n| 正常 | — | A | — | — | 現況 |',today);
 assert.equal(result.skipped,1); assert.equal(result.items.length,1); assert.equal(result.items[0].category,''); assert.equal(result.items[0].updated,null);
});
test('台北日期、週一邊界、14天門檻與無效日期', () => {
 assert.equal(tracking.taipeiDate(new Date('2026-12-17T16:00:00Z')),'2026-12-18');
 const r=tracking.parse(fixture+'| 邊界 | 測試 | A | — | 2026-12-04 | S |\n| 週一 | 測試 | A | — | 2026-12-14 | S |\n| 週日 | 測試 | A | — | 2026-12-13 | S |\n| 無效 | 測試 | A | — | 2026-02-30 | S |',today).items;
 assert.equal(r[0].days,14); assert.equal(r[0].stale,true); assert.equal(r[1].thisWeek,true); assert.equal(r[2].thisWeek,false); assert.equal(r[3].updated,null);
});
test('接段落留空行，現行記事移除追蹤區，封存保留', () => {
 const log='## 待追蹤事項\n\n原始表\n\n# 2026-12-17\n\n日誌\n\n# 2026-12-18\n\n<details>\n內容\n</details>\n';
 const current=tracking.reorder(tracking.stripTracking(log));
 assert.ok(!current.includes('原始表')); assert.ok(current.includes('</details>\n\n# 2026-12-17'));
 assert.ok(tracking.reorder(log).includes('原始表'));
});
test('HTML 結束標籤後補空行，已有空行不重複加', () => {
 const input='</details>\n10. **x**：y';
 const output=tracking.normalizeHtmlBlocks(input);
 assert.equal(output,'</details>\n\n10. **x**：y');
 assert.equal(tracking.normalizeHtmlBlocks(output),output);
 assert.equal(tracking.normalizeHtmlBlocks('</details>\n\n10. **x**：y'),'</details>\n\n10. **x**：y');
 assert.equal(tracking.normalizeHtmlBlocks('</summary>\n內容'),'</summary>\n\n內容');
 assert.equal(tracking.normalizeHtmlBlocks('</summary>\n \t\n內容'),'</summary>\n \t\n內容');
 assert.equal(tracking.normalizeHtmlBlocks('</details>\r\n10. **x**：y'),'</details>\r\n\r\n10. **x**：y');
 assert.equal(tracking.normalizeHtmlBlocks('</details>\n'),'</details>\n');
});
console.log('全部通過：' + passed + ' tests');
