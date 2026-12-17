export const getRequestedSlab = (search: string, codes: string[]) => {
  const candidate = (new URLSearchParams(search).get('slab') ?? '').trim().toUpperCase();
  return codes.includes(candidate) ? candidate : '';
};

export function initSlabInquiry(doc = document, search = location.search) {
  const input = doc.querySelector<HTMLInputElement>('#material');
  const whatsapp = doc.querySelector<HTMLAnchorElement>('#quote-whatsapp');
  if (!input) return;
  const codes = (input.dataset.slabCodes ?? '').split(',').filter(Boolean);
  const code = getRequestedSlab(search, codes);
  if (!code) return;
  if (!input.value.trim()) input.value = code;
  if (!whatsapp || !whatsapp.dataset.whatsapp) return;
  const update = () => {
    const edited = input.value.trim().toUpperCase();
    const base = `https://wa.me/${whatsapp.dataset.whatsapp}`;
    whatsapp.href = codes.includes(edited)
      ? `${base}?text=${encodeURIComponent(`Hi, I’d like current availability, dimensions and photos for representative slab ${edited}. Please confirm which lots are available.`)}`
      : base;
  };
  input.addEventListener('input', update);
  update();
}
