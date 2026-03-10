import { View, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function VideoScreen() {
  return (
    <SafeAreaView className="flex-1 bg-[#F5F5F4] px-6 pt-6 justify-center items-center">
      <View className="items-center max-w-[80%]">
        <Text className="text-5xl mb-4">🎬</Text>
        <Text className="text-2xl font-bold text-[#171717] tracking-tight text-center mb-3">
          Video Üretimi Yakında!
        </Text>
        <Text className="text-[#737373] text-center text-base leading-relaxed">
          Google Veo entegrasyonu ile sadece metin yazarak veya fotoğraf yükleyerek yüksek kaliteli videolar üretebileceğiniz stüdyomuz çok yakında burada olacak.
        </Text>
      </View>
    </SafeAreaView>
  );
}
