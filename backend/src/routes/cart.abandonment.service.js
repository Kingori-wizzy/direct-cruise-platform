// src/routes/cart.abandonment.service.js

const whatsappService = require('../services/whatsapp.service');

class CartAbandonmentService {
  constructor() {
    this.trackedCarts = new Map();
    this.checkInterval = null;
  }

  startMonitoring() {
    if (this.checkInterval) return;
    
    this.checkInterval = setInterval(() => {
      this.checkAbandonedCarts();
    }, 60 * 60 * 1000);
    
    console.log('Cart abandonment monitoring started (demo mode: logs only)');
  }

  trackCart(userId, bundleId, items, totalPrice, userPhone, userName) {
    this.trackedCarts.set(bundleId, {
      userId,
      bundleId,
      items,
      totalPrice,
      userPhone,
      userName,
      createdAt: new Date(),
      notified: false
    });
    console.log(`Cart tracked for user ${userId}, bundle ${bundleId}`);
  }

  async checkAbandonedCarts() {
    const now = new Date();
    
    for (const [bundleId, cart] of this.trackedCarts.entries()) {
      const hoursSinceCreation = (now - cart.createdAt) / (1000 * 60 * 60);
      
      if (hoursSinceCreation >= 2 && !cart.notified) {
        console.log(`[ABANDONED CART REMINDER] Bundle: ${bundleId}`);
        console.log(`[ABANDONED CART REMINDER] User: ${cart.userName} (${cart.userPhone})`);
        console.log(`[ABANDONED CART REMINDER] Items: ${cart.items}, Total: $${cart.totalPrice}`);
        
        if (cart.userPhone && whatsappService.isConfigured) {
          await whatsappService.sendAbandonedCartRecovery(
            cart.userPhone,
            cart.userName,
            cart.items,
            cart.totalPrice
          );
        }
        cart.notified = true;
      }
      
      if (hoursSinceCreation >= 48) {
        this.trackedCarts.delete(bundleId);
        console.log(`Cart removed from tracking: ${bundleId}`);
      }
    }
  }

  removeCart(bundleId) {
    this.trackedCarts.delete(bundleId);
    console.log(`Cart removed: ${bundleId}`);
  }
}

module.exports = new CartAbandonmentService();