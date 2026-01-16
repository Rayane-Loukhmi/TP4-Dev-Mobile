import { useEffect } from "react";
import { View, Text, FlatList, TouchableOpacity } from "react-native";
import AppBar from "../components/AppBar";
import { useTodoStore } from "../store/useTodoStore";

export default function TodoListScreen({ navigation }) {
    // Get todos and addTodo from Zustand store
    const todos = useTodoStore((state) => state.todos);
    const addTodo = useTodoStore((state) => state.addTodo);


    useEffect(() => {
        addTodo({ id: 1, title: "Faire les courses" });
        addTodo({ id: 2, title: "Sortir le chien" });
        addTodo({ id: 3, title: "Coder une app RN" });
    }, []);

    return (
        <View style={{ flex: 1, padding: 20 }}>
            <AppBar title="Mes taches" />
            <FlatList
                data={todos}
                keyExtractor={(i) => i.id.toString()}
                renderItem={({ item }) => (
                    <TouchableOpacity
                        onPress={() => navigation.navigate("Details", item)}
                    >

                        <Text style={{ padding: 10, fontSize: 18 }}>
                            {item.title}
                        </Text>
                    </TouchableOpacity>
                )}
            />
        </View>
    );
}