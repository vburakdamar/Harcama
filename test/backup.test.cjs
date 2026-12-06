const test=require('node:test');
const assert=require('node:assert/strict');
const harness=require('./harness.cjs');

test('backup round-trips the built-in sample data and rejects invalid versions and records',()=>{
  const {run}=harness();
  assert.ok(run('const sample=seed(); const roundTrip=parseBackup(JSON.stringify(sample)); roundTrip.expenses.length===sample.expenses.length && roundTrip.installments.length===sample.installments.length && roundTrip.cards.length===sample.cards.length'));
  assert.throws(()=>run('parseBackup(JSON.stringify({...emptyState(), v:9}))'),/geçerli bir Akış yedeği/);
  assert.throws(()=>run('parseBackup(JSON.stringify({...emptyState(), expenses:[{id:"e1",date:"2026-02-31",amount:40}]}))'),/geçersiz veya tekrarlı/);
  assert.throws(()=>run('parseBackup(JSON.stringify({...emptyState(), cards:{}}))'),/geçersiz kayıt listesi/);
});

test('save failure is visible and unsuccessful restoration preserves the previous state',()=>{
  const {run,ctx,map,toast}=harness();
  assert.equal(run('S=emptyState(); S.user.name="before"; save()'),true);
  const prior=map.get('akis.v3');
  const write=ctx.localStorage.setItem;
  ctx.localStorage.setItem=()=>{throw Error('quota');};
  assert.equal(run('restoreBackup({...emptyState(),user:{name:"after"}}); S.user.name'),'before');
  assert.match(toast.textContent,/Tarayıcıya kaydedilemedi/);
  assert.equal(run('toast("Yedek geri yüklendi ✓"); storageWriteFailed'),true);
  assert.match(toast.textContent,/Tarayıcıya kaydedilemedi/);
  assert.equal(map.get('akis.v3'),prior);
  ctx.localStorage.setItem=write;
  assert.equal(run('save(); storageWriteFailed'),false);
});
