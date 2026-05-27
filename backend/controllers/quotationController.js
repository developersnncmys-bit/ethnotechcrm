import Quotation from '../models/Quotation.js'
import { crudController } from '../utils/crud.js'

const base = crudController(Quotation)

// Override update to ensure netAmount is recomputed when amount or discountPct
// is changed. findByIdAndUpdate does not trigger pre('save') hooks, so we
// compute here explicitly.
const update = async (req, res, next) => {
  try {
    if (req.body.amount != null || req.body.discountPct != null) {
      const current = await Quotation.findById(req.params.id).lean()
      if (!current) return res.status(404).json({ error: 'Not found' })
      const amt = Number(req.body.amount      ?? current.amount)      || 0
      const pct = Number(req.body.discountPct ?? current.discountPct) || 0
      req.body.netAmount = Math.round(amt * (1 - pct / 100))
    }
    const doc = await Quotation.findByIdAndUpdate(req.params.id, req.body, {
      new: true, runValidators: true
    })
    if (!doc) return res.status(404).json({ error: 'Not found' })
    res.json(doc)
  } catch (e) { next(e) }
}

export default { ...base, update }
