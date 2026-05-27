// Generic CRUD controller factory. Returns { list, get, create, update, remove }.
// Each route handler is small and uniform across entities.
export const crudController = (Model) => ({
  list: async (_req, res, next) => {
    try {
      const docs = await Model.find().sort({ createdAt: -1, _id: -1 })
      res.json(docs)
    } catch (e) { next(e) }
  },
  get: async (req, res, next) => {
    try {
      const doc = await Model.findById(req.params.id)
      if (!doc) return res.status(404).json({ error: 'Not found' })
      res.json(doc)
    } catch (e) { next(e) }
  },
  create: async (req, res, next) => {
    try {
      const doc = await Model.create(req.body)
      res.status(201).json(doc)
    } catch (e) { next(e) }
  },
  update: async (req, res, next) => {
    try {
      const doc = await Model.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
        runValidators: true
      })
      if (!doc) return res.status(404).json({ error: 'Not found' })
      res.json(doc)
    } catch (e) { next(e) }
  },
  remove: async (req, res, next) => {
    try {
      const doc = await Model.findByIdAndDelete(req.params.id)
      if (!doc) return res.status(404).json({ error: 'Not found' })
      res.json({ ok: true, id: req.params.id })
    } catch (e) { next(e) }
  }
})

// Convenience: wire a router with all 5 standard CRUD endpoints.
export const crudRoutes = (router, ctrl) => {
  router.route('/').get(ctrl.list).post(ctrl.create)
  router.route('/:id').get(ctrl.get).put(ctrl.update).delete(ctrl.remove)
  return router
}
