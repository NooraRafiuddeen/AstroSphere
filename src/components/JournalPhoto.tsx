import { useEffect, useState } from 'react';
import {
  Image,
  type ImageResizeMode,
  type ImageStyle,
  type StyleProp,
} from 'react-native';
import { journalPhotoStorage } from '../storage/journalPhotoStorage';

type JournalPhotoProps = {
  accessibilityLabel: string;
  photoUrl: string;
  resizeMode?: ImageResizeMode;
  style: StyleProp<ImageStyle>;
};

export function JournalPhoto({
  accessibilityLabel,
  photoUrl,
  resizeMode = 'cover',
  style,
}: JournalPhotoProps) {
  const [resolvedPhoto, setResolvedPhoto] = useState<{
    photoUrl: string;
    displayUri: string;
  } | null>(null);

  useEffect(() => {
    let active = true;
    let resolvedUri: string | null = null;

    void journalPhotoStorage
      .resolveDisplayUri(photoUrl)
      .then((uri) => {
        resolvedUri = uri;
        if (active) {
          setResolvedPhoto({ photoUrl, displayUri: uri });
        } else {
          journalPhotoStorage.releaseDisplayUri(uri);
        }
      })
      .catch(() => {
        if (active) setResolvedPhoto(null);
      });

    return () => {
      active = false;
      if (resolvedUri) {
        journalPhotoStorage.releaseDisplayUri(resolvedUri);
      }
    };
  }, [photoUrl]);

  const displayUri =
    resolvedPhoto?.photoUrl === photoUrl ? resolvedPhoto.displayUri : null;

  return (
    <Image
      accessibilityLabel={accessibilityLabel}
      resizeMode={resizeMode}
      source={displayUri ? { uri: displayUri } : undefined}
      style={style}
    />
  );
}
