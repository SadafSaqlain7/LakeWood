//import Ionicons from 'react-native-vector-icons/Ionicons';
import { Pressable, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

export default function GobackArrow() {
  const navigation = useNavigation();

  return (
    <View >
      <Pressable
        onPress={() => navigation.goBack()}
      >
        <Ionicons name="arrow-back" size={24} color="#rgb(12, 3, 3)000" />
      </Pressable>
    </View>
  );
}