/* MerchLister — owner dashboard */
(() => {
const $ = (i) => document.getElementById(i);
const C = window.ML_CONFIG || {};
const sb = window.supabase.createClient(C.url, C.anonKey);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const dt = (s) => (s ? new Date(s).toLocaleString("ar-DZ", { dateStyle: "medium", timeStyle: "short" }) : "—");
const money = (n) => "$" + (+n || 0).toFixed(2);

const SETTINGS = [
  ["price_usd", "سعر الاشتراك الشهري بالدولار"],
  ["price_dzd", "السعر بالدينار (لبريدي موب / CCP) — اتركه فارغاً لإخفائه"],
  ["trial_hours", "مدة التجربة المجانية بالساعات (للحسابات الجديدة)"],
  ["monthly_limit", "رصيد المشترك في 30 يوماً (الليستنج = 1، النيشات = حسب الإعداد)"],
  ["pay_usdt_trc20", "عنوان USDT (TRC20)"],
  ["pay_binance_id", "Binance Pay ID"],
  ["pay_redotpay", "RedotPay ID / البريد"],
  ["pay_baridimob", "رقم RIP بريدي موب / CCP + الاسم"],
  ["support_whatsapp", "رقم واتساب للدعم بالصيغة الدولية (مثلاً 213612345678) — يظهر زر واتساب للزبائن"],
  ["support_telegram", "اسم المستخدم في تيليغرام للدعم (مثلاً mehdi_support) — يظهر زر تيليغرام"],
  ["support_contact", "نص إضافي للدعم (اختياري، مثلاً بريد)"],
  ["trial_limit", "رصيد التجربة المجانية (كم رصيداً يأخذ الحساب الجديد)"],
  ["credits_niches", "كم رصيداً يكلّف بحث النيشات"],
  ["credits_trending", "كم رصيداً يكلّف بحث «الجديد الآن» (يبحث في الويب)"],
  ["score_bsr_good", "تقييم النيش: BSR جيد إذا كان أقل من"],
  ["score_bsr_ok", "تقييم النيش: BSR مقبول إذا كان أقل من"],
  ["score_results_low", "تقييم النيش: منافسة قليلة إذا كانت النتائج أقل من"],
  ["score_results_high", "تقييم النيش: منافسة متوسطة إذا كانت النتائج أقل من"],
  ["model", "نموذج الذكاء الاصطناعي (لا تغيّره إلا إذا كنت تعرف)"],
  ["cost_in_per_mtok", "تكلفة المليون توكن مدخل بالدولار (للإحصائيات)"],
  ["cost_out_per_mtok", "تكلفة المليون توكن مخرج بالدولار (للإحصائيات)"],
];

let users = [];

// ---------- auth ----------
$("fLogin").onsubmit = async (e) => {
  e.preventDefault(); $("lErr").textContent = "";
  const { error } = await sb.auth.signInWithPassword({ email: $("email").value.trim(), password: $("pw").value });
  if (error) $("lErr").textContent = error.message; else boot();
};
$("out").onclick = async () => { await sb.auth.signOut(); boot(); };

async function boot() {
  const { data: { session } } = await sb.auth.getSession();
  if (!session) return view(false);
  const { data: st } = await sb.rpc("my_status");
  if (!st?.is_admin) { await sb.auth.signOut(); $("lErr").textContent = "هذا الحساب ليس مديراً."; return view(false); }
  view(true); loadAll();
}
function view(ok) { $("login").classList.toggle("hidden", ok); $("panel").classList.toggle("hidden", !ok); $("out").classList.toggle("hidden", !ok); }

// ---------- nav ----------
document.querySelector(".nav").onclick = (e) => {
  const b = e.target.closest("[data-v]"); if (!b) return;
  document.querySelectorAll(".nav button").forEach((x) => x.classList.toggle("on", x === b));
  document.querySelectorAll("section.p").forEach((s) => s.classList.toggle("hidden", s.id !== "v-" + b.dataset.v));
};

async function loadAll() { await Promise.all([loadStats(), loadPays(), loadUsers(), loadSettings()]); }

// ---------- stats ----------
async function loadStats() {
  const { data: s, error } = await sb.rpc("admin_stats");
  if (error) { $("kpis").textContent = error.message; return; }
  const profit = s.revenue_30d - s.cost_30d;
  const K = [
    ["المشتركون الفعّالون", s.subs_active, "var(--green)"],
    ["في التجربة الآن", s.trials_active, "var(--amber)"],
    ["كل المستخدمين", s.users_total, "var(--blue)"],
    ["انتهى اشتراكهم/تجربتهم", s.expired, "var(--red)"],
    ["تسجيلات آخر 7 أيام", s.signups_7d, "var(--blue)"],
    ["مدفوعات تنتظرك", s.pending_payments, "var(--red)"],
    ["ينتهي خلال 3 أيام", s.expiring_3d, "var(--amber)"],
    ["ليستنجات اليوم", s.gens_today, "var(--green)"],
    ["ليستنجات 30 يوماً", s.gens_30d, "var(--green)"],
    ["أبحاث نيشات 30 يوماً", s.niches_30d ?? 0, "var(--blue)"],
    ["مداخيل 30 يوماً", money(s.revenue_30d), "var(--green)"],
    ["مداخيل بريدي موب 30 يوماً", (+s.revenue_dzd_30d || 0) + " DZD", "var(--green)"],
    ["تكلفة الذكاء الاصطناعي 30 يوماً", money(s.cost_30d), "var(--red)"],
    ["الربح التقريبي 30 يوماً", money(profit), profit >= 0 ? "var(--green)" : "var(--red)"],
    ["كل المداخيل", money(s.revenue_total), "var(--blue)"],
  ];
  $("kpis").innerHTML = K.map(([l, v, c]) => `<div class="kpi" style="--c:${c}"><span>${l}</span><b>${esc(v)}</b></div>`).join("");
  $("pendN").textContent = s.pending_payments ? `(${s.pending_payments})` : "";
  bars("bSign", s.daily, "signups"); bars("bGen", s.daily, "gens");
}
function bars(id, rows, k) {
  rows = rows || [];
  const m = Math.max(1, ...rows.map((r) => r[k]));
  $(id).innerHTML = rows.map((r) => `<div title="${esc(r.day)}: ${r[k]}"><span>${r[k] || ""}</span><i style="height:${(r[k] / m) * 85}%"></i><span>${esc(r.day.slice(3))}</span></div>`).join("");
}

// ---------- payments ----------
function payCard(p, actions) {
  return `<div class="item"><div class="h"><b class="ltr" dir="ltr">${esc(p.email)}</b><span class="tag ${p.status === "approved" ? "ok" : p.status === "pending" ? "tr" : "ex"}">${{ pending: "ينتظر", approved: "مقبول", rejected: "مرفوض" }[p.status]}</span></div>
  <div>${esc(p.method)} — <b>${esc(p.amount)} ${esc(p.currency)}</b> — ${esc(p.months)} شهر</div>
  <div class="hint">المرجع: <code dir="ltr">${esc(p.tx_ref)}</code> · ${dt(p.created_at)}</div>
  ${actions ? `<div class="acts"><button class="g" data-ok="${p.id}">✓ قبول وتفعيل</button><button class="r" data-no="${p.id}">✕ رفض</button></div>` : ""}</div>`;
}
async function loadPays() {
  const [a, b] = await Promise.all([sb.rpc("admin_payments", { only_pending: true }), sb.rpc("admin_payments", { only_pending: false })]);
  $("pending").innerHTML = (a.data || []).map((p) => payCard(p, true)).join("") || '<p class="hint">لا توجد مدفوعات تنتظر. 👍</p>';
  $("allPays").innerHTML = (b.data || []).filter((p) => p.status !== "pending").map((p) => payCard(p, false)).join("") || '<p class="hint">لا شيء بعد.</p>';
}
document.addEventListener("click", async (e) => {
  const ok = e.target.closest("[data-ok]"), no = e.target.closest("[data-no]");
  if (ok || no) {
    const id = +(ok || no).dataset[ok ? "ok" : "no"];
    (ok || no).disabled = true;
    const { error } = await sb.rpc("admin_review_payment", { pid: id, approve: !!ok });
    if (error) alertBox(error.message);
    loadAll();
  }
  const ad = e.target.closest("[data-add]");
  if (ad) {
    ad.disabled = true;
    const { error } = await sb.rpc("admin_add_days", { uid: ad.dataset.u, days: +ad.dataset.add });
    if (error) alertBox(error.message);
    await loadUsers(); loadStats();
  }
  const su = e.target.closest("[data-sus]");
  if (su) {
    su.disabled = true;
    const { error } = await sb.from("profiles").update({ suspended: su.dataset.sus === "1" }).eq("id", su.dataset.u);
    if (error) alertBox(error.message);
    await loadUsers(); loadStats();
  }
});
function alertBox(m) { const p = document.createElement("p"); p.className = "err wrap"; p.textContent = m; document.body.prepend(p); setTimeout(() => p.remove(), 5000); }

// ---------- users ----------
function state(u) {
  const n = Date.now();
  if (u.suspended) return ["sus", "موقوف", "ex"];
  if (u.sub_ends && new Date(u.sub_ends) > n) return ["sub", "مشترك", "ok"];
  if (new Date(u.trial_ends) > n) return ["trial", "تجربة", "tr"];
  return ["exp", "منتهي", "ex"];
}
async function loadUsers() {
  const { data, error } = await sb.rpc("admin_users");
  if (error) { $("users").textContent = error.message; return; }
  users = data || []; drawUsers();
}
function drawUsers() {
  const q = $("q").value.trim().toLowerCase(), f = $("flt").value;
  const list = users.filter((u) => (!q || (u.email || "").toLowerCase().includes(q)) && (!f || state(u)[0] === f));
  $("uCount").textContent = list.length + " زبون";
  $("users").innerHTML = list.slice(0, 300).map((u) => {
    const [, lbl, cls] = state(u);
    return `<div class="item"><div class="h"><b dir="ltr">${esc(u.email)}</b><span class="tag ${cls}">${lbl}</span></div>
    <div class="hint">التسجيل: ${dt(u.created_at)} · التجربة حتى: ${dt(u.trial_ends)}<br>الاشتراك حتى: <b>${dt(u.sub_ends)}</b> · رصيد مستعمل 30 يوماً: ${esc(u.used_30d)} · دفع إجمالاً: ${esc(u.paid_total)}</div>
    <div class="acts"><button data-add="30" data-u="${u.id}">+30 يوماً</button><button data-add="7" data-u="${u.id}">+7 أيام</button><button data-add="1" data-u="${u.id}">+1 يوم</button><button data-add="-30" data-u="${u.id}">−30 يوماً</button>
    ${u.suspended ? `<button class="g" data-sus="0" data-u="${u.id}">إلغاء الإيقاف</button>` : `<button class="r" data-sus="1" data-u="${u.id}">إيقاف</button>`}</div></div>`;
  }).join("") || '<p class="hint">لا يوجد زبائن.</p>';
}
$("q").oninput = drawUsers; $("flt").onchange = drawUsers;

// ---------- settings ----------
async function loadSettings() {
  const { data } = await sb.from("settings").select("key,value");
  const S = Object.fromEntries((data || []).map((r) => [r.key, r.value || ""]));
  $("fSet").innerHTML = SETTINGS.map(([k, l]) => `<label for="s_${k}">${l}</label><input id="s_${k}" data-k="${k}" value="${esc(S[k])}" dir="auto">`).join("") +
    '<button class="main">حفظ الإعدادات</button><p class="okt" id="setOk"></p>';
}
$("fSet").onsubmit = async (e) => {
  e.preventDefault();
  const rows = [...document.querySelectorAll("[data-k]")].map((i) => ({ key: i.dataset.k, value: i.value.trim() }));
  const { error } = await sb.from("settings").upsert(rows);
  $("setOk").textContent = error ? error.message : "تم الحفظ ✓";
};

setInterval(() => { if (!$("panel").classList.contains("hidden")) { loadStats(); loadPays(); } }, 60000);
boot();
})();
