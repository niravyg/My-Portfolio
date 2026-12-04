from django.shortcuts import render,redirect
from .forms import ContactForm
from django.contrib import messages


def home(request):
    return render(request,'home.html')
def about(request):
    return render(request,'about.html')    
def contect(request):   
    if request.method == 'POST':
        form = ContactForm(request.POST)
        if form.is_valid():
            form.save()
            messages.success(request,"Thanks! Your message was sent. ")
            return redirect('contact')
    else:
        form = ContactForm()
    return render(request, 'contact.html',{'form':form})                             