import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import User from '@/models/User';
import { comparePassword, generateAccessToken, generateRefreshToken, setAuthCookies, hashPassword } from '@/lib/auth';
import { loginSchema } from '@/lib/validators';
import { rateLimit, getClientIP } from '@/lib/rateLimit';

export async function POST(request: Request) {
  try {
    // DEBUG: Log environment variables (without exposing secrets)
    console.log("=== LOGIN DEBUG START ===");
    console.log("MONGODB_URI loaded:", process.env.MONGODB_URI ? "YES (" + process.env.MONGODB_URI.substring(0, 20) + "...)" : "NO");
    console.log("JWT_ACCESS_SECRET loaded:", process.env.JWT_ACCESS_SECRET ? "YES" : "NO");
    console.log("JWT_REFRESH_SECRET loaded:", process.env.JWT_REFRESH_SECRET ? "YES" : "NO");
    
    // Rate limiting
    const ip = getClientIP(request);
    const rateLimitResult = rateLimit(ip, 60000, 5);

    if (!rateLimitResult.success) {
      return NextResponse.json(
        { message: 'Too many requests. Please try again later.' },
        { status: 429 }
      );
    }

    const body = await request.json();

    // Validate input
    const validation = loginSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json(
        { message: validation.error.errors[0].message },
        { status: 400 }
      );
    }

    const { email, password } = validation.data;

    // DEBUG: Before MongoDB connection
    console.log("Attempting MongoDB connection...");
    await dbConnect();
    console.log("MongoDB connected successfully!");

    // DEBUG: Before User.findOne
    console.log("Finding user with email:", email.toLowerCase());
    // Find user
    const user = await User.findOne({ email: email.toLowerCase() }).select('+password');
    
    if (!user) {
      console.log("User not found!");
      return NextResponse.json(
        { message: 'Invalid email or password' },
        { status: 401 }
      );
    }
    console.log("User found:", user._id);

    // DEBUG: Before bcrypt.compare
    console.log("Verifying password with bcrypt...");
    // Verify password
    const isValidPassword = await comparePassword(password, user.password);
    
    if (!isValidPassword) {
      console.log("Invalid password!");
      return NextResponse.json(
        { message: 'Invalid email or password' },
        { status: 401 }
      );
    }
    console.log("Password verified successfully!");

    // DEBUG: Before JWT signing
    console.log("Generating JWT tokens...");
    // Generate tokens
    const accessToken = generateAccessToken({
      userId: user._id.toString(),
      email: user.email,
      role: user.role,
    });

    const refreshToken = generateRefreshToken({
      userId: user._id.toString(),
      email: user.email,
      role: user.role,
    });

    console.log("Tokens generated successfully!");

    // Hash and store refresh token
    const hashedRefreshToken = await hashPassword(refreshToken);
    await User.findByIdAndUpdate(user._id, {
      refreshToken: hashedRefreshToken,
    });

    // Set cookies
    await setAuthCookies(accessToken, refreshToken);

    console.log("=== LOGIN DEBUG END ===");

    return NextResponse.json({
      success: true,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.error('LOGIN ERROR:', error);
    // Return actual error for debugging
    return NextResponse.json(
      { error: String(error), message: 'Internal server error' },
      { status: 500 }
    );
  }
}
