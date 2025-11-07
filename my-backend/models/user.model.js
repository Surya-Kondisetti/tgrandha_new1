import mongoose from 'mongoose';
const userSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  mobileNumber: { type: String, required: true },
  passwordHash: { type: String, required: true },
  position: String,
  profilePicture: String,
  skills: [String],
  rank: Number,
  stars: Number,
  badges: Number,
  courses: [{
    title: String,
    progress: Number,
    completed: Number,
    total: Number,
    image: String,
    lessons: Number
  }],
  tasksCompleted: [{ month: String, value: Number }],
  taskSubmissions: [{
    submissionDate: { type: Date, default: Date.now },
    courseId: String,
    taskId: String
  }]
});
export default mongoose.model('User', userSchema);
