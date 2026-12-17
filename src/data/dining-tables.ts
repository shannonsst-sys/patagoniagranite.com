export const diningTables = [
  { id: 'DT-01', slug: 'rectangular-black-steel', title: 'Rectangular Dining Table', base: 'Matte black steel U-frame', copy: 'A clean rectangular top with softened corners and an open frame. A strong choice for a long dining room.', image: '/assets/images/dining/rectangular-black-steel.webp', alt: 'Concept of a rectangular Patagonia Granite dining table on matte black steel U-frame legs' },
  { id: 'DT-02', slug: 'oval-bronze', title: 'Oval Dining Table', base: 'Brushed champagne bronze twin plinths', copy: 'A curved edge softens the mineral movement. Twin metal plinths keep the silhouette architectural.', image: '/assets/images/dining/oval-bronze.webp', alt: 'Concept of an oval Patagonia Granite dining table on champagne bronze metal plinths' },
  { id: 'DT-03', slug: 'round-pedestal', title: 'Round Dining Table', base: 'Dark bronze central pedestal', copy: 'A circular top and a single metal base make an inviting centrepiece for smaller dining spaces.', image: '/assets/images/dining/round-pedestal.webp', alt: 'Concept of a round Patagonia Granite dining table on a dark bronze metal pedestal' },
] as const;

export const findDiningTable = (search: string) =>
  diningTables.find((table) => table.slug === new URLSearchParams(search).get('table'));

export function initDiningInquiry(doc = document, search = location.search) {
  const table = findDiningTable(search);
  if (!table) return;
  const tag = doc.querySelector<HTMLElement>('#selected-table');
  const message = doc.querySelector<HTMLTextAreaElement>('#message');
  const ref = doc.querySelector<HTMLInputElement>('#table-reference');
  const whatsapp = doc.querySelector<HTMLAnchorElement>('#quote-whatsapp');
  const application = doc.querySelector<HTMLSelectElement>('#application');
  if (tag) { tag.textContent = `Selected: ${table.id} · ${table.title} · ${table.base}`; tag.hidden = false; }
  if (ref) ref.value = table.id;
  if (application && application.value === 'Slab supply') application.value = 'Finished dining table';
  if (message && !message.value.trim()) message.value = `Please quote ${table.id} · ${table.title} with ${table.base}.\n\nPreferred dimensions or seats:\nDelivery city and postcode:\nQuantity: 1\nOther requirements:`;
  if (whatsapp?.dataset.whatsapp) {
    whatsapp.href = `https://wa.me/${whatsapp.dataset.whatsapp}?text=${encodeURIComponent(`Please quote ${table.id} · ${table.title} with ${table.base}. I’m looking for the complete table, including the top and metal base.`)}`;
  }
}
