import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import User from '@/models/User';
import { cookies } from 'next/headers';
import jwt from 'jsonwebtoken';
import { updateProfileSchema, changePasswordSchema } from '@/lib/validators';
import { comparePassword, hashPassword } from '@/lib/auth';

// ======================
// GET USER PROFILE
// ======================
export async function GET() {
  try {
    const cookieStore = cookies();
    const token = cookieStore.get('accessToken')?.value;

    if (!token) {
      return NextResponse.json(
        { message: 'Unauthorized' },
        { status: 401 }
      );
    }

    const decoded = jwt.verify(
      token,
      process.env.JWT_ACCESS_SECRET!
    ) as { userId: string };

    await dbConnect();

    const user = await User.findById(decoded.userId);

    if (!user) {
      return NextResponse.json(
        { message: 'User not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        createdAt: user.createdAt,
      },
    });
  } catch (error) {
    console.error('Profile GET error:', error);
    return NextResponse.json(
      { message: 'Unauthorized' },
      { status: 401 }
    );
  }
}

// ======================
// UPDATE PROFILE
// ======================
export async function PUT(request: Request) {
  try {
    const cookieStore = cookies();
    const token = cookieStore.get('accessToken')?.value;

    if (!token) {
      return NextResponse.json(
        { message: 'Unauthorized' },
        { status: 401 }
      );
    }

    const decoded = jwt.verify(
      token,
      process.env.JWT_ACCESS_SECRET!
    ) as { userId: string };

    const body = await request.json();
    await dbConnect();

    // Update Name
    if (body.name) {
      const validation = updateProfileSchema.safeParse(body);
      if (!validation.success) {
        return NextResponse.json(
          { message: validation.error.errors[0].message },
          { status: 400 }
        );
      }

      const user = await User.findByIdAndUpdate(
        decoded.userId,
        { name: validation.data.name },
        { new: true }
      );

      return NextResponse.json({
        success: true,
        user,
      });
    }

    // Change Password
    if (body.currentPassword && body.newPassword) {
      const validation = changePasswordSchema.safeParse(body);
      if (!validation.success) {
        return NextResponse.json(
          { message: validation.error.errors[0].message },
          { status: 400 }
        );
      }

      const user = await User.findById(decoded.userId).select('+password');
      if (!user) {
        return NextResponse.json(
          { message: 'User not found' },
          { status: 404 }
        );
      }

      const isValidPassword = await comparePassword(
        validation.data.currentPassword,
        user.password
      );

      if (!isValidPassword) {
        return NextResponse.json(
          { message: 'Current password is incorrect' },
          { status: 400 }
        );
      }

      const hashedPassword = await hashPassword(validation.data.newPassword);

      await User.findByIdAndUpdate(decoded.userId, {
        password: hashedPassword,
      });

      return NextResponse.json({
        success: true,
        message: 'Password changed successfully',
      });
    }

    return NextResponse.json(
      { message: 'Invalid request' },
      { status: 400 }
    );
  } catch (error) {
    console.error('Profile PUT error:', error);
    return NextResponse.json(
      { message: 'Unauthorized' },
      { status: 401 }
    );
  }
}