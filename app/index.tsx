import { ScrollView, View, Text, TouchableOpacity } from 'react-native';
import { User, Flame } from 'lucide-react-native'

export default function HomeScreen() {
  return (
    <ScrollView
      className="flex-1 bg-gray-50"
      contentContainerClassName="justify-center flex-grow"
    >
      <View className="p-6">
        <Text className="text-4xl font-bold text-gray-900">Room Control</Text>
        <Text className="text-lg font-medium text-gray-500 mt-1">Living Room</Text>

        {/* Occupancy Status */}
        <View className="mt-6 bg-white rounded-2xl p-6 shadow-md">
          <Text className="text-xl font-semibold text-gray-500 uppercase tracking-wide">Occupancy Status</Text>
          <View className="items-center mt-12">
            <User size={64} color="#007AFF" />
            <Text className="text-xl font-semibold text-blue-500 mt-4 mb-4">Person Detected</Text>
          </View>
        </View>

        {/* Temperature Status */}
        <View className="mt-6 bg-white rounded-2xl p-6 shadow-md">
          <Text className="text-xl font-semibold text-gray-500 uppercase tracking-wide">Temperature Status</Text>
          <View className="items-center mt-12">
            <Text className="text-gray-900 text-8xl font-extrabold">72{'\u00B0'}F</Text>
            <Text className="text-xl text-gray-500 mt-2 mb-4">Base: 70{'\u00B0'}F</Text>
          </View>
        </View>

        {/* Heater Status */}
        <View className="mt-6 bg-white rounded-2xl p-6 shadow-md">
          <Text className="text-xl font-semibold text-gray-500 uppercase tracking-wide">Heater Status</Text>
          <View className="items-center mt-12">
            <Flame size={64} color="#9CA3AF" />
            <Text className="text-gray-400 text-3xl font-extrabold mt-2 mb-4">OFF</Text>
          </View>
          <TouchableOpacity className="bg-emerald-500 items-center rounded-xl p-4">
            <Text className="text-white text-xl font-semibold">Turn On</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}