from rest_framework import serializers
from .models import CustomUser, UserProfile, ServiceProviderProfile, DeliveryExecutiveProfile, Address, Service

class UserRegistrationSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)
    confirm_password = serializers.CharField(write_only=True)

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
            role='user',
        )
        UserProfile.objects.create(user=user)
        return user

class ProviderRegistrationSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)
    confirm_password = serializers.CharField(write_only=True)

    class Meta:
        model = CustomUser
        fields = ['username', 'business_email', 'store_name', 'gst_id', 'password', 'confirm_password']

    def validate(self, data):
        if data['password'] != data['confirm_password']:
            raise serializers.ValidationError("Passwords do not match.")
        return data

    def create(self, validated_data):
        validated_data.pop('confirm_password')
        store_name = validated_data.pop('store_name')
        gst_id = validated_data.pop('gst_id')
        user = CustomUser.objects.create_user(
            username=validated_data['username'],
            email=validated_data['business_email'],
            password=validated_data['password'],
            role='provider'
        )
        ServiceProviderProfile.objects.create(user=user, store_name=store_name, gst_id=gst_id)
        return user

class DeliveryExecutiveRegistrationSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)
    confirm_password = serializers.CharField(write_only=True)

    class Meta:
        model = CustomUser
        fields = ['username', 'email', 'phone_number', 'aadhar_number', 'vehicle_type', 'vehicle_number', 'password', 'confirm_password']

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
            vehicle_number=vehicle_number,
        )
        return user

class LoginSerializer(serializers.Serializer):
    email = serializers.EmailField()
    password = serializers.CharField(write_only=True)

class AddressSerializer(serializers.ModelSerializer):
    class Meta:
        model = Address
        fields = ['street_address', 'city', 'state', 'pincode']

class UserProfileSerializer(serializers.ModelSerializer):
    addresses = AddressSerializer(many=True, read_only=True)
    username = serializers.CharField(source='user.username', read_only=True)
    class Meta:
        model = UserProfile
        fields = ['username', 'phone_number', 'addresses']

class ServiceSerializer(serializers.ModelSerializer):
    provider_name = serializers.CharField(source='provider.store_name', read_only=True)

    class Meta:
        model = Service
        fields = ['id', 'name', 'description', 'fixed_price', 'provider_name']
