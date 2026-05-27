import mongoose from 'mongoose'
import { genId } from '../utils/genId.js'

const InternshipSchema = new mongoose.Schema({
  _id:      { type: String },
  student:  { type: String, required: true },
  company:  { type: String, required: true },
  domain:   { type: String },
  duration: { type: String },
  stipend:  { type: String },
  status:   { type: String, enum: ['Upcoming', 'Active', 'Completed'], default: 'Upcoming' }
}, { timestamps: true, _id: false })

InternshipSchema.pre('save', genId('INT', 301))

export default mongoose.model('Internship', InternshipSchema)
