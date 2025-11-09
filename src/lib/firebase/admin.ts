import admin from 'firebase-admin';

if (!admin.apps.length) {
  try {
    admin.initializeApp({
      credential: admin.credential.cert({
        projectId: process.env.FIREBASE_ADMIN_PROJECT_ID || '',
        privateKey: process.env.FIREBASE_ADMIN_PRIVATE_KEY?.replace(/\\n/g, '\n') || '',
        clientEmail: process.env.FIREBASE_ADMIN_CLIENT_EMAIL || '',
      }),
    });
    console.log('Firebase Admin initialized successfully');
  } catch (error) {
    console.error('Firebase Admin initialization error:', error);
  }
}

const messaging = admin.messaging();

export { admin, messaging };

export async function sendPushNotification({
  tokens,
  title,
  body,
  imageUrl,
  data,
}: {
  tokens: string[];
  title: string;
  body: string;
  imageUrl?: string;
  data?: Record<string, string>;
}) {
  const batchSize = 500;
  const results = {
    success: 0,
    failed: 0,
    invalidTokens: [] as string[],
  };

  for (let i = 0; i < tokens.length; i += batchSize) {
    const batch = tokens.slice(i, i + batchSize);

    try {
      const response = await messaging.sendEachForMulticast({
        tokens: batch,
        notification: {
          title,
          body,
          ...(imageUrl && { imageUrl }),
        },
        data: data || {},
        android: {
          priority: 'high',
          notification: {
            sound: 'default',
            channelId: 'daily_quote_channel',
            icon: '/images/notification-icon.png',
          },
        },
        apns: {
          payload: {
            aps: {
              sound: 'default',
              badge: 1,
            },
          },
        },
      });

      results.success += response.successCount;
      results.failed += response.failureCount;

      response.responses.forEach((res, idx) => {
        if (!res.success && (
          res.error?.code === 'messaging/invalid-registration-token' ||
          res.error?.code === 'messaging/registration-token-not-registered'
        )) {
          results.invalidTokens.push(batch[idx]);
        }
      });
    } catch (error) {
      console.error('Batch notification error:', error);
      results.failed += batch.length;
    }
  }

  return results;
}

export async function sendNotificationToTopic({
  topic,
  title,
  body,
  imageUrl,
  data,
}: {
  topic: string;
  title: string;
  body: string;
  imageUrl?: string;
  data?: Record<string, string>;
}) {
  try {
    const response = await messaging.send({
      topic,
      notification: {
        title,
        body,
        ...(imageUrl && { imageUrl }),
      },
      data: data || {},
      android: {
        priority: 'high',
        notification: {
          sound: 'default',
          channelId: 'daily_quote_channel',
        },
      },
      apns: {
        payload: {
          aps: {
            sound: 'default',
            badge: 1,
          },
        },
      },
    });

    return { success: true, messageId: response };
  } catch (error) {
    console.error('Topic notification error:', error);
    return { success: false, error };
  }
}
