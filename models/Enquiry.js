import mongoose from 'mongoose';

const EnquirySchema = new mongoose.Schema({
  fullName: {
    type: String,
    required: [true, 'Please provide your full name'],
    trim: true,
  },
  countryCode: {
    type: String,
    required: true,
    default: '+91',
  },
  contactNumber: {
    type: String,
    required: [true, 'Please provide your contact number'],
    trim: true,
  },
  email: {
    type: String,
    required: [true, 'Please provide your email address'],
    match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email address'],
    lowercase: true,
    trim: true,
  },
  dateOfTravel: {
    type: Date,
    required: [true, 'Please provide your date of travel'],
  },
  numberOfPeople: {
    type: Number,
    required: true,
    min: [1, 'Number of people must be at least 1'],
  },
  hotelCategory: {
    type: String,
    required: true,
    enum: ['Standard', 'Deluxe', 'Luxury'],
    default: 'Standard',
  },
  numberOfChildren: {
    type: Number,
    min: [0, 'Number of children cannot be negative'],
    default: 0,
  },
}, {
  timestamps: true, // Automatically adds createdAt and updatedAt
});

// Check if the model exists before compiling it to prevent OverwriteModelError in development
export default mongoose.models.Enquiry || mongoose.model('Enquiry', EnquirySchema);
