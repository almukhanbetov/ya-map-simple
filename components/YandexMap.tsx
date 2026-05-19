import React, { useMemo } from "react";
import { StyleSheet, View } from "react-native";
import { WebView } from "react-native-webview";

type Props = {
  apiKey: string;
  lat: number;
  lon: number;
  zoom?: number;
};

export default function YandexMap({apiKey,lat,lon,zoom = 14,}: Props) {
  const html = useMemo(() => {
    return `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1.0">

          <style>
            html, body, #map {
              width: 100%;
              height: 100%;
              margin: 0;
              padding: 0;
            }
          </style>

          <script src="https://api-maps.yandex.ru/2.1/?apikey=${apiKey}&lang=ru_RU"></script>
        </head>

        <body>
          <div id="map"></div>

          <script>
            ymaps.ready(function () {
              var map = new ymaps.Map("map", {
                center: [${lat}, ${lon}],
                zoom: ${zoom},
                controls: ["zoomControl"]
              });

              var placemark = new ymaps.Placemark([${lat}, ${lon}], {
                balloonContent: "Моя точка"
              }, {
                preset: "islands#redIcon"
              });

              map.geoObjects.add(placemark);
            });
          </script>
        </body>
      </html>
    `;
  }, [apiKey, lat, lon, zoom]);

  return (
    <View style={styles.container}>
      <WebView
        originWhitelist={["*"]}
        source={{ html }}
        javaScriptEnabled
        domStorageEnabled
        style={styles.webview}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    overflow: "hidden",
    borderRadius: 20,
  },
  webview: {
    flex: 1,
  },
});