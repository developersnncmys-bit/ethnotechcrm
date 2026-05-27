// Seeds MongoDB with the frontend's mockData. Run: `npm run seed`
import 'dotenv/config'
import mongoose from 'mongoose'
import { fileURLToPath, pathToFileURL } from 'url'
import { dirname, resolve } from 'path'

import { connectDB } from './config/db.js'
import User        from './models/User.js'
import Lead        from './models/Lead.js'
import Enquiry     from './models/Enquiry.js'
import Quotation   from './models/Quotation.js'
import Student     from './models/Student.js'
import Placement   from './models/Placement.js'
import Internship  from './models/Internship.js'
import Institution from './models/Institution.js'
import Partner     from './models/Partner.js'
import Assessment  from './models/Assessment.js'
import Program     from './models/Program.js'

const __dirname = dirname(fileURLToPath(import.meta.url))

// Mockdata lives in the frontend tree. Import dynamically so the path is explicit.
const mockPath = resolve(__dirname, '../src/data/mockData.js')
const mock = await import(pathToFileURL(mockPath).href)

// Convert frontend records (id field) into Mongoose docs (_id field).
const reId = (rows) => rows.map(r => {
  const { id, ...rest } = r
  return { _id: String(id), ...rest }
})

const tasks = [
  { name: 'leads',         Model: Lead,        rows: reId(mock.leads) },
  { name: 'enquiries',     Model: Enquiry,     rows: reId(mock.enquiries) },
  { name: 'quotations',    Model: Quotation,   rows: reId(mock.quotations) },
  { name: 'students',      Model: Student,     rows: reId(mock.students) },
  { name: 'placements',    Model: Placement,   rows: reId(mock.placements) },
  { name: 'internships',   Model: Internship,  rows: reId(mock.internships) },
  { name: 'institutions',  Model: Institution, rows: reId(mock.institutions) },
  { name: 'partners',      Model: Partner,     rows: mock.corporatePartners.map(r => ({ ...r, _id: `PARTNER-${r.id}` })).map(({ id, ...x }) => x) },
  { name: 'assessments',   Model: Assessment,  rows: reId(mock.assessments) },
  { name: 'programs',      Model: Program,     rows: mock.technologyDomains.map(r => ({ ...r, _id: `PRG-${r.id}` })).map(({ id, ...x }) => x) }
]

const run = async () => {
  await connectDB(process.env.MONGODB_URI)
  console.log('\nWiping existing collections…')

  for (const { name, Model } of tasks) {
    await Model.deleteMany({})
    console.log(`  ✕ cleared ${name}`)
  }

  console.log('\nInserting seed data…')
  for (const { name, Model, rows } of tasks) {
    if (!rows || rows.length === 0) {
      console.log(`  · ${name.padEnd(13)} — no rows`)
      continue
    }
    await Model.insertMany(rows, { ordered: false })
    console.log(`  ✓ ${name.padEnd(13)} — ${rows.length} rows`)
  }

  // Idempotent admin user. Re-running seed will keep the existing admin's
  // password unless ADMIN_RESET=1 is set.
  const adminEmail = 'admin@ethnotech.in'
  const adminPwd   = 'admin123'
  const existing = await User.findOne({ email: adminEmail })
  if (existing && process.env.ADMIN_RESET !== '1') {
    console.log(`\n· Admin user already exists (${adminEmail}) — left untouched`)
  } else {
    if (existing) await User.deleteOne({ _id: existing._id })
    const admin = new User({ name: 'Admin User', email: adminEmail, role: 'Admin', status: 'Active' })
    await admin.setPassword(adminPwd)
    await admin.save()
    console.log(`\n✓ Admin user seeded — login: ${adminEmail} / ${adminPwd}`)
  }

  console.log('\n✓ Seed complete.\n')
  await mongoose.connection.close()
  process.exit(0)
}

run().catch(err => {
  console.error('✗ Seed failed:', err)
  process.exit(1)
})
