from django.urls import path
from .views import (
    UserRegistrationView,
    ProviderRegistrationView,
    DeliveryExecutiveRegistrationView,
    LoginView,
    UserProfileView,
    ServiceListView,
    AddAddressView,
)

urlpatterns = [
    path('register/user/', UserRegistrationView.as_view(), name='user-register'),
    path('register/provider/', ProviderRegistrationView.as_view(), name='provider-register'),
    path('register/delivery/', DeliveryExecutiveRegistrationView.as_view(), name='delivery-register'),
    path('login/', LoginView.as_view(), name='login'),
    path('profile/', UserProfileView.as_view(), name='user-profile'),
    path('services/', ServiceListView.as_view(), name='service-list'),
    path('add-address/', AddAddressView.as_view(), name='add-address'),
]
