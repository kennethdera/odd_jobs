from django.db import models
from django.contrib.auth.models import User

class Task(models.Model):
    title = models.CharField(max_length=200)
    description = models.TextField()
    budget = models.DecimalField(max_digits=10, decimal_places=2)
    status = models.CharField(max_length=20, choices=[
        ('open', 'Open'),
        ('assigned', 'Assigned'),
        ('completed', 'Completed'),
    ], default='open')
    postedBy = models.ForeignKey(User, on_delete=models.CASCADE, related_name='posted_tasks')
    date = models.DateField()
    time = models.CharField(max_length=100)
    location = models.JSONField()  # {'city': '', 'state': ''}
    createdAt = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-createdAt']

    def __str__(self):
        return self.title
