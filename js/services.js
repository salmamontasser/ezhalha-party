/* =========================================================
   إزهلها بارتي — صفحة استكشف الخدمات
   البيانات هنا أمثلة توضيحية، تقدر تبدلها ببيانات حقيقية
   ========================================================= */
(function () {
  "use strict";

  var CATS = {
    hosts: "مضيفين وقهوجية",
    catering: "كيترينق وبوفيهات",
    decor: "ديكورات احتفالات",
    sweets: "حلويات وشوكليت",
    flowers: "زهور وهدايا",
    dj: "طرب وDJ",
    supplies: "مستلزمات المناسبات",
    kitchens: "مطابخ وذبائح",
    cafes: "كافيهات ولاونجات"
  };

  var SERVICES = [
    { id: "s1", cat: "hosts", name: "قصر الضيافة النجدية", city: "الرياض", rating: 4.9, reviews: 120, price: 1200, img: "sup-coffee.webp", desc: "مجالس قهوة سعودية فاخرة ومباشرين بزي تراثي أنيق." },
    { id: "s2", cat: "hosts", name: "دلة وفنجال", city: "جدة", rating: 4.7, reviews: 64, price: 900, img: "cat-hosts.webp", desc: "قهوجية ومضيفات محترفات لحفلات النساء والرجال." },
    { id: "s3", cat: "catering", name: "لو رويال كيترينق", city: "الرياض", rating: 5.0, reviews: 210, price: 4500, img: "sup-catering.webp", desc: "بوفيهات عشاء راقية ومحطات طبخ حية بأيدي طهاة دوليين." },
    { id: "s4", cat: "catering", name: "سفرة الخير", city: "الدمام", rating: 4.6, reviews: 58, price: 2800, img: "cat-catering.webp", desc: "بوفيه مفتوح بمقبلات شرقية وغربية وأطباق رئيسية متنوعة." },
    { id: "s5", cat: "decor", name: "لمسة فرح للتنسيق", city: "الرياض", rating: 4.9, reviews: 143, price: 7500, img: "occ-wedding.webp", desc: "كوشات ومداخل أعراس وتنسيق قاعات بأفكار مبتكرة." },
    { id: "s6", cat: "decor", name: "ستيج للفعاليات", city: "جدة", rating: 4.8, reviews: 77, price: 9800, img: "occ-corporate.webp", desc: "مسارح وإضاءات هندسية للفعاليات الرسمية والمؤتمرات." },
    { id: "s7", cat: "sweets", name: "شوكولا دي لوكس", city: "الخبر", rating: 4.8, reviews: 96, price: 650, img: "cat-sweets.webp", desc: "شوكولاتة بلجيكية فاخرة وتوزيعات مغلفة باسم المناسبة." },
    { id: "s8", cat: "sweets", name: "كيك الأميرة", city: "مكة المكرمة", rating: 4.7, reviews: 52, price: 480, img: "cat-sweets.webp", desc: "كيك مناسبات مخصص بطبقات وتصاميم حسب ثيم حفلتك." },
    { id: "s9", cat: "flowers", name: "أوركيد ديزاين للزهور", city: "الرياض", rating: 4.8, reviews: 85, price: 1500, img: "sup-flowers.webp", desc: "مسكات عرائس وتنسيق طاولات بزهور هولندية مستوردة." },
    { id: "s10", cat: "flowers", name: "بتلة", city: "المدينة المنورة", rating: 4.6, reviews: 41, price: 700, img: "cat-flowers.webp", desc: "باقات زهور طبيعية وهدايا ضيافة مبتكرة لكل مناسبة." },
    { id: "s11", cat: "dj", name: "نغم لايف للإنتاج", city: "الرياض", rating: 4.9, reviews: 94, price: 3500, img: "sup-dj.webp", desc: "هندسة صوت احترافية وإضاءة ليزر ودي جي متألق." },
    { id: "s12", cat: "dj", name: "فرقة ليالي الطرب", city: "جدة", rating: 4.7, reviews: 60, price: 5200, img: "cat-dj.webp", desc: "فرقة شعبية وطقاقات ودي جي نسائي لحفلات الزواج." },
    { id: "s13", cat: "supplies", name: "تجهيزات المناسبات الكبرى", city: "الدمام", rating: 4.5, reviews: 38, price: 1100, img: "cat-supplies.webp", desc: "تأجير طاولات وكراسي ومفارش وخيام للحفلات الكبيرة." },
    { id: "s14", cat: "supplies", name: "بالون بارتي", city: "الرياض", rating: 4.8, reviews: 70, price: 550, img: "occ-reception.webp", desc: "ركن استقبال مولود وبالونات وتجهيزات حفلات الأطفال." },
    { id: "s15", cat: "kitchens", name: "مطابخ الوليمة", city: "الرياض", rating: 4.8, reviews: 132, price: 2400, img: "cat-kitchens.webp", desc: "ذبائح ومفاطيح ومندي بأعلى معايير الجودة والنظافة." },
    { id: "s16", cat: "kitchens", name: "مضغوط الديرة", city: "الخبر", rating: 4.6, reviews: 49, price: 1900, img: "cat-kitchens.webp", desc: "ولائم لحم وكبسات تقليدية تكفي من 50 إلى 500 ضيف." },
    { id: "s17", cat: "cafes", name: "بن آند بار", city: "جدة", rating: 4.9, reviews: 88, price: 1800, img: "cat-cafes.webp", desc: "بار قهوة مختصة وباريستا محترف داخل موقع مناسبتك." },
    { id: "s18", cat: "cafes", name: "لاونج الضيافة", city: "الرياض", rating: 4.7, reviews: 55, price: 2200, img: "hero-1.webp", desc: "ركن مشروبات باردة وموكتيلات بتنسيق يناسب ثيم الحفلة." }
  ];

  var listing = document.getElementById("listing");
  var empty = document.getElementById("empty");
  var count = document.getElementById("count");
  var form = document.getElementById("search-form");
  var q = document.getElementById("q");
  var city = document.getElementById("city");
  var sort = document.getElementById("sort");
  var chips = document.querySelectorAll(".chip");

  var state = { cat: "", q: "", city: "", sort: "rating" };
  var favs = {};
  try { favs = JSON.parse(localStorage.getItem("ezhalha-favs") || "{}") || {}; } catch (e) { favs = {}; }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function money(n) { return n.toLocaleString("en-US"); }
  function norm(s) { return s.toLowerCase().replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي"); }

  function filtered() {
    var term = norm(state.q.trim());
    var list = SERVICES.filter(function (s) {
      if (state.cat && s.cat !== state.cat) return false;
      if (state.city && s.city !== state.city) return false;
      if (term) {
        var hay = norm(s.name + " " + s.desc + " " + CATS[s.cat]);
        if (hay.indexOf(term) === -1) return false;
      }
      return true;
    });
    list.sort(function (a, b) {
      if (state.sort === "price-asc") return a.price - b.price;
      if (state.sort === "price-desc") return b.price - a.price;
      return b.rating - a.rating || b.reviews - a.reviews;
    });
    return list;
  }

  function card(s, i) {
    var fav = !!favs[s.id];
    return '<article class="svc" style="--i:' + i + '">' +
      '<div class="svc__img"><img src="img/' + esc(s.img) + '" alt="' + esc(s.name) + '" loading="lazy" />' +
      '<span class="svc__tag">' + esc(CATS[s.cat]) + '</span>' +
      '<button type="button" class="svc__fav" data-fav="' + esc(s.id) + '" aria-pressed="' + fav + '" aria-label="أضف ' + esc(s.name) + ' للمفضلة">' + (fav ? "♥" : "♡") + '</button></div>' +
      '<div class="svc__body">' +
      '<div class="svc__top"><h3 class="svc__name">' + esc(s.name) + '</h3><span class="svc__rate"><b>★</b> <span dir="ltr">' + s.rating.toFixed(1) + ' (' + s.reviews + ')</span></span></div>' +
      '<p class="svc__meta"><img src="img/icon-location.svg" alt="" />' + esc(s.city) + '</p>' +
      '<p class="svc__desc">' + esc(s.desc) + '</p>' +
      '<div class="svc__foot"><span class="svc__price">تبدأ من<b>' + money(s.price) + ' ر.س</b></span>' +
      '<a href="#" class="btn btn--brand svc__btn">اطلب الخدمة</a></div>' +
      '</div></article>';
  }

  function render() {
    var list = filtered();
    listing.innerHTML = list.map(card).join("");
    empty.hidden = list.length > 0;
    count.innerHTML = "<b>" + list.length + "</b> خدمة" + (state.cat ? " في «" + esc(CATS[state.cat]) + "»" : " متاحة");
    chips.forEach(function (c) { c.setAttribute("aria-pressed", String(c.dataset.cat === state.cat)); });
  }

  function setCat(cat, fromHash) {
    state.cat = CATS[cat] ? cat : "";
    if (!fromHash) {
      try { history.replaceState(null, "", state.cat ? "#" + state.cat : location.pathname); } catch (e) { /* sandbox */ }
    }
    render();
  }

  chips.forEach(function (c) {
    c.addEventListener("click", function () {
      setCat(c.dataset.cat);
      c.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
    });
  });
  q.addEventListener("input", function () { state.q = q.value; render(); });
  city.addEventListener("change", function () { state.city = city.value; render(); });
  sort.addEventListener("change", function () { state.sort = sort.value; render(); });
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    state.q = q.value; state.city = city.value; render();
    document.getElementById("results").scrollIntoView({ behavior: "smooth" });
  });
  document.getElementById("reset").addEventListener("click", function () {
    q.value = ""; city.value = "";
    state.q = ""; state.city = "";
    setCat("");
  });

  listing.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-fav]");
    if (btn) {
      var id = btn.dataset.fav;
      if (favs[id]) delete favs[id]; else favs[id] = 1;
      try { localStorage.setItem("ezhalha-favs", JSON.stringify(favs)); } catch (err) { /* مش مهم */ }
      btn.setAttribute("aria-pressed", String(!!favs[id]));
      btn.textContent = favs[id] ? "♥" : "♡";
      return;
    }
    if (e.target.closest('a[href="#"]')) e.preventDefault();
  });

  window.addEventListener("hashchange", function () { setCat(location.hash.slice(1), true); });

  // بحث جاي من الصفحة الرئيسية
  try {
    var saved = JSON.parse(sessionStorage.getItem("ezhalha-search") || "null");
    sessionStorage.removeItem("ezhalha-search");
    if (saved) {
      q.value = state.q = saved.q || "";
      if (saved.city) { city.value = state.city = saved.city; }
    }
  } catch (e) { /* مش مهم */ }

  setCat(location.hash.slice(1), true);
})();
