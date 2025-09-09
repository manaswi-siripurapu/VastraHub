from rest_framework import serializers
from django.contrib.auth import authenticate
from .models import CustomUser, UserProfile, ServiceProviderProfile, DeliveryExecutiveProfile, Address, Service

# --- Profile Management Serializers ---

class AddressSerializer(serializers.ModelSerializer):
    class Meta:
        model = Address
        fields = ['id', 'street_address', 'city', 'state', 'pincode', 'is_default']

class UserProfileSerializer(serializers.ModelSerializer):
    addresses = AddressSerializer(many=True, read_only=True)
    
    class Meta:
        model = UserProfile
        fields = ['phone_number', 'addresses']

# --- Service Exploration Serializer ---

class ServiceSerializer(serializers.ModelSerializer):
    provider_name = serializers.CharField(source='provider.store_name', read_only=True)

    class Meta:
        model = Service
        fields = ['id', 'name', 'description', 'fixed_price', 'category', 'provider_name']

# --- Registration and Login Serializers (unchanged from last step) ---

class UserRegistrationSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, required=True, style={'input_type': 'password'})
    confirm_password = serializers.CharField(write_only=True, required=True, style={'input_type': 'password'})
    class Meta:
        model = CustomUser
        fields = ['username', 'email', 'password', 'confirm_password']
    def validate(self, data):
        if data['password'] != data['confirm_password']:
            raise serializers.ValidationError("Passwords do not match.")
        return data
    def create(self, validated_data):
        validated_data.pop('confirm_password')
        user = CustomUser.objects.create_user(
            username=validated_data['username'],
            email=validated_data['email'],
            password=validated_data['password'],
            role='user'
        )
        UserProfile.objects.create(user=user)
        return user

class ProviderRegistrationSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, required=True, style={'input_type': 'password'})
    confirm_password = serializers.CharField(write_only=True, required=True, style={'input_type': 'password'})
    store_name = serializers.CharField(required=True)
    gst_id = serializers.CharField(required=False, allow_blank=True)
    business_email = serializers.EmailField(required=True)
    class Meta:
        model = CustomUser
        fields = ['username', 'password', 'confirm_password', 'store_name', 'gst_id', 'business_email']
    def validate(self, data):
        if data['password'] != data['confirm_password']:
            raise serializers.ValidationError("Passwords do not match.")
        return data
    def create(self, validated_data):
        validated_data.pop('confirm_password')
        store_name = validated_data.pop('store_name')
        gst_id = validated_data.pop('gst_id')
        business_email = validated_data.pop('business_email')
        user = CustomUser.objects.create_user(
            username=validated_data['username'],
            email=business_email,
            password=validated_data['password'],
            role='provider'
        )
        ServiceProviderProfile.objects.create(
            user=user,
            store_name=store_name,
            gst_id=gst_id,
            business_email=business_email
        )
        return user

class DeliveryExecutiveRegistrationSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, required=True, style={'input_type': 'password'})
    confirm_password = serializers.CharField(write_only=True, required=True, style={'input_type': 'password'})
    phone_number = serializers.CharField(required=True)
    aadhar_number = serializers.CharField(required=True)
    vehicle_type = serializers.CharField(required=True)
    vehicle_number = serializers.CharField(required=True)
    class Meta:
        model = CustomUser
        fields = ['username', 'email', 'password', 'confirm_password', 'phone_number', 'aadhar_number', 'vehicle_type', 'vehicle_number']
    def validate(self, data):
        if data['password'] != data['confirm_password']:
            raise serializers.ValidationError("Passwords do not match.")
        return data
    def create(self, validated_data):
        validated_data.pop('confirm_password')
        phone_number = validated_data.pop('phone_number')
        aadhar_number = validated_data.pop('aadhar_number')
        vehicle_type = validated_data.pop('vehicle_type')
        vehicle_number = validated_data.pop('vehicle_number')
        user = CustomUser.objects.create_user(
            username=validated_data['username'],
            email=validated_data['email'],
            password=validated_data['password'],
            role='delivery'
        )
        DeliveryExecutiveProfile.objects.create(
            user=user,
            phone_number=phone_number,
            aadhar_number=aadhar_number,
            vehicle_type=vehicle_type,
            vehicle_number=vehicle_number
        )
        return user

class LoginSerializer(serializers.Serializer):
    email = serializers.EmailField()
    password = serializers.CharField(write_only=True)
    def validate(self, data):
        user = authenticate(email=data['email'], password=data['password'])
        if user and user.is_active:
            return user
        raise serializers.ValidationError("Invalid credentials.")
