const listPage = (title, list, empty) => app.innerHTML = `<section class="page-heading"><h1>${title}</h1></section><section class="section">${list.length ? grid(list) : `<p style="text-align:center">${empty}</p>`}</section>`;
const textPage = (title, body) => app.innerHTML = `<section class="page-heading"><h1>${title}</h1></section><article class="content">${body}</article>`;
Object.assign(window.routes, {
  new: () => listPage("New arrivals", products.filter(p => p.tag === "New"), "Nothing new yet."),
  gifts: () => listPage("Gifts under $30", products.filter(p => p.price < 30), "Nothing here yet."),
  saved: () => listPage("Saved pieces", products.filter(p => saved().includes(p.id)), "Tap a heart to save a piece here."),
  care: () => textPage("Jewellery care", "<h3>Keep it dry</h3><p>Take pieces off before swimming, showering or exercise.</p><h3>Wipe after wearing</h3><p>Use a soft, dry cloth.</p><h3>Store separately</h3><p>A pouch or lined box helps prevent scratches.</p><h3>Avoid chemicals</h3><p>Put on jewellery after perfume and sunscreen have dried.</p>"),
  sizing: () => textPage("Size guide", "<h3>Rings</h3><p>Wrap a strip of paper around your finger, mark where it meets and measure the length. That is your circumference. Divide by 3.14 for the inside diameter.</p><h3>Bracelets</h3><p>Measure around your wrist just below the wrist bone, then compare it with the size listed for the piece.</p>")
});
document.addEventListener("click", e => {
  const b = e.target.closest("[data-save]"); if (!b) return;
  const id = b.dataset.save, list = saved(), on = !list.includes(id);
  try { localStorage.setItem("bw-saved", JSON.stringify(on ? [...list, id] : list.filter(x => x !== id))); } catch {}
  b.setAttribute("aria-pressed", on);
  if (location.hash === "#saved") render();
});
function recent() {
  let ids = [];
  try { ids = JSON.parse(localStorage.getItem("bw-recent")) || []; } catch {}
  const [path, id] = location.hash.slice(1).split("/");
  if (path !== "product") return;
  const list = ids.filter(i => i !== id).map(i => products.find(p => p.id === i)).filter(Boolean).slice(0, 4);
  if (list.length) app.insertAdjacentHTML("beforeend", `<section class="section"><div class="section-heading"><h2>Recently viewed</h2></div>${grid(list)}</section>`);
  try { localStorage.setItem("bw-recent", JSON.stringify([id, ...ids.filter(i => i !== id)].slice(0, 8))); } catch {}
}
window.addEventListener("hashchange", recent);
render();
recent();
