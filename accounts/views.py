from django.shortcuts import render, redirect
from django.contrib.auth.models import User
from django.contrib.auth import authenticate, login as auth_login, logout as auth_logout
from django.contrib import messages
from .models import Profile


def signup(request):
    if request.method == "POST":
        username = request.POST.get("username")
        email = request.POST.get("email")
        password = request.POST.get("password")
        role = request.POST.get("role")
        admin_id = request.POST.get("admin_id")

        if User.objects.filter(username=username).exists():
            messages.error(request, "Username already taken")
            return redirect("signup")

        user = User.objects.create_user(
            username=username,
            email=email,
            password=password
        )

        Profile.objects.create(
            user=user,
            role=role,
            admin_id=admin_id
        )

        messages.success(request, "Account created successfully. Please login.")
        return redirect("login")

    return render(request, "sign-up.html")


def login_view(request):
    if request.method == "POST":
        username = request.POST.get("username")
        password = request.POST.get("password")

        user = authenticate(request, username=username, password=password)

        if user is not None:
            try:
                profile = user.profile
            except Profile.DoesNotExist:
                messages.error(request, "Please sign up first.")
                return redirect("signup")

            auth_login(request, user)
            return redirect("home")

        messages.error(request, "Invalid username or password")
        return redirect("login")

    return render(request, "login.html")

def logout_view(request):
    auth_logout(request)
    return redirect("login")


# Create your views here.
