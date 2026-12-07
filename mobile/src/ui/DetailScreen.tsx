import { useRouter, type Href } from 'expo-router';
import type { PropsWithChildren } from 'react';
import { Keyboard } from 'react-native';
import { Screen } from './components';
import { IconButton } from './fields';

export function DetailScreen({ title, fallback, children }: PropsWithChildren<{ title: string; fallback: Href }>) {
  const router = useRouter();
  function goBack() {
    Keyboard.dismiss();
    if (router.canGoBack()) router.back();
    else router.replace(fallback);
  }

  return (
    <Screen title={title} bottomInset left={<IconButton name="arrow-back" label="Geri" onPress={goBack} />}>
      {children}
    </Screen>
  );
}
