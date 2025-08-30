from django.db import models

from django.db import models

class Empleado(models.Model):
    nombre = models.CharField(max_length=120)
    apellido = models.CharField(max_length=120)
    email = models.EmailField(unique=True)
    puesto = models.CharField(max_length=120, blank=True)
    activo = models.BooleanField(default=True)
    fecha_ingreso = models.DateField(null=True, blank=True)

    class Meta:
        ordering = ["-id"]

    def __str__(self):
        return f"{self.nombre} {self.apellido}"
