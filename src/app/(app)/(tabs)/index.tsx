import { useAuth } from "@/shared/hooks/use-auth";
import { auth, db } from "@/shared/services/firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { Button } from "heroui-native";
import { House } from "lucide-react-native";
import { Text, View } from "react-native";

async function testFirebase() {
  try {
    const { user } = await createUserWithEmailAndPassword(
      auth,
      "test@test.com",
      "test1234",
    );
    console.log("Auth OK:", user.uid);

    await setDoc(doc(db, "users", user.uid), { test: true });
    const snap = await getDoc(doc(db, "users", user.uid));
    console.log("Firestore OK:", snap.data());
  } catch (e) {
    console.log("Firebase error:", e);
  }
}

export default function Home() {
  const { user, signOut } = useAuth();
  return (
    <View className="flex-1 items-center justify-center bg-red-500">
      <Text>Edit src/app/(app)/(tabs)/index.tsx to edit this screen.</Text>
      <House size={24} color="black" />
      <Button onPress={() => testFirebase()}>Test Firebase</Button>
      {/* TEMP: B1-06 auth test, remove before closing the ticket */}
      <Text>Signed in as {user?.username}</Text>
      <Button onPress={() => signOut()}>Sign out</Button>
    </View>
  );
}
