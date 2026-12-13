from django.urls import path
from . import views

urlpatterns = [
    # Home
    path('', views.home, name='home'),

    # Jobs
    path('jobs/', views.jobs, name='job_list'),
    path('job-details/<int:job_id>/', views.job_details, name='job_details'),

    # Search
    path('search/', views.search, name='search'),
    path('search-results/', views.search_results, name='search_results'),
    path('api/jobs/search/', views.job_search_api, name='job_search_api'),


    # Application
    path('application-form/', views.application_form, name='application_form'),
    path('applied-jobs/', views.applied_jobs, name='applied_jobs'),

    # Admin Jobs
    path('admin-jobs/', views.admin_jobs, name='admin_jobs'),
    path('edit-job/', views.edit_job, name='edit_job'),
    path('add-job/', views.add_job, name='add_job'),
    path('delete-job/', views.delete_job, name='delete_job'),
]
