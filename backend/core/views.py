from rest_framework import viewsets
from .models import Book
from .serializers import BookSerializer
from django.http import HttpResponse

class BookViewSet(viewsets.ModelViewSet):
    queryset = Book.objects.all()
    serializer_class = BookSerializer

def home(request):
    return HttpResponse("Welcome to ebarml Backend!")