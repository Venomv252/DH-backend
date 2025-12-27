const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,

  guestId: {
    type: String,
    default: null
  },

  role: {
    type: String,
    enum: ["user", "admin"],
    default: "user"
  }
});
