import { Image } from "expo-image";
import * as MediaLibrary from "expo-media-library";
import { useCallback, useEffect, useRef, useState } from "react";
import { ActivityIndicator, FlatList, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
export default function PaginatedGalleryScreen() {
  const [permission] = MediaLibrary.usePermissions();
  const [assets, setAssets] = useState<MediaLibrary.Asset[]>([]);
  const [hasNextPage, setHasNextPage] = useState(false);
  const [loading, setLoading] = useState(false);
  // refs, not state: onEndReached can fire again before a re-render, and stale state let the same page load twice
  const endCursor = useRef<string | undefined>(undefined);
  const loadingRef = useRef(false);

  const loadPage = useCallback(async (append = false) => {
    if (loadingRef.current) return;
    loadingRef.current = true;
    setLoading(true);
    try {
      const page = await MediaLibrary.getAssetsAsync({
        first: 30,
        after: append ? endCursor.current : undefined,
        mediaType: MediaLibrary.MediaType.photo,
        sortBy: [[MediaLibrary.SortBy.creationTime, false]],
      });
      setAssets((current) =>
        append ? [...current, ...page.assets] : page.assets,
      );
      endCursor.current = page.endCursor;
      setHasNextPage(page.hasNextPage);
    } catch (e) {
      console.warn("Failed to load photos", e);
    } finally {
      loadingRef.current = false;
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (permission?.granted) {
      loadPage(false);
    }
  }, [permission?.granted, loadPage]);

  if (!permission?.granted) {
    return (
      <View style={{ flex: 1, justifyContent: "center", padding: 24 }}>
        <Text>Grant media library access first.</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={{ flex: 1, padding: 12 }}>
        <FlatList
          data={assets}
          keyExtractor={(item) => item.id}
          numColumns={3}
          columnWrapperStyle={{ gap: 4 }}
          contentContainerStyle={{ gap: 4, paddingBottom: 16 }}
          renderItem={({ item }) => (
            <Image
              source={{ uri: item.uri }}
              style={{ flex: 1, aspectRatio: 1 }}
              contentFit="cover"
            />
          )}
          onEndReachedThreshold={0.5}
          onEndReached={() => {
            if (hasNextPage) loadPage(true);
          }}
          ListFooterComponent={loading ? <ActivityIndicator /> : null}
        />
      </View>
    </SafeAreaView>
  );
}
