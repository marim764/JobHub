from django.db import models
from django.contrib.auth.models import User


#===============job attributes================
class Job(models.Model):

    JOB_TYPE_CHOICES = [
        ("REMOTE", "Remote"),
        ("OFFICE", "Office"),
    ]
    JOB_STATUS_CHOICES = [
        ("OPEN", "Open"),
        ("CLOSED", "Closed")
    ]
    title = models.CharField(max_length=100)
    company = models.CharField(max_length=100)
    location = models.CharField(max_length=100)
    type = models.CharField(max_length=20, choices=JOB_TYPE_CHOICES)   
    salary = models.IntegerField(null=True, blank=True)
    status = models.CharField(max_length=50, default="OPEN", choices=JOB_STATUS_CHOICES)
    experience = models.IntegerField(null=True, blank=True)
    description = models.TextField()
    requirements = models.TextField()
    applicationUrl = models.URLField(null=True, blank=True)
    created_by = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, blank=True, related_name='created_jobs')
    def __str__(self):
        return self.title
    
#=================application form attributes===========
class Application(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    job = models.ForeignKey(Job, on_delete=models.CASCADE)

    first_name = models.CharField(max_length=100)
    last_name = models.CharField(max_length=100)
    age = models.IntegerField()
    year_experience = models.IntegerField(null=True, blank=True)
    describe_self = models.TextField()
    notes = models.TextField(null=True, blank=True)

    applied_date = models.DateTimeField(auto_now_add=True)
    apply_status = models.CharField(max_length=50, default="Pending")

    def __str__(self):
        return f"{self.user.username} - {self.job.title}"
    


# Create your models here.
