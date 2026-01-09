# E-commerce Website (Fullstack)

A modern, full-stack e-commerce application built with Django REST Framework and React.

## 🚀 Features

- **User Authentication**: Secure login and registration using JWT (JSON Web Tokens).
- **Product Catalog**: Dynamic product listing with categories.
- **Shopping Cart**: Fully functional cart for managing purchases.
- **Premium UI**: Responsive design with glassmorphism effects and smooth animations using Framer Motion.
- **Admin Dashboard**: backend management for products and orders.

## 🛠️ Tech Stack

### Backend
- **Framework**: [Django](https://www.djangoproject.com/)
- **API**: [Django REST Framework](https://www.django-rest-framework.org/)
- **Auth**: [Simple JWT](https://django-rest-framework-simplejwt.readthedocs.io/)
- **Database**: SQLite (Development)

### Frontend
- **Framework**: [React](https://reactjs.org/) (via [Vite](https://vitejs.dev/))
- **Styling**: [Bootstrap 5](https://getbootstrap.com/) & Vanilla CSS
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Routing**: [React Router DOM](https://reactrouter.com/)

## 🔧 Installation & Setup

### Prerequisites
- Python 3.10+
- Node.js 18+

### Backend Setup
1. Navigate to the root directory.
2. Create a virtual environment:
   ```bash
   python -m venv .venv
   source .venv/bin/activate  # On Windows: .venv\Scripts\activate
   ```
3. Install dependencies:
   ```bash
   pip install django djangorestframework django-cors-headers djangorestframework-simplejwt
   ```
4. Run migrations:
   ```bash
   python manage.py migrate
   ```
5. Start the server:
   ```bash
   python manage.py runserver
   ```

### Frontend Setup
1. Navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

## 📂 Project Structure

- `backend/`: Django project configuration.
- `shop/`: Django app for product management.
- `accounts/`: Django app for user management and authentication.
- `frontend/`: React components, pages, and assets.
- `media/`: Uploaded product images.
