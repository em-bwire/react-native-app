import { useState } from "react";
import {
  Button,
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

export default function App() {
  const [courseGoals, setCourseGoals] = useState([]);
  // use states to add our goals
  const [goalEntered, setEnteredGoal] = useState("");

  // handler to capture user input
  function goalInputHandler(enteredGoal) {
    setEnteredGoal(enteredGoal);
    // console.log(goalEntered);
  }

  const addGoalHandler = () => {
    setCourseGoals((prev) => [
      ...prev,
      { text: goalEntered, id: Math.random() * 1000 },
    ]);
  };

  return (
    <View style={styles.container}>
      {/* input section for our goals */}
      <View style={styles.inputContainer}>
        <TextInput
          placeholder="Type your Course Goal"
          style={styles.textInput}
          onChangeText={goalInputHandler}
        />
        <Button title="Add goal" onPress={addGoalHandler} />
      </View>
      {/* list of rendered goals */}
      <View style={styles.goalsContainer}>
        <FlatList
          data={courseGoals}
          renderItem={(itemData) => {
            return (
              <View style={styles.goalItem}>
                <Text style={styles.goalText}>{itemData.item.text}</Text>
              </View>
            );
          }}
          keyExtractor={(item) => {
            return item.id;
          }}
        />
      </View>
    </View>
  );
}

// custom styles using styling objects
const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50,
    paddingHorizontal: 20,
  },
  inputContainer: {
    flexDirection: "row",
    alignContent: "center",
    justifyContent: "space-between",
    marginTop: 100,
    marginBottom: 100,
  },
  textInput: {
    width: "70%",
    borderColor: "#cccccc",
    borderWidth: 1,
    marginRight: 8,
    padding: 8,
  },

  goalsContainer: {
    flex: 5,
  },

  goalItem: {
    fontSize: 12,
    margin: 8,
    borderRadius: 8,
    backgroundColor: "#5e08cc",
    padding: 16,
    // width: 300,
    // height: 300,
  },
  goalText: { color: "white" },
});
