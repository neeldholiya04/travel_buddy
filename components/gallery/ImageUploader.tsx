import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, Typography, BorderRadius, Shadows } from '../../constants/theme';
import { ImageService } from '../../services/image.service';
import { Button } from '../ui/Button';

interface ImageUploaderProps {
  onImagesSelected: (imageUris: string[]) => void;
  maxImages?: number;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({
  onImagesSelected,
  maxImages = 10,
}) => {
  const [uploading, setUploading] = useState(false);

  const handlePickImages = async () => {
    setUploading(true);
    try {
      const images = await ImageService.pickMultipleImages(maxImages);
      if (images.length > 0) {
        onImagesSelected(images.map((img) => img.uri));
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to pick images');
    } finally {
      setUploading(false);
    }
  };

  const handleTakePhoto = async () => {
    try {
      const image = await ImageService.takePicture();
      if (image) {
        onImagesSelected([image.uri]);
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to take photo');
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.uploadCard}>
        <Ionicons name="images-outline" size={48} color={Colors.light.primary} />
        <Text style={styles.title}>Upload Photos</Text>
        <Text style={styles.subtitle}>Add photos to your trip gallery</Text>

        <View style={styles.buttonContainer}>
          <Button
            title="Camera"
            onPress={handleTakePhoto}
            variant="outline"
            style={styles.button}
            icon={<Ionicons name="camera" size={20} color={Colors.light.primary} />}
          />
          <Button
            title="Gallery"
            onPress={handlePickImages}
            loading={uploading}
            style={styles.button}
            icon={<Ionicons name="images" size={20} color={Colors.light.background} />}
          />
        </View>

        <Text style={styles.hint}>You can select up to {maxImages} photos at once</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: Spacing.lg,
  },
  uploadCard: {
    backgroundColor: Colors.light.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.xl,
    alignItems: 'center',
    ...Shadows.medium,
  },
  title: {
    ...Typography.h4,
    color: Colors.light.text,
    marginTop: Spacing.md,
  },
  subtitle: {
    ...Typography.body,
    color: Colors.light.textSecondary,
    marginTop: Spacing.xs,
    textAlign: 'center',
  },
  buttonContainer: {
    flexDirection: 'row',
    marginTop: Spacing.lg,
    width: '100%',
  },
  button: {
    flex: 1,
    marginHorizontal: Spacing.xs,
  },
  hint: {
    ...Typography.caption,
    color: Colors.light.textTertiary,
    marginTop: Spacing.md,
  },
});
