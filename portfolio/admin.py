from django.contrib import admin
from .models import ContactMessage

class ContactMessageAdmin(admin.ModelAdmin):
    list_display = ('name','email','subject','created_at')
    list_filter = ('created_at',)
    ordering = ('-created_at',)
admin.site.register(ContactMessage, ContactMessageAdmin)
