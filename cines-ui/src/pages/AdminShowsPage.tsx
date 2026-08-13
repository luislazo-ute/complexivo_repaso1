import { useEffect, useState } from "react";
import {
  Container, Paper, Typography, TextField, Button, Stack,
  Table, TableHead, TableRow, TableCell, TableBody, IconButton, Alert
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

import { type Show, listShowsApi, createShowApi, updateShowApi, deleteShowApi } from "../api/shows.api";

export default function AdminShowsPage() {
  const [items, setItems] = useState<Show[]>([]);
  const [movie_tittle, setMovieTitle] = useState("");
  const [room, setRoom] = useState("");
  const [price, setPrice] = useState<number | null>(null);
  const [available_seats, setAvailableSeats] = useState<number | string>("");
  const [editId, setEditId] = useState<number | null>(null);
  const [error, setError] = useState("");

  const load = async () => {
    try {
      setError("");
      const data = await listShowsApi();
      setItems(data.results); // DRF paginado
    } catch {
      setError("No se pudo cargar shows. ¿Login? ¿Token admin?");
    }
  };

  useEffect(() => { load(); }, []);

  const save = async () => {
    try {
      setError("");

      if (!movie_tittle.trim()) return setError("Título requerido");
      if (!room.trim()) return setError("Sala requerida");
      if (price === null) return setError("Precio requerido");

      const parsedAvailableSeats = Number(available_seats);
      if (!Number.isFinite(parsedAvailableSeats) || parsedAvailableSeats < 0) {
        return setError("Asientos requeridos");
      }

      const data = {
        movie_tittle: movie_tittle.trim(),
        room: room.trim(),
        price: price,
        available_seats: parsedAvailableSeats,
      };

      const payload = JSON.stringify(data);

      if (editId !== null) {
        await updateShowApi(editId, payload);
      } else {
        await createShowApi(payload);
      }

      setMovieTitle("");
      setRoom("");
      setPrice(null);
      setAvailableSeats("");
      setEditId(null);

      await load();
    } catch {
      setError("No se pudo guardar show. ¿Token admin?");
    }
  };

  const startEdit = (m: Show) => {
    setEditId(m.id);
    setMovieTitle(m.movie_tittle);
    setRoom(m.room);
    setPrice(m.price);
    setAvailableSeats(m.available_seats);
  };

  const remove = async (id: number) => {
    try {
      setError("");
      await deleteShowApi(id);
      await load();
    } catch {
      setError("No se pudo eliminar show. Reservaciones asociadas? ¿Token admin?");
    }
  };

  return (
    <Container sx={{ mt: 3 }}>
      <Paper sx={{ p: 3 }}>
        <Typography variant="h5" sx={{ mb: 2 }}>Admin Shows (Privado)</Typography>

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

        <Stack direction={{ xs: "column", sm: "row" }} spacing={2} sx={{ mb: 2, alignItems: "stretch" }}>
          <TextField
            label="MovieTitle show"
            value={movie_tittle}
            onChange={(e) => setMovieTitle(e.target.value)}
            fullWidth
          />
          <TextField
            label="Sala"
            value={room}
            onChange={(e) => setRoom(e.target.value)}
            fullWidth
          />
          <TextField
            label="Precio"
            type="number"
            value={price ?? ""}
            onChange={(e) => setPrice(e.target.value === "" ? null : Number(e.target.value))}
            fullWidth
          />
          <TextField
            label="Asientos disponibles"
            type="number"
            value={available_seats}
            onChange={(e) => setAvailableSeats(e.target.value)}
            fullWidth
          />
          <Button variant="contained" onClick={save}>{editId ? "Actualizar" : "Crear"}</Button>
          <Button
            variant="outlined"
            onClick={() => {
              setMovieTitle("");
              setRoom("");
              setPrice(null);
              setAvailableSeats("");
              setEditId(null);
            }}
          >
            Limpiar
          </Button>
          <Button variant="outlined" onClick={load}>Refrescar</Button>
        </Stack>

        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>MovieTitle</TableCell>
              <TableCell>Room</TableCell>
              <TableCell>Price</TableCell>
              <TableCell>Available Seats</TableCell>
              <TableCell align="right">Acciones</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {items.map((m) => (
              <TableRow key={m.id}>
                <TableCell>{m.id}</TableCell>
                <TableCell>{m.movie_tittle}</TableCell>
                <TableCell>{m.room}</TableCell>
                <TableCell>{m.price}</TableCell>
                <TableCell>{m.available_seats}</TableCell>
                <TableCell align="right">
                  <IconButton onClick={() => startEdit(m)}><EditIcon /></IconButton>
                  <IconButton onClick={() => remove(m.id)}><DeleteIcon /></IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>
    </Container>
  );
}