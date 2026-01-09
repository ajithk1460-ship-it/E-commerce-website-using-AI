import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'backend.settings')
django.setup()

from shop.models import Product

def update_images():
    products = Product.objects.all()
    for product in products:
        product.image = 'products/tshirt.png'
        product.save()
    print(f"Updated {len(products)} products with image.")

if __name__ == "__main__":
    update_images()
