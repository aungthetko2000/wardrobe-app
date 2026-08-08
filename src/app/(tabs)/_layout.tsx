import { Tabs } from "expo-router";
import RetroBottomNav from "../../components/RetroBottomNav";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,

        // hide default expo tab bar
        tabBarStyle: {
          display: "none",
        },
      }}
      tabBar={() => <RetroBottomNav />}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
        }}
      />

      <Tabs.Screen
        name="chat"
        options={{
          title: "Chat",
        }}
      />

      <Tabs.Screen
        name="history"
        options={{
          title: "History",
        }}
      />

      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
        }}
      />
    </Tabs>
  );
}
