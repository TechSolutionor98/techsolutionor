import { NextResponse } from 'next/server';
import { getDb } from '@/lib/mongodb';

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': process.env.NEXT_PUBLIC_ADMIN_ORIGIN || process.env.NEXT_PUBLIC_SITE_URL || 'null',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CORS_HEADERS });
}

export async function GET() {
  try {
    const db = await getDb();
    const settings = await db.collection('settings').findOne({ _id: 'website_settings' });
    
    const defaultSettings = {
      phone: '+971 4-354 0566',
      email: 'info@techsolutionor.com',
      address: 'Tech Solutionor Global Headquarters',
      facebook: '',
      twitter: '',
      instagram: '',
      linkedin: '',
      googleAnalyticsId: '',
      googleAnalyticsHeadCode: '',
      googleAnalyticsBodyCode: '',
      googleTagManagerId: '',
      googleTagManagerHeadCode: '',
      googleTagManagerBodyCode: '',
      facebookPixelId: '',
      facebookPixelHeadCode: '',
      facebookPixelBodyCode: '',
      customHeadScript: '',
      customBodyScript: '',
      thirdPartyApps: []
    };
    
    // Whitelist only public fields — never leak googleApiKey or other
    // admin-only settings. Custom scripts are included because writing
    // settings is admin-only; they are admin-set by definition.
    const PUBLIC_KEYS = [
      'phone','email','address','facebook','twitter','instagram','linkedin',
      'youtube','pinterest','tiktok','telegram','snapchat','whatsapp','reddit','threads',
      'googleAnalyticsId','googleAnalyticsHeadCode','googleAnalyticsBodyCode',
      'googleTagManagerId','googleTagManagerHeadCode','googleTagManagerBodyCode',
      'facebookPixelId','facebookPixelHeadCode','facebookPixelBodyCode',
      'customHeadScript','customBodyScript','thirdPartyApps',
    ];
    const merged = settings ? { ...defaultSettings, ...settings } : defaultSettings;
    const result = Object.fromEntries(PUBLIC_KEYS.map((k) => [k, merged[k] ?? defaultSettings[k] ?? '']));
    return NextResponse.json(result, { headers: CORS_HEADERS });
  } catch (err) {
    console.error('Error fetching public settings:', err);
    return NextResponse.json({ error: 'Failed to fetch settings' }, { status: 500, headers: CORS_HEADERS });
  }
}
