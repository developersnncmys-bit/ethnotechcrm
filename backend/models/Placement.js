import mongoose from 'mongoose'
import { genId } from '../utils/genId.js'

const PlacementSchema = new mongoose.Schema({
  _id:     { type: String },
  student: { type: String, required: true },
  company: { type: String, required: true },
  role:    { type: String },
  package: { type: String },
  date:    { type: String },
  status:  { type: String, enum: ['Interviewing', 'Offer Released', 'Joined'], default: 'Interviewing' }
}, { timestamps: true, _id: false })

PlacementSchema.pre('save', genId('PLC', 501))

export default mongoose.model('Placement', PlacementSchema)
