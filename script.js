const products = [
  {
    id: 1,
    name: "عباية كلاسيك سوداء بتطريز ذهبي",
    category: "abaya",
    price: 450,
    oldPrice: 550,
    image: "images/product1.jpeg",
    badge: "وصل حديثاً",
    sizes: ["M", "L", "XL"],
    desc: "عباية سوداء أنيقة بتطريز ذهبي فاخر، مناسبة لكل المناسبات"
  },
  {
    id: 2,
    name: "فستان سواريه وردي ناعم",
    category: "dress",
    price: 399,
    oldPrice: 499,
    image: "images/product2.jpeg",
    badge: "الأكثر مبيعاً",
    sizes: ["S", "M", "L"],
    desc: "فستان سواريه وردي بقصة أنيقة، مثالي للخروجات والسهرات"
  },
  {
    id: 3,
    name: "بلوزة صوف كتان بتصميم مودرن",
    category: "top",
    price: 199,
    oldPrice: 250,
    image: "images/product3.jpeg",
    badge: "خصم 20%",
    sizes: ["M", "L", "XL", "XXL"],
    desc: "بلوزة صوف كتان مريحة بألوان هادية وتصميم عصري"
  },
  {
    id: 4,
    name: "طقم توب وبنطلون كاجوال",
    category: "set",
    price: 350,
    oldPrice: 420,
    image: "images/product4.jpeg",
    badge: null,
    sizes: ["M", "L", "XL"],
    desc: "طقم متكامل توب وبنطلون بتصميم كاجوال مريح وأنيق"
  },
  {
    id: 5,
    name: "عباية مودرن رمادي بحزام",
    category: "abaya",
    price: 420,
    oldPrice: null,
    image: "images/product5.jpeg",
    badge: "جديد",
    sizes: ["M", "L", "XL"],
    desc: "عباية مودرن رمادي بحزام أنيق، قصة عصرية محتشمة"
  },
  {
    id: 6,
    name: "فستان كارجو بيج عملي",
    category: "dress",
    price: 280,
    oldPrice: 350,
    image: "images/product6.jpeg",
    badge: "عرض خاص",
    sizes: ["S", "M", "L", "XL"],
    desc: "فستان كارجو بيج عملي بألوان ترابية أنيقة"
  },
  {
    id: 7,
    name: "بلوزة حرير ب.Print مغربي",
    category: "top",
    price: 175,
    oldPrice: 220,
    image: "images/product7.jpeg",
    badge: null,
    sizes: ["M", "L", "XL"],
    desc: "بلوزة حرير بتصميم مغربي أنيق ومريح"
  },
  {
    id: 8,
    name: "فستان صيفي ب.Print زهور",
    category: "dress",
    price: 250,
    oldPrice: 300,
    image: "images/product8.jpeg",
    badge: "وصل حديثاً",
    sizes: ["S", "M", "L"],
    desc: "فستان صيفي خفيف بprint الزهور الملون، مثالي للصيف"
  },
  {
    id: 9,
    name: "عباية سوداء بتصميم فrench",
    category: "abaya",
    price: 480,
    oldPrice: 550,
    image: "images/product9.jpeg",
    badge: "حصري",
    sizes: ["M", "L", "XL"],
    desc: "عباية سوداء بتصميم فرنسي راقي وأنيق"
  },
  {
    id: 10,
    name: "توب كتان أبيض بتفاصيل ذهبية",
    category: "top",
    price: 165,
    oldPrice: null,
    image: "images/product10.jpeg",
    badge: null,
    sizes: ["M", "L", "XL", "XXL"],
    desc: "توب كتان أبيض نظيف بتفاصيل ذهبية راقية"
  },
  {
    id: 11,
    name: "فستان سهرة أسود ملكي",
    category: "dress",
    price: 499,
    oldPrice: 600,
    image: "images/product11.jpeg",
    badge: "الأكثر مبيعاً",
    sizes: ["S", "M", "L"],
    desc: "فستان سهرة أسود بقصة ملكية وتفاصيل لامعة"
  },
  {
    id: 12,
    name: "طقم عباية وحجاب متناسق",
    category: "set",
    price: 500,
    oldPrice: 600,
    image: "images/product12.jpeg",
    badge: "عرض خاص",
    sizes: ["M", "L", "XL"],
    desc: "طقم متكامل عباية مع حجاب متناسق بلون واحد أنيق"
  },
  {
    id: 13,
    name: "بلوزة كتان بني بأكمام واسعة",
    category: "top",
    price: 185,
    oldPrice: 230,
    image: "images/product13.jpeg",
    badge: null,
    sizes: ["M", "L", "XL"],
    desc: "بلوزة كتان بني بأكمام واسعة ومريحة للصيف"
  },
  {
    id: 14,
    name: "تنورة ميدي بطبع مشجر",
    category: "skirt",
    price: 210,
    oldPrice: 270,
    image: "images/product14.jpeg",
    badge: "جديد",
    sizes: ["S", "M", "L", "XL"],
    desc: "تنورة ميدي بطبع مشجر أنيق ومناسب لكل الأوقات"
  },
  {
    id: 15,
    name: "عباية كحلي بتطريز فضي",
    category: "abaya",
    price: 440,
    oldPrice: null,
    image: "images/product15.jpeg",
    badge: null,
    sizes: ["M", "L", "XL"],
    desc: "عباية كحلي داكن بتطريز فضي ناعم وراقي"
  },
  {
    id: 16,
    name: "فستان قصير كاجوال أزرق",
    category: "dress",
    price: 220,
    oldPrice: 280,
    image: "images/product16.jpeg",
    badge: "خصم 20%",
    sizes: ["S", "M", "L"],
    desc: "فستان قصير كاجوال لون أزرق، مريح وأنيق للخروجات اليومية"
  },
  {
    id: 17,
    name: "طقم توب وسكيرت أنيق",
    category: "set",
    price: 320,
    oldPrice: 400,
    image: "images/product17.jpeg",
    badge: null,
    sizes: ["M", "L", "XL"],
    desc: "طقم متكامل توب مع سكيرت بتصميم أنيق وعصري"
  },
  {
    id: 18,
    name: "بلوزة دانتيل أسود شيك",
    category: "top",
    price: 195,
    oldPrice: 250,
    image: "images/product18.jpeg",
    badge: "وصل حديثاً",
    sizes: ["S", "M", "L"],
    desc: "بلوزة دانتيل أسود بتصميم شيك ومناسب للسهرات"
  },
  {
    id: 19,
    name: "عباية بني ترابي بتصميم بسيط",
    category: "abaya",
    price: 380,
    oldPrice: null,
    image: "images/product19.jpeg",
    badge: null,
    sizes: ["M", "L", "XL", "XXL"],
    desc: "عباية بني ترابي بتصميم بسيط وأنيق، سهلة التنسيق"
  },
  {
    id: 20,
    name: "فستان ميدي بني أنيق",
    category: "dress",
    price: 310,
    oldPrice: 380,
    image: "images/product20.jpeg",
    badge: null,
    sizes: ["M", "L", "XL"],
    desc: "فستان ميدي بني أنيق بقصة مريحة وأنيقة"
  },
  {
    id: 21,
    name: "تنورة ميدي سوداء كلاسيك",
    category: "skirt",
    price: 190,
    oldPrice: 240,
    image: "images/product21.jpeg",
    badge: "الأكثر مبيعاً",
    sizes: ["S", "M", "L", "XL"],
    desc: "تنورة ميدي سوداء كلاسيك سهلة التنسيق مع أي لوك"
  },
  {
    id: 22,
    name: "طقم عباية ملون بأكمام واسعة",
    category: "set",
    price: 460,
    oldPrice: 550,
    image: "images/product22.jpeg",
    badge: "عرض خاص",
    sizes: ["M", "L", "XL"],
    desc: "طقم عباية ملون بأكمام واسعة وتصميم عصري مميز"
  },
  {
    id: 23,
    name: "بلوزة قطن مريحة بألوان متعددة",
    category: "top",
    price: 155,
    oldPrice: null,
    image: "images/product23.jpeg",
    badge: null,
    sizes: ["M", "L", "XL", "XXL"],
    desc: "بلوزة قطن مريحة بألوان متعددة، مثالية للاستخدام اليومي"
  },
  {
    id: 24,
    name: "فستان سواريه أحمر جذاب",
    category: "dress",
    price: 470,
    oldPrice: 580,
    image: "images/product24.jpeg",
    badge: "حصري",
    sizes: ["S", "M", "L"],
    desc: "فستان سواريه أحمر بتصميم جذاب ومميز للمناسبات الخاصة"
  }
];

let cart = [];
let wishlist = [];
let currentCategory = 'all';
let selectedPayment = '';

// ===== RENDER PRODUCTS =====
function renderProducts(filter = 'all', search = '') {
  const grid = document.getElementById('productsGrid');
  let filtered = products;

  if (filter !== 'all') {
    filtered = filtered.filter(p => p.category === filter);
  }

  if (search) {
    const s = search.toLowerCase();
    filtered = filtered.filter(p => 
      p.name.includes(s) || p.desc.includes(s) || p.category.includes(s)
    );
  }

  grid.innerHTML = filtered.map(p => `
    <div class="product-card" data-category="${p.category}" data-id="${p.id}">
      ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ''}
      <button class="product-wishlist ${wishlist.includes(p.id) ? 'active' : ''}" onclick="toggleWishlist(${p.id}, this)">
        <i class="fas fa-heart"></i>
      </button>
      <div class="product-image">
        <img src="${p.image}" alt="${p.name}" loading="lazy">
      </div>
      <div class="product-info">
        <span class="product-category">${getCategoryAr(p.category)}</span>
        <h3 class="product-name">${p.name}</h3>
        <div class="product-price">
          <span class="current">${p.price} ج.م</span>
          ${p.oldPrice ? `<span class="old">${p.oldPrice} ج.م</span>` : ''}
        </div>
        <div class="product-sizes">
          ${p.sizes.map((s, i) => `<button class="size-btn ${i === 0 ? 'selected' : ''}" onclick="selectSize(this)">${s}</button>`).join('')}
        </div>
        <button class="add-to-cart" onclick="addToCart(${p.id})">
          <i class="fas fa-shopping-bag"></i> أضيفي للسلة
        </button>
      </div>
    </div>
  `).join('');

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div style="grid-column: 1/-1; text-align:center; padding:60px 20px;">
        <div style="font-size:60px; margin-bottom:15px;">🔍</div>
        <h3 style="color:var(--dark); margin-bottom:8px;">مفيش نتائج</h3>
        <p style="color:var(--text);">جربي كلمة تانية أو تصفحي الأقسام</p>
      </div>
    `;
  }
}

function getCategoryAr(cat) {
  const map = { abaya: 'عبايات', dress: 'فساتين', top: 'بلوزات', set: 'طقم كامل', skirt: 'تنانير' };
  return map[cat] || cat;
}

// ===== CATEGORY FILTER =====
function filterByCategory(cat) {
  currentCategory = cat;
  document.querySelectorAll('.category-card').forEach(c => c.classList.remove('active'));
  event.currentTarget.classList.add('active');
  renderProducts(cat);
}

// ===== SIZE SELECTION =====
function selectSize(btn) {
  btn.parentElement.querySelectorAll('.size-btn').forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');
}

// ======= WISHLIST =======
function toggleWishlist(id, btn) {
  if (wishlist.includes(id)) {
    wishlist = wishlist.filter(w => w !== id);
    btn.classList.remove('active');
    showToast('تم الإزالة من المفضلة');
  } else {
    wishlist.push(id);
    btn.classList.add('active');
    showToast('تمت الإضافة للمفضلة ❤️');
  }
}

function openWishlist() {
  showToast('قائمة المفضلة: ' + wishlist.length + ' منتج');
}

// ======= CART =======
function addToCart(id) {
  var product = products.find(function(p) { return p.id === id; });
  if (!product) return;

  var card = document.querySelector('.product-card[data-id="' + id + '"]');
  var selectedSize = product.sizes[0];
  if (card) {
    var selBtn = card.querySelector('.size-btn.selected');
    if (selBtn) selectedSize = selBtn.textContent;
  }

  var existing = null;
  for (var i = 0; i < cart.length; i++) {
    if (cart[i].id === id && cart[i].size === selectedSize) {
      existing = cart[i];
      break;
    }
  }

  if (existing) {
    existing.qty++;
  } else {
    var item = JSON.parse(JSON.stringify(product));
    item.size = selectedSize;
    item.qty = 1;
    cart.push(item);
  }

  saveCart();
  renderCart();
  showToast('تمت الإضافة للسلة 🛒');

  if (card) {
    var btn = card.querySelector('.add-to-cart');
    if (btn) {
      btn.innerHTML = '<i class="fas fa-check"></i> تمت الإضافة!';
      btn.style.background = '#27ae60';
      setTimeout(function() {
        btn.innerHTML = '<i class="fas fa-shopping-bag"></i> أضيفي للسلة';
        btn.style.background = '';
      }, 1500);
    }
  }
}

function removeFromCart(id, size) {
  cart = cart.filter(function(c) { return !(c.id === id && c.size === size); });
  saveCart();
  renderCart();
  showToast('تمت الإزالة من السلة');
}

function changeQty(id, size, delta) {
  for (var i = 0; i < cart.length; i++) {
    if (cart[i].id === id && cart[i].size === size) {
      cart[i].qty += delta;
      if (cart[i].qty <= 0) {
        removeFromCart(id, size);
        return;
      }
      break;
    }
  }
  saveCart();
  renderCart();
}

function saveCart() {
  try { localStorage.setItem('lamsaaya_cart', JSON.stringify(cart)); } catch(e) {}
}

function loadCart() {
  try {
    var data = localStorage.getItem('lamsaaya_cart');
    if (data) cart = JSON.parse(data);
  } catch(e) { cart = []; }
}

function renderCart() {
  var countEl = document.getElementById('cartCount');
  var itemsEl = document.getElementById('cartItems');
  var footerEl = document.getElementById('cartFooter');

  var totalItems = 0;
  var totalPrice = 0;
  for (var i = 0; i < cart.length; i++) {
    totalItems += cart[i].qty;
    totalPrice += cart[i].price * cart[i].qty;
  }

  countEl.textContent = totalItems;

  if (cart.length === 0) {
    itemsEl.innerHTML =
      '<div class="cart-empty">' +
        '<div class="empty-icon">🛒</div>' +
        '<h3>سلتك فاضية</h3>' +
        '<p>ابدأي التسوق وأضيفي منتجات جميلة</p>' +
      '</div>';
    footerEl.style.display = 'none';
  } else {
    var html = '';
    for (var i = 0; i < cart.length; i++) {
      var c = cart[i];
      html +=
        '<div class="cart-item">' +
          '<div class="cart-item-image">' +
            '<img src="' + c.image + '" alt="' + c.name + '">' +
          '</div>' +
          '<div class="cart-item-info">' +
            '<div class="cart-item-name">' + c.name + '</div>' +
            '<div class="cart-item-size">المقاس: ' + c.size + '</div>' +
            '<div class="cart-item-price">' + (c.price * c.qty) + ' ج.م</div>' +
            '<div class="cart-item-qty">' +
              '<button class="qty-btn" onclick="changeQty(' + c.id + ', \'' + c.size + '\', -1)">-</button>' +
              '<span>' + c.qty + '</span>' +
              '<button class="qty-btn" onclick="changeQty(' + c.id + ', \'' + c.size + '\', 1)">+</button>' +
            '</div>' +
          '</div>' +
          '<button class="cart-item-remove" onclick="removeFromCart(' + c.id + ', \'' + c.size + '\')">' +
            '<i class="fas fa-trash-alt"></i>' +
          '</button>' +
        '</div>';
    }
    itemsEl.innerHTML = html;
    footerEl.style.display = 'block';
  }

  document.getElementById('cartTotal').textContent = totalPrice + ' ج.م';
}

function openCart() {
  document.getElementById('cartSidebar').classList.add('open');
  document.getElementById('cartOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  document.getElementById('cartSidebar').classList.remove('open');
  document.getElementById('cartOverlay').classList.remove('open');
  document.body.style.overflow = '';
}

// ===== ORDER MODAL =====
function openOrderModal() {
  if (cart.length === 0) {
    showToast('السلة فاضية! أضيفي منتجات الأول');
    return;
  }
  closeCart();
  const modal = document.getElementById('orderModal');
  const itemsEl = document.getElementById('orderItems');
  const total = cart.reduce((sum, c) => sum + (c.price * c.qty), 0);
  const shipping = total >= 500 ? 0 : 50;
  const finalTotal = total + shipping;

  itemsEl.innerHTML = cart.map(c => `
    <div class="order-item">
      <span>${c.name} (${c.size}) × ${c.qty}</span>
      <span>${c.price * c.qty} ج.م</span>
    </div>
  `).join('');

  document.getElementById('orderTotal').textContent = total + ' ج.م';
  document.getElementById('orderShipping').textContent = shipping === 0 ? 'مجاني ✓' : shipping + ' ج.م';
  document.getElementById('orderFinalTotal').textContent = finalTotal + ' ج.م';

  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeOrderModal() {
  document.getElementById('orderModal').classList.remove('active');
  document.body.style.overflow = '';
}

// ===== PAYMENT SELECTION =====
function selectPayment(el, method) {
  document.querySelectorAll('.payment-option').forEach(o => o.classList.remove('selected'));
  el.classList.add('selected');
  selectedPayment = method;

  const detailsGroup = document.getElementById('paymentDetailsGroup');
  const detailsInput = document.getElementById('paymentDetails');

  if (method === 'cod') {
    detailsGroup.style.display = 'none';
  } else {
    detailsGroup.style.display = 'block';
    const placeholders = {
      instapay: 'اكتبي رقم المحفظة أو اسم الحساب على انستاباي',
      vodafone: 'اكتبي رقم فودافون كاش',
      fawry: 'هنبعتلك رقم فوري للدفع'
    };
    detailsInput.placeholder = placeholders[method] || '';
  }
}

// ======= SUBMIT ORDER =======
function submitOrder(e) {
  e.preventDefault();

  const name = document.getElementById('customerName').value;
  const phone = document.getElementById('customerPhone').value;
  const phone2 = document.getElementById('customerPhone2').value;
  const address = document.getElementById('customerAddress').value;
  const governorate = document.getElementById('customerGovernorate').value;

  if (!name || !phone || !address || !governorate) {
    showToast('امتلي كل البيانات المطلوبة');
    return;
  }

  if (phone !== phone2) {
    showToast('أرقام الموبايل مش متطابقة!');
    return;
  }

  if (!selectedPayment) {
    showToast('اختاري طريقة الدفع');
    return;
  }

  // Format order for WhatsApp
  const total = cart.reduce((sum, c) => sum + (c.price * c.qty), 0);
  const shipping = total >= 500 ? 0 : 50;
  const finalTotal = total + shipping;

  let orderText = `🛍️ *طلب جديد من لمسة آية*\n\n`;
  orderText += `👤 الاسم: ${name}\n`;
  orderText += `📱 الموبايل: ${phone}\n`;
  orderText += `📍 العنوان: ${address} - ${governorate}\n\n`;
  orderText += `*المنتجات:*\n`;
  cart.forEach(c => {
    orderText += `• ${c.name} (${c.size}) × ${c.qty} = ${c.price * c.qty} ج.م\n`;
  });
  orderText += `\n💰 المجموع: ${total} ج.م`;
  orderText += `\n🚚 الشحن: ${shipping === 0 ? 'مجاني' : shipping + ' ج.م'}`;
  orderText += `\n💵 الإجمالي: ${finalTotal} ج.م`;
  orderText += `\n💳 طريقة الدفع: ${getPaymentAr(selectedPayment)}`;
  if (selectedPayment !== 'cod') {
    orderText += `\n📝 بيانات الدفع: ${document.getElementById('paymentDetails').value}`;
  }

  // Copy to clipboard and show success
  navigator.clipboard.writeText(orderText).then(() => {
    showToast('تم نسخ تفاصيل الطلب! ابعتيها على الواتساب', 'success');
  }).catch(() => {
    showToast('تم تسجيل الطلب بنجاح! هنكلمك تأكيد', 'success');
  });

  // Open WhatsApp if possible
  setTimeout(() => {
    window.open(`https://wa.me/201118736366?text=${encodeURIComponent(orderText)}`, '_blank');
  }, 1000);

  // Clear cart and close modal
  cart = [];
  saveCart();
  renderCart();
  closeOrderModal();
  document.getElementById('orderForm').reset();
  document.querySelectorAll('.payment-option').forEach(o => o.classList.remove('selected'));
  selectedPayment = '';
  document.getElementById('paymentDetailsGroup').style.display = 'none';
}

function getPaymentAr(method) {
  const map = { cod: 'الدفع عند الاستلام', instapay: 'انستاباي', vodafone: 'فودافون كاش', fawry: 'فوري' };
  return map[method] || method;
}

// ===== SEARCH ======
function openSearch() {
  document.getElementById('searchOverlay').classList.add('active');
  setTimeout(() => document.getElementById('searchInput').focus(), 300);
}

function closeSearch(e) {
  if (e.target === document.getElementById('searchOverlay')) {
    document.getElementById('searchOverlay').classList.remove('active');
    document.getElementById('searchInput').value = '';
    renderProducts(currentCategory);
  }
}

function filterProducts() {
  const search = document.getElementById('searchInput').value;
  renderProducts(currentCategory, search);
}

// ======== MOBILE NAV ========
function openMobileNav() {
  document.getElementById('mobileNav').classList.add('open');
  document.getElementById('mobileNavOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeMobileNav() {
  document.getElementById('mobileNav').classList.remove('open');
  document.getElementById('mobileNavOverlay').classList.remove('open');
  document.body.style.overflow = '';
}

// ======= TOAST ===========
function showToast(msg, type = '') {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.className = 'toast ' + type;
  setTimeout(() => toast.classList.add('show'), 10);
  setTimeout(() => toast.classList.remove('show'), 3000);
}

// ====== SCROLL EFFECTS =======
window.addEventListener('scroll', () => {
  const header = document.getElementById('header');
  const scrollTop = document.getElementById('scrollTop');

  if (window.scrollY > 100) {
    header.classList.add('scrolled');
    scrollTop.classList.add('visible');
  } else {
    header.classList.remove('scrolled');
    scrollTop.classList.remove('visible');
  }
});

// ======= CLOSE MODALS ON ESC =======
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeCart();
    closeOrderModal();
    document.getElementById('searchOverlay').classList.remove('active');
    closeMobileNav();
  }
});

// ======= INIT =======
document.addEventListener('DOMContentLoaded', function() {
  loadCart();
  renderProducts();
  renderCart();
});