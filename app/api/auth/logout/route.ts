import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import User from '@/models/User';
import { clearAuthCookies, getAuthFromCookies, verifyAccessToken } from '@/lib/auth';

export async function POST() {
  try {
    const auth = await getAuthFromCookies();
    
    if (auth) {
      // Clear refresh token from database
      const decoded = verifyAccessToken(auth.accessToken);
      if (decoded) {
        await dbConnect();
        await User.findByIdAndUpdate(decoded.userId, {
          refreshToken: null,
        });
      }
    }

    // Clear cookies
    await clearAuthCookies();

    return NextResponse.json({
      success: true,
      message: 'Logged out successfully',
    });
  } catch (error) {
    console.error('Logout error:', error);
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    );
  }
}
