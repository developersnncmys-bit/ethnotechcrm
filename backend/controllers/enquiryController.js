import Enquiry from '../models/Enquiry.js'
import Lead from '../models/Lead.js'
import { crudController } from '../utils/crud.js'

const base = crudController(Enquiry)

// POST /api/enquiries/:id/convert
// Body: lead form data (name, phone, interest, source, owner, status, stage).
// Creates a new Lead, then marks the enquiry as Converted and stores
// convertedLeadId so the relationship is traceable both ways.
const convert = async (req, res, next) => {
  try {
    const enquiry = await Enquiry.findById(req.params.id)
    if (!enquiry) return res.status(404).json({ error: 'Enquiry not found' })
    if (enquiry.status === 'Converted') {
      return res.status(409).json({ error: 'Enquiry already converted', convertedLeadId: enquiry.convertedLeadId })
    }

    const lead = await Lead.create(req.body)

    enquiry.status = 'Converted'
    enquiry.convertedLeadId = lead._id
    await enquiry.save()

    res.status(201).json({ lead, enquiry })
  } catch (e) { next(e) }
}

export default { ...base, convert }
