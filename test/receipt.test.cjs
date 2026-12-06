const test=require('node:test');
const assert=require('node:assert/strict');
const harness=require('./harness.cjs');

function fixture(text){
  const h=harness();
  h.ctx.ocrText=text;
  return JSON.parse(h.run('JSON.stringify(parseReceipt(ocrText,"2026-12-06"))'));
}

test('receipt picks merchant, date and the payable total, not VAT, cash tendered or change',()=>{
  const out=fixture('MİGROS TİCARET A.Ş.\nSATIŞ FİŞİ\nTarih: 01.12.2026\nSaat 14:10\nTOPLAM KDV 185,45\nARA TOPLAM 1.675,45\nGENEL TOPLAM *1.675,45 TL\nNAKİT 2.000,00\nPARA ÜSTÜ 324,55');
  assert.deepEqual(out,{merchant:'MİGROS TİCARET A.Ş.',date:'2026-12-01',amount:1675.45});
});

test('receipt supports a multiline total, day/month short year and explicit whole TL',()=>{
  assert.deepEqual(fixture('KAHVE DÜKKANI\n02/12/26\nTOPLAM\n* 265,00 ₺'),
    {merchant:'KAHVE DÜKKANI',date:'2026-12-02',amount:265});
  assert.equal(fixture('ÖDENECEK TUTAR 120 TL').amount,120);
  assert.equal(fixture('T0PLAM 120,50').amount,120.5);
});

test('receipt leaves uncertain values blank instead of guessing',()=>{
  assert.equal(fixture('TOPLAM 120,50\nTOPLAM 121,50').amount,null);
  assert.equal(fixture('TOPLAM KDV 120,50\nSÜT 121,50').amount,null);
  assert.equal(fixture('TOPLAM 120,50 EUR').amount,null);
  assert.equal(fixture('İADE GENEL TOPLAM 100,00').amount,null);
  assert.equal(fixture('Tarih: 31.11.2026').date,'');
  assert.equal(fixture('Tarih: 31.12.2026').date,'');
  assert.equal(fixture('04.12.2026\n05.12.2026').date,'');
  assert.equal(fixture('VERGİ DAİRESİ\nTARİH: 04.12.2026').merchant,'');
});

test('recognition has no write side effect, and failed save preserves state',()=>{
  const {ctx,run}=harness();
  run('S=emptyState(); parseReceipt("DENEME MARKET\\n01.11.2026\\nTOPLAM 20,00");');
  assert.equal(run('S.expenses.length'),0);
  const write=ctx.localStorage.setItem;
  ctx.localStorage.setItem=()=>{throw Error('quota');};
  assert.equal(run('saveReceiptExpense({amount:20,date:"2026-11-01"})'),false);
  assert.equal(run('S.expenses.length'),0);
  ctx.localStorage.setItem=write;
  assert.equal(run('saveReceiptExpense({amount:20,date:"2026-11-01"})'),true);
  assert.equal(run('S.expenses[0].source'),'receipt');
});
