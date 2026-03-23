from rest_framework import serializers
from .models import Task

class TaskSerializer(serializers.ModelSerializer):
    postedBy = serializers.SerializerMethodField()

    class Meta:
        model = Task
        fields = [
            "id",
            "title",
            "description",
            "budget",
            "status",
            "postedBy",
            "date",
            "time",
            "location",
            "createdAt",
        ]

    def get_postedBy(self, obj):
        return {
            "firstName": obj.postedBy.first_name,
            "lastName": obj.postedBy.last_name,
        }

