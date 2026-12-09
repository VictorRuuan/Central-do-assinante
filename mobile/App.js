import Constants from "expo-constants";
import { StatusBar } from "expo-status-bar";
import { useEffect, useRef } from "react";
import { ActivityIndicator, BackHandler, Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { WebView } from "react-native-webview";

const metroHost = Constants.expoConfig?.hostUri?.match(/^(\[[^\]]+\]|[^:]+)/)?.[1];
const site = process.env.EXPO_PUBLIC_CENTRAL_URL || (metroHost && `http://${metroHost}:3000`);
const loginUrl = site ? `${site.replace(/\/+$/, "")}/login` : null;

export default function App() {
  const webView = useRef(null);
  const canGoBack = useRef(false);

  useEffect(() => {
    const back = BackHandler.addEventListener("hardwareBackPress", () => {
      if (!canGoBack.current || !webView.current) return false;
      webView.current.goBack();
      return true;
    });

    return () => back.remove();
  }, []);

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.screen}>
        <StatusBar style="light" />
        {loginUrl ? (
          <WebView
            ref={webView}
            source={{ uri: loginUrl }}
            style={styles.webView}
            onNavigationStateChange={({ canGoBack: canReturn }) => {
              canGoBack.current = canReturn;
            }}
            startInLoadingState
            renderLoading={() => (
              <View style={styles.loading}>
                <ActivityIndicator accessibilityLabel="Carregando a Central VOY" color="#ffffff" />
              </View>
            )}
            renderError={() => (
              <ConnectionMessage onRetry={() => webView.current?.reload()}>
                Confira se o celular está no mesmo Wi-Fi do computador e se a Central está rodando.
              </ConnectionMessage>
            )}
          />
        ) : (
          <ConnectionMessage>Abra o projeto pelo Expo Go na rede local ou configure o endereço da Central.</ConnectionMessage>
        )}
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

function ConnectionMessage({ children, onRetry }) {
  return (
    <View style={styles.message}>
      <Text accessibilityRole="header" style={styles.title}>Central VOY indisponível</Text>
      <Text style={styles.text}>{children}</Text>
      {onRetry && (
        <Pressable accessibilityRole="button" onPress={onRetry} style={styles.button}>
          <Text style={styles.buttonText}>Tentar novamente</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#1c319e" },
  webView: { flex: 1, backgroundColor: "#1c319e" },
  loading: { ...StyleSheet.absoluteFillObject, alignItems: "center", justifyContent: "center", backgroundColor: "#1c319e" },
  message: { flex: 1, alignItems: "center", justifyContent: "center", gap: 12, padding: 24 },
  title: { color: "#fff", fontSize: 20, fontWeight: "700", textAlign: "center" },
  text: { color: "#fff", fontSize: 16, textAlign: "center" },
  button: { borderRadius: 8, backgroundColor: "#fff", paddingHorizontal: 16, paddingVertical: 12 },
  buttonText: { color: "#1c319e", fontWeight: "700" },
});
