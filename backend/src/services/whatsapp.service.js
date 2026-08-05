// src/services/whatsapp.service.js

const dotenv = require('dotenv');

dotenv.config();

class WhatsAppService {
  constructor() {
    this.accountSid = process.env.TWILIO_ACCOUNT_SID;
    this.authToken = process.env.TWILIO_AUTH_TOKEN;
    this.fromNumber = process.env.TWILIO_WHATSAPP_FROM;
    this.client = null;
    this.isConfigured = false;
    
    // Only initialize Twilio if credentials are present and valid
    if (this.accountSid && this.accountSid.startsWith('AC') && this.authToken && this.fromNumber) {
      try {
        const twilio = require('twilio');
        this.client = twilio(this.accountSid, this.authToken);
        this.isConfigured = true;
        console.log('WhatsApp service configured successfully');
      } catch (error) {
        console.warn('Failed to initialize Twilio client:', error.message);
        this.isConfigured = false;
      }
    } else {
      if (!this.accountSid) {
        console.warn('WhatsApp service: TWILIO_ACCOUNT_SID not set. Running in demo mode.');
      } else if (this.accountSid && !this.accountSid.startsWith('AC')) {
        console.warn('WhatsApp service: TWILIO_ACCOUNT_SID must start with "AC". Running in demo mode.');
      } else if (!this.authToken) {
        console.warn('WhatsApp service: TWILIO_AUTH_TOKEN not set. Running in demo mode.');
      } else if (!this.fromNumber) {
        console.warn('WhatsApp service: TWILIO_WHATSAPP_FROM not set. Running in demo mode.');
      }
    }
  }

  async sendMessage(to, message) {
    if (!this.isConfigured) {
      console.log('[WHATSAPP DEMO MODE] To:', to);
      console.log('[WHATSAPP DEMO MODE] Message:', message);
      console.log('[WHATSAPP DEMO MODE] ---');
      return { success: true, demo: true };
    }

    try {
      const response = await this.client.messages.create({
        body: message,
        from: `whatsapp:${this.fromNumber}`,
        to: `whatsapp:${to}`
      });
      return { success: true, sid: response.sid };
    } catch (error) {
      console.error('WhatsApp send error:', error);
      return { success: false, error: error.message };
    }
  }

  async sendBookingConfirmation(to, passengerName, bookingId, cruiseName, date) {
    const message = `DIRECT CRUISE BOOKING CONFIRMATION\n\nHello ${passengerName},\n\nYour booking ${bookingId} for ${cruiseName} on ${date} is confirmed.\n\nView your QR code in the Direct Cruise app.\n\nThank you for choosing Direct Cruise.`;
    
    return this.sendMessage(to, message);
  }

  async sendAbandonedCartRecovery(to, passengerName, itemsCount, totalPrice) {
    const message = `DIRECT CRUISE - COMPLETE YOUR BOOKING\n\nHello ${passengerName},\n\nYou left a booking with ${itemsCount} item(s) worth $${totalPrice} USD in your cart.\n\nComplete your booking within 24 hours to secure your preferred cabin.\n\nVisit: https://directcruise.com/bundle\n\nThank you for choosing Direct Cruise.`;
    
    return this.sendMessage(to, message);
  }

  async sendPreArrivalReminder(to, passengerName, date, time, pickupLocation) {
    const message = `DIRECT CRUISE - ARRIVAL REMINDER\n\nHello ${passengerName},\n\nYour driver will meet you on ${date} at ${time} at ${pickupLocation}.\n\nHave your QR code ready to scan.\n\nSafe travels!\n\nDirect Cruise Team`;
    
    return this.sendMessage(to, message);
  }

  async sendInstallmentReminder(to, passengerName, amount, dueDate) {
    const message = `DIRECT CRUISE - PAYMENT REMINDER\n\nHello ${passengerName},\n\nYour installment payment of $${amount} USD is due on ${dueDate}.\n\nPay now to avoid booking cancellation.\n\nThank you for choosing Direct Cruise.`;
    
    return this.sendMessage(to, message);
  }

  async sendQRCode(to, passengerName, qrDataUrl) {
    if (!this.isConfigured) {
      console.log('[WHATSAPP DEMO MODE] QR Code to:', to);
      console.log('[WHATSAPP DEMO MODE] Passenger:', passengerName);
      console.log('[WHATSAPP DEMO MODE] QR Data URL length:', qrDataUrl?.length || 0);
      console.log('[WHATSAPP DEMO MODE] ---');
      return { success: true, demo: true };
    }

    try {
      const response = await this.client.messages.create({
        body: `DIRECT CRUISE - YOUR QR CODE\n\nHello ${passengerName},\n\nShow this QR code to your driver at pickup.`,
        mediaUrl: [qrDataUrl],
        from: `whatsapp:${this.fromNumber}`,
        to: `whatsapp:${to}`
      });
      return { success: true, sid: response.sid };
    } catch (error) {
      console.error('WhatsApp QR send error:', error);
      return { success: false, error: error.message };
    }
  }
}

module.exports = new WhatsAppService();