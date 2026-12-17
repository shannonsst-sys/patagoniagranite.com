import { expect, test, vi } from 'vitest';
import { getRequestedSlab, initSlabInquiry } from './slab-inquiry';
const codes = ['PAT-01', 'PAT-02'];
test('supports numbered slab inquiry links but rejects unknown codes', () => {
  expect(getRequestedSlab('?slab=PAT-01', codes)).toBe('PAT-01');
  expect(getRequestedSlab('?slab=pat-02', codes)).toBe('PAT-02');
  expect(getRequestedSlab('?slab=PAT-99', codes)).toBe('');
  expect(getRequestedSlab('', codes)).toBe('');
});
test('prefills the field and preserves edits in the WhatsApp draft', () => {
  const material = {value:'', dataset:{slabCodes:codes.join(',')}, addEventListener:vi.fn()};
  const wa = {href:'',dataset:{whatsapp:'123'}};
  const doc = {querySelector: (s: string) => (s === '#material' ? material : wa)} as unknown as Document;
  initSlabInquiry(doc,'?slab=PAT-01');
  expect(material.value).toBe('PAT-01');
  expect(decodeURIComponent(wa.href)).toContain('PAT-01');
  material.value = 'PAT-02';
  material.addEventListener.mock.calls[0][1]();
  expect(decodeURIComponent(wa.href)).toContain('PAT-02');
  material.value = 'Project drawing';
  initSlabInquiry(doc,'?slab=PAT-01');
  expect(material.value).toBe('Project drawing');
  expect(wa.href).toBe('https://wa.me/123');
});
