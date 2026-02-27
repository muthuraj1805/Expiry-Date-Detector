import * as Notifications from 'expo-notifications';

// Configure notification behavior
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
  }),
});

/**
 * Request notification permissions from the user
 * @returns Promise<boolean> true if permissions granted, false otherwise
 */
export const requestNotificationPermissions = async () => {
  try {
    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;

    if (existingStatus !== 'granted') {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }

    if (finalStatus !== 'granted') {
      console.warn('Notification permissions not granted');
      return false;
    }

    return true;
  } catch (error) {
    console.error('Error requesting notification permissions:', error);
    return false;
  }
};

/**
 * Calculate days remaining until expiry date
 * @param expiryDate - ISO string format date
 * @returns number of days remaining
 */
const getDaysRemaining = (expiryDate) => {
  const expiry = new Date(expiryDate);
  const today = new Date();
  
  today.setHours(0, 0, 0, 0);
  expiry.setHours(0, 0, 0, 0);

  const timeDifference = expiry.getTime() - today.getTime();
  return Math.floor(timeDifference / (1000 * 60 * 60 * 24));
};

/**
 * Schedule notification for item expiry
 * @param itemName - Name of the item
 * @param expiryDate - Expiry date in ISO string format
 * @returns Promise<string> Notification ID or null if failed
 */
export const scheduleExpiryNotification = async (itemName, expiryDate) => {
  try {
    // Check if permissions are granted
    const permissionGranted = await requestNotificationPermissions();
    if (!permissionGranted) {
      console.warn('Cannot schedule notification: permissions not granted');
      return null;
    }

    const daysRemaining = getDaysRemaining(expiryDate);

    let notificationDate = new Date();
    let triggerSeconds;

    if (daysRemaining <= 2 && daysRemaining > 0) {
      // If expiry date is less than 2 days away, notify in 10 seconds (for testing)
      triggerSeconds = 10;
    } else if (daysRemaining > 2) {
      // Schedule notification 2 days before expiry
      const notificationDay = new Date(expiryDate);
      notificationDay.setDate(notificationDay.getDate() - 2);
      notificationDay.setHours(9, 0, 0, 0); // Schedule for 9 AM

      triggerSeconds = Math.ceil((notificationDay.getTime() - Date.now()) / 1000);

      if (triggerSeconds <= 0) {
        // If 2 days before is in the past, notify in 10 seconds
        triggerSeconds = 10;
      }
    } else {
      // Item already expired
      console.warn(`Item "${itemName}" has already expired`);
      return null;
    }

    // Schedule the notification
    const notificationId = await Notifications.scheduleNotificationAsync({
      content: {
        title: '🍅 Item Expiring Soon',
        body: `${itemName} expires on ${new Date(expiryDate).toDateString()}`,
        data: {
          itemName: itemName,
          expiryDate: expiryDate,
        },
      },
      trigger: {
        seconds: triggerSeconds,
      },
    });

    console.log(`Notification scheduled for "${itemName}": ${notificationId}`);
    return notificationId;
  } catch (error) {
    console.error('Error scheduling notification:', error);
    throw error;
  }
};

/**
 * Cancel a scheduled notification
 * @param notificationId - ID of notification to cancel
 * @returns Promise<void>
 */
export const cancelNotification = async (notificationId) => {
  try {
    if (notificationId) {
      await Notifications.cancelScheduledNotificationAsync(notificationId);
      console.log(`Notification ${notificationId} cancelled`);
    }
  } catch (error) {
    console.error('Error cancelling notification:', error);
    throw error;
  }
};

/**
 * Cancel all scheduled notifications
 * @returns Promise<void>
 */
export const cancelAllNotifications = async () => {
  try {
    await Notifications.cancelAllScheduledNotificationsAsync();
    console.log('All notifications cancelled');
  } catch (error) {
    console.error('Error cancelling all notifications:', error);
    throw error;
  }
};
