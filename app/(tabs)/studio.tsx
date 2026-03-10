import { View, Text, TouchableOpacity, Image, ScrollView, TextInput, ActivityIndicator, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState } from 'react';
import * as ImagePicker from 'expo-image-picker';
import * as MediaLibrary from 'expo-media-library';
import * as FileSystem from 'expo-file-system';
import { EncodingType } from 'expo-file-system/legacy';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { generateVTONImage } from '../../src/services/gemini';

export default function StudioScreen() {
  const [userImage, setUserImage] = useState<{ uri: string, base64: string } | null>(null);
  const [garmentImage, setGarmentImage] = useState<{ uri: string, base64: string } | null>(null);
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [resultImage, setResultImage] = useState<string | null>(null);

  const pickImage = async (setImage: React.Dispatch<React.SetStateAction<{ uri: string, base64: string } | null>>) => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [3, 4],
      quality: 0.8,
      base64: true,
    });

    if (!result.canceled && result.assets[0].base64) {
      setImage({ uri: result.assets[0].uri, base64: result.assets[0].base64 });
    }
  };

  const handleGenerate = async () => {
    if (!userImage || !garmentImage || !prompt.trim()) {
      Alert.alert("Eksik Bilgi", "Lütfen kendi fotoğrafınızı, ürün fotoğrafını ve ne istediğinizi eksiksiz girin.");
      return;
    }

    setLoading(true);
    setResultImage(null);
    try {
      const generatedBase64 = await generateVTONImage(prompt.trim(), userImage.base64, garmentImage.base64);
      setResultImage(generatedBase64);
    } catch (e: any) {
      Alert.alert("Hata", e.message || "Görsel oluşturulurken bir sorun oluştu.");
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!resultImage) return;

    const { status } = await MediaLibrary.requestPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('İzin Reddedildi', 'Resmi kaydetmek için galeri iznine ihtiyacımız var.');
      return;
    }

    try {
      const { Paths, File } = FileSystem;
      const fileUri = `${Paths.document.uri}mirrorme_${Date.now()}.jpg`;
      const file = new File(fileUri);
      file.write(resultImage, { encoding: EncodingType.Base64 });
      await MediaLibrary.saveToLibraryAsync(fileUri);
      Alert.alert('Başarılı', 'Görsel başarıyla galerinize kaydedildi!');
    } catch (error) {
      Alert.alert('Hata', 'Görsel kaydedilirken bir sorun oluştu.');
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-[#F5F5F4]" edges={['top', 'left', 'right']}>
      <ScrollView contentContainerStyle={{ padding: 24, flexGrow: 1 }}>
        <Text className="text-3xl font-bold text-[#171717] tracking-tight mb-2">Kabin</Text>
        <Text className="text-[#737373] text-base mb-6">
          Kendi fotoğrafını ve ürünü yükle. Hayalindeki kombini veya değişikliği yaz.
        </Text>

        {/* Dual Image Pickers */}
        <View className="flex-row justify-between mb-6">
          {/* User Image */}
          <View className="flex-1 mr-2">
            <Text className="text-[#171717] font-medium mb-2 text-sm">Kendi Fotoğrafın</Text>
            <TouchableOpacity 
              onPress={() => pickImage(setUserImage)}
              className="bg-white border-2 border-dashed border-gray-300 rounded-xl h-48 justify-center items-center overflow-hidden"
              activeOpacity={0.8}
            >
              {userImage ? (
                <Image source={{ uri: userImage.uri }} className="w-full h-full" resizeMode="cover" />
              ) : (
                <>
                  <MaterialCommunityIcons name="account-box" size={32} color="#A3A3A3" />
                  <Text className="text-gray-400 mt-2 text-xs">Yükle</Text>
                </>
              )}
            </TouchableOpacity>
          </View>

          {/* Garment Image */}
          <View className="flex-1 ml-2">
            <Text className="text-[#171717] font-medium mb-2 text-sm">Hedef Ürün</Text>
            <TouchableOpacity 
              onPress={() => pickImage(setGarmentImage)}
              className="bg-white border-2 border-dashed border-gray-300 rounded-xl h-48 justify-center items-center overflow-hidden"
              activeOpacity={0.8}
            >
              {garmentImage ? (
                <Image source={{ uri: garmentImage.uri }} className="w-full h-full" resizeMode="cover" />
              ) : (
                <>
                  <MaterialCommunityIcons name="hanger" size={32} color="#A3A3A3" />
                  <Text className="text-gray-400 mt-2 text-xs">Yükle</Text>
                </>
              )}
            </TouchableOpacity>
          </View>
        </View>

        {/* Prompt Input */}
        <Text className="text-[#171717] font-medium mb-2 text-sm">Ne Yapmak İstiyorsun?</Text>
        <View className="bg-white rounded-2xl border border-gray-200 p-2 mb-6">
          <TextInput
            multiline
            numberOfLines={3}
            value={prompt}
            onChangeText={setPrompt}
            placeholder="Örn: Bu montu üzerime giydir..."
            className="text-base text-[#171717] p-3 min-h-[90px]"
            textAlignVertical="top"
          />
        </View>

        {/* Generate Button */}
        <TouchableOpacity
          onPress={handleGenerate}
          disabled={loading || !userImage || !garmentImage || !prompt.trim()}
          className={`rounded-full py-4 items-center flex-row justify-center space-x-2 mb-8 ${Boolean(loading || !userImage || !garmentImage || !prompt.trim()) ? 'bg-gray-300' : 'bg-[#0A0E27]'}`}
        >
          {loading ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <>
              <MaterialCommunityIcons name="magic-staff" size={20} color={Boolean(loading || !userImage || !garmentImage || !prompt.trim()) ? '#A3A3A3' : '#FFFFFF'} />
              <Text className={`font-semibold text-lg ${Boolean(loading || !userImage || !garmentImage || !prompt.trim()) ? 'text-[#A3A3A3]' : 'text-white'}`}>
                Sihri Başlat
              </Text>
            </>
          )}
        </TouchableOpacity>

        {/* Result Image */}
        {resultImage && (
          <View className="items-center mt-2 border-t border-gray-200 pt-8 pb-10">
            <Text className="text-xl font-bold text-[#171717] tracking-tight mb-4">Sonuç</Text>
            <View className="rounded-2xl overflow-hidden mb-6 shadow-lg border border-gray-200">
              <Image 
                source={{ uri: `data:image/jpeg;base64,${resultImage}` }} 
                style={{ width: 320, height: 420 }} // 3:4 portrait style
                resizeMode="cover"
              />
            </View>
            
            <TouchableOpacity
              onPress={handleSave}
              className="bg-white border text-gray-800 border-gray-300 rounded-full px-8 py-3 flex-row items-center space-x-2 shadow-sm"
              activeOpacity={0.8}
            >
              <MaterialCommunityIcons name="download" size={20} color="#171717" />
              <Text className="text-[#171717] font-medium text-base ml-2">Galeriye Kaydet</Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
