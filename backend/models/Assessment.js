import mongoose from 'mongoose'
import { genId } from '../utils/genId.js'

const AssessmentSchema = new mongoose.Schema({
  _id:      { type: String },
  title:    { type: String, required: true },
  domain:   { type: String },
  attempts: { type: Number, default: 0 },
  avgScore: { type: Number, default: 0, min: 0, max: 100 },
  status:   { type: String, enum: ['Draft', 'Live'], default: 'Draft' }
}, { timestamps: true, _id: false })

AssessmentSchema.pre('save', genId('ASMT', 91))

export default mongoose.model('Assessment', AssessmentSchema)
