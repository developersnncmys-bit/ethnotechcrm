import mongoose from 'mongoose'
import { genId } from '../utils/genId.js'

const InstitutionSchema = new mongoose.Schema({
  _id:      { type: String },
  name:     { type: String, required: true },
  type:     { type: String },
  state:    { type: String },
  students: { type: Number, default: 0 },
  mou:      { type: String, enum: ['Active', 'Renewing', 'Lapsed'], default: 'Active' }
}, { timestamps: true, _id: false })

InstitutionSchema.pre('save', genId('INS', 11))

export default mongoose.model('Institution', InstitutionSchema)
