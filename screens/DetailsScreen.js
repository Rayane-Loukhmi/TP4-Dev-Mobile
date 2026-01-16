import React from 'react';
import { View, Text, Button } from 'react-native';
import { useTodosStore } from '../store/useTodoStore';  // 1. Import the store

export default function DetailsScreen({ route, navigation }) {  // 2. Add navigation prop
  
  // 3. Get the removeTodo action from the store
  const removeTodo = useTodosStore((state) => state.removeTodo);
  
  // 4. Get the todo id from route params
  const todoId = route?.params?.id;

  // 5. Handler function for delete
  const handleDelete = () => {
    removeTodo(todoId);      // Delete the todo
    navigation.goBack();     // Go back to previous screen
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>📄 Details Screen</Text>
      <Text>ID: {todoId}</Text>
      
      {/* 6. The delete button */}
      <Button 
        title="🗑️ Supprimer" 
        color="red" 
        onPress={handleDelete} 
      />
    </View>
  );
}