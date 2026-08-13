from rest_framework import viewsets
from rest_framework.permissions import AllowAny
from django_filters.rest_framework import DjangoFilterBackend
from rest_framework.filters import SearchFilter, OrderingFilter
from .models import Show, Reservation
from .serializers import ShowSerializer, ReservationSerializer
from .permissions import IsAdminOrReadOnly

class ShowViewSet(viewsets.ModelViewSet):
    queryset = Show.objects.all().order_by("id")
    serializer_class = ShowSerializer
    permission_classes = [IsAdminOrReadOnly]
    filter_backends = [DjangoFilterBackend, SearchFilter, OrderingFilter]
    search_fields = ["movie_tittle"]
    ordering_fields = ["id", "movie_tittle", "room", "price", "available_seats"]

class ReservationViewSet(viewsets.ModelViewSet):
    queryset = Reservation.objects.select_related("show").all().order_by("-id")
    serializer_class = ReservationSerializer
    permission_classes = [IsAdminOrReadOnly]
    filter_backends = [DjangoFilterBackend, SearchFilter, OrderingFilter]
    filterset_fields = ["show"]
    search_fields = ["customer_name", "status", "show_movie_tittle"]
    ordering_fields = ["id", "seats", "customer_name", "status", "created_at"]

    def get_queryset(self):
        qs = super().get_queryset()
        seats_min = self.request.query_params.get("seats_min")
        seats_max = self.request.query_params.get("seats_max")
        if seats_min:
            qs = qs.filter(seats__gte=int(seats_min))
        if seats_max:
            qs = qs.filter(seats__lte=int(seats_max))
        return qs

    def get_permissions(self):
        if self.action == "list":
            return [AllowAny()]
        return super().get_permissions()