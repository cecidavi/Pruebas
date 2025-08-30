from django.shortcuts import render

from rest_framework import viewsets, permissions
from .models import Empleado
from .serializers import EmpleadoSerializer

class EmpleadoViewSet(viewsets.ModelViewSet):
    """
    CRUD de empleados:
    - GET    /api/empleados/           (listar)
    - POST   /api/empleados/           (crear)
    - GET    /api/empleados/{id}/      (detalle)
    - PATCH  /api/empleados/{id}/      (actualizar parcial)
    - PUT    /api/empleados/{id}/      (actualizar total)
    - DELETE /api/empleados/{id}/      (eliminar)
    """
    queryset = Empleado.objects.all()
    serializer_class = EmpleadoSerializer
    permission_classes = [permissions.IsAuthenticated]  # exige JWT
    search_fields = ["nombre", "apellido", "email", "puesto"]
    ordering_fields = ["id", "nombre", "apellido", "fecha_ingreso"]
    ordering = ["-id"]

