const test=require('node:test');
const assert=require('node:assert/strict');
const harness=require('./harness.cjs');

test('statement cutoff separates closed, open and future amounts; payment never adds a second expense',()=>{
  const {run}=harness();
  run(`S=emptyState(); S.cards.push({id:'c', statementDay:15,payDay:25,limit:5000,paidUntil:'2026-06-20'});
    S.expenses.push({id:'s1',date:'2026-06-10',amount:150,cardId:'c',method:'kredi'},
      {id:'s2',date:'2026-06-17',amount:70,cardId:'c',method:'kredi'},
      {id:'p1',date:'2026-06-11',amount:300,cardId:'c',method:'kredi'});
    buildPlan(S.expenses[2],3);`);
  assert.equal(run('cardDebt("c","2026-06-20").closed[0].amount'),250);
  assert.equal(run('cardDebt("c","2026-06-20").open'),170);
  assert.equal(run('cardDebt("c","2026-06-20").future'),100);
  assert.equal(run('statementDue({payDay:5},"2026-12-15")'),'2027-01-05');
  const n=run('monthSummary("2026-06").spent');
  assert.equal(run('recordCardStatementPayment("c","2026-06-15","2026-06-20").amount'),250);
  assert.equal(run('cardDebt("c","2026-06-20").total'),270);
  assert.equal(run('monthSummary("2026-06").spent'),n);
  assert.equal(run('recordCardStatementPayment("c","2026-06-15","2026-06-20")'),null);
});

test('CSV handles Turkish amounts, quoted notes, invalid dates, refunds and duplicates',()=>{
  const {run,ctx}=harness();
  ctx.input='Tarih;Açıklama;Tutar;Para Birimi\r\n15.06.2026;"Migros; şube";1.234,50;TRY\r\n15.06.2026;"Migros; şube";1234,50;TL\r\n30.02.2026;Bilinmeyen;20;TRY\r\n15.06.2026;Ürün iade;20;TRY\r\n15.06.2026;Döviz;20;USD';
  run('const rows=importerParse(input,false); const checked=importerReview(rows,[]);');
  assert.equal(run('checked[0].data.amount'),1234.5);
  assert.equal(run('checked[0].data.desc'),'Migros; şube');
  assert.equal(run('checked[1].duplicate'),true);
  assert.equal(run('checked[2].data'),null);
  assert.match(run('rows[3].uncertain'),/İade/);
  assert.equal(run('checked[4].data'),null);
  ctx.input='15/06/2026\tTest\t-24,30';
  assert.equal(run('importerReview(importerParse(input,true),[])[0].data.amount'),24.3);
});
