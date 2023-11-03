import { useState } from "react";
import { Button, StyleSheet, TextInput, View } from "react-native";

function GoalInput(props) {
  // use states to add our goals
  const [goalEntered, setEnteredGoal] = useState("");

  // handler to capture user input
  function goalInputHandler(enteredGoal) {
    setEnteredGoal(enteredGoal);
  }

  function addGoalHandler() {
    props.onAddGoal(goalEntered);
    setEnteredGoal("");
  }

  return (
    <View style={styles.inputContainer}>
      <TextInput
        placeholder="Type your Course Goal"
        style={styles.textInput}
        onChangeText={goalInputHandler}
        value={goalEntered}
      />
      <Button title="Add goal" onPress={addGoalHandler} />
    </View>
  );
}

export default GoalInput;

const styles = StyleSheet.create({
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
});
