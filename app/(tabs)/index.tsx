// import { Image } from "expo-image";
// import {
//   View,
//   StyleSheet,
//   Text,
//   TextInput,
//   FlatList,
//   Pressable,
// } from "react-native";

// import { Ionicons } from "@expo/vector-icons";

// import { Link } from "expo-router";
// import { useState } from "react";

// export default function HomeScreen() {
//   const [newTodo, setNewTodo] = useState("");
//   const [todos, setTodos] = useState([]);
//   const [editingIndex, setEditingIndex] = useState(null);
//   const [editedText, setEditedText] = useState("");

//   function handleAddTodo() {
//     if (!newTodo.trim()) return;

//     setTodos((prev) => [...prev, newTodo]);
//     setNewTodo("");
//   }

//   const handleKeyPress = ({ nativeEvent }) => {
//     if (nativeEvent.key === "Enter") {
//       handleAddTodo();
//     }
//   };

//   const handleDeleteTodo = (index) => {
//     setTodos((prev) => prev.filter((_, i) => i !== index));
//   };

//   const handleEditTodo = (index) => {
//     setEditingIndex(index);
//     setEditedText(todos[index]);
//   };

//   const handleSaveEdit = () => {
//     if (!editedText.trim()) return;

//     setTodos((prev) =>
//       prev.map((todo, i) => (i === editingIndex ? editedText : todo)),
//     );

//     setEditingIndex(null);
//     setEditedText("");
//   };

//   const handleCancelEdit = () => {
//     setEditingIndex(null);
//     setEditedText("");
//   };
//   return (
//     <View style={styles.container}>
//       {/* // headerBackgroundColor={{ light: "#A1CEDC", dark: "#1D3D47" }} */}

//       <Text style={styles.title}>Your Todo List</Text>
//       <Text style={styles.subtitle}>
//         {todos.length} task{todos.length !== 1 ? "s" : ""}{" "}
//       </Text>
//       <View style={styles.subContainer}>
//         <TextInput
//           style={styles.input}
//           placeholder="What needs to be done?"
//           placeholderTextColor="white"
//           value={newTodo}
//           onChangeText={setNewTodo}
//           onSubmitEditing={handleAddTodo}
//           returnKeyType="done"
//           blurOnSubmit={false}
//         />
//         <Pressable
//           style={({ pressed }) => [
//             styles.button,
//             pressed && { opacity: 0.7, transform: [{ scale: 0.97 }] },
//           ]}
//           onPress={handleAddTodo}
//         >
//           <Text style={styles.buttonText}>Add</Text>
//         </Pressable>
//       </View>
//       <View style={styles.submitContainer}>
//         {todos.length > 0 ? (
//           <FlatList
//             data={todos}
//             keyExtractor={(item, index) => index.toString()}
//             renderItem={({ item, index }) => (
//               <View style={styles.todoItem}>
//                 {editingIndex === index ? (
//                   <>
//                     <TextInput
//                       style={styles.editInput}
//                       value={editedText}
//                       onChangeText={setEditedText}
//                       autoFocus
//                     />

//                     <View style={styles.iconContainer}>
//                       <Pressable onPress={handleSaveEdit}>
//                         <Ionicons
//                           name="checkmark-outline"
//                           size={24}
//                           color="#4CAF50"
//                         />
//                       </Pressable>

//                       <Pressable onPress={handleCancelEdit}>
//                         <Ionicons
//                           name="close-outline"
//                           size={24}
//                           color="#FF6B6B"
//                         />
//                       </Pressable>
//                     </View>
//                   </>
//                 ) : (
//                   <>
//                     <Text style={styles.todoText}> {item}</Text>

//                     <View style={styles.iconContainer}>
//                       <Pressable onPress={() => handleEditTodo(index)}>
//                         <Ionicons
//                           name="create-outline"
//                           size={22}
//                           color="#A1CEDC"
//                         />
//                       </Pressable>

//                       <Pressable onPress={() => handleDeleteTodo(index)}>
//                         <Ionicons
//                           name="trash-outline"
//                           size={22}
//                           color="#FF6B6B"
//                         />
//                       </Pressable>
//                     </View>
//                   </>
//                 )}

//               </View>
//             )}
//           />
//         ) : (
//           <View style={styles.emptyState}>
//             <Text style={styles.emptyStateText}>
//               No tasks yet. Add one above!
//             </Text>
//           </View>
//         )}
//       </View>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     backgroundColor: "#1D3D47",
//     flex: 1,
//     alignItems: "center",
//     gap: 15,
//   },
//   title: {
//     marginTop: 10,
//     fontSize: 35,
//     color: "white",
//     fontWeight: "bold",
//   },
//   subtitle: {
//     color: "rgba(255,255,255,0.8)",
//     fontSize: 14,
//   },

//   subContainer: {
//     flexDirection: "row",
//     gap: 10,
//   },
//   button: {
//     backgroundColor: "#086986ff",
//     padding: 10,
//     marginTop: 13,
//     borderRadius: 8,
//     paddingVertical: 10,
//     paddingHorizontal: 15,
//   },
//   buttonText: {
//     color: "white",
//     fontWeight: "bold",
//     fontSize: 16,
//   },

//   input: {
//     color: "white",
//     borderWidth: 1,
//     borderColor: "#ccc",
//     padding: 10,
//     marginTop: 10,
//     borderRadius: 8,
//     paddingVertical: 10,
//     paddingHorizontal: 15,
//     width: 230,
//     backgroundColor: "rgba(255, 255, 255, 0.1)",
//   },
//   // todoItem: {
//   //   backgroundColor: "rgba(255,255,255,0.08)",
//   //   paddingVertical: 10,
//   //   paddingHorizontal: 15,
//   //   borderRadius: 10,
//   //   marginVertical: 5,
//   //   width: 300,
//   // },
//   editInput: {
//     flex: 1,
//     color: "white",
//     borderWidth: 1,
//     borderColor: "#A1CEDC",
//     paddingVertical: 6,
//     paddingHorizontal: 10,
//     borderRadius: 6,
//     marginRight: 10,
//     backgroundColor: "rgba(255,255,255,0.15)",
//   },

//   todoText: {
//     color: "white",
//     fontSize: 18,
//   },

//   submitContainer: {
//     flexDirection: "column",
//   },
//   submit: {
//     color: "white",
//     fontSize: 18,
//     margin: 3,
//   },
//   emptyState: {
//     flex: 1,
//     justifyContent: "center",
//     alignItems: "center",
//   },
//   emptyStateText: {
//     color: "white",
//     fontSize: 18,
//     marginTop: 122,
//   },
//   todoItem: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     alignItems: "center",
//     backgroundColor: "rgba(255,255,255,0.08)",
//     padding: 12,
//     borderRadius: 10,
//     marginVertical: 6,
//     width: 320,
//   },

//   iconContainer: {
//     flexDirection: "row",
//     gap: 12,
//   },
// });

import {
  View,
  StyleSheet,
  Text,
  TextInput,
  FlatList,
  Pressable,
  LayoutAnimation,
  UIManager,
  Platform,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";
import { Swipeable } from "react-native-gesture-handler";

if (Platform.OS === "android") {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

export default function HomeScreen() {
  const [newTodo, setNewTodo] = useState("");
  const [todos, setTodos] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editedText, setEditedText] = useState("");
  const [dark, setDark] = useState(true);

  /* ================= LOAD & SAVE ================= */
  useEffect(() => {
    loadTodos();
    loadTheme();
  }, []);

  useEffect(() => {
    AsyncStorage.setItem("TODOS", JSON.stringify(todos));
  }, [todos]);

  useEffect(() => {
    AsyncStorage.setItem("THEME", JSON.stringify(dark));
  }, [dark]);

  const loadTodos = async () => {
    const data = await AsyncStorage.getItem("TODOS");
    if (data) setTodos(JSON.parse(data));
  };

  const loadTheme = async () => {
    const t = await AsyncStorage.getItem("THEME");
    if (t !== null) setDark(JSON.parse(t));
  };

  /* ================= HANDLERS ================= */
  const addTodo = () => {
    if (!newTodo.trim()) return;
    LayoutAnimation.easeInEaseOut();
    setTodos((p) => [
      ...p,
      { id: Date.now().toString(), text: newTodo, completed: false },
    ]);
    setNewTodo("");
  };

  const deleteTodo = (id) => {
    LayoutAnimation.easeInEaseOut();
    setTodos((p) => p.filter((t) => t.id !== id));
  };

  const toggleComplete = (id) => {
    setTodos((p) =>
      p.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)),
    );
  };

  const startEdit = (todo) => {
    setEditingId(todo.id);
    setEditedText(todo.text);
  };

  const saveEdit = () => {
    setTodos((p) =>
      p.map((t) => (t.id === editingId ? { ...t, text: editedText } : t)),
    );
    setEditingId(null);
    setEditedText("");
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditedText("");
  };

  /* ================= UI ================= */
  const bg = dark ? "#121212" : "#F5F5F5";
  const text = dark ? "white" : "#121212";

  const renderTodo = ({ item }) => (
    <Swipeable
      renderRightActions={() => (
        <Pressable
          style={styles.swipeDelete}
          onPress={() => deleteTodo(item.id)}
        >
          <Ionicons name="trash-outline" size={24} color="white" />
        </Pressable>
      )}
    >
      <View
        style={[
          styles.todoItem,
          { backgroundColor: dark ? "#1E1E1E" : "#FFF" },
        ]}
      >
        {editingId === item.id ? (
          <>
            <TextInput
              style={[styles.editInput, { color: text }]}
              value={editedText}
              onChangeText={setEditedText}
              autoFocus
            />
            <Ionicons
              name="checkmark"
              size={24}
              color="green"
              onPress={saveEdit}
            />
            <Ionicons name="close" size={24} color="red" onPress={cancelEdit} />
          </>
        ) : (
          <>
            <Pressable onPress={() => toggleComplete(item.id)}>
              <Ionicons
                name={item.completed ? "checkmark-circle" : "ellipse-outline"}
                size={24}
                color={item.completed ? "green" : text}
              />
            </Pressable>

            <Text
              style={[
                styles.todoText,
                {
                  color: text,
                  textDecorationLine: item.completed ? "line-through" : "none",
                  opacity: item.completed ? 0.5 : 1,
                },
              ]}
            >
              {item.text}
            </Text>

            <Ionicons
              name="create-outline"
              size={22}
              color={text}
              onPress={() => startEdit(item)}
            />
          </>
        )}
      </View>
    </Swipeable>
  );

  return (
    <View style={[styles.container, { backgroundColor: bg }]}>
      <Pressable onPress={() => setDark((p) => !p)}>
        <Ionicons
          name={dark ? "sunny-outline" : "moon-outline"}
          size={26}
          color={text}
        />
      </Pressable>

      <Text style={[styles.title, { color: text }]}>Todo App</Text>

      <View style={styles.inputRow}>
        <TextInput
          style={[styles.input, { color: text }]}
          placeholder="Add a task"
          placeholderTextColor="#888"
          value={newTodo}
          onChangeText={setNewTodo}
          onSubmitEditing={addTodo}
        />
        <Pressable style={styles.addBtn} onPress={addTodo}>
          <Ionicons name="add" size={24} color="white" />
        </Pressable>
      </View>

      <FlatList data={todos} renderItem={renderTodo} />
    </View>
  );
}

/* ================= STYLES ================= */
const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 28, fontWeight: "bold", marginVertical: 15 },
  inputRow: { flexDirection: "row", gap: 10 },
  input: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 8,
    padding: 10,
  },
  addBtn: {
    backgroundColor: "dodgerblue",
    borderRadius: 8,
    padding: 10,
  },
  todoItem: {
    flexDirection: "row", 
    alignItems: "center",
    gap: 10,
    padding: 12,
    borderRadius: 10,
    marginVertical: 6,
  },
  todoText: { flex: 1, fontSize: 16 },
  editInput: {
    flex: 1,
    borderBottomWidth: 1,
    marginRight: 10,
  },
  swipeDelete: {
    backgroundColor: "red",
    justifyContent: "center",
    alignItems: "center",
    width: 70,
  },
});
