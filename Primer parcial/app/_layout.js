import * as React from "react";
import { BottomNavigation, Provider as PaperProvider, Snackbar } from "react-native-paper";
import BarraSuperior from "../components/barrasuperior.js";
import { temaClaro, temaOscuro } from "../constants/tema";
import PantallaBuscar from "./buscar";
import PantallaCarrito from "./carrito";
import PantallaInicio from "./index";
import PantallaLogin from "./login";
import PantallaPerfil from "./perfil";

export default function RootLayout() {
  const [indice, setIndice] = React.useState(0);
  const [carrito, setCarrito] = React.useState([]);
  const [mensaje, setMensaje] = React.useState("");
  const [snackVisible, setSnackVisible] = React.useState(false);

  const [usuario, setUsuario] = React.useState(null);
  const [modoOscuro, setModoOscuro] = React.useState(false);

  const agregarAlCarrito = (producto) => {
    setCarrito([...carrito, producto]);
    setMensaje('${producto.nombre} agregado al carrito 🛒');
    setSnackVisible(true);
  };

  const eliminarDelCarrito = (index) => {
    const nuevoCarrito = carrito.filter((_, i) => i !== index);
    setCarrito(nuevoCarrito);
    setMensaje("Producto eliminado ❌");
    setSnackVisible(true);
  };

  const manejarLogin = (datosUsuario) => {
    setUsuario(datosUsuario);
    setIndice(3); 
  };

  const manejarLogout = () => {
    setUsuario(null);
    setIndice(0);
  };

  const rutas = [
    { key: "inicio", title: "Inicio", focusedIcon: "home" },
    { key: "buscar", title: "Buscar", focusedIcon: "magnify" },
    { key: "carrito", title: "Carrito", focusedIcon: "cart" },
    { key: "perfil", title: "Perfil", focusedIcon: "account" },
    { key: "login", title: "Login", focusedIcon: "login" }
  ];

  const renderEscena = BottomNavigation.SceneMap({
    inicio: () => (
      <PantallaInicio onAgregar={agregarAlCarrito} usuario={usuario} setIndice={setIndice} />
    ),
    buscar: PantallaBuscar,
    carrito: () => <PantallaCarrito items={carrito} onEliminar={eliminarDelCarrito} />,
    perfil: () => (
      <PantallaPerfil
        usuario={usuario}
        onLogout={manejarLogout}
        modoOscuro={modoOscuro}
        setModoOscuro={setModoOscuro}
      />
    ),
    login: () => <PantallaLogin onLogin={manejarLogin} />
  });

  const manejarCambioIndice = (nuevoIndice) => {
    if (rutas[nuevoIndice].key === "perfil" && !usuario) {
      setMensaje("Debes iniciar sesión primero 🔒");
      setSnackVisible(true);
      setIndice(4); 
    } else {
      setIndice(nuevoIndice);
    }
  };

  return (
    <PaperProvider theme={modoOscuro ? temaOscuro : temaClaro}>
      <BarraSuperior
        titulo="The Goat Store"
        carritoCount={carrito.length}
        onCarrito={() => setIndice(2)}
      />
      <BottomNavigation
        navigationState={{ index: indice, routes: rutas }}
        onIndexChange={manejarCambioIndice}
        renderScene={renderEscena}
      />

      <Snackbar
        visible={snackVisible}
        onDismiss={() => setSnackVisible(false)}
        duration={2000}
        action={{ label: "OK", onPress: () => setSnackVisible(false) }}
      >
        {mensaje}
      </Snackbar>
    </PaperProvider>
  );
}