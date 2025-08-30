from django.contrib import admin
from .models import Empleado

@admin.register(Empleado)
class EmpleadoAdmin(admin.ModelAdmin):
    list_display = ("id", "nombre", "apellido", "email", "puesto", "activo", "fecha_ingreso")
    search_fields = ("nombre", "apellido", "email", "puesto")
    list_filter = ("activo", "puesto")
    ordering = ("-id",)
