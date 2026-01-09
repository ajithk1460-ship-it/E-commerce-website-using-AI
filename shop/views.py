from rest_framework import viewsets, permissions, status, views
from rest_framework.response import Response
from django.db.models import Sum, Count
from .models import Category, Product, Order, Review, Wishlist, OrderItem
from .serializers import CategorySerializer, ProductSerializer, OrderSerializer, ReviewSerializer, WishlistSerializer

class SalesAnalyticsView(views.APIView):
    permission_classes = [permissions.IsAdminUser]

    def get(self, request):
        total_orders = Order.objects.count()
        total_revenue = OrderItem.objects.aggregate(total=Sum('price'))['total'] or 0
        total_products = Product.objects.count()
        total_users = Review.objects.values('user').distinct().count() # Proxy for active users

        data = {
            "total_orders": total_orders,
            "total_revenue": total_revenue,
            "total_products": total_products,
            "total_users": total_users,
        }
        return Response(data)

class CategoryViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer

class ProductViewSet(viewsets.ModelViewSet):
    queryset = Product.objects.all()
    serializer_class = ProductSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]

    def get_queryset(self):
        qs = super().get_queryset()
        category = self.request.query_params.get('category')
        search = self.request.query_params.get('search')
        min_price = self.request.query_params.get('min_price')
        max_price = self.request.query_params.get('max_price')
        ordering = self.request.query_params.get('ordering')
        
        if category:
            qs = qs.filter(category__id=category)
        
        if search:
            qs = qs.filter(name__icontains=search)

        if min_price:
            qs = qs.filter(price__gte=min_price)
        
        if max_price:
            qs = qs.filter(price__lte=max_price)

        if ordering:
            qs = qs.order_by(ordering)
            
        return qs

class OrderViewSet(viewsets.ModelViewSet):
    serializer_class = OrderSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Order.objects.filter(user=self.request.user)

class ReviewViewSet(viewsets.ModelViewSet):
    queryset = Review.objects.all()
    serializer_class = ReviewSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)

    def get_queryset(self):
        product_id = self.request.query_params.get('product')
        if product_id:
            return self.queryset.filter(product_id=product_id)
        return self.queryset

class WishlistViewSet(viewsets.ModelViewSet):
    serializer_class = WishlistSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Wishlist.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)

    def create(self, request, *args, **kwargs):
        product_id = request.data.get('product')
        if Wishlist.objects.filter(user=request.user, product_id=product_id).exists():
            return Response({"detail": "Product already in wishlist."}, status=status.HTTP_400_BAD_VALUE)
        return super().create(request, *args, **kwargs)
