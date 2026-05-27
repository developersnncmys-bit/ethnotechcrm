import mongoose from 'mongoose'
import { genId } from '../utils/genId.js'

const LeadSchema = new mongoose.Schema({
  _id:      { type: String },
  name:     { type: String, required: true },
  phone:    { type: String },
  interest: { type: String },
  source:   { type: String },
  owner:    { type: String },
  status:   { type: String, enum: ['Hot', 'Warm', 'Cold'], default: 'Warm' },
  stage:    { type: String, enum: ['New', 'Contacted', 'Qualified', 'Demo', 'Converted'], default: 'New' }
}, { timestamps: true, _id: false })

LeadSchema.pre('save', genId('LEAD', 2031))

export default mongoose.model('Lead', LeadSchema)
