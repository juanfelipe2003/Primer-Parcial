import { LinearGradient } from "expo-linear-gradient";
import * as React from "react";
import { Alert, ImageBackground, StyleSheet, View } from "react-native";
import {
  Button,
  Checkbox,
  Snackbar,
  Surface,
  Text,
  TextInput
} from "react-native-paper";

export default function PantallaLogin({ onLogin, setIndice }) {
  const [modoRegistro, setModoRegistro] = React.useState(false);

  const [usuario, setUsuario] = React.useState("");
  const [contrasena, setContrasena] = React.useState("");
  const [confirmar, setConfirmar] = React.useState("");

  const [nombre, setNombre] = React.useState("");
  const [telefono, setTelefono] = React.useState("");
  const [direccion, setDireccion] = React.useState("");
  const [preferencias, setPreferencias] = React.useState({
    ropa: false,
    calzado: false,
    accesorios: false,
  });

  const [mensaje, setMensaje] = React.useState("");
  const [visible, setVisible] = React.useState(false);
  const [colorSnack, setColorSnack] = React.useState("red");

  const mostrarSnack = (texto, tipo = "error") => {
    setMensaje(texto);
    setColorSnack(tipo === "ok" ? "#22c55e" : "#dc2626");
    setVisible(true);
  };

  const manejarLogin = () => {
    if (!usuario.trim() || !contrasena.trim()) {
      mostrarSnack("⚠ Completa todos los campos.");
      return;
    }

    if (contrasena.length < 8) {
      mostrarSnack("❌ La contraseña debe tener al menos 8 caracteres.");
      return;
    }

    onLogin({ nombre: usuario, usuario });
    mostrarSnack("✅ Inicio de sesión exitoso", "ok");
    if (setIndice) setIndice(5);
  };

  const manejarRegistro = () => {
    if (
      !nombre.trim() ||
      !telefono.trim() ||
      !direccion.trim() ||
      !usuario.trim() ||
      !contrasena.trim() ||
      !confirmar.trim()
    ) {
      mostrarSnack("⚠ Todos los campos son obligatorios.");
      return;
    }

    if (contrasena.length < 8) {
      mostrarSnack("❌ La contraseña debe tener al menos 8 caracteres.");
      return;
    }

    if (contrasena !== confirmar) {
      mostrarSnack("❌ Las contraseñas no coinciden.");
      return;
    }

    Alert.alert(
      "🎉 Registro exitoso",
    `Bienvenido/a ${nombre}. Tu usuario es: ${usuario}`,
      [{ text: "OK" }]
    );

    onLogin({ nombre, usuario, telefono, direccion, preferencias });
    if (setIndice) setIndice(5);
  };

  return (
    <ImageBackground
      source={require("../assets/images/fondo 5.jpg")}
      style={estilos.fondo}
      resizeMode="cover"
    >
      <View style={estilos.contenedor}>
        <Surface style={estilos.surface} elevation={3}>
          <Text variant="titleLarge" style={estilos.titulo}>
            {modoRegistro ? "Crear cuenta" : "Iniciar sesión"}
          </Text>

          {modoRegistro && (
            <>
              <TextInput
                label="Nombre completo"
                value={nombre}
                onChangeText={setNombre}
                style={estilos.input}
              />
              <TextInput
                label="Teléfono"
                value={telefono}
                onChangeText={setTelefono}
                keyboardType="phone-pad"
                style={estilos.input}
              />
              <TextInput
                label="Dirección"
                value={direccion}
                onChangeText={setDireccion}
                style={estilos.input}
              />
            </>
          )}
<TextInput
  label="Usuario (ej: Lara25)"
  value={usuario}
  onChangeText={setUsuario}
  autoCapitalize="none"
  style={estilos.input}
  theme={{ colors: { text: "black", placeholder: "gray" } }} 
/>

<TextInput
  label="Contraseña"
  value={contrasena}
  onChangeText={setContrasena}
  secureTextEntry
  style={estilos.input}
  theme={{ colors: { text: "black", placeholder: "gray" } }} 
/>

          {modoRegistro && (
            <>
             <TextInput
  label="Confirmar contraseña"
  value={confirmar}
  onChangeText={setConfirmar}
  secureTextEntry
  style={estilos.input}
  theme={{ colors: { text: "black", placeholder: "gray" } }} 
/>

              <Text variant="titleMedium" style={estilos.subtitulo}>
                Preferencias
              </Text>
              {["ropa", "calzado", "accesorios"].map((cat) => (
                <View key={cat} style={estilos.fila}>
                  <Checkbox
                    status={preferencias[cat] ? "checked" : "unchecked"}
                    onPress={() =>
                      setPreferencias((prev) => ({
                        ...prev,
                        [cat]: !prev[cat],
                      }))
                    }
                  />
                  <Text style={estilos.textoCheck}>{cat}</Text>
                </View>
              ))}
            </>
          )}

          <LinearGradient
            colors={["#dc2626", "#000000"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={estilos.gradienteBoton}
          >
            <Button
              mode="contained"
              onPress={modoRegistro ? manejarRegistro : manejarLogin}
              style={estilos.boton}
              labelStyle={estilos.textoBoton}
              contentStyle={{ height: 50 }}
            >
              {modoRegistro ? "Registrarse" : "Entrar"}
            </Button>
          </LinearGradient>

          <Button
            onPress={() => setModoRegistro(!modoRegistro)}
            style={{ marginTop: 10 }}
            labelStyle={{ color: "#FFD700" }}
          >
            {modoRegistro
              ? "¿Ya tienes cuenta? Inicia sesión"
              : "¿No tienes cuenta? Regístrate"}
          </Button>
        </Surface>

        <Snackbar
          visible={visible}
          onDismiss={() => setVisible(false)}
          duration={2500}
          style={{ backgroundColor: colorSnack }}
          action={{
            label: "OK",
            labelStyle: { color: "white", fontWeight: "bold" },
            onPress: () => setVisible(false),
          }}
        >
          {mensaje}
        </Snackbar>
      </View>
    </ImageBackground>
  );
}

const estilos = StyleSheet.create({
  fondo: { flex: 1 },
  contenedor: { flex: 1, justifyContent: "center", padding: 16 },
  surface: {
    padding: 20,
    borderRadius: 12,
    backgroundColor: "rgba(0,0,0,0.85)",
  },
  titulo: {
    marginBottom: 16,
    textAlign: "center",
    color: "#FFD700",
    fontWeight: "bold",
    fontSize: 22,
  },
  subtitulo: {
    marginTop: 10,
    marginBottom: 6,
    color: "#FFD700",
    fontWeight: "600",
  },
  input: { marginBottom: 12, backgroundColor: "#fff" },
  gradienteBoton: { borderRadius: 25, marginTop: 10, elevation: 4 },
  boton: { borderRadius: 25, backgroundColor: "transparent" },
  textoBoton: { fontWeight: "bold", fontSize: 16, color: "#fff" },
  fila: { flexDirection: "row", alignItems: "center" },
  textoCheck: { marginLeft: 8, textTransform: "capitalize", color: "#fff" },
});