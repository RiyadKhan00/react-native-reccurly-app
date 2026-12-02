import { Link } from 'expo-router';
import { Text, View } from 'react-native';

export default function Index() {
  return (
    <View className="flex-1 items-center justify-center bg-background">
      <Text className="text-xl font-bold text-success">
        Welcome to Nativewind and everything is working fine with Expo Router!
      </Text>

      <Link href="/subscriptions/spotify">Subscription Spotify</Link>
      <Link
        href={{
          pathname: '/(tabs)/subscriptions/[id]',
          params: { id: 'clouade' },
        }}
      >
        Cloud max subscription
      </Link>
    </View>
  );
}
