import { View, Text, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function OnboardingScreen() {
  const router = useRouter();

  return (
    <SafeAreaView className="flex-1 bg-[#171717] justify-center px-6">
      <View className="flex-1 justify-center">
        <Text className="text-white text-5xl font-bold tracking-tight mb-2">
          MirrorMe
        </Text>
        <Text className="text-gray-400 text-lg mb-10 leading-relaxed max-w-sm">
          Aklındakini giy, yarat veya hayata geçir. Kendi kişisel yapay zeka stüdyon cebinde.
        </Text>
      </View>

      <TouchableOpacity
        onPress={() => router.replace('/(tabs)/create')}
        activeOpacity={0.8}
        className="bg-white rounded-full py-4 items-center mb-8 shadow-md"
      >
        <Text className="text-[#171717] font-semibold text-lg">Başla</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}
