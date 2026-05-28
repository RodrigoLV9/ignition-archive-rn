## Instalación

```bash
npm install
```

> El comando anterior aplica automáticamente los parches necesarios vía `patch-package`.

## Dependencias con parches

### react-native-css-interop (NativeWind)

`react-native-css-interop@0.2.4` tiene incompatibilidad con el Metro 
que trae Expo SDK 56. El archivo `patches/react-native-css-interop+0.2.4.patch`
corrige el formato del evento `haste.emit` para que coincida con la nueva 
API de Metro (`changes.addedFiles` en lugar de `eventsQueue`).

El parche se aplica automáticamente con `npm install` gracias al 
script `postinstall` en `package.json`.

## NativeWind

Este proyecto usa [NativeWind](https://www.nativewind.dev/) para estilos 
con Tailwind CSS en React Native.

Las clases de Tailwind se definen en `tailwind.config.js` y se aplican 
directamente en los componentes:

```tsx
<View className="flex-1 bg-white p-4">
  <Text className="text-lg font-bold text-gray-800">Hola</Text>
</View>
```
