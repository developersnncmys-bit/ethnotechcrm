import mongoose from 'mongoose'
import { genId } from '../utils/genId.js'

const EnquirySchema = new mongoose.Schema({
  _id:              { type: String },
  name:             { type: String, required: true },
  phone:            { type: String },
  email:            { type: String },
  interest:         { type: String },
  source:           { type: String },
  message:          { type: String },
  date:             { type: String },
  status:           { type: String, enum: ['New', 'Reviewed', 'Converted', 'Spam'], default: 'New' },
  convertedLeadId:  { type: String, default: null }
}, { timestamps: true, _id: false })

EnquirySchema.pre('save', genId('ENQ', 101))

export default mongoose.model('Enquiry', EnquirySchema)
