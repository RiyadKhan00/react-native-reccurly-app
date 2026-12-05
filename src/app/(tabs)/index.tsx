import { Link } from 'expo-router';
import { Text } from 'react-native';
import { styled } from 'nativewind';
import { SafeAreaView as RNSafeAreaView } from 'react-native-safe-area-context';
const SafeAreaView = styled(RNSafeAreaView);

export default function Index() {
  return (
    <SafeAreaView className="fex-1 bg-background p-5">
      <Text className="text-3xl font-bold tabs-text text-center px-10">
        Welcome to Nativewind and everything is working fine with Expo Router!
      </Text>

      <Link href="/subscriptions/spotify">Subscription Spotify</Link>
      <Link
        href={{
          pathname: '/(tabs)/subscriptions/[id]',
          params: { id: 'clouade' },
        }}
      >
        Cloud max subscriptionf
      </Link>
    </SafeAreaView>
  );
}
