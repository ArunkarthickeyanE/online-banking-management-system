// Observer Design Pattern for Banking Notifications
const Notification = require('../models/Notification');

class NotificationSubject {
  constructor() {
    this.observers = [];
  }

  subscribe(observer) {
    this.observers.push(observer);
  }

  unsubscribe(observer) {
    this.observers = this.observers.filter((obs) => obs !== observer);
  }

  async notify(eventData) {
    for (const observer of this.observers) {
      await observer.update(eventData);
    }
  }
}

class InAppNotificationObserver {
  async update(eventData) {
    const { customerId, title, message, type } = eventData;
    try {
      if (customerId) {
        await Notification.create({
          customerId,
          title,
          message,
          type: type || 'TRANSACTION',
          isRead: false
        });
        console.log(`🔔 Observer: Notification created for customer ${customerId}: "${title}"`);
      }
    } catch (err) {
      console.error('Observer Notification error:', err.message);
    }
  }
}

const notificationSubject = new NotificationSubject();
notificationSubject.subscribe(new InAppNotificationObserver());

module.exports = notificationSubject;
