import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Modal,
  Dimensions,
  Alert,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTripStore } from '../../store/tripStore';
import { Colors, Spacing, Typography, BorderRadius } from '../../constants/theme';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { ImageService } from '../../services/image.service';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');
const imageSize = (width - Spacing.lg * 2 - Spacing.sm * 2) / 3;

export default function GalleryScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const { getTrip, addImages, removeImage } = useTripStore();
  const insets = useSafeAreaInsets();
  
  const trip = getTrip(id as string);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);

  if (!trip) {
    return <View style={styles.container}><Text>Trip not found</Text></View>;
  }

  const handleUploadPhotos = async () => {
    setUploading(true);
    try {
      const images = await ImageService.pickMultipleImages(10);
      if (images.length > 0) {
        await addImages(trip.id, images.map(img => img.uri));
        Alert.alert('Success', `${images.length} photo(s) added`);
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to upload photos');
    } finally {
      setUploading(false);
    }
  };

  const handleTakePhoto = async () => {
    try {
      const image = await ImageService.takePicture();
      if (image) {
        await addImages(trip.id, [image.uri]);
        Alert.alert('Success', 'Photo added');
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to take photo');
    }
  };

  const handleDeleteImage = (imageUri: string) => {
    Alert.alert(
      'Delete Photo',
      'Are you sure you want to delete this photo?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            await removeImage(trip.id, imageUri);
            setSelectedImage(null);
          },
        },
      ]
    );
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color={Colors.light.text} />
        </TouchableOpacity>
        <View style={styles.headerText}>
          <Text style={styles.headerTitle}>Gallery</Text>
          <Text style={styles.headerSubtitle}>{trip.images.length} photos</Text>
        </View>
        <View style={{ width: 24 }} />
      </View>

      {trip.images.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Ionicons name="images-outline" size={80} color={Colors.light.textTertiary} />
          <Text style={styles.emptyTitle}>No photos yet</Text>
          <Text style={styles.emptyText}>Start capturing your travel memories</Text>
          <View style={styles.emptyActions}>
            <Button
              title="Take Photo"
              onPress={handleTakePhoto}
              variant="outline"
              icon={<Ionicons name="camera" size={20} color={Colors.light.primary} />}
              style={styles.emptyButton}
            />
            <Button
              title="Upload Photos"
              onPress={handleUploadPhotos}
              icon={<Ionicons name="images" size={20} color={Colors.light.background} />}
              style={styles.emptyButton}
            />
          </View>
        </View>
      ) : (
        <>
          <ScrollView style={styles.gallery}>
            <View style={styles.grid}>
              {trip.images.map((imageUri, index) => (
                <TouchableOpacity
                  key={index}
                  style={styles.gridItem}
                  onPress={() => setSelectedImage(imageUri)}
                >
                  <Image source={{ uri: imageUri }} style={styles.thumbnail} />
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>

          <View style={styles.footer}>
            <Button
              title="Take Photo"
              onPress={handleTakePhoto}
              variant="outline"
              style={styles.footerButton}
              icon={<Ionicons name="camera" size={20} color={Colors.light.primary} />}
            />
            <Button
              title="Upload"
              onPress={handleUploadPhotos}
              loading={uploading}
              style={styles.footerButton}
              icon={<Ionicons name="images" size={20} color={Colors.light.background} />}
            />
          </View>
        </>
      )}

      <Modal visible={!!selectedImage} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <TouchableOpacity
            style={styles.closeButton}
            onPress={() => setSelectedImage(null)}
          >
            <Ionicons name="close" size={32} color={Colors.light.background} />
          </TouchableOpacity>
          {selectedImage && (
            <Image source={{ uri: selectedImage }} style={styles.fullImage} resizeMode="contain" />
          )}
          <TouchableOpacity
            style={styles.deleteButton}
            onPress={() => selectedImage && handleDeleteImage(selectedImage)}
          >
            <Ionicons name="trash" size={24} color={Colors.light.background} />
          </TouchableOpacity>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.light.background },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: Spacing.lg, paddingTop: Spacing.md },
  headerText: { flex: 1, marginLeft: Spacing.md },
  headerTitle: { ...Typography.h3, color: Colors.light.text },
  headerSubtitle: { ...Typography.bodySmall, color: Colors.light.textSecondary },
  gallery: { flex: 1 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', padding: Spacing.lg },
  gridItem: { width: imageSize, height: imageSize, margin: Spacing.xs, borderRadius: BorderRadius.md, overflow: 'hidden' },
  thumbnail: { width: '100%', height: '100%' },
  footer: { flexDirection: 'row', padding: Spacing.lg, borderTopWidth: 1, borderTopColor: Colors.light.border },
  footerButton: { flex: 1, marginHorizontal: Spacing.xs },
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: Spacing.xl },
  emptyTitle: { ...Typography.h3, color: Colors.light.text, marginTop: Spacing.lg },
  emptyText: { ...Typography.body, color: Colors.light.textSecondary, marginTop: Spacing.xs, textAlign: 'center' },
  emptyActions: { marginTop: Spacing.xl, width: '100%' },
  emptyButton: { marginBottom: Spacing.md },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0, 0, 0, 0.95)', justifyContent: 'center', alignItems: 'center' },
  fullImage: { width: '100%', height: '80%' },
  closeButton: { position: 'absolute', top: 50, right: Spacing.lg, zIndex: 10 },
  deleteButton: { position: 'absolute', bottom: 50, right: Spacing.lg, width: 56, height: 56, borderRadius: 28, backgroundColor: Colors.light.error, justifyContent: 'center', alignItems: 'center' },
});
