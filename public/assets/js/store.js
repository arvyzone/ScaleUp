// Store Logic: Cart, Products, Checkout

const Store = {
  state: {
    products: [],
    cart: JSON.parse(localStorage.getItem('scaleup_cart')) || [],
    filter: 'All'
  },

  async init() {
    if (!document.getElementById('storeContainer')) return;
    
    await this.loadProducts();
    this.renderStore();
    this.renderCart();
    this.setupEventListeners();
  },

  async loadProducts() {
    try {
      const response = await fetch('/api/products');
      this.state.products = await response.json();
    } catch (error) {
      console.error('Failed to load products', error);
      // Fallback if API fails
      this.state.products = [];
    }
  },

  setupEventListeners() {
    // Filter Buttons
    document.querySelectorAll('.js-filter-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        document.querySelectorAll('.js-filter-btn').forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        this.state.filter = e.target.dataset.category;
        this.renderStore();
      });
    });

    // Add to Cart
    document.addEventListener('click', (e) => {
      if (e.target.classList.contains('js-add-cart')) {
        const productId = e.target.dataset.id;
        this.addToCart(productId);
      }
    });

    // Remove from Cart
    document.addEventListener('click', (e) => {
      if (e.target.classList.contains('js-remove-cart')) {
        const productId = e.target.dataset.id;
        this.removeFromCart(productId);
      }
    });

    // Checkout Stripe
    const stripeBtn = document.getElementById('checkoutStripe');
    if (stripeBtn) {
      stripeBtn.addEventListener('click', () => this.checkoutStripe());
    }

    // Checkout Razorpay
    const razorpayBtn = document.getElementById('checkoutRazorpay');
    if (razorpayBtn) {
      razorpayBtn.addEventListener('click', () => this.checkoutRazorpay());
    }
  },

  renderStore() {
    const container = document.getElementById('productsGrid');
    if (!container) return;

    const filtered = this.state.filter === 'All' 
      ? this.state.products 
      : this.state.products.filter(p => p.category === this.state.filter);

    container.innerHTML = filtered.map(product => `
      <div class="su-product-card">
        <img src="${product.image}" alt="${product.name}" class="su-product-img">
        <div class="su-product-details">
          <h4>${product.name}</h4>
          <p class="su-product-price">
            ${product.salePrice ? `<span style="text-decoration: line-through; font-size: 0.8em; color: #999;">$${(product.price / 100).toFixed(2)}</span> $${(product.salePrice / 100).toFixed(2)}` : `$${(product.price / 100).toFixed(2)}`}
          </p>
          <button class="btn btn-primary js-add-cart" style="width: 100%" data-id="${product.id}">Add to Cart</button>
        </div>
      </div>
    `).join('');
  },

  addToCart(productId) {
    const existing = this.state.cart.find(item => item.productId === productId);
    if (existing) {
      existing.quantity++;
    } else {
      this.state.cart.push({ productId, quantity: 1 });
    }
    this.saveCart();
    this.renderCart();
  },

  removeFromCart(productId) {
    this.state.cart = this.state.cart.filter(item => item.productId !== productId);
    this.saveCart();
    this.renderCart();
  },

  saveCart() {
    localStorage.setItem('scaleup_cart', JSON.stringify(this.state.cart));
  },

  renderCart() {
    const container = document.getElementById('cartItems');
    const totalEl = document.getElementById('cartTotal');
    const countEl = document.getElementById('cartCount');
    
    if (!container) return;

    if (this.state.cart.length === 0) {
      container.innerHTML = '<p>Your cart is empty.</p>';
      totalEl.textContent = '$0.00';
      if (countEl) countEl.textContent = '0';
      return;
    }

    let total = 0;
    let count = 0;

    container.innerHTML = this.state.cart.map(item => {
      const product = this.state.products.find(p => p.id === item.productId);
      if (!product) return '';
      
      const price = product.salePrice || product.price;
      const itemTotal = price * item.quantity;
      total += itemTotal;
      count += item.quantity;

      return `
        <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem; font-size: 0.9rem;">
          <span>${product.name} x ${item.quantity}</span>
          <span>$${(itemTotal / 100).toFixed(2)} <button class="js-remove-cart" data-id="${item.productId}" style="color: red; border: none; background: none; cursor: pointer;">&times;</button></span>
        </div>
      `;
    }).join('');

    totalEl.textContent = `$${(total / 100).toFixed(2)}`;
    if (countEl) countEl.textContent = count;
  },

  async checkoutStripe() {
    const user = JSON.parse(localStorage.getItem('scaleup_user'));
    if (!user) {
      alert('Please sign in to checkout.');
      document.getElementById('loginModal').classList.add('active');
      return;
    }

    try {
      const response = await fetch('/api/create-stripe-session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: this.state.cart,
          customerEmail: 'customer@example.com' // In real app, get from user profile
        })
      });
      
      const session = await response.json();
      if (session.url) {
        window.location.href = session.url;
      }
    } catch (error) {
      console.error('Checkout failed', error);
      alert('Checkout failed. Please try again.');
    }
  },

  async checkoutRazorpay() {
    const user = JSON.parse(localStorage.getItem('scaleup_user'));
    if (!user) {
      alert('Please sign in to checkout.');
      document.getElementById('loginModal').classList.add('active');
      return;
    }

    try {
      const response = await fetch('/api/create-razorpay-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: this.state.cart,
          customer: { name: user.name, email: 'customer@example.com' }
        })
      });

      const order = await response.json();
      
      const options = {
        key: "rzp_test_placeholder", // Replace with public key
        amount: order.amount,
        currency: order.currency,
        name: "ScaleUp.ai",
        description: "Sports Gear Purchase",
        order_id: order.id,
        handler: function (response) {
          alert(`Payment Successful! Payment ID: ${response.razorpay_payment_id}`);
          // Call backend to verify signature
        },
        prefill: {
          name: user.name,
          email: "customer@example.com",
          contact: "9999999999"
        },
        theme: {
          color: "#0f766e"
        }
      };
      
      const rzp1 = new Razorpay(options);
      rzp1.open();

    } catch (error) {
      console.error('Razorpay Checkout failed', error);
      alert('Checkout failed. Please try again.');
    }
  }
};

document.addEventListener('DOMContentLoaded', () => {
  Store.init();
});
