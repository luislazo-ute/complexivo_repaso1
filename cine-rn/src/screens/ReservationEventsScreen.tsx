import { useEffect, useState } from "react";
import { View, Text, TextInput, Pressable, FlatList, StyleSheet } from "react-native";
import { Picker } from "@react-native-picker/picker";

import { listReservationsApi } from "../api/reservations.api";
import { listReservationEventsApi, createReservationEventApi, deleteReservationEventApi } from "../api/reservationEvents.api";

import type { Reservation } from "../types/reservation";
import type { ReservationEvent } from "../types/reservationEvent";
import { toArray } from "../types/drf";

const EVENT_TYPES = ["creado", "confirmado", "cancelado", "chequeado"] as const;

export default function ReservationEventsScreen() {
  const [events, setEvents] = useState<ReservationEvent[]>([]);
  const [reservations, setReservations] = useState<Reservation[]>([]);

  const [selectedReservationId, setSelectedReservationId] = useState<Reservation["id"] | null>(null);
  const [selectedEventType, setSelectedEventType] = useState<(typeof EVENT_TYPES)[number]>("creado");

  const [note, setNote] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const loadAll = async (): Promise<void> => {
    try {
      setErrorMessage("");

      const [eventsData, reservationsData] = await Promise.all([
        listReservationEventsApi(),
        listReservationsApi(),
      ]);

      const eventsList = toArray(eventsData);
      const reservationsList = toArray(reservationsData);

      setEvents(eventsList);
      setReservations(reservationsList);

      if (selectedReservationId === null && reservationsList.length) setSelectedReservationId(reservationsList[0].id);
    } catch {
      setErrorMessage("No se pudo cargar info. ¿Token? ¿baseURL? ¿backend encendido?");
    }
  };

  useEffect(() => { loadAll(); }, []);

  const createService = async (): Promise<void> => {
    try {
      setErrorMessage("");

      if (selectedReservationId === null) return setErrorMessage("Seleccione una reserva");

      const trimmedNote = note.trim() ? note.trim() : undefined;

      const createdEvent = await createReservationEventApi({
        reservation_id: selectedReservationId,
        event_type: selectedEventType,
        note: trimmedNote,
      });

      setEvents((prev) => [createdEvent, ...prev]);
      setNote("");
    } catch {
      setErrorMessage("No se pudo crear el evento de reserva");
    }
  };

  const removeService = async (id: string): Promise<void> => {
    try {
      setErrorMessage("");
      await deleteReservationEventApi(id);
      setEvents((prev) => prev.filter((event) => event.id !== id));
    } catch {
      setErrorMessage("No se pudo eliminar el evento");
    }
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={events}
        keyExtractor={(item) => item.id}
        style={styles.list}
        ListHeaderComponent={
          <View>
            <Text style={styles.title}>Eventos de Reservas</Text>
            {!!errorMessage && <Text style={styles.error}>{errorMessage}</Text>}

            <Text style={styles.label}>Reserva</Text>
            <View style={styles.pickerWrap}>
              <Picker
                selectedValue={selectedReservationId ?? ""}
                onValueChange={(value) => setSelectedReservationId(value as Reservation["id"])}
                dropdownIconColor="#58a6ff"
                style={styles.picker}
              >
                {reservations.map((v) => (
                  <Picker.Item key={v.id} label={`${v.status} - ${v.customer_name}`} value={v.id} />
                ))}
              </Picker>
            </View>

            <Text style={styles.label}>Tipo de evento</Text>
            <View style={styles.pickerWrap}>
              <Picker
                selectedValue={selectedEventType}
                onValueChange={(value) => setSelectedEventType(value as (typeof EVENT_TYPES)[number])}
                dropdownIconColor="#58a6ff"
                style={styles.picker}
              >
                {EVENT_TYPES.map((eventType) => (
                  <Picker.Item key={eventType} label={eventType} value={eventType} />
                ))}
              </Picker>
            </View>

            <Text style={styles.label}>Notas (opcional)</Text>
            <TextInput
              placeholder="Notas"
              placeholderTextColor="#8b949e"
              value={note}
              onChangeText={setNote}
              style={styles.input}
            />

            <Pressable onPress={createService} style={[styles.btn, { marginBottom: 12 }]}>
              <Text style={styles.btnText}>Crear evento</Text>
            </Pressable>

            <Pressable onPress={loadAll} style={[styles.btn, { marginBottom: 12 }]}>
              <Text style={styles.btnText}>Refrescar</Text>
            </Pressable>
          </View>
        }
        renderItem={({ item }) => (
          <View style={styles.row}>
            <View style={{ flex: 1, marginRight: 10 }}>
              <Text style={styles.rowText} numberOfLines={1}>Reserva ID: {item.reservation_id}</Text>
              <Text style={styles.rowSub} numberOfLines={1}>Evento: {item.event_type}</Text>
              {!!item.note && <Text style={styles.rowSub} numberOfLines={1}>Notas: {item.note}</Text>}
              {!!item.date && <Text style={styles.rowSub} numberOfLines={1}>Fecha: {item.date}</Text>}
            </View>

            <Pressable onPress={() => removeService(item.id)}>
              <Text style={styles.del}>Eliminar</Text>
            </Pressable>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0d1117", padding: 16 },
  title: { color: "#58a6ff", fontSize: 22, fontWeight: "800", marginBottom: 10 },
  error: { color: "#ff7b72", marginBottom: 10 },
  label: { color: "#8b949e", marginBottom: 6, marginTop: 6 },

  pickerWrap: {
    backgroundColor: "#161b22",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#30363d",
    marginBottom: 10,
    overflow: "hidden",
  },
  picker: { color: "#c9d1d9" },

  input: {
    backgroundColor: "#161b22",
    color: "#c9d1d9",
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#30363d",
  },

  btn: { backgroundColor: "#21262d", borderColor: "#58a6ff", borderWidth: 1, padding: 12, borderRadius: 8 },
  btnText: { color: "#58a6ff", textAlign: "center", fontWeight: "700" },
  list: { flex: 1 },

  row: {
    backgroundColor: "#161b22",
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#30363d",
  },
  rowText: { color: "#c9d1d9", fontWeight: "800" },
  rowSub: { color: "#8b949e", marginTop: 2 },
  del: { color: "#ff7b72", fontWeight: "800" },
});