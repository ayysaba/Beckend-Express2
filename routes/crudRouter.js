const express = require('express');
const mongoose = require('mongoose');

/**
 * ქმნის სტანდარტულ CRUD როუტერს (GET, POST, PUT/PATCH, DELETE) მოცემული Mongoose მოდელისთვის.
 * @param {mongoose.Model} Model - Mongoose მოდელი
 * @param {string} resourceName - რესურსის სახელი შეტყობინებებისთვის (მაგ. 'User', 'Project', 'Skill')
 */
function createCrudRouter(Model, resourceName) {
  const router = express.Router();

  // Middleware ID-ის ვალიდურობის შესამოწმებლად (MongoDB ObjectId)
  const validateObjectId = (req, res, next) => {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ error: `Invalid ${resourceName} ID format` });
    }
    next();
  };

  // GET: ყველა ჩანაწერის წაკითხვა
  router.get('/', async (req, res) => {
    try {
      const items = await Model.find();
      res.json(items);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });

  // GET: კონკრეტული ჩანაწერის წაკითხვა ID-ით
  router.get('/:id', validateObjectId, async (req, res) => {
    try {
      const item = await Model.findById(req.params.id);
      if (!item) {
        return res.status(404).json({ error: `${resourceName} not found` });
      }
      res.json(item);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });

  // POST: ახალი ჩანაწერის დამატება
  router.post('/', async (req, res) => {
    try {
      const createdItem = await Model.create(req.body);
      res.status(201).json({
        message: `${resourceName} created successfully`,
        data: createdItem
      });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  });

  // PUT / PATCH: კონკრეტული ჩანაწერის რედაქტირება ID-ით
  const updateItem = async (req, res) => {
    try {
      const updatedItem = await Model.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true, runValidators: true }
      );

      if (!updatedItem) {
        return res.status(404).json({ error: `${resourceName} not found` });
      }

      res.json({
        message: `${resourceName} updated successfully`,
        data: updatedItem
      });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  };

  router.put('/:id', validateObjectId, updateItem);
  router.patch('/:id', validateObjectId, updateItem);

  // DELETE: კონკრეტული ჩანაწერის წაშლა ID-ით
  router.delete('/:id', validateObjectId, async (req, res) => {
    try {
      const deletedItem = await Model.findByIdAndDelete(req.params.id);
      if (!deletedItem) {
        return res.status(404).json({ error: `${resourceName} not found` });
      }

      res.json({
        message: `${resourceName} deleted successfully`,
        data: deletedItem
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });

  return router;
}

module.exports = createCrudRouter;
