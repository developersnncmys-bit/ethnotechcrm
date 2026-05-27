import mongoose from 'mongoose'
import { genId } from '../utils/genId.js'

const PartnerSchema = new mongoose.Schema({
  _id:         { type: String },
  name:        { type: String, required: true },
  category:    { type: String },
  engagements: { type: Number, default: 0 },
  status:      { type: String, enum: ['Active', 'Renewing', 'Inactive'], default: 'Active' }
}, { timestamps: true, _id: false })

PartnerSchema.pre('save', genId('PARTNER', 1))

export default mongoose.model('Partner', PartnerSchema)
