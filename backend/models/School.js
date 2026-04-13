import mongoose from "mongoose";

const schoolSchema = new mongoose.Schema(
  {
    district: {
      type: String,
      default: "Mianwali",
      trim: true
    },
    cityId: {
      type: String,
      required: true,
      trim: true
    },
    type: {
      type: String,
      required: true,
      enum: ["Boys", "Girls", "Co-Education", "Special Education"]
    },
    name: {
      type: String,
      required: true,
      trim: true
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true
    },
    principalName: {
      type: String,
      required: true,
      trim: true
    },
    principalContact: {
      type: String,
      required: true,
      trim: true
    },
    monthlyFee: {
      type: Number,
      required: true,
      min: 0
    },
    teachers: {
      type: Number,
      required: true,
      min: 1
    },
    students: {
      type: Number,
      required: true,
      min: 1
    },
    rating: {
      type: Number,
      default: 3,
      min: 1,
      max: 5
    },
    description: {
      type: String,
      default: "",
      trim: true
    },
    facilities: {
      type: [String],
      default: []
    },
    established: {
      type: Number,
      default: new Date().getFullYear()
    }
  },
  {
    timestamps: true
  }
);

export default mongoose.model("School", schoolSchema);
