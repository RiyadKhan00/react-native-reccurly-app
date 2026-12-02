import { Link, useLocalSearchParams } from 'expo-router';
import { Text, View } from 'react-native';

const SubscriptionDetail = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  return (
    <View>
      <Text>SubscriptionDetail : {id}</Text>
      <Link href="/">
        <Text>Go Home</Text>
      </Link>
    </View>
  );
};

export default SubscriptionDetail;
