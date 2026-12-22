import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { Image } from "expo-image";
import * as MediaLibrary from "expo-media-library";
import { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
export default function GalleryGridScreen() {
  const [permission, requestPermission] = MediaLibrary.usePermissions();
  const [assets, setAssets] = useState<MediaLibrary.Asset[]>([]);
  const [loading, setLoading] = useState(false);

  const loadGallery = async () => {
    if (!permission?.granted) {
      const result = await requestPermission();
      if (!result.granted) return;
    }
    setLoading(true);
    try {
      const page = await MediaLibrary.getAssetsAsync({
        first: 20,
        mediaType: MediaLibrary.MediaType.photo,
        sortBy: [[MediaLibrary.SortBy.creationTime, false]], // newest first
      });
      setAssets(page.assets);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (permission?.granted) {
      loadGallery();
    }
  }, [permission?.granted]);

  if (!permission) {
    return <ActivityIndicator style={{ flex: 1 }} />;
  }
  if (!permission.granted) {
    return (
      <View style={{ flex: 1, justifyContent: "center", padding: 24 }}>
        <Text>Grant photo library access to browse your gallery.</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ThemedView style={{ flex: 1, padding: 12 }}>
        <ThemedText style={{ marginBottom: 8 }}>
          {assets.length} photos · access: {permission.accessPrivileges}
        </ThemedText>
        {loading ? (
          <ActivityIndicator />
        ) : (
          <FlatList
            data={assets}
            keyExtractor={(item) => item.id}
            numColumns={3}
            columnWrapperStyle={{ gap: 4 }}
            contentContainerStyle={{ gap: 4 }}
            renderItem={({ item }) => (
              <Image
                source={{ uri: item.uri }}
                style={{ flex: 1, aspectRatio: 1, borderRadius: 4 }}
                contentFit="cover"
              />
            )}
          />
        )}
      </ThemedView>
    </SafeAreaView>
  );
}
