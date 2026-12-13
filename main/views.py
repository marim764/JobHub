from django.shortcuts import get_object_or_404, render, redirect
from django.contrib.auth.decorators import login_required
from django.shortcuts import render, redirect, get_object_or_404
from django.http import JsonResponse
from django.views.decorators.http import require_POST
from .models import Job, Application

def home(request):
    return render(request, 'home.html')

@login_required(login_url="login")
def jobs(request):
    all_jobs = Job.objects.all()
    return render(request, 'job-list.html', {'jobs': all_jobs})

@login_required(login_url="login")
def job_details(request, job_id):
    job = get_object_or_404(Job, id=job_id)
    return render(request, 'Job_Details.html', {'job': job})

@login_required(login_url="login")
def admin_jobs(request):
    my_jobs = Job.objects.filter(created_by=request.user)
    return render(request, 'Admin_Job_List.html', {'jobs': my_jobs})

@login_required(login_url="login")
def search(request):
    return render(request, 'search.html')

@login_required(login_url="login")
def search_results(request):
    return render(request, 'search-results.html')

@login_required(login_url="login")
def application_form(request):
    if request.method == 'POST':
        job_id = request.POST.get('job_id')
        first_name = request.POST.get('first_name')
        last_name = request.POST.get('last_name')
        age = request.POST.get('age')
        year_experience = request.POST.get('year_experience')
        describe_self = request.POST.get('describe_self')
        notes = request.POST.get('notes')

        job = get_object_or_404(Job, id=job_id)

        Application.objects.create(
            user=request.user,
            job=job,
            first_name=first_name,
            last_name=last_name,
            age=age,
            year_experience=year_experience,
            describe_self=describe_self,
            notes=notes
        )
        return redirect('applied_jobs')

    return render(request, 'Job_application.html')

@login_required(login_url="login")
def applied_jobs(request):
    applications = Application.objects.filter(user=request.user).select_related('job')
    return render(request, 'Applied_jobs.html', {'applications': applications})

@login_required(login_url='login')
def edit_job(request):
    if request.user.profile.role != 'Admin':
        return redirect('home')
    job = get_object_or_404(Job, pk=request.GET.get('id') or request.POST.get('job_id'))
    if request.method == 'POST':
        job.title       = request.POST.get('job_title')
        job.company     = request.POST.get('company_name')
        job.location    = request.POST.get('location')
        job.type        = request.POST.get('job_type')
        job.salary      = request.POST.get('salary') or None
        job.status      = request.POST.get('job_status')
        job.experience  = request.POST.get('experience') or None
        job.description = request.POST.get('description')
        job.requirements= request.POST.get('requirements')
        job.applicationUrl = request.POST.get('job_link') or None
        job.save()
        return redirect('admin_jobs')
    return render(request, 'Edit_Job.html', {'job': job})

@login_required(login_url='login')
def add_job(request):
    if request.user.profile.role != 'Admin':
        return redirect('home')
    if request.method == 'POST':
        Job.objects.create(
            title=request.POST.get('job_title'),
            company=request.POST.get('company_name'),
            location=request.POST.get('location'),
            type=request.POST.get('job_type'),
            salary=request.POST.get('salary') or None,
            status=request.POST.get('job_status'),
            experience=request.POST.get('experience') or None,
            description=request.POST.get('description'),
            requirements=request.POST.get('requirements'),
            applicationUrl=request.POST.get('job_link') or None,
            created_by=request.user,
        )
        return redirect('admin_jobs')
    return render(request, 'Add_job.html')

@login_required(login_url='login')
@require_POST
def delete_job(request):
    if request.user.profile.role != 'Admin':
        return JsonResponse({'error': 'Forbidden'}, status=403)
    job = get_object_or_404(Job, pk=request.POST.get('job_id'))
    Application.objects.filter(job=job).update(apply_status='Closed')
    job.delete()
    return JsonResponse({'success': True})

def job_search_api(request):
    query = request.GET.get('q', '')
    location = request.GET.get('location', '')
    job_type = request.GET.get('type', '')
    min_exp = request.GET.get('min_exp', '')

    jobs = Job.objects.all()

    if query:
        jobs = jobs.filter(title__icontains=query) | jobs.filter(company__icontains=query)
    
    if location:
        jobs = jobs.filter(location__icontains=location)
    
    if job_type:
        jobs = jobs.filter(type=job_type)
    
    if min_exp:
        try:
            jobs = jobs.filter(experience__gte=int(min_exp))
        except ValueError:
            pass

    jobs_list = []
    for job in jobs:
        jobs_list.append({
            'id': job.id,
            'title': job.title,
            'company': job.company,
            'location': job.location,
            'type': job.get_type_display(),
            'salary': job.salary,
            'experience': job.experience,
            'status': job.get_status_display(),
        })

    return JsonResponse({'jobs': jobs_list})

