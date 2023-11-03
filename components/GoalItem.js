import { View, Text, Pressable } from "react-native";
import { StyleSheet } from "react-native";
function GoalItem(props) {
  return (
    <Pressable
      onPress={props.onDeleteItem.bind(this, props.id)}
      android_ripple={{ color: "white " }}
    >
      <View style={styles.goalItem}>
        <Text style={styles.goalText}>{props.text}</Text>
      </View>
    </Pressable>
  );
}

export default GoalItem;

// custom styles using styling objects
const styles = StyleSheet.create({
  goalItem: {
    fontSize: 12,
    margin: 8,
    borderRadius: 8,
    backgroundColor: "#5e08cc",
    padding: 16,
    // width: 300
    // height: 300,
  },
  goalText: { color: "white" },
});
