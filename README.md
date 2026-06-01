# EComMobile - E-Commerce Website with Inventory Management

A comprehensive e-commerce platform with full inventory creation and maintenance capabilities.

## Features

### Customer Features
- Product browsing and search
- Shopping cart management
- Order placement and tracking
- User authentication and profiles
- Payment processing
- Order history

### Inventory Management
- Product creation and management
- Stock level tracking
- Inventory alerts (low stock)
- SKU management
- Batch operations
- Inventory reports

### Admin Dashboard
- Sales analytics
- Customer management
- Order management
- Inventory dashboard
- Category management

## Project Structure

```
EComMobile/
├── frontend/              # React/React Native mobile app
├── backend/               # Node.js/Express API server
├── database/              # Database schemas and migrations
├── docs/                  # Documentation
└── docker-compose.yml     # Docker configuration
```

## Tech Stack

### Frontend
- React Native / React.js
- Redux for state management
- Axios for API calls

### Backend
- Node.js with Express
- MongoDB for data storage
- JWT for authentication
- Multer for file uploads

### DevOps
- Docker & Docker Compose
- GitHub Actions for CI/CD

## Getting Started

### Prerequisites
- Node.js (v16+)
- npm or yarn
- Docker (optional)
- MongoDB (local or Atlas)

### Installation

1. Clone the repository
   ```bash
   git clone https://github.com/bilalyaqub-bit/EComMobile.git
   cd EComMobile
   ```

2. Install dependencies
   ```bash
   # Backend
   cd backend
   npm install

   # Frontend
   cd ../frontend
   npm install
   ```

3. Configure environment variables
   ```bash
   cp .env.example .env
   ```

4. Start the application
   ```bash
   docker-compose up -d
   ```

## API Endpoints

### Products
- `GET /api/products` - List all products
- `GET /api/products/:id` - Get product details
- `POST /api/products` - Create product (Admin)
- `PUT /api/products/:id` - Update product (Admin)
- `DELETE /api/products/:id` - Delete product (Admin)

### Inventory
- `GET /api/inventory` - Get inventory levels
- `POST /api/inventory/update` - Update stock
- `GET /api/inventory/alerts` - Low stock alerts
- `POST /api/inventory/bulk-update` - Batch update inventory

### Orders
- `POST /api/orders` - Create order
- `GET /api/orders` - Get user orders
- `GET /api/orders/:id` - Get order details
- `PUT /api/orders/:id/status` - Update order status

### Auth
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user

## Environment Variables

See `.env.example` for all required variables.

## Development

### Running in Development Mode

```bash
# Terminal 1: Backend
cd backend
npm run dev

# Terminal 2: Frontend
cd frontend
npm start
```

### Running Tests

```bash
# Backend tests
cd backend
npm test

# Frontend tests
cd frontend
npm test
```

## Deployment

See [DEPLOYMENT.md](docs/DEPLOYMENT.md) for production deployment instructions.

## Contributing

Please read [CONTRIBUTING.md](docs/CONTRIBUTING.md) before submitting pull requests.

## License

MIT License - See LICENSE file for details

## Support

For issues and questions, please open an issue on GitHub.
