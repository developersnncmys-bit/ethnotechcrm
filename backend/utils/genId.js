// Mongoose pre-save hook factory that auto-generates a string _id like "LEAD-2039".
// Looks up the highest existing _id in the collection that matches the prefix,
// parses the numeric tail, and increments.
export const genId = (prefix, startFrom = 1) => async function (next) {
  if (!this.isNew || this._id) return next()
  try {
    const last = await this.constructor
      .findOne({ _id: new RegExp(`^${prefix}-\\d+$`) })
      .sort({ _id: -1 })
      .select('_id')
      .lean()
    let n = startFrom - 1
    if (last && last._id) {
      const m = String(last._id).match(/-(\d+)$/)
      if (m) n = parseInt(m[1], 10)
    }
    this._id = `${prefix}-${n + 1}`
    next()
  } catch (e) {
    next(e)
  }
}
