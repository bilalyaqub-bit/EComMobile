const mongoose = require('mongoose');

const inventorySchema = new mongoose.Schema({
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: true,
    unique: true
  },
  quantityOnHand: {
    type: Number,
    required: true,
    default: 0,
    min: 0
  },
  quantityReserved: {
    type: Number,
    default: 0,
    min: 0
  },
  quantityAvailable: {
    type: Number,
    default: function() {
      return this.quantityOnHand - this.quantityReserved;
    }
  },
  reorderLevel: {
    type: Number,
    required: true,
    default: 10
  },
  reorderQuantity: {
    type: Number,
    default: 50
  },
  warehouse: {
    location: String,
    bin: String,
    aisle: String
  },
  lastStockCheck: Date,
  lastRestocked: Date,
  movements: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'InventoryMovement'
  }],
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Index for fast lookups
inventorySchema.index({ product: 1 });
inventorySchema.index({ quantityAvailable: 1 });

module.exports = mongoose.model('Inventory', inventorySchema);
