import mongoose from 'mongoose'
import { genId } from '../utils/genId.js'

const ProgramSchema = new mongoose.Schema({
  _id:      { type: String },
  name:     { type: String, required: true },
  icon:     { type: String, default: 'Sparkles' },
  color:    { type: String, default: '#7857F7' },
  students: { type: Number, default: 0 },
  programs: { type: Number, default: 0 }
}, { timestamps: true, _id: false })

ProgramSchema.pre('save', genId('PRG', 1))

export default mongoose.model('Program', ProgramSchema)
