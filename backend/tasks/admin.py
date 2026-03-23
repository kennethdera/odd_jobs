from django.contrib import admin
from .models import Task

@admin.register(Task)
class TaskAdmin(admin.ModelAdmin):
    list_display = ['title', 'status', 'budget', 'date', 'createdAt']
    list_filter = ['status', 'date']
    search_fields = ['title', 'description']
