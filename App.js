import React from 'react';
import { Alert, SafeAreaView, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { WebView } from 'react-native-webview';
import { File, Paths } from 'expo-file-system';
import * as MediaLibrary from 'expo-media-library';
import html from './editor';

async function guardar(dataUrl) {
  try {
    const perm = await MediaLibrary.requestPermissionsAsync(true);
    if (!perm.granted) { Alert.alert('Permiso necesario', 'Permite el acceso a la galería para guardar la foto.'); return; }
    const bin = atob(dataUrl.split(',')[1]);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    const f = new File(Paths.cache, 'foto-' + Date.now() + '.png');
    f.create();
    f.write(bytes);
    await MediaLibrary.saveToLibraryAsync(f.uri);
    Alert.alert('Listo', 'La foto se guardó en tu galería.');
  } catch (e) {
    Alert.alert('No se pudo guardar', String(e && e.message ? e.message : e));
  }
}

export default function App() {
  return (
    <SafeAreaView style={s.box}>
      <StatusBar style="light" />
      <WebView
        originWhitelist={['*']}
        source={{ html }}
        style={s.web}
        allowFileAccess
        javaScriptEnabled
        onMessage={(e) => guardar(e.nativeEvent.data)}
      />
    </SafeAreaView>
  );
}
const s = StyleSheet.create({ box: { flex: 1, backgroundColor: '#16181d' }, web: { flex: 1, backgroundColor: '#16181d' } });
