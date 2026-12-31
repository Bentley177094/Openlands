// Applies changes made in admin.html on top of products.js
(async () => {
  if (!sb) return;
  const [c, s] = await Promise.all([sb.from("catalog").select("*"), sb.from("store_settings").select("*")]);
  const note = s.data?.find(x => x.key === "announcement")?.value;
  if (note) document.querySelector(".announcement").textContent = note;
  const hero = s.data?.find(x => x.key === "hero_image")?.value;
  if (hero) { HERO = esc(hero); render(); }
  if (!c.data?.length) return;
  for (const r of c.data) {
    const i = products.findIndex(p => p.id === r.id);
    if (!r.active) { if (i >= 0) products.splice(i, 1); continue; }
    const p = { id: r.id, name: esc(r.name), category: r.category, price: r.price_cents / 100, art: r.category === "rings" ? "ring" : r.category.replace(/^(necklace|bracelet)s$/, "$1"), description: esc(r.description), material: esc(r.material), tag: r.is_new ? "New" : "", image: esc(r.image) };
    if (i >= 0) products[i] = p; else products.push(p);
  }
  let stored = [];
  try { stored = JSON.parse(localStorage.getItem("bw-cart")) || []; } catch {}
  cart = stored.filter(x => products.some(p => p.id === x.id));
  updateCart(); render(); recent();
})();
