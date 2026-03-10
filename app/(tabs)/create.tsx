import { View, Text, TextInput, TouchableOpacity, ScrollView, Image, ActivityIndicator, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState } from 'react';
import { generateImageFromPrompt } from '../../src/services/gemini';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import * as MediaLibrary from 'expo-media-library';
import * as FileSystem from 'expo-file-system';
import { EncodingType } from 'expo-file-system/legacy';

const SUGGESTIONS = [
  "Astronot kahve içiyor",
  "Cyberpunk şehir",
  "Sulu boya orman",
];

export default function CreateImageScreen() {
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [base64Image, setBase64Image] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    
    setLoading(true);
    setBase64Image(null);
    try {
      const resultBase64 = await generateImageFromPrompt(prompt.trim());
      setBase64Image(resultBase64);
    } catch (e: any) {
      Alert.alert("Hata", e.message || "Bilinmeyen bir hata oluştu.");
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!base64Image) return;

    const { status } = await MediaLibrary.requestPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('İzin Reddedildi', 'Resmi kaydetmek için galeri iznine ihtiyacımız var.');
      return;
    }

    try {
      const { Paths, File } = FileSystem;
      const fileUri = `${Paths.document.uri}gemini_${Date.now()}.jpg`;
      const file = new File(fileUri);
      file.write(base64Image, { encoding: EncodingType.Base64 });
      await MediaLibrary.saveToLibraryAsync(fileUri);
      Alert.alert('Başarılı', 'Görsel galerinize kaydedildi!');
    } catch (error) {
      Alert.alert('Hata', 'Görsel kaydedilirken bir sorun oluştu.');
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-[#F5F5F4]" edges={['top', 'left', 'right']}>
      <ScrollView contentContainerStyle={{ padding: 24, flexGrow: 1 }}>
        <Text className="text-3xl font-bold text-[#171717] tracking-tight mb-2">Görsel Üret</Text>
        <Text className="text-[#737373] text-base mb-8">
          Aklındaki fikri yaz ve Gemini API anında görselleştirsin.
        </Text>

        {/* Input Area */}
        <View className="bg-white rounded-2xl border border-gray-200 p-2 mb-4">
          <TextInput
            multiline
            numberOfLines={4}
            value={prompt}
            onChangeText={setPrompt}
            placeholder="Ne çizmemi istersin? (Klavye mikrofon tuşuyla konuşabilirsin)"
            className="text-lg text-[#171717] p-4 min-h-[120px]"
            textAlignVertical="top"
          />
        </View>

        {/* Suggestions */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mb-8 max-h-12">
          {SUGGESTIONS.map((suggestion, idx) => (
            <TouchableOpacity 
              key={idx}
              onPress={() => setPrompt(prev => prev ? `${prev} ${suggestion}` : suggestion)}
              className="bg-gray-200 px-4 py-2 rounded-full mr-3 border border-gray-300"
            >
              <Text className="text-[#171717] text-sm font-medium">{suggestion}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* CTA Button */}
        <TouchableOpacity
          onPress={handleGenerate}
          disabled={loading || !prompt.trim()}
          className={`rounded-full py-4 items-center flex-row justify-center space-x-2 mb-8 ${Boolean(loading || !prompt.trim()) ? 'bg-gray-300' : 'bg-[#0A0E27]'}`}
        >
          {loading ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <>
              <MaterialCommunityIcons name="auto-fix" size={20} color={Boolean(loading || !prompt.trim()) ? '#A3A3A3' : '#FFFFFF'} />
              <Text className={`font-semibold text-lg ${Boolean(loading || !prompt.trim()) ? 'text-[#A3A3A3]' : 'text-white'}`}>
                Oluştur
              </Text>
            </>
          )}
        </TouchableOpacity>

        {/* Result Area */}
        {base64Image && (
          <View className="items-center mt-4">
            <View className="rounded-2xl overflow-hidden mb-6 shadow-sm border border-gray-200">
              <Image 
                source={{ uri: `data:image/jpeg;base64,${base64Image}` }} 
                style={{ width: 340, height: 340 }}
                resizeMode="cover"
              />
            </View>
            
            <TouchableOpacity
              onPress={handleSave}
              className="bg-white border text-gray-800 border-gray-300 rounded-full px-8 py-3 flex-row items-center space-x-2"
            >
              <MaterialCommunityIcons name="download" size={20} color="#171717" />
              <Text className="text-[#171717] font-medium text-base ml-2">Kaydet</Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
