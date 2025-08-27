import { MD3LightTheme as TemaBaseClaro, MD3DarkTheme as TemaBaseOscuro } from "react-native-paper";

export const temaClaro = {
  ...TemaBaseClaro,
  colors: {
    ...TemaBaseClaro.colors,
    primary: "#0d9488",    
    secondary: "#f59e0b",  
    error: "#ef4444",
    background: "#ffffff",
    surface: "#f9f9f9",
    onSurface: "#111827"
  }
};

export const temaOscuro = {
  ...TemaBaseOscuro,
  colors: {
    ...TemaBaseOscuro.colors,
    primary: "#FFD700",    
    secondary: "#dc2626",  
    error: "#ef4444",
    background: "#000000", 
    surface: "#111111",    
    onSurface: "#ffffff",  
    outline: "#333333"
  }
};