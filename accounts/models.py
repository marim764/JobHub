from django.db import models
from django.contrib.auth.models import User


#============ admin and user choice model in sign up ===========
class Profile(models.Model):
    ROLE_CHOICES = [
        ("User", "User"),
        ("Admin", "Admin"),
    ]

    user = models.OneToOneField(User, on_delete=models.CASCADE)
    role = models.CharField(max_length=20, choices=ROLE_CHOICES, default="User")
    admin_id = models.CharField(max_length=50, null=True, blank=True)

    def __str__(self):
        return f"{self.user.username} - {self.role}"



# Create your models here.
