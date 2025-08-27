import * as React from "react";
import { View } from "react-native";
import { Appbar, Badge } from "react-native-paper";

export default function BarraSuperior({ titulo = "The Goat Store", onBuscar, onCarrito, carritoCount }) {
  return (
    <Appbar.Header>
      <Appbar.Content title={titulo} subtitle="Prototipo" />
      <Appbar.Action icon="magnify" accessibilityLabel="Buscar" onPress={onBuscar} />

      <View>
        <Appbar.Action icon="cart" accessibilityLabel="Carrito" onPress={onCarrito} />
        {carritoCount > 0 && (
          <Badge style={{ position: "absolute", top: 2, right: 2 }}>{carritoCount}</Badge>
        )}
      </View>
    </Appbar.Header>
  );
}