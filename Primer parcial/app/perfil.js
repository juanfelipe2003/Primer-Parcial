import * as React from "react";
import { StyleSheet, View } from "react-native";
import {
  Avatar,
  Button,
  Chip,
  Drawer,
  List,
  Surface,
  Switch,
  Text
} from "react-native-paper";

export default function PantallaPerfil({ usuario, onLogout, modoOscuro, setModoOscuro }) {
  const [notificaciones, setNotificaciones] = React.useState(true);

  const [active, setActive] = React.useState("perfil");

  return (
    <Surface style={styles.container}>

<View style={styles.header}>
  <Avatar.Icon size={80} icon="account" />
  <Text style={styles.nombre}>
    {usuario?.nombre || usuario?.usuario || "Invitado"}
  </Text>
  <Chip icon="crown">Miembro Premium</Chip>
</View>
      <Drawer.Section title="Configuraciones">
        <Drawer.Item
          label="Perfil"
          icon="account"
          active={active === "perfil"}
          onPress={() => setActive("perfil")}
        />
        <Drawer.Item
          label="Notificaciones"
          icon="bell"
          active={active === "notificaciones"}
          onPress={() => setActive("notificaciones")}
        />
        <Drawer.Item
          label="Historial de Compras"
          icon="history"
          active={active === "historial"}
          onPress={() => setActive("historial")}
        />
      </Drawer.Section>

      <List.Item
        title="Modo oscuro"
        left={(props) => <List.Icon {...props} icon="theme-light-dark" />}
        right={() => (
          <Switch value={modoOscuro} onValueChange={setModoOscuro} />
        )}
      />
      <List.Item
        title="Recibir notificaciones"
        left={(props) => <List.Icon {...props} icon="bell-ring" />}
        right={() => (
          <Switch
            value={notificaciones}
            onValueChange={() => setNotificaciones(!notificaciones)}
          />
        )}
      />

      <Button
        mode="contained-tonal"
        style={{ marginTop: 20 }}
        onPress={onLogout}
      >
        Cerrar sesión
      </Button>
    </Surface>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  header: {
    alignItems: "center",
    marginBottom: 20,
  },
  nombre: {
    fontSize: 20,
    fontWeight: "bold",
    marginTop: 10,
  },
});