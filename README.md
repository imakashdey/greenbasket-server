# GreenBasket – Smart Grocery Marketplace & Delivery System (Server)

## Purpose
GreenBasket is an online grocery ordering and delivery platform that connects customers with local grocery stores. This repository contains the backend REST API built with Node.js, Express, TypeScript, and MongoDB.

## Live URL & Repositories
- **Server API:** `https://greenbasket-server-omega.vercel.app`
- **Live Client:** `https://greenbasket-client-vbs7.vercel.app`
- **Server Repository:** `https://github.com/imakashdey/greenbasket-server`
- **Client Repository:** `https://github.com/imakashdey/greenbasket-client`

## Demo Credentials
| Role | Email | Password |
| --- | --- | --- |
| **Admin** | `admin@greenbasket.com` | `Admin123` |
| **Store Manager** | `freshmart.manager@greenbasket.com` | `Manager123` |

## Key Features
- **Authentication & RBAC:** Custom JWT authentication with Google Social Login and role-based access control (`customer`, `manager`, `admin`)
- **Product Management:** Full CRUD operations for Store Managers with advanced search, category filtering, and pagination
- **Shopping Cart:** Stock-validated cart management with automatic subtotal calculations
- **Order & Payment System:** Cash on Delivery (COD) and Stripe Checkout integration with payment verification and transaction logs
- **Role-Based Dashboards:** Dynamic statistics powered by MongoDB aggregation pipelines for Admin, Store Manager, and Customer dashboards
- **Manager Account Control:** Admin can activate or deactivate Store Manager accounts
- **Profile Management:** Users can view and update their profile information
- **Gemini AI Shopping Assistant:** Context-aware grocery chatbot for product suggestions, meal-based shopping lists, and alternatives

## Main API Endpoints
- `/api/auth` — Register, Login, Google Login
- `/api/users` — Get & update logged-in user profile (`/me`)
- `/api/products` — Product listing, search, filter, pagination & manager CRUD
- `/api/cart` — Add, update, remove & clear cart items
- `/api/orders` — Place order, customer orders, cancel & manager order status updates
- `/api/payments` — Stripe checkout session & payment verification
- `/api/admin` — Admin, Manager & Customer dashboard stats, users, status toggle & transactions
- `/api/ai` — Gemini AI grocery shopping assistant

## NPM Packages Used
- `express`, `cors`, `dotenv`, `mongoose`, `zod`
- `jsonwebtoken`, `bcryptjs`
- `stripe`
- `typescript`, `tsx`, `@types/express`, `@types/cors`, `@types/node`, `@types/jsonwebtoken`, `@types/bcryptjs`
