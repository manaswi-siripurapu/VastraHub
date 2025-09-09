from rest_framework import generics, status
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework.authtoken.models import Token
from django.contrib.auth import login, logout
from rest_framework.permissions import IsAuthenticated

from .serializers import (
    UserRegistrationSerializer, 
    ProviderRegistrationSerializer, 
    DeliveryExecutiveRegistrationSerializer, 
    LoginSerializer,
    UserProfileSerializer,
    AddressSerializer,
    ServiceSerializer
)
from .models import UserProfile, Address, Service

# --- Registration Views ---

class UserRegistrationView(generics.CreateAPIView):
    """
    API view for a new user to register.
    """
    serializer_class = UserRegistrationSerializer

class ProviderRegistrationView(generics.CreateAPIView):
    """
    API view for a new service provider to register.
    """
    serializer_class = ProviderRegistrationSerializer

class DeliveryExecutiveRegistrationView(generics.CreateAPIView):
    """
    API view for a new delivery executive to register.
    """
    serializer_class = DeliveryExecutiveRegistrationSerializer

# --- Authentication Views ---

class LoginView(APIView):
    """
    API view for a common login.
    Uses Django's built-in authentication system.
    Returns an auth token on successful login.
    """
    def post(self, request, *args, **kwargs):
        serializer = LoginSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = serializer.validated_data
        login(request, user)
        token, created = Token.objects.get_or_create(user=user)
        return Response({'token': token.key, 'role': user.role}, status=status.HTTP_200_OK)

class LogoutView(APIView):
    """
    API view for logging out a user.
    """
    def post(self, request):
        logout(request)
        return Response({'message': 'Logged out successfully'}, status=status.HTTP_200_OK)

# --- Profile and Address Management Views ---

class UserProfileView(generics.RetrieveUpdateAPIView):
    """
    API view to retrieve and update the user's profile.
    Only the authenticated user can access their own profile.
    """
    serializer_class = UserProfileSerializer
    permission_classes = [IsAuthenticated]

    def get_object(self):
        # Retrieves the UserProfile for the currently authenticated user.
        return self.request.user.user_profile

class AddressListCreateView(generics.ListCreateAPIView):
    """
    API view to list and create user addresses.
    """
    serializer_class = AddressSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        # Returns all addresses for the currently authenticated user.
        return self.request.user.user_profile.addresses.all()

    def perform_create(self, serializer):
        # Associates the new address with the current user's profile.
        serializer.save(user_profile=self.request.user.user_profile)

class AddressDetailView(generics.RetrieveUpdateDestroyAPIView):
    """
    API view to retrieve, update, or delete a specific address.
    """
    serializer_class = AddressSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        # Ensures a user can only interact with their own addresses.
        return self.request.user.user_profile.addresses.all()

# --- Service Exploration Views ---

class ServiceListView(generics.ListAPIView):
    """
    API view to list all available services.
    Users can browse and search for services.
    """
    serializer_class = ServiceSerializer
    queryset = Service.objects.all()