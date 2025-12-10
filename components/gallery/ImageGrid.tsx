import React from 'react';
import { View, StyleSheet, TouchableOpacity, Image, Dimensions } from 'react-native';
import { Colors, Spacing, BorderRadius } from '../../constants/theme';

const { width } = Dimensions.get('window');
const imageSize = (width - Spacing.lg * 2 - Spacing.sm * 2) / 3;

interface ImageGridProps {
  images: string[];
  onImagePress: (index: number) => void;
}

export const ImageGrid: React.FC<ImageGridProps> = ({ images, onImagePress }) => {
  return (
    <View style={styles.container}>
      {images.map((imageUri, index) => (
        <TouchableOpacity
          key={index}
          style={styles.imageContainer}
          onPress={() => onImagePress(index)}
          activeOpacity={0.8}
        >
          <Image source={{ uri: imageUri }} style={styles.image} />
        </TouchableOpacity>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: Spacing.lg,
  },
  imageContainer: {
    width: imageSize,
    height: imageSize,
    margin: Spacing.xs,
    borderRadius: BorderRadius.md,
    overflow: 'hidden',
    backgroundColor: Colors.light.surfaceVariant,
  },
  image: {
    width: '100%',
    height: '100%',
  },
});
