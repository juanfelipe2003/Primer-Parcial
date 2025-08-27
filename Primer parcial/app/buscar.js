import * as React from "react";
import { ImageBackground, StyleSheet, View } from "react-native";
import { Avatar, List, Searchbar, Surface, Text } from "react-native-paper";

const productos = [
  { id: 1, nombre: "Camiseta hellstars", precio: 65.000, imagen: require("../assets/images/camisa1.jpg") },
  { id: 2, nombre: "Gorra nike", precio: 45.000, imagen: require("../assets/images/gorra1.jpg") },
  { id: 3, nombre: "Conjunto deportivo", precio: 145.000, imagen: require("../assets/images/conjunto1.jpg") },
];

export default function PantallaBuscar() {
  const [query, setQuery] = React.useState("");
  const [resultados, setResultados] = React.useState(productos);

  const buscarProducto = (texto) => {
    setQuery(texto);
    if (texto.trim() === "") {
      setResultados(productos);
    } else {
      const filtrados = productos.filter((p) =>
        p.nombre.toLowerCase().includes(texto.toLowerCase())
      );
      setResultados(filtrados);
    }
  };

  return (
    <ImageBackground
      source={require("../assets/images/fondo 2.jpg")} 
      style={estilos.fondo}
      resizeMode="cover"
    >
      <View style={estilos.contenedor}>
        <Surface style={estilos.surface} elevation={3}>
          <Searchbar
            placeholder="Buscar producto..."
            onChangeText={buscarProducto}
            value={query}
            style={estilos.search}
          />

          {resultados.length === 0 ? (
            <Text style={estilos.textoVacio}>No se encontraron productos</Text>
          ) : (
            resultados.map((item) => (
          <List.Item
              key={item.id}
              title={item.nombre}
              description={() => (
           <Text style={{ color: "green", fontWeight: "bold" }}>
               Precio: ${item.precio}
              </Text>
            )}
            left={() => (
    <Avatar.Image
      size={40}
      source={
        typeof item.imagen === "string"
          ? { uri: item.imagen }
          : item.imagen
      }
    />
  )}
/>
            ))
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
  contenedor: {
    flex: 1,
    padding: 8
  },
  surface: {
    flex: 1,
    borderRadius: 12,
    padding: 8,
    backgroundColor: "rgba(255,255,255,0.9)" 
  },
  search: {
    marginBottom: 10
  },
  textoVacio: {
    marginTop: 20,
    textAlign: "center"
  }
});