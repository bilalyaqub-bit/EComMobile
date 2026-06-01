const mongoose = require('mongoose');

const inventoryMovementSchema = new mongoose.Schema({
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: true
  },
  type: {
    type: String,
    enum: ['in', 'out', 'adjustment', 'return', 'damaged'],
    required: true
  },
  quantity: {
    type: Number,
    required: true
  },
  reason: String,
  referenceId: {
    type: String,
    ref: ['Order', 'PurchaseOrder']
  },
  previousQuantity: Number,
  newQuantity: Number,
  notes: String,
  performedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Index for fast queries
inventoryMovementSchema.index({ product: 1, createdAt: -1 });

module.exports = mongoose.model('InventoryMovement', inventoryMovementSchema);
