import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import User from '@/models/User';
import { hashPassword } from '@/lib/auth';
import { registerSchema } from '@/lib/validators';
import { rateLimit, getClientIP } from '@/lib/rateLimit';

export async function POST(request: Request) {
  try {
    // DEBUG: Log environment variables (without exposing secrets)
    console.log("=== REGISTER DEBUG START ===");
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
    const validation = registerSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json(
        { message: validation.error.errors[0].message },
        { status: 400 }
      );
    }

    const { name, email, password } = validation.data;

    // DEBUG: Before MongoDB connection
    console.log("Attempting MongoDB connection...");
    await dbConnect();
    console.log("MongoDB connected successfully!");

    // DEBUG: Before checking existing user
    console.log("Checking if user exists with email:", email.toLowerCase());
    // Check if user exists
    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      console.log("User already exists!");
      return NextResponse.json(
        { message: 'User with this email already exists' },
        { status: 400 }
      );
    }
    console.log("User does not exist, proceeding with registration...");

    // DEBUG: Before password hashing
    console.log("Hashing password with bcrypt...");
    // Hash password
    const hashedPassword = await hashPassword(password);
    console.log("Password hashed successfully!");

    // DEBUG: Before creating user
    console.log("Creating new user...");
    // Create user
    const user = await User.create({
      name,
      email: email.toLowerCase(),
      password: hashedPassword,
    });
    console.log("User created successfully:", user._id);

    console.log("=== REGISTER DEBUG END ===");

    return NextResponse.json(
      { message: 'User registered successfully', userId: user._id },
      { status: 201 }
    );
  } catch (error) {
    console.error('REGISTER ERROR:', error);
    // Return actual error for debugging
    return NextResponse.json(
      { error: String(error), message: 'Internal server error' },
      { status: 500 }
    );
  }
}
