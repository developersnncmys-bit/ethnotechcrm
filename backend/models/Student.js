import mongoose from 'mongoose'
import { genId } from '../utils/genId.js'

const StudentSchema = new mongoose.Schema({
  _id:      { type: String },
  name:     { type: String, required: true },
  email:    { type: String },
  program:  { type: String },
  batch:    { type: String },
  progress: { type: Number, default: 0, min: 0, max: 100 },
  stage:    { type: String, enum: ['Enrolled', 'Internship', 'Assessment', 'Placed', 'Alumni'], default: 'Enrolled' }
}, { timestamps: true, _id: false })

StudentSchema.pre('save', genId('STU', 1041))

export default mongoose.model('Student', StudentSchema)
