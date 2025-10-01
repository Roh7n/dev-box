import { Separator } from "@/components/ui/separator";
import {
  CaseSensitive,
  ChevronLeft,
  CircleDollarSign,
  CircleUserRound,
  Globe,
  Info,
  Link,
  LogOut,
  MoonStar,
  ShieldCheck,
  ShieldUser,
  SlidersHorizontal,
  Vibrate,
} from "lucide-react-native";
import React, { useState } from "react";
import { ScrollView, Switch, Text, TouchableOpacity, View } from "react-native";

export default function SettingsScreen() {
  const [hapticEnabled, setHapticEnabled] = useState(true);

  return (
    <View className="flex-1 bg-neutral-800">
      <View className="flex-row items-center justify-between px-4 py-4 border-b border-gray-800">
        <TouchableOpacity className="p-2">
          <ChevronLeft size={24} color="#ffffff" />
        </TouchableOpacity>
        <Text className="text-white text-xl font-semibold">Settings</Text>
        <TouchableOpacity className="p-2">
          <Info size={24} color="#ffffff" />
        </TouchableOpacity>
      </View>

      <ScrollView className="flex-1">
        <View className="border border-neutral-600 rounded-2xl mx-4 mt-4 p-4 flex-row items-center justify-between">
          <Text className="text-white text-base">
            rohanbaburaj4446@gmail.com
          </Text>
          <View className="bg-white rounded-full px-4 py-2">
            <Text className="text-black font-semibold text-sm">Free</Text>
          </View>
        </View>

        <View className="bg-neutral-700 border border-neutral-600 rounded-2xl mx-4 mt-4 p-6">
          <Text className="text-white text-xl font-semibold mb-2">
            Want more Claude?
          </Text>
          <Text className="text-white text-base mb-4">
            Upgrade for more usage and capabilities.
          </Text>
          <TouchableOpacity className="bg-white rounded-full py-3 px-6 self-start">
            <Text className="text-black font-semibold text-base">Upgrade</Text>
          </TouchableOpacity>
        </View>

        <View className="mt-4">
          <TouchableOpacity className="flex-row items-center py-4 px-4 active:bg-gray-800">
            <CircleUserRound size={24} color="#ffffff" className="mr-4" />
            <View className="flex-1">
              <Text className="text-white text-base font-medium px-3">
                Profile
              </Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity className="flex-row items-center py-4 px-4 active:bg-gray-800">
            <CircleDollarSign size={24} color="#ffffff" className="mr-4" />
            <View className="flex-1">
              <Text className="text-white text-base font-medium px-3">
                Billing
              </Text>
            </View>
          </TouchableOpacity>

          <Separator className="h-px bg-neutral-600 mx-4" />

          <TouchableOpacity className="flex-row items-center py-4 px-4 active:bg-gray-800">
            <SlidersHorizontal size={24} color="#ffffff" className="mr-4" />
            <View className="flex-1">
              <Text className="text-white text-base font-medium px-3">
                Capabilities
              </Text>
              <Text className="text-gray-400 text-sm mt-1 px-3">1 enabled</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity className="flex-row items-center py-4 px-4 active:bg-gray-800">
            <ShieldCheck size={24} color="#ffffff" className="mr-4" />
            <View className="flex-1">
              <Text className="text-white text-base font-medium px-3">
                Permissions
              </Text>
            </View>
          </TouchableOpacity>

          <Separator className="h-px bg-neutral-600 mx-4" />

          <TouchableOpacity className="flex-row items-center py-4 px-4 active:bg-gray-800">
            <MoonStar size={24} color="#ffffff" className="mr-4" />
            <View className="flex-1">
              <Text className="text-white text-base font-medium px-3">
                Color mode
              </Text>
              <Text className="text-gray-400 text-sm mt-1 px-3">System</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity className="flex-row items-center py-4 px-4 active:bg-gray-800">
            <CaseSensitive size={24} color="#ffffff" className="mr-4" />
            <View className="flex-1">
              <Text className="text-white text-base font-medium px-3">
                Font style
              </Text>
              <Text className="text-gray-400 text-sm mt-1 px-3">Default</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity className="flex-row items-center py-4 px-4 active:bg-gray-800">
            <Globe size={24} color="#ffffff" className="mr-4" />
            <View className="flex-1">
              <Text className="text-white text-base font-medium px-3">
                Speech language
              </Text>
              <Text className="text-gray-400 text-sm mt-1 px-3">English</Text>
            </View>
          </TouchableOpacity>

          <Separator className="h-px bg-neutral-600 mx-4" />

          <TouchableOpacity className="flex-row items-center py-4 px-4 active:bg-gray-800">
            <Vibrate size={24} color="#ffffff" className="mr-4" />
            <View className="flex-1">
              <Text className="text-white text-base font-medium px-3">
                Haptic feedback
              </Text>
            </View>
            <Switch
              value={hapticEnabled}
              onValueChange={setHapticEnabled}
              trackColor={{ false: "#374151", true: "#3b82f6" }}
              thumbColor="#ffffff"
              ios_backgroundColor="#374151"
            />
          </TouchableOpacity>

          <TouchableOpacity className="flex-row items-center py-4 px-4 active:bg-gray-800">
            <ShieldUser size={24} color="#ffffff" className="mr-4" />
            <View className="flex-1">
              <Text className="text-white text-base font-medium px-3">
                Privacy
              </Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity className="flex-row items-center py-4 px-4 active:bg-gray-800">
            <Link size={24} color="#ffffff" className="mr-4" />
            <View className="flex-1">
              <Text className="text-white text-base font-medium px-3">
                Shared links
              </Text>
            </View>
          </TouchableOpacity>

          <Separator className="h-px bg-neutral-600 mx-4" />

          <TouchableOpacity className="flex-row items-center py-4 px-4 active:bg-gray-800">
            <LogOut size={24} color="red" className="mr-4" />
            <View className="flex-1">
              <Text className="text-red-500 text-base font-medium px-3">
                Log out
              </Text>
            </View>
          </TouchableOpacity>
        </View>

        <View className="h-8" />
      </ScrollView>
    </View>
  );
}
