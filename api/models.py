from django.db import models

# Create your models here.

class broker_user(models.Model):
    name = models.CharField(max_length=100)
    email = models.EmailField()
    password = models.CharField(max_length=50)

    def __str__(self):
        return self.name

class insurance_user(models.Model):
    name = models.CharField(max_length=100)
    email = models.EmailField()
    password = models.CharField(max_length=50)

    def __str__(self):
        return self.name
    
class insurance_details(models.Model):
    STATUS_CHOICES = [
        ('pending', 'Pending'),
        ('under_review', 'Under Review'),
        ('completed', 'Completed'),
    ]
    
    name=models.CharField(max_length=100)
    address=models.CharField(max_length=200)
    locationwithincode=models.CharField(max_length=200)
    business=models.CharField(max_length=200)
    occupany=models.CharField(max_length=100)
    expiringinsurerandpolicynumber=models.CharField(max_length=100)
   
    claimstatus = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default='pending'
    )
    policyperiod=models.IntegerField()
    sumunsured=models.IntegerField()
    
    def __str__(self):
        return self.name
    
from django.db import models

class insurance_data(models.Model):
    name = models.CharField(max_length=100)
    address = models.CharField(max_length=200)
    
    extra_data = models.JSONField(null=True, blank=True)

    def __str__(self):
        return self.name
    
    

    
    