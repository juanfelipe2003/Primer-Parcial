import { FlatList, ImageBackground, StyleSheet, View } from "react-native";
import {
  Avatar,
  Divider,
  IconButton,
  List,
  Surface,
  Text,
  TouchableRipple
} from "react-native-paper";

export default function PantallaCarrito({ items, onEliminar }) {
  const total = items.reduce((acc, item) => acc + item.precio, 0);

  const renderItem = ({ item, index }) => (
    <TouchableRipple>
      <List.Item
        title={item.nombre}
        description={'Precio: $${item.precio}'} 
        left={() => <Avatar.Image size={48} source={item.imagen} />}
        right={() => (
          <IconButton
            icon="delete"
            onPress={() => onEliminar(index)}
          />
        )}
      />
    </TouchableRipple>
  );

  return (
    <ImageBackground
      source={require("../assets/images/fondo 3.jpg")} 
      style={estilos.fondo}
      resizeMode="cover"
    >
      <View style={estilos.contenedor}>
        <Surface style={estilos.surface} elevation={2}>
          {items.length === 0 ? (
            <Text style={estilos.textoVacio}>Tu carrito está vacío</Text>
          ) : (
            <>
              <FlatList
                data={items}
                renderItem={renderItem}
                keyExtractor={(_, index) => index.toString()}
                ItemSeparatorComponent={() => <Divider />}
              />

              <View style={estilos.total}>
                <Text variant="titleMedium">Subtotal: ${total}</Text>
                <Text variant="titleLarge" style={estilos.totalTexto}>
                  Total: ${total}
                </Text>
              </View>
            </>
          )}
        </Surface>
      </View>
    </ImageBackground>
  );
}

const estilos = StyleSheet.create({
  fondo: {
    flex: 1
  },
  contenedor: { flex: 1, padding: 8 },
  surface: {
    flex: 1,
    borderRadius: 12,
    backgroundColor: "rgba(255,255,255,0.9)" 
  },
  textoVacio: { marginTop: 20, textAlign: "center" },
  total: {
    padding: 16,
    alignItems: "flex-end"
  },
  totalTexto: {
    fontWeight: "bold",
    marginTop: 4
  }
});