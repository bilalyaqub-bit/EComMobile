# API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication
All protected routes require a JWT token in the Authorization header:
```
Authorization: Bearer {token}
```

## Response Format
All API responses follow this format:

### Success Response
```json
{
  "success": true,
  "data": {...},
  "message": "Operation successful"
}
```

### Error Response
```json
{
  "success": false,
  "error": "Error message",
  "status": 400
}
```

## Endpoints

### Authentication
- `POST /auth/register` - Register new user
- `POST /auth/login` - Login user
- `POST /auth/logout` - Logout user
- `POST /auth/refresh-token` - Refresh JWT token

### Products
- `GET /products` - List all products
- `GET /products/:id` - Get product by ID
- `POST /products` - Create product (Admin only)
- `PUT /products/:id` - Update product (Admin only)
- `DELETE /products/:id` - Delete product (Admin only)
- `GET /products/search?q=term` - Search products

### Inventory
- `GET /inventory` - Get all inventory
- `GET /inventory/:productId` - Get inventory for product
- `POST /inventory/update` - Update stock
- `POST /inventory/bulk-update` - Bulk update inventory
- `GET /inventory/alerts` - Get low stock alerts
- `GET /inventory/movements` - Get inventory movements

### Orders
- `POST /orders` - Create order
- `GET /orders` - Get user orders
- `GET /orders/:id` - Get order details
- `PUT /orders/:id/status` - Update order status
- `POST /orders/:id/pay` - Process payment

## Detailed Endpoint Documentation

See individual endpoint docs in `/docs/endpoints/`
