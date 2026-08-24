import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Enquiry from '@/models/Enquiry';

export async function POST(request) {
  try {
    // Parse the JSON body
    const body = await request.json();

    // Basic server-side validation
    const { 
      fullName, 
      contactNumber, 
      email, 
      dateOfTravel, 
      numberOfPeople,
      hotelCategory,
      numberOfChildren
    } = body;

    if (!fullName || !contactNumber || !email || !dateOfTravel || !numberOfPeople) {
      return NextResponse.json(
        { success: false, message: 'Missing required fields.' },
        { status: 400 }
      );
    }

    // Validate email format
    const emailRegex = /^\S+@\S+\.\S+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { success: false, message: 'Invalid email format.' },
        { status: 400 }
      );
    }

    // Validate travel date is in the future
    const travelDate = new Date(dateOfTravel);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (travelDate <= today) {
      return NextResponse.json(
        { success: false, message: 'Travel date must be in the future.' },
        { status: 400 }
      );
    }

    // Validate number of people
    if (numberOfPeople < 1) {
      return NextResponse.json(
        { success: false, message: 'Number of people must be at least 1.' },
        { status: 400 }
      );
    }

    // Validate hotel category
    const validCategories = ['Standard', 'Deluxe', 'Luxury'];
    if (hotelCategory && !validCategories.includes(hotelCategory)) {
      return NextResponse.json(
        { success: false, message: 'Invalid hotel category.' },
        { status: 400 }
      );
    }

    // Connect to database
    await dbConnect();

    // Save to database
    const newEnquiry = await Enquiry.create(body);

    return NextResponse.json(
      { 
        success: true, 
        message: 'Enquiry submitted successfully',
        data: { id: newEnquiry._id }
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error submitting enquiry:', error);
    
    // Check if it's a Mongoose validation error
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(err => err.message);
      return NextResponse.json(
        { success: false, message: messages.join(', ') },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { success: false, message: 'Internal server error while processing your request.' },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    await dbConnect();
    
    // Sort by newest first
    const enquiries = await Enquiry.find({}).sort({ createdAt: -1 });
    
    return NextResponse.json(
      { success: true, count: enquiries.length, data: enquiries },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error fetching enquiries:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to retrieve enquiries' },
      { status: 500 }
    );
  }
}
