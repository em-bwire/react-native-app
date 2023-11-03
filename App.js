import { useState } from "react";
import { FlatList, StyleSheet, ToastAndroid, View } from "react-native";
import GoalItem from "./components/GoalItem";
import GoalInput from "./components/GoalInput";

export default function App() {
  const [courseGoals, setCourseGoals] = useState([]);

  const addGoalHandler = (goalEntered) => {
    goalEntered
      ? setCourseGoals((prev) => [
          ...prev,
          { text: goalEntered, id: Math.random() * 1000 },
        ])
      : ToastAndroid.show("Invalid Input!", ToastAndroid.SHORT);
  };

  function deleteGoalItem(id) {
    // console.log("delete");
    setCourseGoals((currentCourseGoals) => {
      return currentCourseGoals.filter((goal) => goal.id !== id); //returns new array minus the items left out
    });
  }

  return (
    <View style={styles.container}>
      {/* input section for our goals */}
      <GoalInput onAddGoal={addGoalHandler} />
      {/* list of rendered goals */}
      <View style={styles.goalsContainer}>
        <FlatList
          data={courseGoals}
          renderItem={(itemData) => {
            return (
              <GoalItem
                id={itemData.item.id}
                text={itemData.item.text}
                onDeleteItem={deleteGoalItem}
              />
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
