from django.db import models
from django.contrib.auth.models import AbstractBaseUser, BaseUserManager, PermissionsMixin
from django.db.models.signals import post_save
from django.dispatch import receiver

# Custom User Manager to handle user and superuser creation with our custom fields.
class CustomUserManager(BaseUserManager):
    def create_user(self, email, password=None, **extra_fields):
        if not email:
            raise ValueError('The Email field must be set')
        email = self.normalize_email(email)
        user = self.model(email=email, **extra_fields)
        user.set_password(password)
        user.save(using=self._db)
        return user

    def create_superuser(self, email, password=None, **extra_fields):
        extra_fields.setdefault('is_staff', True)
        extra_fields.setdefault('is_superuser', True)
        extra_fields.setdefault('is_active', True)

        if extra_fields.get('is_staff') is not True:
            raise ValueError('Superuser must have is_staff=True.')
        if extra_fields.get('is_superuser') is not True:
            raise ValueError('Superuser must have is_superuser=True.')
        
        return self.create_user(email, password, **extra_fields)

# Custom User Model to handle all roles (User, ServiceProvider, DeliveryExecutive).
class CustomUser(AbstractBaseUser, PermissionsMixin):
    ROLE_CHOICES = (
        ('user', 'User'),
        ('provider', 'Service Provider'),
        ('delivery', 'Delivery Executive'),
        ('superuser', 'Superuser'),
    )
    email = models.EmailField(unique=True, null=False, blank=False)
    username = models.CharField(max_length=150, unique=True)
    role = models.CharField(max_length=20, choices=ROLE_CHOICES, default='user')
    is_active = models.BooleanField(default=True)
    is_staff = models.BooleanField(default=False)
    is_superuser = models.BooleanField(default=False)

    objects = CustomUserManager()

    USERNAME_FIELD = 'email'
    REQUIRED_FIELDS = ['username'] # 'role' is not a required field for `createsuperuser`

    def __str__(self):
        return self.email

# Profile models to store role-specific details.
class UserProfile(models.Model):
    user = models.OneToOneField(CustomUser, on_delete=models.CASCADE, primary_key=True, related_name='user_profile')
    phone_number = models.CharField(max_length=15, blank=True, null=True)

class ServiceProviderProfile(models.Model):
    user = models.OneToOneField(CustomUser, on_delete=models.CASCADE, primary_key=True, related_name='provider_profile')
    store_name = models.CharField(max_length=255)
    gst_id = models.CharField(max_length=15, unique=True, blank=True, null=True)
    business_email = models.EmailField(unique=True)
    is_verified = models.BooleanField(default=False)

class DeliveryExecutiveProfile(models.Model):
    user = models.OneToOneField(CustomUser, on_delete=models.CASCADE, primary_key=True, related_name='delivery_profile')
    phone_number = models.CharField(max_length=15, unique=True)
    aadhar_number = models.CharField(max_length=12, unique=True)
    vehicle_type = models.CharField(max_length=50)
    vehicle_number = models.CharField(max_length=20, unique=True)
    is_verified = models.BooleanField(default=False)

# New model for user addresses.
class Address(models.Model):
    user_profile = models.ForeignKey(UserProfile, on_delete=models.CASCADE, related_name='addresses')
    street_address = models.CharField(max_length=255)
    city = models.CharField(max_length=100)
    state = models.CharField(max_length=100)
    pincode = models.CharField(max_length=10)
    is_default = models.BooleanField(default=False)

    def __str__(self):
        return f"{self.street_address}, {self.city}"

# New model for services offered by providers.
class Service(models.Model):
    name = models.CharField(max_length=100)
    description = models.TextField()
    fixed_price = models.DecimalField(max_digits=10, decimal_places=2)
    category = models.CharField(max_length=100)
    provider = models.ForeignKey(ServiceProviderProfile, on_delete=models.CASCADE, related_name='services')

    def __str__(self):
        return self.name