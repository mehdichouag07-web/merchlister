/* MerchLister v2 — customer app */
(() => {
const $ = (i) => document.getElementById(i);
const C = window.ML_CONFIG || {};
const sb = window.supabase.createClient(C.url, C.anonKey);

// ======================= i18n =======================
const T = {
en: {
  heroTitle:"Your Merch assistant, from niche to listing", heroSub:"Everything a Merch by Amazon seller needs in one clean app.",
  feat1:"Find under-served niches and fresh trends", feat2:"Upload a design, get a full policy-safe listing", feat3:"Seasons calendar: know when to upload", feat4:"A daily work plan you can tick off",
  signIn:"Sign in", signUp:"Create account", email:"Email", password:"Password", forgot:"Forgot password?",
  trialNote:"New accounts get a free trial. No card needed.", newPw:"Choose a new password", save:"Save",
  tabListing:"Listing", tabNiches:"Niches", tabCalendar:"Calendar", tabPlan:"Plan", tabAccount:"Account",
  subscribeNow:"Subscribe now",
  upload:"Upload your design", tapPick:"Tap to choose your design image", pickSub:"PNG or JPG — we read the text, art and niche for you",
  removeImg:"Remove image", notes:"Extra notes (optional)", dtext:"Text on the design (optional)", audience:"Audience (optional)",
  product:"Product", market:"Marketplace", tone:"Style", generate:"Generate listing (1 credit)",
  safeNote:"We never connect to your Amazon account, so your account stays safe.",
  history:"History", histNote:"Your last 10 listings are kept on this device.", listing:"Listing", writing:"Writing your listing…",
  copyAll:"Copy all", copy:"Copy", copied:"Copied ✓", safety:"Safety check", safetyNote:"This catches common risky words only. Always search trademarks before uploading:",
  noRisk:"No common risky words found.", riskyCommon:"Commonly rejected word or trademark", keywords:"Search keywords", seen:"What we see: ",
  nTitle:"Find profitable niches", ideasNote:"AI ideas for you to check — no sales numbers are invented. Verify each one on Amazon with one tap.",
  modeTopic:"Broad niche", modeOccasion:"Occasion", modeTrend:"🔥 New now",
  topicLabel:"Your broad niche (e.g. cats, nurses, fishing)", occasionLabel:"Occasion (e.g. Mother's Day, Halloween)", trendLabel:"Topic (optional)",
  trendNote:"Searches the web for fresh, rising trends and shows the sources.", find:"Find niches ({c} credits)", searching:"Searching for niches… (up to a minute)",
  resultsTab:"Results", savedTab:"My niches", noResults:"Your niche ideas will appear here.", noSaved:"No saved niches yet. Save the good ones from your results.",
  nAudience:"Audience", nIdeas:"Design ideas", nSearch:"Search phrase", evergreen:"evergreen",
  btnAmazon:"Check on Amazon", btnTrends:"Trends", btnSave:"☆ Save", btnSaved:"★ Saved", btnListing:"Write listing", btnRemove:"Remove", btnDoneNiche:"Mark done", btnUndo:"Undo",
  bsr:"Best BSR you saw", results:"Number of results", rate:"Rate",
  scoreGreen:"🟢 Go", scoreYellow:"🟡 Careful", scoreRed:"🔴 Avoid",
  scoreHint:"Open Amazon, look at the top results and type what you see. This is a guide, not a promise.", sources:"Sources",
  calTitle:"Seasons calendar", calNote:"Dates for Amazon.com (US). Start uploading about 6 weeks before each event so designs are live and indexed in time.",
  startBy:"Start uploading by {d}", statusNow:"🔥 Upload now", statusSoon:"Coming soon", statusLater:"Later", statusPast:"Too late this year", nichesFor:"Niches for this",
  planTitle:"Your work plan", perDay:"Designs per day", planEmpty:"Save a few niches first — your 7-day plan is built from them.", goNiches:"Find niches",
  stepDesign:"🎨 Design", stepListing:"✍️ Listing", stepTm:"🛡️ Trademarks", stepUpload:"⬆️ Upload",
  weekProg:"This week: {d} of {t} tasks", today:"Today",
  myAccount:"My account", signOut:"Sign out", support:"Support", supportTxt:"Questions? Contact: {c}",
  subscribe:"Subscribe", perMonth:"/ month", step1:"1. Send the payment to one of these", step2:"2. Tell us you paid", method:"Method", months:"Months",
  noMethods:"Payment methods will appear here soon. Contact support to subscribe.",
  txRef:"Transaction ID / reference", sendPay:"I have paid — activate my account",
  payOk:"Received. Your account will be activated after we check the payment (usually within a few hours).",
  pending:"Your payment is being checked.", trialLeft:"Free trial: {h} h left · {u}/{l} credits", subUntil:"Subscription active until {d}",
  expired:"Your trial has ended. Subscribe to keep going.", suspended:"Your account is suspended. Contact support.",
  usageSub:"Used {u} of {l} credits in the last 30 days.", usageTrial:"Trial: {u} of {l} free credits used.",
  creditNote:"Listing = 1 credit · Niche search = {n} · New now = {t}",
  tones:{funny:"Funny",cute:"Cute","vintage retro":"Retro",sarcastic:"Sarcastic",inspirational:"Inspirational",minimalist:"Minimalist"},
  e:{empty:"Upload a design or write notes first.",needTopic:"Write a niche or occasion first.",expired:"Your trial has ended. Subscribe to continue.",limit:"You reached your monthly credits.",trial_limit:"Your free trial credits are used. Subscribe to continue.",suspended:"Account suspended.",
     busy:"The AI is busy, try again in a minute.",ai:"The AI answer was incomplete, try again.",image_too_big:"Image too large.",auth:"Please sign in again.",server:"Server error, try again.",config:"The service is being set up. Try again later.",net:"Connection problem, try again.",
     sent:"Check your email for the reset link.",needEmail:"Write your email first.",confirm:"Account created. Check your email to confirm, then sign in."}
},
ar: {
  heroTitle:"مساعدك في Merch، من النيش إلى الليستنج", heroSub:"كل ما يحتاجه بائع Merch by Amazon في تطبيق واحد مرتب.",
  feat1:"اكتشف نيشات قليلة المنافسة وترندات جديدة", feat2:"ارفع التصميم وخذ ليستنج كاملاً آمناً", feat3:"تقويم المواسم: اعرف متى ترفع", feat4:"خطة عمل يومية تتابعها خطوة بخطوة",
  signIn:"دخول", signUp:"حساب جديد", email:"البريد الإلكتروني", password:"كلمة السر", forgot:"نسيت كلمة السر؟",
  trialNote:"الحسابات الجديدة تحصل على تجربة مجانية، بلا بطاقة.", newPw:"اختر كلمة سر جديدة", save:"حفظ",
  tabListing:"الليستنج", tabNiches:"النيشات", tabCalendar:"التقويم", tabPlan:"الخطة", tabAccount:"حسابي",
  subscribeNow:"اشترك الآن",
  upload:"ارفع التصميم", tapPick:"اضغط لاختيار صورة التصميم", pickSub:"PNG أو JPG — نقرأ النص والرسم والنيش بأنفسنا",
  removeImg:"إزالة الصورة", notes:"ملاحظات إضافية (اختياري)", dtext:"النص على التصميم (اختياري)", audience:"الجمهور (اختياري)",
  product:"المنتج", market:"السوق", tone:"الأسلوب", generate:"ولّد الليستنج (1 رصيد)",
  safeNote:"لا نتصل بحسابك في Amazon أبداً، فحسابك في أمان.",
  history:"السجل", histNote:"آخر 10 ليستنجات محفوظة على هذا الجهاز.", listing:"الليستنج", writing:"جاري الكتابة…",
  copyAll:"انسخ الكل", copy:"نسخ", copied:"تم ✓", safety:"فحص الأمان", safetyNote:"الفحص يلتقط الكلمات الشائعة فقط. ابحث دائماً عن العلامات التجارية قبل الرفع:",
  noRisk:"لم نجد كلمات خطرة شائعة.", riskyCommon:"كلمة شائعة الرفض أو علامة تجارية", keywords:"كلمات البحث", seen:"ما نراه: ",
  nTitle:"اكتشف نيشات مربحة", ideasNote:"أفكار بالذكاء الاصطناعي لتتحقق منها — لا نخترع أرقام مبيعات. تحقق من كل نيش على Amazon بضغطة.",
  modeTopic:"نيش عام", modeOccasion:"مناسبة", modeTrend:"🔥 الجديد الآن",
  topicLabel:"نيشك العام (مثلاً: القطط، الممرضات، الصيد)", occasionLabel:"المناسبة (مثلاً: عيد الأم، الهالوين)", trendLabel:"موضوع (اختياري)",
  trendNote:"يبحث في الويب عن ترندات جديدة وصاعدة ويعرض المصادر.", find:"ابحث عن نيشات ({c} رصيد)", searching:"جاري البحث عن نيشات… (حتى دقيقة)",
  resultsTab:"النتائج", savedTab:"نيشاتي", noResults:"ستظهر أفكار النيشات هنا.", noSaved:"لا توجد نيشات محفوظة بعد. احفظ الجيدة من النتائج.",
  nAudience:"الجمهور", nIdeas:"أفكار تصاميم", nSearch:"عبارة البحث", evergreen:"طوال السنة",
  btnAmazon:"تحقق على Amazon", btnTrends:"الترند", btnSave:"☆ احفظ", btnSaved:"★ محفوظ", btnListing:"اكتب الليستنج", btnRemove:"حذف", btnDoneNiche:"انتهيت منه", btnUndo:"تراجع",
  bsr:"أفضل BSR رأيته", results:"عدد النتائج", rate:"قيّم",
  scoreGreen:"🟢 ادخل", scoreYellow:"🟡 بحذر", scoreRed:"🔴 تجنّب",
  scoreHint:"افتح Amazon، انظر لأول النتائج واكتب ما رأيت. هذا دليل وليس وعداً.", sources:"المصادر",
  calTitle:"تقويم المواسم", calNote:"التواريخ لسوق Amazon.com (أمريكا). ابدأ الرفع قبل كل مناسبة بحوالي 6 أسابيع حتى تكون التصاميم ظاهرة في وقتها.",
  startBy:"ابدأ الرفع قبل {d}", statusNow:"🔥 ارفع الآن", statusSoon:"قريباً", statusLater:"لاحقاً", statusPast:"فات وقتها هذا العام", nichesFor:"نيشات لهذه المناسبة",
  planTitle:"خطة عملك", perDay:"تصاميم في اليوم", planEmpty:"احفظ بعض النيشات أولاً — خطة الأيام السبعة تُبنى منها.", goNiches:"اكتشف نيشات",
  stepDesign:"🎨 التصميم", stepListing:"✍️ الليستنج", stepTm:"🛡️ العلامات", stepUpload:"⬆️ الرفع",
  weekProg:"هذا الأسبوع: {d} من {t} مهمة", today:"اليوم",
  myAccount:"حسابي", signOut:"خروج", support:"الدعم", supportTxt:"للاستفسار: {c}",
  subscribe:"الاشتراك", perMonth:"/ شهرياً", step1:"1. أرسل الدفع إلى إحدى هذه الوسائل", step2:"2. أخبرنا أنك دفعت", method:"الوسيلة", months:"الأشهر",
  noMethods:"وسائل الدفع ستظهر هنا قريباً. تواصل مع الدعم للاشتراك.",
  txRef:"رقم العملية / المرجع", sendPay:"دفعت — فعّل حسابي",
  payOk:"وصلنا طلبك. سيتم تفعيل حسابك بعد التحقق من الدفع (عادة خلال ساعات).",
  pending:"دفعتك قيد التحقق.", trialLeft:"تجربة مجانية: بقيت {h} ساعة · {u}/{l} رصيد", subUntil:"الاشتراك فعّال حتى {d}",
  expired:"انتهت التجربة. اشترك لتواصل.", suspended:"حسابك موقوف. تواصل مع الدعم.",
  usageSub:"استعملت {u} من {l} رصيد في آخر 30 يوماً.", usageTrial:"التجربة: استعملت {u} من {l} رصيد مجاني.",
  creditNote:"الليستنج = 1 رصيد · بحث النيشات = {n} · الجديد الآن = {t}",
  tones:{funny:"مضحك",cute:"لطيف","vintage retro":"ريترو",sarcastic:"ساخر",inspirational:"تحفيزي",minimalist:"بسيط"},
  e:{empty:"ارفع تصميماً أو اكتب ملاحظات أولاً.",needTopic:"اكتب نيشاً أو مناسبة أولاً.",expired:"انتهت التجربة. اشترك لتواصل.",limit:"وصلت لحد رصيدك الشهري.",trial_limit:"انتهى رصيد التجربة المجاني. اشترك لتواصل.",suspended:"الحساب موقوف.",
     busy:"الذكاء الاصطناعي مشغول، أعد المحاولة بعد دقيقة.",ai:"الرد غير مكتمل، أعد المحاولة.",image_too_big:"الصورة كبيرة جداً.",auth:"سجّل الدخول من جديد.",server:"خطأ في السيرفر، أعد المحاولة.",config:"الخدمة قيد التجهيز. حاول لاحقاً.",net:"مشكلة في الاتصال، أعد المحاولة.",
     sent:"تفقد بريدك لرابط إعادة التعيين.",needEmail:"اكتب بريدك أولاً.",confirm:"تم إنشاء الحساب. تفقد بريدك للتأكيد ثم سجّل الدخول."}
},
fr: {
  heroTitle:"Votre assistant Merch, de la niche à la fiche", heroSub:"Tout ce dont un vendeur Merch by Amazon a besoin, dans une seule app claire.",
  feat1:"Trouvez des niches peu concurrentielles et des tendances fraîches", feat2:"Importez un design, obtenez une fiche complète et sûre", feat3:"Calendrier des saisons : sachez quand publier", feat4:"Un plan de travail quotidien à cocher",
  signIn:"Connexion", signUp:"Créer un compte", email:"E-mail", password:"Mot de passe", forgot:"Mot de passe oublié ?",
  trialNote:"Les nouveaux comptes ont un essai gratuit, sans carte.", newPw:"Choisissez un nouveau mot de passe", save:"Enregistrer",
  tabListing:"Fiche", tabNiches:"Niches", tabCalendar:"Calendrier", tabPlan:"Plan", tabAccount:"Compte",
  subscribeNow:"S'abonner",
  upload:"Importez votre design", tapPick:"Touchez pour choisir l'image du design", pickSub:"PNG ou JPG — nous lisons le texte, le dessin et la niche",
  removeImg:"Retirer l'image", notes:"Notes (facultatif)", dtext:"Texte du design (facultatif)", audience:"Public (facultatif)",
  product:"Produit", market:"Marketplace", tone:"Style", generate:"Générer la fiche (1 crédit)",
  safeNote:"Nous ne nous connectons jamais à votre compte Amazon : il reste protégé.",
  history:"Historique", histNote:"Vos 10 dernières fiches restent sur cet appareil.", listing:"Fiche", writing:"Rédaction en cours…",
  copyAll:"Tout copier", copy:"Copier", copied:"Copié ✓", safety:"Contrôle de sécurité", safetyNote:"Seuls les mots à risque courants sont détectés. Vérifiez toujours les marques avant l'import :",
  noRisk:"Aucun mot à risque courant trouvé.", riskyCommon:"Mot souvent refusé ou marque", keywords:"Mots-clés", seen:"Ce que nous voyons : ",
  nTitle:"Trouvez des niches rentables", ideasNote:"Des idées IA à vérifier — aucun chiffre de vente n'est inventé. Vérifiez chaque niche sur Amazon en un geste.",
  modeTopic:"Niche large", modeOccasion:"Occasion", modeTrend:"🔥 Nouveau",
  topicLabel:"Votre niche large (ex. chats, infirmières, pêche)", occasionLabel:"Occasion (ex. Fête des mères, Halloween)", trendLabel:"Sujet (facultatif)",
  trendNote:"Cherche sur le web les tendances fraîches et montantes, avec les sources.", find:"Trouver des niches ({c} crédits)", searching:"Recherche de niches… (jusqu'à une minute)",
  resultsTab:"Résultats", savedTab:"Mes niches", noResults:"Vos idées de niches apparaîtront ici.", noSaved:"Aucune niche enregistrée. Enregistrez les bonnes depuis vos résultats.",
  nAudience:"Public", nIdeas:"Idées de designs", nSearch:"Recherche", evergreen:"toute l'année",
  btnAmazon:"Vérifier sur Amazon", btnTrends:"Tendances", btnSave:"☆ Enregistrer", btnSaved:"★ Enregistrée", btnListing:"Écrire la fiche", btnRemove:"Supprimer", btnDoneNiche:"Terminée", btnUndo:"Annuler",
  bsr:"Meilleur BSR vu", results:"Nombre de résultats", rate:"Évaluer",
  scoreGreen:"🟢 Foncez", scoreYellow:"🟡 Prudence", scoreRed:"🔴 Évitez",
  scoreHint:"Ouvrez Amazon, regardez les premiers résultats et notez ce que vous voyez. C'est un guide, pas une promesse.", sources:"Sources",
  calTitle:"Calendrier des saisons", calNote:"Dates pour Amazon.com (US). Publiez environ 6 semaines avant chaque événement pour être visible à temps.",
  startBy:"Publier avant le {d}", statusNow:"🔥 Publiez maintenant", statusSoon:"Bientôt", statusLater:"Plus tard", statusPast:"Trop tard cette année", nichesFor:"Niches pour cet événement",
  planTitle:"Votre plan de travail", perDay:"Designs par jour", planEmpty:"Enregistrez d'abord quelques niches — votre plan de 7 jours est construit à partir d'elles.", goNiches:"Trouver des niches",
  stepDesign:"🎨 Design", stepListing:"✍️ Fiche", stepTm:"🛡️ Marques", stepUpload:"⬆️ Publier",
  weekProg:"Cette semaine : {d} sur {t} tâches", today:"Aujourd'hui",
  myAccount:"Mon compte", signOut:"Déconnexion", support:"Support", supportTxt:"Questions ? Contact : {c}",
  subscribe:"S'abonner", perMonth:"/ mois", step1:"1. Envoyez le paiement à l'un de ces moyens", step2:"2. Indiquez-nous votre paiement", method:"Moyen", months:"Mois",
  noMethods:"Les moyens de paiement apparaîtront ici bientôt. Contactez le support pour vous abonner.",
  txRef:"ID de transaction / référence", sendPay:"J'ai payé — activer mon compte",
  payOk:"Reçu. Votre compte sera activé après vérification (généralement en quelques heures).",
  pending:"Votre paiement est en vérification.", trialLeft:"Essai gratuit : {h} h restantes · {u}/{l} crédits", subUntil:"Abonnement actif jusqu'au {d}",
  expired:"Votre essai est terminé. Abonnez-vous pour continuer.", suspended:"Compte suspendu. Contactez le support.",
  usageSub:"{u} crédits sur {l} utilisés ces 30 derniers jours.", usageTrial:"Essai : {u} crédits gratuits sur {l} utilisés.",
  creditNote:"Fiche = 1 crédit · Recherche de niches = {n} · Nouveau = {t}",
  tones:{funny:"Drôle",cute:"Mignon","vintage retro":"Rétro",sarcastic:"Sarcastique",inspirational:"Motivant",minimalist:"Minimaliste"},
  e:{empty:"Importez un design ou écrivez des notes.",needTopic:"Écrivez d'abord une niche ou une occasion.",expired:"Essai terminé. Abonnez-vous pour continuer.",limit:"Crédits mensuels épuisés.",trial_limit:"Crédits d'essai épuisés. Abonnez-vous pour continuer.",suspended:"Compte suspendu.",
     busy:"L'IA est occupée, réessayez dans une minute.",ai:"Réponse incomplète, réessayez.",image_too_big:"Image trop lourde.",auth:"Reconnectez-vous.",server:"Erreur serveur, réessayez.",config:"Service en cours de configuration. Réessayez plus tard.",net:"Problème de connexion, réessayez.",
     sent:"Consultez vos e-mails pour le lien.",needEmail:"Saisissez d'abord votre e-mail.",confirm:"Compte créé. Confirmez via l'e-mail reçu puis connectez-vous."}
}};
let L = "en";
try { const v = localStorage.getItem("ml-lang"); L = (v && v.replace(/"/g, "")) || (navigator.language || "en").slice(0, 2); } catch {}
if (!T[L]) L = "en";
const t = (k) => T[L][k] ?? T.en[k] ?? k;
const E = (k) => T[L].e[k] || T.en.e[k] || T[L].e.server;
const fmt = (s, o) => s.replace(/\{(\w+)\}/g, (_, k) => o[k] ?? "");
function esc(s) { return String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }
const store = { get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} } };

// ======================= constants =======================
const MKTS = [["us","Amazon.com","www.amazon.com","US"],["uk","Amazon.co.uk","www.amazon.co.uk","GB"],["de","Amazon.de","www.amazon.de","DE"],["fr","Amazon.fr","www.amazon.fr","FR"],["it","Amazon.it","www.amazon.it","IT"],["es","Amazon.es","www.amazon.es","ES"],["jp","Amazon.co.jp","www.amazon.co.jp","JP"]];
const mkt = (k) => MKTS.find((m) => m[0] === k) || MKTS[0];
const FIELDS = [
  { id: "brand", l: "Brand name", max: 50, rows: 1 }, { id: "title", l: "Title", max: 60, rows: 1 },
  { id: "b1", l: "Bullet 1", max: 256, rows: 3 }, { id: "b2", l: "Bullet 2", max: 256, rows: 3 },
  { id: "desc", l: "Description", max: 2000, min: 75, rows: 5 }, { id: "kw", l: "keywords", max: 0, rows: 2 },
];
const RISKY = ["disney","marvel","pixar","star wars","harry potter","pokemon","pokémon","nintendo","minecraft","fortnite","barbie","hello kitty","peanuts","snoopy","looney tunes","nfl","nba","mlb","nhl","super bowl","march madness","olympic","olympics","fifa","world cup","nike","adidas","just do it","coca-cola","starbucks","taylor swift","swiftie","grateful dead","amazon","prime","best seller","bestseller","free shipping","sale","discount","limited edition","guaranteed","official","licensed","#1","100%","eco-friendly","organic","perfect gift"];
const TONES = ["funny","cute","vintage retro","sarcastic","inspirational","minimalist"];
const PAY = [{ key: "pay_usdt_trc20", name: "USDT (TRC20)" }, { key: "pay_binance_id", name: "Binance Pay ID" }, { key: "pay_redotpay", name: "RedotPay" }, { key: "pay_baridimob", name: "BaridiMob / CCP" }];

let settings = {}, status = null, img = null, flagged = [], tab = "listing";
let nMode = "topic", nResults = store.get("ml-nres", []), nSources = store.get("ml-nsrc", []), saved = [];

function show(id) { for (const v of ["vAuth", "vRecover", "vMain"]) $(v).classList.toggle("hidden", v !== id); $("nav").classList.toggle("hidden", id !== "vMain"); window.scrollTo(0, 0); }
function go(name) {
  tab = name;
  document.querySelectorAll(".tab").forEach((s) => s.classList.toggle("hidden", s.id !== "t-" + name));
  document.querySelectorAll("#nav button").forEach((b) => b.classList.toggle("on", b.dataset.tab === name));
  if (name === "plan") drawPlan();
  if (name === "calendar") drawCal();
  if (name === "account") { renderPay(); renderSupport(); }
  window.scrollTo(0, 0);
}
$("nav").onclick = (e) => { const b = e.target.closest("[data-tab]"); if (b) go(b.dataset.tab); };

function applyLang() {
  document.documentElement.lang = L;
  document.documentElement.dir = L === "ar" ? "rtl" : "ltr";
  $("lang").value = L;
  document.querySelectorAll("[data-t]").forEach((e) => (e.textContent = t(e.dataset.t)));
  $("tone").innerHTML = TONES.map((k) => `<option value="${k}">${esc(T[L].tones[k])}</option>`).join("");
  document.querySelectorAll(".mktSel").forEach((s) => { const v = s.value; s.innerHTML = MKTS.map((m) => `<option value="${m[0]}">${m[1]}</option>`).join(""); if (v) s.value = v; });
  setAuthMode(authMode); setMode(nMode);
  renderFields(true); renderStatus(); renderPay(); renderSupport(); drawHist(); drawResults(); drawSaved(); drawCal(); drawPlan();
}
$("lang").onchange = () => { L = $("lang").value; store.set("ml-lang", L); applyLang(); };

// ======================= auth =======================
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
    if (authMode === "up" && !r.data.session) $("authOk").textContent = E("confirm");
  } catch (err) { $("authErr").textContent = err.message || E("net"); }
  $("btnAuth").disabled = false;
};
$("btnForgot").onclick = async () => {
  const email = $("email").value.trim();
  if (!email) { $("authErr").textContent = E("needEmail"); return; }
  const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: location.origin + location.pathname });
  $("authErr").textContent = error ? error.message : ""; $("authOk").textContent = error ? "" : E("sent");
};
$("fRecover").onsubmit = async (e) => {
  e.preventDefault();
  const { error } = await sb.auth.updateUser({ password: $("pw2").value });
  if (error) $("recErr").textContent = error.message; else boot();
};
$("btnOut").onclick = async () => { await sb.auth.signOut(); };
$("bannerBtn").onclick = () => go("account");

let recovering = false;
sb.auth.onAuthStateChange((ev) => {
  if (ev === "PASSWORD_RECOVERY") { recovering = true; show("vRecover"); return; }
  if (ev === "SIGNED_IN" || ev === "SIGNED_OUT" || ev === "INITIAL_SESSION") setTimeout(boot, 0);
});

async function loadSettings() { const { data } = await sb.from("settings").select("key,value"); settings = Object.fromEntries((data || []).map((r) => [r.key, r.value || ""])); }
async function loadStatus() { const { data } = await sb.rpc("my_status"); status = data; }
async function loadSaved() { const { data } = await sb.from("saved_niches").select("*").order("created_at", { ascending: false }); saved = data || []; drawSaved(); drawPlan(); }

let booted = false;
async function boot() {
  const { data: { session } } = await sb.auth.getSession();
  if (!session) { status = null; saved = []; renderStatus(); show("vAuth"); return; }
  if (recovering) return;
  await Promise.all([loadSettings(), loadStatus()]);
  loadSaved();
  renderStatus(); renderPay(); renderSupport(); drawResults();
  show("vMain");
  if (!booted) { booted = true; go(canGenerate() ? tab : "account"); }
}
const isSub = () => status && status.sub_ends && new Date(status.sub_ends) > Date.now();
function canGenerate() {
  if (!status || status.suspended) return false;
  return isSub() || new Date(status.trial_ends) > Date.now();
}
function usageLine() {
  if (!status) return "";
  return isSub() ? fmt(t("usageSub"), { u: status.used_30d ?? 0, l: status.limit ?? "–" }) : fmt(t("usageTrial"), { u: status.trial_used ?? 0, l: status.trial_limit ?? "–" });
}
function renderStatus() {
  const b = $("banner");
  if (!status) { b.classList.add("hidden"); return; }
  const n = Date.now(), sub = isSub(), trial = new Date(status.trial_ends) > n;
  let txt, cls, btn = false;
  if (status.suspended) { txt = t("suspended"); cls = "b-exp"; }
  else if (sub) { txt = fmt(t("subUntil"), { d: new Date(status.sub_ends).toLocaleDateString(L) }); cls = "b-sub"; }
  else if (trial) { txt = fmt(t("trialLeft"), { h: Math.max(1, Math.ceil((new Date(status.trial_ends) - n) / 36e5)), u: status.trial_used ?? 0, l: status.trial_limit ?? "–" }); cls = "b-trial"; btn = true; }
  else { txt = status.pending_payment ? t("pending") : t("expired"); cls = "b-exp"; btn = !status.pending_payment; }
  $("bannerTxt").textContent = txt; b.className = "banner " + cls;
  $("bannerBtn").classList.toggle("hidden", !btn);
  $("accEmail").textContent = status.email || "";
  $("accStatus").textContent = txt;
  $("accUsage").textContent = usageLine();
  $("creditNote").textContent = fmt(t("creditNote"), { n: settings.credits_niches || 2, t: settings.credits_trending || 3 });
  setMode(nMode);
}

// ======================= support + payment =======================
function renderSupport() {
  const wa = (settings.support_whatsapp || "").replace(/[^\d]/g, ""), tg = (settings.support_telegram || "").replace(/^@/, "").replace(/[^\w]/g, "");
  let h = "";
  if (wa) h += `<a class="wa" href="https://wa.me/${wa}" target="_blank" rel="noopener">WhatsApp</a>`;
  if (tg) h += `<a class="tg" href="https://t.me/${tg}" target="_blank" rel="noopener">Telegram</a>`;
  $("supportBtns").innerHTML = h;
  $("supportTxt").textContent = settings.support_contact ? fmt(t("supportTxt"), { c: settings.support_contact }) : "";
  $("supportCard").classList.toggle("hidden", !h && !settings.support_contact);
}
function renderPay() {
  $("priceUsd").textContent = "$" + (settings.price_usd || "5");
  $("priceDzd").textContent = settings.price_dzd ? "BaridiMob / CCP: " + settings.price_dzd + " DZD" : "";
  const ms = PAY.filter((p) => settings[p.key]);
  $("methods").innerHTML = ms.map((p) => `<div class="pm"><div><b>${esc(p.name)}</b><br><code>${esc(settings[p.key])}</code></div><button type="button" class="cp" data-copy="${esc(settings[p.key])}">${esc(t("copy"))}</button></div>`).join("");
  $("pMethod").innerHTML = ms.map((p) => `<option>${esc(p.name)}</option>`).join("");
  $("noMethods").classList.toggle("hidden", !!ms.length);
  $("fPay").classList.toggle("hidden", !ms.length);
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

// ======================= server calls =======================
async function callAI(body) {
  const { data, error } = await sb.functions.invoke("generate", { body: { ...body, ui: L } });
  if (error) {
    let code = "server";
    try { code = (await error.context.json()).error || code; } catch { code = "net"; }
    if (["expired", "suspended", "trial_limit", "limit"].includes(code)) { await loadStatus(); renderStatus(); renderPay(); if (code !== "limit") setTimeout(() => go("account"), 1500); }
    throw new Error(E(code));
  }
  if (status && data) { if (data.trial) status.trial_used = data.used; else status.used_30d = data.used; renderStatus(); }
  return data;
}

// ======================= listing =======================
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
document.addEventListener("input", (e) => { if (e.target.closest("#t-listing")) { count(); scan(); } });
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
async function shrink(f) {
  const bm = await createImageBitmap(f), k = Math.min(1, 1400 / Math.max(bm.width, bm.height));
  const c = document.createElement("canvas"); c.width = Math.round(bm.width * k); c.height = Math.round(bm.height * k);
  const x = c.getContext("2d"); x.fillStyle = "#8c8c8c"; x.fillRect(0, 0, c.width, c.height); x.drawImage(bm, 0, 0, c.width, c.height);
  return c.toDataURL("image/jpeg", 0.88);
}
async function setFile(f) {
  if (!f || !/^image\//.test(f.type)) return;
  try { img = await shrink(f); } catch { $("genErr").textContent = E("image_too_big"); return; }
  $("prev").src = img; $("prev").classList.remove("hidden"); $("dropt").classList.add("hidden"); $("rm").classList.remove("hidden");
}
$("file").onchange = (e) => setFile(e.target.files[0]);
const d = $("drop");
d.ondragover = (e) => { e.preventDefault(); d.classList.add("on"); };
d.ondragleave = () => d.classList.remove("on");
d.ondrop = (e) => { e.preventDefault(); d.classList.remove("on"); setFile(e.dataTransfer.files[0]); };
$("rm").onclick = () => { img = null; $("file").value = ""; $("prev").classList.add("hidden"); $("dropt").classList.remove("hidden"); $("rm").classList.add("hidden"); };

$("gen").onclick = async () => {
  const notes = $("notes").value.trim();
  $("genErr").textContent = "";
  if (!img && !notes) { $("genErr").textContent = E("empty"); return; }
  $("busy").classList.remove("hidden"); $("gen").disabled = true;
  try {
    const data = await callAI({ action: "listing", image: img || "", mediaType: "image/jpeg", notes, text: $("dtext").value, audience: $("aud").value, product: $("prod").value, market: $("mkt").value, tone: $("tone").value });
    const o = data.listing; flagged = Array.isArray(o.risks) ? o.risks : [];
    fill(o); saveHist(o);
  } catch (err) { $("genErr").textContent = err.message; }
  $("busy").classList.add("hidden"); $("gen").disabled = false;
};
function hist() { return store.get("ml-hist", []); }
function saveHist(o) { const h = hist(); h.unshift(o); store.set("ml-hist", h.slice(0, 10)); drawHist(); }
function drawHist() {
  const h = hist();
  $("nohist").classList.toggle("hidden", !!h.length);
  $("hist").innerHTML = h.map((x, i) => `<button type="button" data-h="${i}" class="histb" dir="auto">${esc(x.title || x.brand)}</button>`).join("");
}
$("hist").onclick = (e) => { const b = e.target.closest("[data-h]"); if (!b) return; const o = hist()[+b.dataset.h]; if (o) { flagged = o.risks || []; fill(o); } };
function prefillListing(name, idea, market) {
  $("notes").value = name + (idea ? " — " + idea : "");
  $("dtext").value = idea || "";
  if (market) $("mkt").value = market;
  go("listing"); scan();
}

// ======================= niches =======================
function setMode(m) {
  nMode = m;
  document.querySelectorAll("#nMode button").forEach((b) => b.classList.toggle("on", b.dataset.m === m));
  $("nTopicLbl").textContent = t(m === "topic" ? "topicLabel" : m === "occasion" ? "occasionLabel" : "trendLabel");
  $("nTrendNote").classList.toggle("hidden", m !== "trending");
  $("nFind").textContent = fmt(t("find"), { c: m === "trending" ? settings.credits_trending || 3 : settings.credits_niches || 2 });
}
$("nMode").onclick = (e) => { const b = e.target.closest("[data-m]"); if (b) setMode(b.dataset.m); };
$("nView").onclick = (e) => {
  const b = e.target.closest("[data-v]"); if (!b) return;
  document.querySelectorAll("#nView button").forEach((x) => x.classList.toggle("on", x === b));
  const s = b.dataset.v === "saved";
  $("nSaved").classList.toggle("hidden", !s); $("nResults").classList.toggle("hidden", s); $("nSources").classList.toggle("hidden", s);
};
$("nFind").onclick = async () => {
  const topic = $("nTopic").value.trim();
  $("nErr").textContent = "";
  if (nMode !== "trending" && !topic) { $("nErr").textContent = E("needTopic"); return; }
  $("nBusy").classList.remove("hidden"); $("nFind").disabled = true;
  try {
    const data = await callAI({ action: nMode === "trending" ? "trending" : "niches", mode: nMode, topic, occasion: nMode === "occasion" ? topic : "", market: $("nMkt").value });
    nResults = (data.niches || []).map((n) => ({ ...n, market: $("nMkt").value }));
    nSources = data.sources || [];
    store.set("ml-nres", nResults); store.set("ml-nsrc", nSources);
    drawResults();
    document.querySelector('#nView [data-v="results"]').click();
  } catch (err) { $("nErr").textContent = err.message; }
  $("nBusy").classList.add("hidden"); $("nFind").disabled = false;
};
const PRODUCT_WORDS = /\s*\b(t-?shirts?|tee-?shirts?|shirts?|tees?|hoodies?|sweatshirts?|tank tops?|camisetas?|maglietta|magliette|t-shirts?)\s*$/i;
function links(n) {
  const m = mkt(n.market), q = String(n.search || n.name || "");
  return {
    amazon: `https://${m[2]}/s?k=${encodeURIComponent(q)}`,
    trends: `https://trends.google.com/trends/explore?date=today%2012-m&geo=${m[3]}&q=${encodeURIComponent(q.replace(PRODUCT_WORDS, "") || q)}`,
  };
}
function rate(bsr, res) {
  bsr = parseInt(String(bsr).replace(/[^\d]/g, ""), 10); res = parseInt(String(res).replace(/[^\d]/g, ""), 10);
  if (!bsr) return null;
  const g = +settings.score_bsr_good || 100000, ok = +settings.score_bsr_ok || 500000, lo = +settings.score_results_low || 2000, hi = +settings.score_results_high || 10000;
  const b = bsr <= g ? 2 : bsr <= ok ? 1 : 0;
  const c = !res ? 1 : res <= lo ? 2 : res <= hi ? 1 : 0;
  if (b === 0) return "red";
  const s = b + c;
  return s >= 4 ? "green" : s >= 2 ? "yellow" : "red";
}
const SC = { green: ["g", "scoreGreen"], yellow: ["y", "scoreYellow"], red: ["r", "scoreRed"] };
function card(n, key, sv) {
  const l = links(n), sc = sv ? sv.score : n.score;
  const season = String(n.season || "");
  const seasonTxt = /^evergreen$/i.test(season) ? t("evergreen") : season;
  return `<article class="nc ${sc || ""}" ${sv && sv.done ? 'style="opacity:.55"' : ""}>
  <h3 dir="auto">${esc(n.name)}</h3>
  <div class="meta">${seasonTxt ? `<span class="chip2">${esc(seasonTxt)}</span>` : ""}<span class="chip2">${esc(mkt(n.market)[1])}</span>${sc ? `<span class="chip2 ${SC[sc][0]}">${esc(t(SC[sc][1]))}</span>` : ""}</div>
  <p dir="auto">${esc(n.why)}</p>
  ${n.audience ? `<p dir="auto"><b>${esc(t("nAudience"))}:</b> ${esc(n.audience)}</p>` : ""}
  <ul class="ideas">${(n.ideas || []).slice(0, 3).map((x, i) => `<li dir="auto">${esc(x)}</li>`).join("")}</ul>
  <p class="hint">${esc(t("nSearch"))}: <code dir="ltr">${esc(n.search)}</code></p>
  <div class="btns">
    <a class="pri" href="${esc(l.amazon)}" target="_blank" rel="noopener">${esc(t("btnAmazon"))}</a>
    <a href="${esc(l.trends)}" target="_blank" rel="noopener">${esc(t("btnTrends"))}</a>
    <button type="button" data-write="${key}">${esc(t("btnListing"))}</button>
    ${sv ? `<button type="button" data-done="${sv.id}">${esc(t(sv.done ? "btnUndo" : "btnDoneNiche"))}</button><button type="button" data-del="${sv.id}">${esc(t("btnRemove"))}</button>`
         : `<button type="button" data-save="${key}">${esc(t(isSaved(n) ? "btnSaved" : "btnSave"))}</button>`}
  </div>
  <div class="score">
    <div><label>${esc(t("bsr"))}</label><input inputmode="numeric" id="bsr_${key}" value="${esc(sv?.best_bsr ?? n.best_bsr ?? "")}" placeholder="85000"></div>
    <div><label>${esc(t("results"))}</label><input inputmode="numeric" id="res_${key}" value="${esc(sv?.results ?? n.results ?? "")}" placeholder="1500"></div>
    <button type="button" data-rate="${key}">${esc(t("rate"))}</button>
  </div>
  <p class="hint">${esc(t("scoreHint"))}</p>
</article>`;
}
const isSaved = (n) => saved.some((s) => s.data && s.data.name === n.name && s.data.search === n.search);
function drawResults() {
  $("nResults").innerHTML = nResults.length ? nResults.map((n, i) => card(n, "r" + i)).join("") : `<p class="hint" style="margin-top:14px">${esc(t("noResults"))}</p>`;
  $("nSources").innerHTML = nSources.length ? `<div class="card src" style="margin-top:12px"><h3 style="margin-top:0">${esc(t("sources"))}</h3>${nSources.map((s) => /^https:\/\//.test(s.url) ? `<a href="${esc(s.url)}" target="_blank" rel="noopener" dir="auto">${esc(s.title)}</a>` : "").join("")}</div>` : "";
}
function drawSaved() {
  $("savedN").textContent = saved.length ? `(${saved.length})` : "";
  $("nSaved").innerHTML = saved.length ? saved.map((s) => card({ ...s.data, market: s.market }, "s" + s.id, s)).join("") : `<p class="hint" style="margin-top:14px">${esc(t("noSaved"))}</p>`;
}
function byKey(key) {
  if (key[0] === "r") return { n: nResults[+key.slice(1)] };
  const s = saved.find((x) => "s" + x.id === key);
  return s ? { n: { ...s.data, market: s.market }, s } : {};
}
document.addEventListener("click", async (e) => {
  const w = e.target.closest("[data-write]");
  if (w) { const { n } = byKey(w.dataset.write); if (n) prefillListing(n.name, (n.ideas || [])[0], n.market); return; }
  const sv = e.target.closest("[data-save]");
  if (sv) {
    const { n } = byKey(sv.dataset.save); if (!n || isSaved(n)) return;
    sv.disabled = true;
    const { market, score, best_bsr, results, ...data } = n;
    const { error } = await sb.from("saved_niches").insert({ market, data, score: score || null, best_bsr: best_bsr || null, results: results || null });
    if (error) { sv.disabled = false; return; }
    await loadSaved(); drawResults(); return;
  }
  const dl = e.target.closest("[data-del]");
  if (dl) { dl.disabled = true; await sb.from("saved_niches").delete().eq("id", +dl.dataset.del); await loadSaved(); drawResults(); return; }
  const dn = e.target.closest("[data-done]");
  if (dn) { const s = saved.find((x) => x.id === +dn.dataset.done); if (!s) return; dn.disabled = true; await sb.from("saved_niches").update({ done: !s.done }).eq("id", s.id); await loadSaved(); return; }
  const rt = e.target.closest("[data-rate]");
  if (rt) {
    const key = rt.dataset.rate, bsr = $("bsr_" + key).value, res = $("res_" + key).value;
    const score = rate(bsr, res); if (!score) return;
    const vals = { score, best_bsr: parseInt(bsr.replace(/[^\d]/g, ""), 10) || null, results: parseInt(res.replace(/[^\d]/g, ""), 10) || null };
    const { n, s } = byKey(key);
    if (s) { await sb.from("saved_niches").update(vals).eq("id", s.id); await loadSaved(); }
    else if (n) { Object.assign(n, vals); store.set("ml-nres", nResults); drawResults(); }
  }
});

// ======================= calendar =======================
function nthDow(y, m, dow, n) { const d = new Date(y, m, 1); const add = (dow - d.getDay() + 7) % 7; return new Date(y, m, 1 + add + (n - 1) * 7); }
function lastDow(y, m, dow) { const d = new Date(y, m + 1, 0); return new Date(y, m, d.getDate() - ((d.getDay() - dow + 7) % 7)); }
function easter(y) { const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451), mo = Math.floor((h + l - 7 * m + 114) / 31), da = ((h + l - 7 * m + 114) % 31) + 1; return new Date(y, mo - 1, da); }
const EVENTS = [
  ["🎆", "New Year", (y) => new Date(y, 0, 1)], ["❤️", "Valentine's Day", (y) => new Date(y, 1, 14)], ["🥧", "Pi Day", (y) => new Date(y, 2, 14)],
  ["☘️", "St. Patrick's Day", (y) => new Date(y, 2, 17)], ["🧩", "Autism Awareness Month", (y) => new Date(y, 3, 1)], ["🐣", "Easter", easter],
  ["🌍", "Earth Day", (y) => new Date(y, 3, 22)], ["🍎", "Teacher Appreciation Week", (y) => nthDow(y, 4, 1, 1)], ["🩺", "Nurses Week", (y) => new Date(y, 4, 6)],
  ["💐", "Mother's Day", (y) => nthDow(y, 4, 0, 2)], ["🎓", "Graduation Season", (y) => new Date(y, 4, 15)], ["👔", "Father's Day", (y) => nthDow(y, 5, 0, 3)],
  ["🎆", "Fourth of July", (y) => new Date(y, 6, 4)], ["🎒", "Back to School", (y) => new Date(y, 7, 10)], ["🎀", "Breast Cancer Awareness Month", (y) => new Date(y, 9, 1)],
  ["🎃", "Halloween", (y) => new Date(y, 9, 31)], ["🎖️", "Veterans Day", (y) => new Date(y, 10, 11)], ["🦃", "Thanksgiving", (y) => nthDow(y, 10, 4, 4)],
  ["🎄", "Christmas", (y) => new Date(y, 11, 25)],
];
const LEAD = 42;
function drawCal() {
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const list = EVENTS.map(([ic, name, fn]) => {
    let dt = fn(today.getFullYear()); if (dt < today) dt = fn(today.getFullYear() + 1);
    const start = new Date(dt); start.setDate(start.getDate() - LEAD);
    const st = today >= start ? "now" : (start - today) / 864e5 <= 30 ? "soon" : "later";
    return { ic, name, dt, start, st };
  }).sort((a, b) => a.dt - b.dt);
  const lab = { now: t("statusNow"), soon: t("statusSoon"), later: t("statusLater") };
  $("cal").innerHTML = list.map((e, i) => `<div class="ev ${e.st}">
    <div class="d">${e.dt.getDate()}<small>${esc(e.dt.toLocaleDateString(L, { month: "short" }))}</small></div>
    <div><h3>${e.ic} ${esc(e.name)}</h3>
      <div class="meta" style="margin:6px 0"><span class="chip2 ${e.st === "now" ? "g" : e.st === "soon" ? "y" : ""}">${esc(lab[e.st])}</span></div>
      <p class="hint" style="margin:0">${esc(fmt(t("startBy"), { d: e.start.toLocaleDateString(L, { day: "numeric", month: "long" }) }))}</p>
      <div class="btns"><button type="button" data-occ="${esc(e.name)}">${esc(t("nichesFor"))}</button></div>
    </div></div>`).join("");
}
$("cal").onclick = (e) => {
  const b = e.target.closest("[data-occ]"); if (!b) return;
  setMode("occasion"); $("nTopic").value = b.dataset.occ; go("niches"); $("nTopic").focus();
};

// ======================= plan =======================
const STEPS = ["stepDesign", "stepListing", "stepTm", "stepUpload"];
function dayKey(d) { return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate(); }
function drawPlan() {
  const active = saved.filter((s) => !s.done);
  if (!active.length) {
    $("plan").innerHTML = `<div class="card" style="margin-top:16px"><p>${esc(t("planEmpty"))}</p><div class="btns"><button type="button" class="pri" data-gotab="niches">${esc(t("goNiches"))}</button></div></div>`;
    $("weekProg").textContent = ""; $("weekBar").style.width = "0"; return;
  }
  const per = +$("perDay").value || 2, prog = store.get("ml-plan", {});
  const start = new Date(); start.setHours(0, 0, 0, 0);
  let done = 0, total = 0, h = "";
  for (let i = 0; i < 7; i++) {
    const dt = new Date(start); dt.setDate(dt.getDate() + i);
    const dk = dayKey(dt);
    h += `<div class="day"><h3><span>${i === 0 ? esc(t("today")) + " · " : ""}${esc(dt.toLocaleDateString(L, { weekday: "long", day: "numeric", month: "short" }))}</span></h3>`;
    for (let j = 0; j < per; j++) {
      const slot = i * per + j, s = active[slot % active.length], round = Math.floor(slot / active.length);
      const idea = (s.data.ideas || [])[round % Math.max(1, (s.data.ideas || []).length)] || "";
      const id = dk + "_" + j, st = prog[id] || [];
      h += `<div class="task"><b dir="auto">${esc(s.data.name)}</b><div class="idea" dir="auto">${esc(idea)}</div><div class="checks">` +
        STEPS.map((k, x) => { total++; const on = st.includes(x); if (on) done++; return `<label class="${on ? "done" : ""}"><input type="checkbox" data-p="${id}" data-x="${x}" ${on ? "checked" : ""}>${esc(t(k))}</label>`; }).join("") +
        `</div><div class="btns"><button type="button" data-write="s${s.id}" data-idea="${esc(idea)}">${esc(t("btnListing"))}</button></div></div>`;
    }
    h += "</div>";
  }
  $("plan").innerHTML = h;
  $("weekProg").textContent = fmt(t("weekProg"), { d: done, t: total });
  $("weekBar").style.width = (total ? Math.round((done / total) * 100) : 0) + "%";
}
$("perDay").onchange = () => { store.set("ml-perday", $("perDay").value); drawPlan(); };
$("plan").addEventListener("change", (e) => {
  const c = e.target.closest("[data-p]"); if (!c) return;
  const prog = store.get("ml-plan", {}), id = c.dataset.p, x = +c.dataset.x;
  const st = new Set(prog[id] || []); c.checked ? st.add(x) : st.delete(x); prog[id] = [...st];
  // keep only the last 30 days of progress
  const keys = Object.keys(prog); if (keys.length > 400) keys.slice(0, keys.length - 400).forEach((k) => delete prog[k]);
  store.set("ml-plan", prog); drawPlan();
});
$("plan").addEventListener("click", (e) => {
  const w = e.target.closest("[data-write][data-idea]");
  if (w) { e.stopPropagation(); const { n } = byKey(w.dataset.write); if (n) prefillListing(n.name, w.dataset.idea, n.market); }
}, true);
document.addEventListener("click", (e) => { const g = e.target.closest("[data-gotab]"); if (g) go(g.dataset.gotab); });

// ======================= start =======================
if (C.appName) { $("brandName").textContent = C.appName; document.title = C.appName; }
const pd = store.get("ml-perday", null); if (pd) $("perDay").value = pd;
applyLang();
if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});
})();
