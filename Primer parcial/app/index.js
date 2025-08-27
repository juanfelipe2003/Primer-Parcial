import { LinearGradient } from "expo-linear-gradient";
import * as React from "react";
import {
  Dimensions,
  FlatList,
  Image,
  Modal,
  StyleSheet,
  TouchableOpacity,
  View
} from "react-native";
import {
  ActivityIndicator,
  Button,
  Card,
  Dialog,
  FAB,
  Icon,
  Portal,
  SegmentedButtons,
  Surface,
  Text,
  Tooltip
} from "react-native-paper";

import * as Linking from "expo-linking";
import { productos } from "../constants/productos";

const { width } = Dimensions.get("window");
const cardWidth = (width - 32) / 2;

export default function PantallaInicio({ onAgregar, usuario, setIndice }) {
  const [visible, setVisible] = React.useState(false);
  const [productoSeleccionado, setProductoSeleccionado] = React.useState(null);
  const [fabOpen, setFabOpen] = React.useState(false);
  const [filtro, setFiltro] = React.useState("todos");

  const [modalImagenVisible, setModalImagenVisible] = React.useState(false);

  const [cargando, setCargando] = React.useState(true);
  React.useEffect(() => {
    const t = setTimeout(() => setCargando(false), 1500);
    return () => clearTimeout(t);
  }, []);

  const abrirDialogo = (producto) => {
    setProductoSeleccionado(producto);
    setVisible(true);
  };
  const cerrarDialogo = () => setVisible(false);

  const productosFiltrados =
    filtro === "todos" ? productos : productos.filter((p) => p.categoria === filtro);

  if (cargando) {
    return (
      <View style={estilos.splash}>
        <Image
          source={require("../assets/images/store.jpg")}
          style={estilos.logo}
          resizeMode="contain"
        />
        <ActivityIndicator color="white" size="large" />
        <Text style={estilos.texto}>Cargando The Goat Store...</Text>
      </View>
    );
  }

  const renderProducto = ({ item }) => (
    <Card style={[estilos.card, { width: cardWidth }]} onPress={() => abrirDialogo(item)}>
      <Card.Cover source={item.imagen} style={estilos.cardImagen} />
      <Card.Content>
        <Text variant="titleSmall" numberOfLines={1} style={{ color: "#fff" }}>
          {item.nombre}
        </Text>
        <Text variant="bodyMedium" style={{ color: "#FFD700" }}>
          ${item.precio}
        </Text>
      </Card.Content>
    </Card>
  );

  return (
    <View style={estilos.fondo}>
      <FlatList
        data={productosFiltrados}
        renderItem={renderProducto}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        columnWrapperStyle={estilos.fila}
        contentContainerStyle={{ paddingBottom: 120 }}
        ListHeaderComponent={
          <View style={estilos.contenedor}>
            {!usuario && (
              <LinearGradient
                colors={["#dc2626", "#000000"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={estilos.gradienteLogin}
              >
                <Image
                  source={require("../assets/images/banner.png")}
                  style={estilos.banner}
                  resizeMode="cover"
                />
                <Button
                  mode="contained"
                  icon="login"
                  onPress={() => setIndice(4)}
                  style={estilos.botonLogin}
                  labelStyle={estilos.textoBotonLogin}
                  contentStyle={{ height: 50 }}
                >
                  Iniciar sesión
                </Button>
              </LinearGradient>
            )}

            <View style={{ marginBottom: 12 }}>
              <FlatList
                data={[
                  { nombre: "Hombre", img: require("../assets/images/hombre.png") },
                  { nombre: "Mujer", img: require("../assets/images/dama.png") },
                  { nombre: "Niños", img: require("../assets/images/niños.png") },
                  { nombre: "Accesorios", img: require("../assets/images/acesorios.png") }
                ]}
                horizontal
                showsHorizontalScrollIndicator={false}
                keyExtractor={(item, i) => i.toString()}
                renderItem={({ item }) => (
                  <TouchableOpacity style={estilos.categoria}>
                    <Image source={item.img} style={estilos.imgCategoria} />
                    <Text style={estilos.textoCategoria}>{item.nombre}</Text>
                  </TouchableOpacity>
                )}
              />
            </View>

            <View style={estilos.filaFiltros}>
              <SegmentedButtons
                value={filtro}
                onValueChange={setFiltro}
                buttons={[
                  { value: "todos", label: "Todos", icon: "store" },
                  { value: "ropa", label: "Ropa", icon: "tshirt-crew" },
                  { value: "calzado", label: "Calzado", icon: "shoe-sneaker" },
                  { value: "accesorios", label: "Accesorios", icon: "bag-personal" }
                ]}
                style={estilos.segmented}
                theme={{
                  colors: {
                    onSurface: "#dc2626", 
                    primary: "#000",      
                    secondaryContainer: "#fff", 
                  },
                }}
              />

              <Tooltip title="Filtra los productos por categoría">
                <Icon source="information-outline" size={22} color="#fff" />
              </Tooltip>
            </View>

            <Surface style={estilos.surface} elevation={2}></Surface>
          </View>
        }
        ListFooterComponent={
          <View style={estilos.redes}>
            <Icon source="instagram" size={32} color="#E1306C" onPress={() => Linking.openURL("https://instagram.com/the_goat_store467")} />
            <Icon source="whatsapp" size={32} color="#25D366" onPress={() => Linking.openURL("https://wa.me/123456789")} />
            <Icon source="facebook" size={32} color="#1877F2" onPress={() => Linking.openURL("https://facebook.com")} />
          </View>
        }
      />

      <Portal>
        <Dialog visible={visible} onDismiss={cerrarDialogo}>
          {productoSeleccionado && (
            <Card mode="outlined">
              <TouchableOpacity onPress={() => setModalImagenVisible(true)}>
                <Card.Cover source={productoSeleccionado.imagen} />
              </TouchableOpacity>
              <Card.Title title={productoSeleccionado.nombre} />
              <Card.Content>
                <Text variant="bodyMedium" style={{ marginBottom: 6 }}>
                  {productoSeleccionado.descripcion}
                </Text>
                <Text variant="titleMedium" style={{ fontWeight: "bold" }}>
                  Precio: ${productoSeleccionado.precio}
                </Text>
              </Card.Content>
              <Card.Actions>
                <Button onPress={cerrarDialogo}>Cerrar</Button>

                <LinearGradient
                  colors={["#dc2626", "#000000"]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={estilos.gradienteAgregar}
                >
                  <Button
                    icon="cart"
                    mode="contained"
                    onPress={() => {
                      onAgregar(productoSeleccionado);
                      cerrarDialogo();
                    }}
                    style={estilos.botonAgregar}
                    labelStyle={estilos.textoBotonAgregar}
                    contentStyle={{ height: 45 }}
                  >
                    Agregar
                  </Button>
                </LinearGradient>
              </Card.Actions>
            </Card>
          )}
        </Dialog>
      </Portal>

      <Modal
        visible={modalImagenVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setModalImagenVisible(false)}
      >
        <View style={estilos.modalFondo}>
          <TouchableOpacity
            style={estilos.cerrarModal}
            onPress={() => setModalImagenVisible(false)}
          >
            <Icon source="close" size={32} color="#fff" />
          </TouchableOpacity>
          {productoSeleccionado && (
            <Image
              source={productoSeleccionado.imagen}
              style={estilos.imagenCompleta}
              resizeMode="contain"
            />
          )}
        </View>
      </Modal>

      <Portal>
        <FAB.Group
          open={fabOpen}
          visible
          icon={fabOpen ? "close" : "plus"}
          actions={[
            { icon: "cart", label: "Ver carrito", onPress: () => console.log("Ir al carrito") },
            { icon: "heart", label: "Favoritos", onPress: () => console.log("Ir a favoritos") },
            { icon: "help-circle", label: "Soporte", onPress: () => console.log("Abrir soporte") }
          ]}
          onStateChange={({ open }) => setFabOpen(open)}
          style={{
            bottom: 100,
            right: 16
          }}
        />
      </Portal>
    </View>
  );
}

const estilos = StyleSheet.create({
  fondo: { flex: 1, backgroundColor: "#000" },
  contenedor: { flex: 1, padding: 8 },
  surface: {
    flex: 1,
    borderRadius: 12,
    backgroundColor: "rgba(255,255,255,0.08)"
  },
  banner: {
    width: "100%",
    height: 160,
    borderRadius: 12,
    marginBottom: 12
  },
  categoria: {
    marginRight: 12,
    alignItems: "center"
  },
  imgCategoria: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginBottom: 4
  },
  textoCategoria: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "bold"
  },
  segmented: { marginBottom: 10 },
  filaFiltros: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 8
  },
  fila: {
    justifyContent: "space-between",
    marginBottom: 12
  },
  card: {
    marginBottom: 8,
    borderRadius: 12,
    overflow: "hidden",
    backgroundColor: "#111"
  },
  cardImagen: { height: 120 },
  splash: {
    flex: 1,
    backgroundColor: "#000",
    justifyContent: "center",
    alignItems: "center"
  },
  logo: { width: 180, height: 180, marginBottom: 20 },
  texto: { color: "white", marginTop: 10 },
  gradienteLogin: {
    borderRadius: 25,
    marginBottom: 12,
    elevation: 5
  },
  botonLogin: { borderRadius: 25, backgroundColor: "transparent" },
  textoBotonLogin: { fontWeight: "bold", fontSize: 16, color: "#fff" },
  gradienteAgregar: {
    borderRadius: 25,
    marginLeft: 8,
    elevation: 4
  },
  botonAgregar: {
    borderRadius: 25,
    backgroundColor: "transparent"
  },
  textoBotonAgregar: {
    fontWeight: "bold",
    fontSize: 15,
    color: "#fff"
  },
  redes: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 20,
    gap: 20
  },
  modalFondo: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.95)",
    justifyContent: "center",
    alignItems: "center"
  },
  cerrarModal: {
    position: "absolute",
    top: 40,
    right: 20,
    zIndex: 10
  },
  imagenCompleta: {
    width: "100%",
    height: "80%"
  }
});