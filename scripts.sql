CREATE USER cines_user WITH PASSWORD 'admin123';
CREATE DATABASE cines_db OWNER cines_user;

\c cines_db

ALTER SCHEMA public OWNER TO cines_user;
GRANT ALL ON SCHEMA public TO cines_user;
GRANT CREATE ON SCHEMA public TO cines_user;

ALTER DEFAULT PRIVILEGES FOR USER cines_user IN SCHEMA public
GRANT ALL ON TABLES TO cines_user;

ALTER DEFAULT PRIVILEGES FOR USER cines_user IN SCHEMA public
GRANT ALL ON SEQUENCES TO cines_user;

ALTER DEFAULT PRIVILEGES FOR USER cines_user IN SCHEMA public
GRANT ALL ON FUNCTIONS TO cines_user;


mkdir cines_api
cd cines_api
python3 -m venv venv
source venv/bin/activate
django-admin startproject config .
python manage.py startapp gestion


vehiculos ---- cine

catalog ------ gestion

Marca ----- Show

     nombre ---> movie_tittle
                    room
                    price
                    available_seats
Vehiculo ----- Reservation
    marca ----- show
    modelo ---- customer_name
    anio ---- seats
    placa ----- status
      color ---eliminado
    creado_en ----- created_at

movie_catalog (cartelera ):--service_type
MovieCatalog ----- -ServiceType
movie-catalogs-----service-types

movie_title string-----name
genre string------description
duration_min int -----base_price
rating string
is_active bool

reservation_event (eventos operativos):vehicle_service
ReservationEvent-------- VehicleService
reservation-events------vehicle-services

reservation_id long -----vehiculo_id
event_type string (CREATED, CONFIRMED, CANCELLED, CHECKED_IN)
----service_type_id
source string (WEB, MOBILE, SYSTEM)--date
note string----kilometers
created_at date----cost


