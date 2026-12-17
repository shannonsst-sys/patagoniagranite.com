import { expect, test } from 'vitest';
import { diningTables, findDiningTable, initDiningInquiry } from './dining-tables';
test('only known deterministic table styles are accepted', () => {
  for (const t of diningTables) expect(findDiningTable('?table=' + t.slug)?.id).toBe(t.id);
  expect(findDiningTable('?table=unknown')).toBeUndefined();
  expect(findDiningTable('?slab=PAT-01')).toBeUndefined();
});
test('sets the product reference and preserves the buyer message', () => {
  const e: Record<string, any> = {
    '#selected-table': {textContent:'', hidden:true},
    '#message': {value:''}, '#table-reference': {value:''},
    '#quote-whatsapp': {href:'', dataset:{whatsapp:'123'}},
    '#application': {value:'Slab supply'},
  };
  const doc = {querySelector: (s: string) => e[s]} as unknown as Document;
  initDiningInquiry(doc,'?table=oval-bronze');
  expect(e['#table-reference'].value).toBe('DT-02');
  expect(e['#selected-table'].hidden).toBe(false);
  expect(e['#message'].value).toContain('Delivery city and postcode');
  expect(e['#application'].value).toBe('Finished dining table');
  expect(decodeURIComponent(e['#quote-whatsapp'].href)).toContain('DT-02');
  e['#message'].value = 'Buyer’s own specifications';
  initDiningInquiry(doc,'?table=oval-bronze');
  expect(e['#message'].value).toBe('Buyer’s own specifications');
});
