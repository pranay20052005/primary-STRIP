// Simple cart and wishlist handler shared across pages
// Stores items as [{ name, price, img, quantity }]

(function initCartHandlers() {
  function addToCart(item) {
    try {
      const cart = JSON.parse(localStorage.getItem('cart')) || [];
      
      // Check if item already exists (same name)
      const existingItemIndex = cart.findIndex(cartItem => 
        cartItem.name === item.name
      );
      
      if (existingItemIndex !== -1) {
        // Update quantity of existing item
        cart[existingItemIndex].quantity = (cart[existingItemIndex].quantity || 1) + (item.quantity || 1);
      } else {
        // Add new item with quantity
        cart.push({
          ...item,
          quantity: item.quantity || 1
        });
      }
      
      localStorage.setItem('cart', JSON.stringify(cart));
      updateCartCount();
      alert('Added to cart!');
    } catch (e) {
      console.error('Failed to add to cart', e);
    }
  }

  function updateCartCount() {
    try {
      const cart = JSON.parse(localStorage.getItem('cart')) || [];
      const totalItems = cart.reduce((total, item) => total + (item.quantity || 1), 0);
      const cartCount = document.getElementById('cart-count');
      if (cartCount) {
        cartCount.textContent = totalItems;
        cartCount.style.display = totalItems > 0 ? 'inline' : 'none';
      }
    } catch (e) {
      console.error('Failed to update cart count', e);
    }
  }

  function addToWishlist(item) {
    try {
      const wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
      
      // Check if item already exists
      const existingItemIndex = wishlist.findIndex(wishlistItem => 
        wishlistItem.name === item.name
      );
      
      if (existingItemIndex !== -1) {
        // Remove from wishlist if already exists
        wishlist.splice(existingItemIndex, 1);
        localStorage.setItem('wishlist', JSON.stringify(wishlist));
        alert('Removed from wishlist!');
      } else {
        // Add to wishlist
        wishlist.push({
          ...item,
          quantity: 1
        });
        localStorage.setItem('wishlist', JSON.stringify(wishlist));
        alert('Added to wishlist!');
      }
      
      updateWishlistButtons();
    } catch (e) {
      console.error('Failed to update wishlist', e);
    }
  }

  function updateWishlistButtons() {
    try {
      const wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
      const wishlistButtons = document.querySelectorAll('.wishlist-btn');
      
      wishlistButtons.forEach(btn => {
        const productName = btn.getAttribute('data-product');
        const isInWishlist = wishlist.some(item => item.name === productName);
        
        if (isInWishlist) {
          btn.textContent = '❤️';
          btn.classList.add('in-wishlist');
        } else {
          btn.textContent = '🤍';
          btn.classList.remove('in-wishlist');
        }
      });
    } catch (e) {
      console.error('Failed to update wishlist buttons', e);
    }
  }

  function extractCardData(cardEl) {
    const name = cardEl.querySelector('h3')?.textContent || cardEl.dataset.name || 'Item';
    const priceText = cardEl.querySelector('p')?.textContent || cardEl.dataset.price || '0';
    const img = cardEl.querySelector('img')?.getAttribute('src') || '';
    return { name, price: priceText, img };
  }

  // Scroll animation observer
  function initScrollAnimations() {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate');
        }
      });
    }, observerOptions);

    // Observe all elements with scroll-animate class
    document.querySelectorAll('.scroll-animate').forEach(el => {
      observer.observe(el);
    });
  }

  // Initialize cart count on page load
  document.addEventListener('DOMContentLoaded', function() {
    updateCartCount();
    updateWishlistButtons();
    initScrollAnimations();
  });

  document.addEventListener('click', function (e) {
    const btn = e.target;
    if (btn && btn.classList.contains('btn') && btn.textContent.trim().toLowerCase().includes('add to cart')) {
      const card = btn.closest('.product-card');
      if (!card) return;
      const item = extractCardData(card);
      addToCart(item);
    }
    
    // Wishlist button handler
    if (btn && btn.classList.contains('wishlist-btn')) {
      const card = btn.closest('.product-card');
      if (!card) return;
      const item = extractCardData(card);
      addToWishlist(item);
    }
  });
})();
