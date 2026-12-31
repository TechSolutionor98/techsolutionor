import { getDb } from './mongodb';
import { getAdminSession } from './admin-auth.js';

export async function logActivity(request, action, target = '', details = {}, customUser = null) {
  try {
    let userId = null;
    let userName = 'System';
    
    if (customUser) {
      userId = customUser.userId || null;
      userName = customUser.userName || 'System';
    } else if (request) {
      const session = await getAdminSession(request);
      if (session) {
        userId = session.userId || null;
        userName = session.name || (session.role === 'super_admin' ? 'Super Admin' : 'User');
      }
    }

    const db = await getDb();
    const doc = {
      websiteId: 'default',
      userId,
      userName,
      action,
      target,
      details: details || {},
      createdAt: new Date().toISOString(),
    };

    await db.collection('cms_activity_logs').insertOne(doc);
    return true;
  } catch (err) {
    console.error("Failed to log activity:", err);
    return false;
  }
}
