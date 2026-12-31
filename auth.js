const sb = SUPABASE_URL && SUPABASE_ANON_KEY ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY) : null;
let user = null;
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const page = html => app.innerHTML = `<article class="content account">${html}</article>`;
async function account() {
  if (!sb) return page(`<h1>Accounts</h1><p>Accounts aren’t switched on yet.</p>`);
  if (!user) return page(`<h1>Your account</h1><form id="authForm">
    <label class="form-field"><span>Email</span><input name="email" type="email" required></label>
    <label class="form-field"><span>Password (8+ characters)</span><input name="password" type="password" minlength="8" required></label>
    <button class="button button-dark" value="in">Sign in</button> <button class="button button-outline" value="up">Create account</button>
    </form><p id="authMsg" role="status"></p>`);
  page(`<h1>Your account</h1><p>${esc(user.email)}</p><button class="button button-outline" id="signOut">Sign out</button><h3>Order history</h3><div id="orders">Loading…</div>`);
  const { data, error } = await sb.from("orders").select("created_at,status,total_cents,order_items(product_name,quantity)").eq("user_id", user.id).neq("status", "pending").order("created_at", { ascending: false });
  const box = document.getElementById("orders"); if (!box) return;
  box.innerHTML = error ? "Couldn’t load your orders. Refresh to try again." : data.length ? data.map(o => `<p><strong>${new Date(o.created_at).toLocaleDateString("en-AU")}</strong>, ${esc(o.status)}, ${money(o.total_cents/100)}<br>${o.order_items.map(i => `${i.quantity} × ${esc(i.product_name)}`).join(", ")}</p>`).join("") : "No orders yet.";
}
window.routes = {
  account,
  "order-success": () => { cart = []; saveCart(); page(`<h1>Thank you</h1><p>Your order will appear in your account once payment is confirmed.</p><a class="button button-dark" href="#shop">Keep browsing</a>`); }
};
document.addEventListener("submit", async e => {
  if (e.target.id !== "authForm") return;
  e.preventDefault();
  if (!sb) return;
  const creds = Object.fromEntries(new FormData(e.target));
  const signUp = e.submitter?.value === "up";
  const { data, error } = signUp ? await sb.auth.signUp({ ...creds, options: { emailRedirectTo: location.origin + location.pathname } }) : await sb.auth.signInWithPassword(creds);
  const msg = document.getElementById("authMsg");
  if (msg) msg.textContent = error ? error.message : signUp && !data.session ? "Check your email to confirm your account." : "";
});
document.addEventListener("click", e => { if (e.target.id === "signOut") sb.auth.signOut(); });

const checkoutBtn = document.getElementById("checkoutBtn");
const resetCheckout = () => { checkoutBtn.textContent = "Continue to checkout"; checkoutBtn.disabled = !cart.length; };
checkoutBtn.onclick = async () => {
  if (!sb) return alert("Checkout isn’t switched on yet.");
  checkoutBtn.disabled = true;
  checkoutBtn.textContent = "Please wait…";
  try {
    const promo = document.getElementById("promoCode")?.value.trim() || "";
    const { data, error } = await sb.functions.invoke("create-checkout-session", { body: { items: cart.map(x => ({ id: x.id, quantity: x.qty })), promo } });
    if (data?.url) return location.assign(data.url);
    const details = error?.context?.json ? await error.context.json().catch(() => null) : null;
    alert(data?.error || details?.error || "Checkout couldn’t start. Please try again.");
  } catch (err) {
    console.error(err);
    alert("Checkout couldn’t start. Please try again.");
  }
  resetCheckout();
};
window.addEventListener("pageshow", e => { if (e.persisted) resetCheckout(); });

sb?.auth.onAuthStateChange((_, session) => {
  user = session?.user ?? null;
  document.getElementById("accountLink").textContent = user ? "Account" : "Sign in";
  if (location.hash === "#account") account();
});
render();
