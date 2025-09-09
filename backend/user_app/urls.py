from django.urls import path
from .views import (
    UserRegistrationView, 
    ProviderRegistrationView, 
    DeliveryExecutiveRegistrationView, 
    LoginView,
    LogoutView,
    UserProfileView,
    AddressListCreateView,
    AddressDetailView,
    ServiceListView
)

urlpatterns = [
    # Registration endpoints
    path('register/user/', UserRegistrationView.as_view(), name='register-user'),
    path('register/provider/', ProviderRegistrationView.as_view(), name='register-provider'),
    path('register/delivery/', DeliveryExecutiveRegistrationView.as_view(), name='register-delivery'),
    
    # Authentication endpoints
    path('login/', LoginView.as_view(), name='login'),
    path('logout/', LogoutView.as_view(), name='logout'),

    # Profile management endpoints
    path('profile/', UserProfileView.as_view(), name='user-profile'),
    path('addresses/', AddressListCreateView.as_view(), name='address-list'),
    path('addresses/<int:pk>/', AddressDetailView.as_view(), name='address-detail'),

    # Service exploration endpoint
    path('services/', ServiceListView.as_view(), name='service-list'),
]