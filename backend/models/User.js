import mongoose from 'mongoose'
import bcrypt from 'bcryptjs'
import { genId } from '../utils/genId.js'

export const ROLES = ['Admin', 'Manager', 'Sales', 'Viewer']

const PreferencesSchema = new mongoose.Schema({
  notifyEmail:    { type: Boolean, default: true },
  notifySms:      { type: Boolean, default: false },
  notifyInApp:    { type: Boolean, default: true },
  weeklyDigest:   { type: Boolean, default: true },
  integrations: {
    googleAds:  { type: Boolean, default: false },
    linkedIn:   { type: Boolean, default: false },
    slack:      { type: Boolean, default: false },
    zoom:       { type: Boolean, default: false },
    razorpay:   { type: Boolean, default: false }
  }
}, { _id: false })

const UserSchema = new mongoose.Schema({
  _id:          { type: String },
  name:         { type: String, required: true },
  email:        { type: String, required: true, unique: true, lowercase: true, trim: true },
  phone:        { type: String },
  passwordHash: { type: String, required: true, select: false },
  role:         { type: String, enum: ROLES, default: 'Sales' },
  status:       { type: String, enum: ['Active', 'Disabled'], default: 'Active' },
  lastLoginAt:  { type: Date, default: null },
  preferences:  { type: PreferencesSchema, default: () => ({}) }
}, { timestamps: true, _id: false })

UserSchema.pre('save', genId('USR', 1))

// Strip passwordHash from any JSON output (belt-and-braces with select:false).
UserSchema.set('toJSON', {
  transform: (_doc, ret) => { delete ret.passwordHash; return ret }
})

UserSchema.methods.setPassword = async function (plain) {
  this.passwordHash = await bcrypt.hash(String(plain), 10)
}

UserSchema.methods.checkPassword = function (plain) {
  return bcrypt.compare(String(plain), this.passwordHash || '')
}

export default mongoose.model('User', UserSchema)
