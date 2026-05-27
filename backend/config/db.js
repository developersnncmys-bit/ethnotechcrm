import mongoose from 'mongoose'

export const connectDB = async (uri) => {
  if (!uri) throw new Error('MONGODB_URI is not set')
  mongoose.set('strictQuery', true)
  await mongoose.connect(uri)
  const { host, name } = mongoose.connection
  console.log(`✓ MongoDB connected — ${host}/${name}`)
}
