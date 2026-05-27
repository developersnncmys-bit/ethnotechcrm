import mongoose from 'mongoose'
import { genId } from '../utils/genId.js'

const QuotationSchema = new mongoose.Schema({
  _id:         { type: String },
  leadId:      { type: String },
  leadName:    { type: String, required: true },
  program:     { type: String, required: true },
  amount:      { type: Number, default: 0 },
  discountPct: { type: Number, default: 0 },
  netAmount:   { type: Number, default: 0 },
  validUntil:  { type: String },
  createdDate: { type: String },
  status:      { type: String, enum: ['Draft', 'Sent', 'Accepted', 'Rejected', 'Expired'], default: 'Draft' }
}, { timestamps: true, _id: false })

// Compute netAmount whenever amount or discountPct is set/changed
const computeNet = function (next) {
  if (this.isNew || this.isModified('amount') || this.isModified('discountPct')) {
    const amt = Number(this.amount) || 0
    const pct = Number(this.discountPct) || 0
    this.netAmount = Math.round(amt * (1 - pct / 100))
  }
  if (this.isNew && !this.createdDate) {
    this.createdDate = new Date().toISOString().slice(0, 10)
  }
  next()
}

QuotationSchema.pre('save', genId('QTN', 401))
QuotationSchema.pre('save', computeNet)

export default mongoose.model('Quotation', QuotationSchema)
