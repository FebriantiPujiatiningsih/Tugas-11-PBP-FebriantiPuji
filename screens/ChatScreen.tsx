import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  Button,
  FlatList,
  StyleSheet,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { NativeStackScreenProps } from "@react-navigation/native-stack";

import {
  addDoc,
  serverTimestamp,
  query,
  orderBy,
  onSnapshot,
  messagesCollection,
} from "../firebase";
import { RootStackParamList } from "../../App";

type Props = NativeStackScreenProps<RootStackParamList, "Chat">;

type MessageType = {
  id: string;
  text: string;
  user: string;
  createdAt?: { seconds: number; nanoseconds: number };
};

export default function ChatScreen({ route, navigation }: Props) {
  const { name } = route.params;
  const [message, setMessage] = useState("");
  const [list, setList] = useState<MessageType[]>([]);

  useEffect(() => {
    const q = query(messagesCollection, orderBy("createdAt", "asc"));

    const unsub = onSnapshot(q, (snapshot) => {
      const arr: MessageType[] = [];
      snapshot.forEach((doc) =>
        arr.push({ id: doc.id, ...(doc.data() as MessageType) })
      );
      setList(arr);
    });

    return () => unsub();
  }, []);

  const handleSend = async () => {
    if (!message.trim()) return;

    await addDoc(messagesCollection, {
      text: message,
      user: name,
      createdAt: serverTimestamp(),
    });

    setMessage("");
  };

  const handleLogout = async () => {
    await AsyncStorage.removeItem("username");
    navigation.replace("Login");
  };

  const renderItem = ({ item }: { item: MessageType }) => (
    <View
      style={[
        styles.msg,
        item.user === name ? styles.myMsg : styles.otherMsg,
      ]}
    >
      <Text style={styles.sender}>{item.user}</Text>
      <Text>{item.text}</Text>
    </View>
  );

  return (
    <View style={{ flex: 1 }}>
      <View style={styles.header}>
        <Text style={styles.headerText}>Chat App</Text>
        <Button title="Logout" onPress={handleLogout} />
      </View>

      <FlatList
        data={list}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ padding: 10 }}
      />

      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="Ketik pesan…"
          value={message}
          onChangeText={setMessage}
        />
        <Button title="Kirim" onPress={handleSend} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    padding: 15,
    flexDirection: "row",
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderColor: "#ccc",
  },
  headerText: { fontSize: 20, fontWeight: "bold" },

  msg: {
    padding: 10,
    marginVertical: 6,
    borderRadius: 6,
    maxWidth: "80%",
  },
  myMsg: {
    backgroundColor: "#d1f0ff",
    alignSelf: "flex-end",
  },
  otherMsg: {
    backgroundColor: "#eee",
    alignSelf: "flex-start",
  },
  sender: { fontWeight: "bold", fontSize: 12, marginBottom: 4 },

  inputRow: {
    flexDirection: "row",
    padding: 10,
    borderTopWidth: 1,
    borderColor: "#ccc",
  },
  input: {
    flex: 1,
    borderWidth: 1,
    padding: 8,
    marginRight: 10,
    borderRadius: 6,
  },
});