import React from "react";
import { StyleSheet, Text, View } from "react-native";

import Input from "./components/Input";
import List from "./components/List";
import { useTodos } from "./hooks/useTodos";


export default function App() {
  const {items,input,setInput,addItem,toggleDone} = useTodos();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Todo list</Text>
      <Input input={input} setInput={setInput} addItem={addItem} />
      <List items={items} toggleDone={toggleDone} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingTop: 60,
    paddingHorizontal: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 16,
    textAlign: "center",
  },
});
