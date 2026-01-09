from django.test import TestCase
from django.urls import reverse
from rest_framework import status
from rest_framework.test import APIClient
from django.contrib.auth import get_user_model
from .models import Category, Product, Order

User = get_user_model()

class ShopModelTests(TestCase):
    def setUp(self):
        self.category = Category.objects.create(name='Test Category', slug='test-category')
        self.product = Product.objects.create(
            name='Test Product',
            category=self.category,
            slug='test-product',
            price=10.00
        )
        self.user = User.objects.create_user(username='testuser', email='test@example.com', password='password')

    def test_product_creation(self):
        self.assertEqual(self.product.name, 'Test Product')
        self.assertEqual(self.product.category.name, 'Test Category')

    def test_order_creation(self):
        order = Order.objects.create(user=self.user)
        self.assertEqual(order.user.username, 'testuser')

class ShopAPITests(TestCase):
    def setUp(self):
        self.client = APIClient()
        self.user = User.objects.create_user(username='testuser', email='test@example.com', password='password')
        self.client.force_authenticate(user=self.user)
        self.category = Category.objects.create(name='Test Category', slug='test-category')
        self.product = Product.objects.create(
            name='Test Product',
            category=self.category,
            slug='test-product',
            price=10.00
        )

    def test_get_products(self):
        url = reverse('product-list') # Assumes router generated name 'product-list'
        response = self.client.get(url)
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)

    def test_create_order(self):
        url = reverse('order-list')
        data = {
            'items': [
                {'product': self.product.id, 'quantity': 2}
            ]
        }
        response = self.client.post(url, data, format='json')
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(Order.objects.count(), 1)
        self.assertEqual(Order.objects.get().items.first().quantity, 2)
