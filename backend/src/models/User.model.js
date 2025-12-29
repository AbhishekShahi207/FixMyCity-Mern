import mongoose from "mongoose";
import bcrypt from "bcrypt";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      required: true,
      minlength: 6,
      select: false, // prevents password from being returned in queries
    },

    role: {
      type: String,
      enum: ["USER", "ADMIN", "WORKER", "SUPER_ADMIN"],
      default: "USER",
    },

    // Used ONLY when role === "ADMIN"
    // Defines the city the admin controls
    city: {
      type: String,
      trim: true,
    },

    // Used ONLY when role === "WORKER"
    skills: {
      type: [String],
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

/* -------------------- PASSWORD HASHING -------------------- */
userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();

  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

/* -------------------- PASSWORD COMPARISON -------------------- */
userSchema.methods.comparePassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

const User = mongoose.model("User", userSchema);
export default User;
