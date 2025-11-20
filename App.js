// KanbanBoard.js
import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, Modal, TextInput, TouchableOpacity, SafeAreaView } from 'react-native';
import axios from 'axios';
import { Picker } from '@react-native-picker/picker';

const API_URL = 'http://localhost:3000/tasks'; 

const STATUSES = ['To Do', 'In Progress', 'Done'];

export default function KanbanBoard() {
  const [tasks, setTasks] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [newTask, setNewTask] = useState({ title: '', description: '', status: 'To Do' });

  const fetchTasks = async () => {
    try {
      const response = await axios.get(API_URL);
      setTasks(response.data);
    } catch (error) {
      console.error('Failed to fetch tasks', error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleAddTask = async () => {
    if (!newTask.title) return;
    try {
      const response = await axios.post(API_URL, newTask);
      setTasks([...tasks, response.data]);
      setNewTask({ title: '', description: '', status: 'To Do' });
      setModalVisible(false);
    } catch (error) {
      console.error('Failed to add task', error);
    }
  };

  const handleDrop = async (item, newStatus) => {
    const updatedTask = { ...item, status: newStatus };
    try {
      await axios.put(`${API_URL}/${item.id}`, updatedTask);
      fetchTasks();
    } catch (error) {
      console.error('Failed to update task status', error);
    }
  };

  const renderColumn = (status) => {
    const filteredTasks = tasks.filter((task) => task.status === status);
    return (
      <View style={styles.column}>
        <Text style={styles.columnTitle}>{status}</Text>
        <FlatList
          data={filteredTasks}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <TouchableOpacity
              onLongPress={() => handleDrop(item, getNextStatus(status))}
              style={styles.taskCard}
            >
              <Text style={styles.taskTitle}>{item.title}</Text>
              {item.description ? <Text>{item.description}</Text> : null}
            </TouchableOpacity>
          )}
        />
      </View>
    );
  };

  const getNextStatus = (currentStatus) => {
    const idx = STATUSES.indexOf(currentStatus);
    return STATUSES[(idx + 1) % STATUSES.length];
  };

  return (
    <SafeAreaView style={styles.container}>
      <TouchableOpacity onPress={() => setModalVisible(true)} style={styles.addButton}>
        <Text style={styles.addButtonText}>Add New Task</Text>
      </TouchableOpacity>
      <View style={styles.board}>
        {STATUSES.map((status) => renderColumn(status))}
      </View>

      <Modal visible={modalVisible} animationType="slide">
        <View style={styles.modalContainer}>
          <Text style={styles.modalTitle}>New Task</Text>
          <TextInput
            placeholder="Title"
            style={styles.input}
            value={newTask.title}
            onChangeText={(text) => setNewTask({ ...newTask, title: text })}
          />
          <TextInput
            placeholder="Description"
            style={styles.input}
            value={newTask.description}
            onChangeText={(text) => setNewTask({ ...newTask, description: text })}
          />
          <Picker
            selectedValue={newTask.status}
            onValueChange={(itemValue) => setNewTask({ ...newTask, status: itemValue })}
          >
            {STATUSES.map((status) => (
              <Picker.Item key={status} label={status} value={status} />
            ))}
          </Picker>
          <TouchableOpacity onPress={handleAddTask} style={styles.submitButton}>
            <Text style={styles.submitButtonText}>Save Task</Text>
          </TouchableOpacity>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 40, backgroundColor: '#f0f0f0' },
  board: { flexDirection: 'row', justifyContent: 'space-between', padding: 10 },
  column: { flex: 1, marginHorizontal: 5, backgroundColor: '#fff', borderRadius: 8, padding: 10 },
  columnTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 10 },
  taskCard: { backgroundColor: '#e3e3e3', padding: 10, borderRadius: 6, marginBottom: 10 },
  taskTitle: { fontWeight: 'bold' },
  addButton: { backgroundColor: '#007bff', padding: 12, margin: 10, borderRadius: 6, alignItems: 'center' },
  addButtonText: { color: '#fff', fontSize: 16 },
  modalContainer: { flex: 1, padding: 20 },
  modalTitle: { fontSize: 20, marginBottom: 20, fontWeight: 'bold' },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 10, borderRadius: 6, marginBottom: 15 },
  submitButton: { backgroundColor: '#28a745', padding: 12, borderRadius: 6, alignItems: 'center' },
  submitButtonText: { color: '#fff', fontSize: 16 }
});
