from rest_framework import serializers

class MovieCatalogSerializer(serializers.Serializer):
    movie_title = serializers.CharField(max_length=120)
    description = serializers.CharField(required=False, allow_blank=True)
    base_price = serializers.IntegerField(required=False)
    rating = serializers.CharField(required=False, allow_blank=True)
    is_active = serializers.BooleanField(default=True)

class eventType:
        CREATED = "creado"
        CONFIRMED = "confirmado"
        CANCELED = "cancelado"
        CHECKED_IN = "chequeado"

        CHOICES = [
            (CREATED, "Creado"),
            (CONFIRMED, "Confirmado"),
            (CANCELED, "Cancelado"),
            (CHECKED_IN, "chequeado"),
        ]

class ReservationEventSerializer(serializers.Serializer):
    reservation_id = serializers.IntegerField()        # ID de Vehiculo (Postgres)
    event_type = serializers.ChoiceField(
            choices=eventType.CHOICES,
            default=eventType.CREATED
        )      # ObjectId (string) de service_types
    date = serializers.CharField(required=False, allow_blank=True)    # No se envía desde el cliente; el backend asigna la fecha actual al crear
    note = serializers.CharField(required=False, allow_blank=True)
    created_at = serializers.DateTimeField(required=False)