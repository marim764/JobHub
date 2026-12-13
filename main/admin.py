from django.contrib import admin
from .models import Job, Application
from accounts.models import Profile
from django.contrib.auth.models import User
from django import forms

class JobAdminForm(forms.ModelForm):
    class Meta:
        model = Job
        fields = '__all__'

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        admin_profiles = Profile.objects.filter(role="Admin").select_related('user')
        choices = [('', '---------')] + [
            (p.user.id, f"{p.admin_id} — {p.user.username}")
            for p in admin_profiles
        ]
        self.fields['created_by'].widget = forms.Select(choices=choices)

class JobAdmin(admin.ModelAdmin):
    form = JobAdminForm

admin.site.register(Job, JobAdmin)
admin.site.register(Application)
# Register your models here.
