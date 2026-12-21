/* MerchLister — customer app */
(() => {
const $ = (i) => document.getElementById(i);
const C = window.ML_CONFIG || {};
const sb = window.supabase.createClient(C.url, C.anonKey);

// ---------------- i18n ----------------
const T = {
en: {
  account:"Account", heroTitle:"Your Merch listing, written for you", heroSub:"Upload your design. Get brand, title, bullets, description and keywords in any marketplace language, checked for risky words.",
  signIn:"Sign in", signUp:"Create account", email:"Email", password:"Password", forgot:"Forgot password?",
  trialNote:"New accounts get a free trial. No card needed.", newPw:"Choose a new password", save:"Save",
  upload:"Upload your design", tapPick:"Tap to choose your design image", pickSub:"PNG or JPG — we read the text, art and niche for you",
  removeImg:"Remove image", notes:"Extra notes (optional)", dtext:"Text on the design (optional)", audience:"Audience (optional)",
  product:"Product", market:"Marketplace", tone:"Style", generate:"Generate listing",
  safeNote:"We never connect to your Amazon account, so your account stays safe.",
  history:"History", histNote:"Your last 10 listings are kept on this device.", listing:"Listing", writing:"Writing your listing…",
  copyAll:"Copy all", copy:"Copy", copied:"Copied ✓", safety:"Safety check", safetyNote:"This catches common risky words only. Always search trademarks before uploading:",
  noRisk:"No common risky words found.", riskyCommon:"Commonly rejected word or trademark", keywords:"Search keywords", seen:"What we see: ",
  back:"← Back", myAccount:"My account", signOut:"Sign out", subscribe:"Subscribe", perMonth:"/ month",
  step1:"1. Send the payment to one of these", step2:"2. Tell us you paid", method:"Method", months:"Months",
  txRef:"Transaction ID / reference", sendPay:"I have paid — activate my account",
  payOk:"Received. Your account will be activated after we check the payment (usually within a few hours).",
  pending:"Your payment is being checked.", trialLeft:"Free trial: {h} hours left", subUntil:"Subscription active until {d}",
  expired:"Your trial has ended. Subscribe to keep generating.", suspended:"Your account is suspended. Contact support.",
  usage:"Used {u} of {l} listings in the last 30 days.", support:"Questions? Contact: {c}",
  tones:{funny:"Funny",cute:"Cute","vintage retro":"Retro",sarcastic:"Sarcastic",inspirational:"Inspirational",minimalist:"Minimalist"},
  e:{empty:"Upload a design or write notes first.",expired:"Your trial has ended. Subscribe to continue.",limit:"You reached the monthly limit.",suspended:"Account suspended.",
     busy:"The AI is busy, try again in a minute.",ai:"The AI answer was incomplete, try again.",image_too_big:"Image too large.",auth:"Please sign in again.",server:"Server error, try again.",net:"Connection problem, try again.",
     sent:"Check your email for the reset link.",needEmail:"Write your email first.",confirm:"Account created. Check your email to confirm, then sign in."}
},
ar: {
  account:"حسابي", heroTitle:"ليستنج Merch جاهز لتصميمك", heroSub:"ارفع التصميم، وخذ البراند والعنوان والنقاط والوصف والكلمات المفتاحية بلغة أي سوق، مع فحص الكلمات الخطرة.",
  signIn:"دخول", signUp:"حساب جديد", email:"البريد الإلكتروني", password:"كلمة السر", forgot:"نسيت كلمة السر؟",
  trialNote:"الحسابات الجديدة تحصل على تجربة مجانية، بلا بطاقة.", newPw:"اختر كلمة سر جديدة", save:"حفظ",
  upload:"ارفع التصميم", tapPick:"اضغط لاختيار صورة التصميم", pickSub:"PNG أو JPG — نقرأ النص والرسم والنيش بأنفسنا",
  removeImg:"إزالة الصورة", notes:"ملاحظات إضافية (اختياري)", dtext:"النص على التصميم (اختياري)", audience:"الجمهور (اختياري)",
  product:"المنتج", market:"السوق", tone:"الأسلوب", generate:"ولّد الليستنج",
  safeNote:"لا نتصل بحسابك في Amazon أبداً، فحسابك في أمان.",
  history:"السجل", histNote:"آخر 10 ليستنجات محفوظة على هذا الجهاز.", listing:"الليستنج", writing:"جاري الكتابة…",
  copyAll:"انسخ الكل", copy:"نسخ", copied:"تم ✓", safety:"فحص الأمان", safetyNote:"الفحص يلتقط الكلمات الشائعة فقط. ابحث دائماً عن العلامات التجارية قبل الرفع:",
  noRisk:"لم نجد كلمات خطرة شائعة.", riskyCommon:"كلمة شائعة الرفض أو علامة تجارية", keywords:"كلمات البحث", seen:"ما نراه: ",
  back:"→ رجوع", myAccount:"حسابي", signOut:"خروج", subscribe:"الاشتراك", perMonth:"/ شهرياً",
  step1:"1. أرسل الدفع إلى إحدى هذه الوسائل", step2:"2. أخبرنا أنك دفعت", method:"الوسيلة", months:"الأشهر",
  txRef:"رقم العملية / المرجع", sendPay:"دفعت — فعّل حسابي",
  payOk:"وصلنا طلبك. سيتم تفعيل حسابك بعد التحقق من الدفع (عادة خلال ساعات).",
  pending:"دفعتك قيد التحقق.", trialLeft:"تجربة مجانية: بقيت {h} ساعة", subUntil:"الاشتراك فعّال حتى {d}",
  expired:"انتهت التجربة. اشترك لتواصل التوليد.", suspended:"حسابك موقوف. تواصل مع الدعم.",
  usage:"استعملت {u} من {l} ليستنج في آخر 30 يوماً.", support:"للاستفسار: {c}",
  tones:{funny:"مضحك",cute:"لطيف","vintage retro":"ريترو",sarcastic:"ساخر",inspirational:"تحفيزي",minimalist:"بسيط"},
  e:{empty:"ارفع تصميماً أو اكتب ملاحظات أولاً.",expired:"انتهت التجربة. اشترك لتواصل.",limit:"وصلت للحد الشهري.",suspended:"الحساب موقوف.",
     busy:"الذكاء الاصطناعي مشغول، أعد المحاولة بعد دقيقة.",ai:"الرد غير مكتمل، أعد المحاولة.",image_too_big:"الصورة كبيرة جداً.",auth:"سجّل الدخول من جديد.",server:"خطأ في السيرفر، أعد المحاولة.",net:"مشكلة في الاتصال، أعد المحاولة.",
     sent:"تفقد بريدك لرابط إعادة التعيين.",needEmail:"اكتب بريدك أولاً.",confirm:"تم إنشاء الحساب. تفقد بريدك للتأكيد ثم سجّل الدخول."}
},
fr: {
  account:"Compte", heroTitle:"Votre fiche Merch, rédigée pour vous", heroSub:"Importez votre design. Obtenez marque, titre, puces, description et mots-clés dans la langue de chaque marketplace, avec contrôle des mots à risque.",
  signIn:"Connexion", signUp:"Créer un compte", email:"E-mail", password:"Mot de passe", forgot:"Mot de passe oublié ?",
  trialNote:"Les nouveaux comptes ont un essai gratuit, sans carte.", newPw:"Choisissez un nouveau mot de passe", save:"Enregistrer",
  upload:"Importez votre design", tapPick:"Touchez pour choisir l'image du design", pickSub:"PNG ou JPG — nous lisons le texte, le dessin et la niche",
  removeImg:"Retirer l'image", notes:"Notes (facultatif)", dtext:"Texte du design (facultatif)", audience:"Public (facultatif)",
  product:"Produit", market:"Marketplace", tone:"Style", generate:"Générer la fiche",
  safeNote:"Nous ne nous connectons jamais à votre compte Amazon : il reste protégé.",
  history:"Historique", histNote:"Vos 10 dernières fiches restent sur cet appareil.", listing:"Fiche", writing:"Rédaction en cours…",
  copyAll:"Tout copier", copy:"Copier", copied:"Copié ✓", safety:"Contrôle de sécurité", safetyNote:"Seuls les mots à risque courants sont détectés. Vérifiez toujours les marques avant l'import :",
  noRisk:"Aucun mot à risque courant trouvé.", riskyCommon:"Mot souvent refusé ou marque", keywords:"Mots-clés", seen:"Ce que nous voyons : ",
  back:"← Retour", myAccount:"Mon compte", signOut:"Déconnexion", subscribe:"S'abonner", perMonth:"/ mois",
  step1:"1. Envoyez le paiement à l'un de ces moyens", step2:"2. Indiquez-nous votre paiement", method:"Moyen", months:"Mois",
  txRef:"ID de transaction / référence", sendPay:"J'ai payé — activer mon compte",
  payOk:"Reçu. Votre compte sera activé après vérification (généralement en quelques heures).",
  pending:"Votre paiement est en vérification.", trialLeft:"Essai gratuit : {h} h restantes", subUntil:"Abonnement actif jusqu'au {d}",
  expired:"Votre essai est terminé. Abonnez-vous pour continuer.", suspended:"Compte suspendu. Contactez le support.",
  usage:"{u} fiches sur {l} utilisées ces 30 derniers jours.", support:"Questions ? Contact : {c}",
  tones:{funny:"Drôle",cute:"Mignon","vintage retro":"Rétro",sarcastic:"Sarcastique",inspirational:"Motivant",minimalist:"Minimaliste"},
  e:{empty:"Importez un design ou écrivez des notes.",expired:"Essai terminé. Abonnez-vous pour continuer.",limit:"Limite mensuelle atteinte.",suspended:"Compte suspendu.",
     busy:"L'IA est occupée, réessayez dans une minute.",ai:"Réponse incomplète, réessayez.",image_too_big:"Image trop lourde.",auth:"Reconnectez-vous.",server:"Erreur serveur, réessayez.",net:"Problème de connexion, réessayez.",
     sent:"Consultez vos e-mails pour le lien.",needEmail:"Saisissez d'abord votre e-mail.",confirm:"Compte créé. Confirmez via l'e-mail reçu puis connectez-vous."}
}};
let L = "en";
try { L = localStorage.getItem("ml-lang") || (navigator.language || "en").slice(0, 2); } catch {}
if (!T[L]) L = "en";
const t = (k) => T[L][k] ?? T.en[k] ?? k;
const fmt = (s, o) => s.replace(/\{(\w+)\}/g, (_, k) => o[k] ?? "");

const FIELDS = [
  { id: "brand", l: "Brand name", max: 50, rows: 1 },
  { id: "title", l: "Title", max: 60, rows: 1 },
  { id: "b1", l: "Bullet 1", max: 256, rows: 3 },
  { id: "b2", l: "Bullet 2", max: 256, rows: 3 },
  { id: "desc", l: "Description", max: 2000, min: 75, rows: 5 },
  { id: "kw", l: "keywords", max: 0, rows: 2 },
];
const RISKY = ["disney","marvel","pixar","star wars","harry potter","pokemon","pokémon","nintendo","minecraft","fortnite","barbie","hello kitty","peanuts","snoopy","looney tunes","nfl","nba","mlb","nhl","super bowl","march madness","olympic","olympics","fifa","world cup","nike","adidas","just do it","coca-cola","starbucks","taylor swift","swiftie","grateful dead","amazon","prime","best seller","bestseller","free shipping","sale","discount","limited edition","guaranteed","official","licensed","#1","100%","eco-friendly","organic","perfect gift"];
const TONES = ["funny","cute","vintage retro","sarcastic","inspirational","minimalist"];
const PAY = [
  { key: "pay_usdt_trc20", name: "USDT (TRC20)" },
  { key: "pay_binance_id", name: "Binance Pay ID" },
  { key: "pay_redotpay", name: "RedotPay" },
  { key: "pay_baridimob", name: "BaridiMob / CCP" },
];

let settings = {}, status = null, img = null, flagged = [];

function esc(s) { return String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }
function show(id) { for (const v of ["vAuth", "vRecover", "vApp", "vPay"]) $(v).classList.toggle("hidden", v !== id); window.scrollTo(0, 0); }

function applyLang() {
  document.documentElement.lang = L;
  document.documentElement.dir = L === "ar" ? "rtl" : "ltr";
  $("lang").value = L;
  document.querySelectorAll("[data-t]").forEach((e) => (e.textContent = t(e.dataset.t)));
  $("tone").innerHTML = TONES.map((k) => `<option value="${k}">${esc(T[L].tones[k])}</option>`).join("");
  setAuthMode(authMode);
  renderFields(true);
  renderStatus();
  renderPay();
  drawHist();
}
$("lang").onchange = () => { L = $("lang").value; try { localStorage.setItem("ml-lang", L); } catch {} applyLang(); };

// ---------------- auth ----------------
let authMode = "in";
function setAuthMode(m) {
  authMode = m;
  $("tabIn").classList.toggle("on", m === "in"); $("tabUp").classList.toggle("on", m === "up");
  $("btnAuth").textContent = t(m === "in" ? "signIn" : "signUp");
  $("pw").autocomplete = m === "in" ? "current-password" : "new-password";
}
$("tabIn").onclick = () => setAuthMode("in");
$("tabUp").onclick = () => setAuthMode("up");
$("fAuth").onsubmit = async (e) => {
  e.preventDefault(); $("authErr").textContent = ""; $("authOk").textContent = "";
  const email = $("email").value.trim(), password = $("pw").value;
  $("btnAuth").disabled = true;
  try {
    const r = authMode === "in" ? await sb.auth.signInWithPassword({ email, password }) : await sb.auth.signUp({ email, password });
    if (r.error) throw r.error;
    if (authMode === "up" && !r.data.session) $("authOk").textContent = T[L].e.confirm;
  } catch (err) { $("authErr").textContent = err.message || T[L].e.net; }
  $("btnAuth").disabled = false;
};
$("btnForgot").onclick = async () => {
  const email = $("email").value.trim();
  if (!email) { $("authErr").textContent = T[L].e.needEmail; return; }
  const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: location.origin + location.pathname });
  $("authErr").textContent = error ? error.message : ""; $("authOk").textContent = error ? "" : T[L].e.sent;
};
$("fRecover").onsubmit = async (e) => {
  e.preventDefault();
  const { error } = await sb.auth.updateUser({ password: $("pw2").value });
  if (error) $("recErr").textContent = error.message; else boot();
};
$("btnOut").onclick = async () => { await sb.auth.signOut(); };
$("btnAccount").onclick = () => { renderPay(); show("vPay"); };
$("backApp").onclick = () => show("vApp");

sb.auth.onAuthStateChange((ev, session) => {
  if (ev === "PASSWORD_RECOVERY") { show("vRecover"); return; }
  if (ev === "SIGNED_IN" || ev === "SIGNED_OUT" || ev === "INITIAL_SESSION") setTimeout(boot, 0);
});

async function loadSettings() {
  const { data } = await sb.from("settings").select("key,value");
  settings = Object.fromEntries((data || []).map((r) => [r.key, r.value || ""]));
}
async function loadStatus() {
  const { data } = await sb.rpc("my_status");
  status = data;
}
async function boot() {
  const { data: { session } } = await sb.auth.getSession();
  $("btnAccount").classList.toggle("hidden", !session);
  if (!session) { status = null; renderStatus(); show("vAuth"); return; }
  await Promise.all([loadSettings(), loadStatus()]);
  renderStatus(); renderPay();
  if (!$("vRecover").classList.contains("hidden")) return;
  show(canGenerate() ? "vApp" : "vPay");
}
function canGenerate() {
  if (!status || status.suspended) return false;
  const n = Date.now();
  return (status.sub_ends && new Date(status.sub_ends) > n) || new Date(status.trial_ends) > n;
}
function renderStatus() {
  const b = $("banner");
  if (!status) { b.classList.add("hidden"); return; }
  const n = Date.now(), sub = status.sub_ends && new Date(status.sub_ends) > n, trial = new Date(status.trial_ends) > n;
  let txt, cls;
  if (status.suspended) { txt = t("suspended"); cls = "b-exp"; }
  else if (sub) { txt = fmt(t("subUntil"), { d: new Date(status.sub_ends).toLocaleDateString(L) }); cls = "b-sub"; }
  else if (trial) { txt = fmt(t("trialLeft"), { h: Math.max(1, Math.ceil((new Date(status.trial_ends) - n) / 36e5)) }); cls = "b-trial"; }
  else { txt = status.pending_payment ? t("pending") : t("expired"); cls = "b-exp"; }
  b.textContent = txt; b.className = "banner " + cls;
  const u = fmt(t("usage"), { u: status.used_30d ?? 0, l: status.limit ?? "–" });
  $("usage").textContent = u; $("accUsage").textContent = u;
  $("accEmail").textContent = status.email || "";
  $("accStatus").textContent = txt;
}

// ---------------- payment ----------------
function renderPay() {
  $("priceUsd").textContent = "$" + (settings.price_usd || "5");
  $("priceDzd").textContent = settings.price_dzd ? "BaridiMob / CCP: " + settings.price_dzd + " DZD" : "";
  const ms = PAY.filter((p) => settings[p.key]);
  $("methods").innerHTML = ms.map((p) => `<div class="pm"><div><b>${esc(p.name)}</b><br><code>${esc(settings[p.key])}</code></div><button type="button" class="cp" data-copy="${esc(settings[p.key])}">${esc(t("copy"))}</button></div>`).join("");
  $("pMethod").innerHTML = ms.map((p) => `<option>${esc(p.name)}</option>`).join("");
  $("support").textContent = settings.support_contact ? fmt(t("support"), { c: settings.support_contact }) : "";
}
$("fPay").onsubmit = async (e) => {
  e.preventDefault(); $("payErr").textContent = ""; $("payOk").textContent = "";
  const { data: { user } } = await sb.auth.getUser();
  if (!user) return;
  const months = +$("pMonths").value, method = $("pMethod").value;
  const isDzd = /Baridi/i.test(method) && settings.price_dzd;
  const amount = (parseFloat(isDzd ? settings.price_dzd : settings.price_usd || "5") || 0) * months;
  const { error } = await sb.from("payments").insert({ user_id: user.id, method, months, amount, currency: isDzd ? "DZD" : "USD", tx_ref: $("pRef").value.trim() });
  if (error) { $("payErr").textContent = error.message; return; }
  $("payOk").textContent = t("payOk"); $("pRef").value = "";
  await loadStatus(); renderStatus();
};

// ---------------- listing fields ----------------
function renderFields(keep) {
  const old = keep ? Object.fromEntries(FIELDS.map((f) => [f.id, $(f.id)?.value || ""])) : {};
  $("fields").innerHTML = FIELDS.map((f) => `<div class="f"><div class="fh"><label for="${f.id}">${esc(f.id === "kw" ? t("keywords") : f.l)}</label><span><span class="cnt" id="c_${f.id}"></span> <button class="cp" type="button" data-c="${f.id}">${esc(t("copy"))}</button></span></div><textarea id="${f.id}" rows="${f.rows}" class="ltr" dir="auto"></textarea></div>`).join("");
  for (const f of FIELDS) $(f.id).value = old[f.id] || "";
  count(); scan();
}
function count() {
  for (const f of FIELDS) {
    const n = $(f.id).value.length, c = $("c_" + f.id);
    if (!f.max) { c.textContent = n ? String(n) : ""; c.className = "cnt"; continue; }
    c.textContent = n + " / " + f.max;
    c.className = "cnt" + (n > f.max || (f.min && n && n < f.min) ? " bad" : "");
  }
}
function scan() {
  const txt = [...FIELDS.map((f) => $(f.id).value), $("dtext").value, $("notes").value].join(" \n ").toLowerCase();
  const hit = RISKY.filter((w) => new RegExp("(^|[^a-z0-9])" + w.replace(/[.*+?^${}()|[\]\\#%]/g, "\\$&") + "($|[^a-z0-9])", "i").test(txt));
  const all = [...hit.map((x) => ({ term: x, reason: t("riskyCommon") })), ...flagged.filter((r) => !hit.includes(String(r.term).toLowerCase()))];
  const filled = FIELDS.some((f) => $(f.id).value);
  $("risks").innerHTML = all.length
    ? '<div class="chips">' + all.map((r) => `<span class="chip"><b>${esc(r.term)}</b> — ${esc(r.reason)}</span>`).join("") + "</div>"
    : filled ? `<p class="okt">${esc(t("noRisk"))}</p>` : "";
}
function fill(o) {
  for (const f of FIELDS) $(f.id).value = Array.isArray(o[f.id]) ? o[f.id].join(", ") : o[f.id] || "";
  $("seen").textContent = o.seen ? t("seen") + o.seen : "";
  $("seen").classList.toggle("hidden", !o.seen);
  count(); scan();
}
document.addEventListener("input", (e) => { if (e.target.closest("#vApp")) { count(); scan(); } });
document.addEventListener("click", async (e) => {
  const b = e.target.closest("[data-c],[data-copy]");
  if (!b) return;
  const v = b.dataset.copy ?? $(b.dataset.c).value;
  try { await navigator.clipboard.writeText(v); const o = b.textContent; b.textContent = t("copied"); setTimeout(() => (b.textContent = o), 1200); } catch {}
});
$("all").onclick = async () => {
  const s = FIELDS.map((f) => (f.id === "kw" ? t("keywords") : f.l) + ":\n" + $(f.id).value).join("\n\n");
  try { await navigator.clipboard.writeText(s); $("all").textContent = t("copied"); setTimeout(() => ($("all").textContent = t("copyAll")), 1400); } catch {}
};

// ---------------- image ----------------
async function shrink(f) {
  const bm = await createImageBitmap(f), k = Math.min(1, 1400 / Math.max(bm.width, bm.height));
  const c = document.createElement("canvas"); c.width = Math.round(bm.width * k); c.height = Math.round(bm.height * k);
  const x = c.getContext("2d"); x.fillStyle = "#8c8c8c"; x.fillRect(0, 0, c.width, c.height); x.drawImage(bm, 0, 0, c.width, c.height);
  return c.toDataURL("image/jpeg", 0.88);
}
async function setFile(f) {
  if (!f || !/^image\//.test(f.type)) return;
  try { img = await shrink(f); } catch { $("genErr").textContent = T[L].e.image_too_big; return; }
  $("prev").src = img; $("prev").classList.remove("hidden"); $("dropt").classList.add("hidden"); $("rm").classList.remove("hidden");
}
$("file").onchange = (e) => setFile(e.target.files[0]);
const d = $("drop");
d.ondragover = (e) => { e.preventDefault(); d.classList.add("on"); };
d.ondragleave = () => d.classList.remove("on");
d.ondrop = (e) => { e.preventDefault(); d.classList.remove("on"); setFile(e.dataTransfer.files[0]); };
$("rm").onclick = () => { img = null; $("file").value = ""; $("prev").classList.add("hidden"); $("dropt").classList.remove("hidden"); $("rm").classList.add("hidden"); };

// ---------------- generate ----------------
$("gen").onclick = async () => {
  const notes = $("notes").value.trim();
  $("genErr").textContent = "";
  if (!img && !notes) { $("genErr").textContent = T[L].e.empty; return; }
  $("busy").classList.remove("hidden"); $("gen").disabled = true;
  try {
    const { data, error } = await sb.functions.invoke("generate", {
      body: { image: img || "", mediaType: "image/jpeg", notes, text: $("dtext").value, audience: $("aud").value, product: $("prod").value, market: $("mkt").value, tone: $("tone").value, ui: L },
    });
    if (error) {
      let code = "server";
      try { code = (await error.context.json()).error || code; } catch { code = "net"; }
      if (code === "expired" || code === "suspended") { await loadStatus(); renderStatus(); renderPay(); show("vPay"); }
      throw new Error(T[L].e[code] || T[L].e.server);
    }
    const o = data.listing; flagged = Array.isArray(o.risks) ? o.risks : [];
    fill(o);
    if (status) { status.used_30d = data.used; status.limit = data.limit; renderStatus(); }
    saveHist(o);
  } catch (err) { $("genErr").textContent = err.message; }
  $("busy").classList.add("hidden"); $("gen").disabled = false;
};

// ---------------- history (this device) ----------------
function hist() { try { return JSON.parse(localStorage.getItem("ml-hist") || "[]"); } catch { return []; } }
function saveHist(o) { const h = hist(); h.unshift(o); try { localStorage.setItem("ml-hist", JSON.stringify(h.slice(0, 10))); } catch {} drawHist(); }
function drawHist() {
  const h = hist();
  $("nohist").classList.toggle("hidden", !!h.length);
  $("hist").innerHTML = h.map((x, i) => `<button type="button" data-h="${i}" style="width:100%;text-align:start;border:1px solid var(--line);margin-bottom:6px;font-weight:400;font-size:14px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap" dir="auto">${esc(x.title || x.brand)}</button>`).join("");
}
$("hist").onclick = (e) => { const b = e.target.closest("[data-h]"); if (!b) return; const o = hist()[+b.dataset.h]; if (o) { flagged = o.risks || []; fill(o); } };

// ---------------- start ----------------
if (C.appName) { $("brandName").textContent = C.appName; document.title = C.appName; }
applyLang();
if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});
})();
