import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'backend.settings')
django.setup()

from shop.models import Category, Product

c1, _ = Category.objects.get_or_create(name='Men', slug='men')
c2, _ = Category.objects.get_or_create(name='Women', slug='women')

Product.objects.get_or_create(
    name='T-Shirt',
    category=c1,
    slug='t-shirt',
    description='Cotton T-Shirt', 
    price=19.99,
    defaults={'image': 'products/tshirt.png'}
)
Product.objects.get_or_create(
    name='Jeans',
    category=c1,
    slug='jeans',
    description='Blue Jeans', 
    price=39.99,
    defaults={'image': 'products/tshirt.png'}
)
Product.objects.get_or_create(
    name='Dress',
    category=c2,
    slug='dress',
    description='Summer Dress', 
    price=49.99,
    defaults={'image': 'products/tshirt.png'}
)
print("Data seeded")
