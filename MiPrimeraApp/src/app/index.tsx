import { View, Text, StyleSheet, Alert, Pressable } from 'react-native';

export default function Index() {
  return (
    <View style={styles.container}>

      <View style={styles.card}>
        {/* Un saludo inicial */}
        <Text style={styles.saludo}>👋 Hola Mundo</Text>

        {/* Nombre completo */}
        <Text style={styles.nombre}>👤 Ana Cristina Felix Mendoza</Text>

        <View style={styles.separador} />

        {/* Carrera */}
        <Text style={styles.textoGeneral}>
          🎓 <Text style={styles.etiqueta}>Carrera:</Text> Análisis de Sistemas
        </Text>

        {/* Ciclo académico */}
        <Text style={styles.textoGeneral}>
          📚 <Text style={styles.etiqueta}>Ciclo:</Text> Cuarto Semestre
        </Text>

        {/* Emoji de personalidad */}
        <Text style={styles.textoGeneral}>
          🐈 <Text style={styles.etiqueta}>Personalidad:</Text> Gato
        </Text>

        {/* Edad */}
        <Text style={styles.textoGeneral}>
          🎂 <Text style={styles.etiqueta}>Edad:</Text> 18 años
        </Text>

        {/* Botón Saludar con Alert */}
        <Pressable
          style={styles.boton}
          onPress={() => Alert.alert("¡Saludos!", "¡Bienvenido a mi primera aplicación!")}
        >
          <Text style={styles.textoBoton}>Saludar</Text>
        </Pressable>

      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  // Requisito: Cambiar fondo y centrar vertical/horizontalmente
  container: {
    flex: 1,
    backgroundColor: '#0f0c20',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  // Requisito: Tarjeta con borderRadius, padding y elevation (sombra)
  card: {
    backgroundColor: '#1a162b',
    borderRadius: 16,
    padding: 24,
    borderWidth: 1.5,
    borderColor: '#7b2cbf',
    shadowColor: '#9d4edd',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
    width: '100%',
    maxWidth: 350,
  },
  // Fuente tamaño 1 | Color 1 (#e0aaff)
  saludo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#e0aaff',
    textAlign: 'center',
    marginBottom: 4,
  },
  // Fuente tamaño 2 | Color 2 (#c77dff)
  nombre: {
    fontSize: 18,
    fontWeight: '600',
    color: '#c77dff',
    textAlign: 'center',
    marginBottom: 12,
  },
  separador: {
    height: 1,
    backgroundColor: '#3c096c',
    marginBottom: 16,
  },
  // Fuente tamaño 3 | Color 3 (#e0e0e0)
  textoGeneral: {
    fontSize: 15,
    color: '#e0e0e0',
    marginBottom: 10,
  },
  etiqueta: {
    fontWeight: 'bold',
    color: '#c77dff',
  },
  boton: {
    backgroundColor: '#7b2cbf',
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 15,
  },
  textoBoton: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});