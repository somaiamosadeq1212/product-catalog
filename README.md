# Product Catalog App

A modern multi-page React application built using React Router v7.
Users can browse products, view product details, and navigate between pages seamlessly.
This project was developed as part of **Week 4 — React Router v7 Assignment**.

## GitHub Repository

https://github.com/somaiamosadeq1212/product-catalog

## Features

- Multi-page routing using React Router v7
- Nested Routes with Layout
- Dynamic product details page
- Professional 404 Not Found page
- Active navigation styling
- Responsive product grid layout
- Clean and modern UI design

## Routes Structure

| Route | Description |
|-------|------------|
| `/` | Home Page |
| `/products` | Products Layout + Product List |
| `/products/:id` | Dynamic Product Details |
| `*` | 404 Not Found |

## Technical Implementation

This project uses:
- React Router v7 (Routes, Route, element)
- <Outlet /> for nested routes
- useParams() for reading dynamic route parameters
- useNavigate() for programmatic navigation
- NavLink for active navigation styling
- Local products data (no API)

## Products Data Structure
Each product contains:
- id
- name
- price
- category
- description

9 products are included (minimum requirement was 6).

### Project Structure

```bash
src/
│
├── components/
│   └── Navbar.jsx
│
├── pages/
│   ├── Home.jsx
│   ├── Products.jsx
│   ├── ProductList.jsx
│   ├── ProductDetails.jsx
│   └── NotFound.jsx
│
├── data/
│   └── products.js
│
├── App.jsx
└── App.css
```

## Installation & Running
### Clone the repository:

``` bash
git clone https://github.com/somaiamosadeq1212/product-catalog
```
### Navigate into the project folder:

``` bash
cd product-catalog
```

### Install dependencies:

```bash
npm install
```

### Start the development server:

```bash
npm run dev
```

### Open the app in your browser:

```bash
http://localhost:5173
```

## Author
- Somaya Mosadiq
- React Developer