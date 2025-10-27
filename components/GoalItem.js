import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';

const GoalItem = (props) => {
  const { index, item, onDelete } = props;
  return (
    <View style={styles.goalItem}>
      <Pressable
        android_ripple={{ color: '#ddd', radius: 250, foreground: true }}
        style={({ pressed }) =>
          Platform.OS === 'ios'
            ? {
                backgroundColor: pressed ? 'darkblue' : '#134ca7',
                opacity: pressed ? 0.7 : 1,
              }
            : null
        }
        onPress={() => onDelete.bind(this, item.key)()}
      >
        <Text style={styles.goalItemText}>
          {index + 1} . {item.text}
        </Text>
      </Pressable>
    </View>
  );
};
export default GoalItem;

const styles = StyleSheet.create({
  goalItem: {
    width: '100%',
    borderRadius: 4,
    marginBottom: 8,
    backgroundColor: '#134ca7',
  },
  goalItemText: {
    width: '100%',
    fontSize: 16,
    lineHeight: 24,
    paddingVertical: 4,
    paddingHorizontal: 8,
    color: 'white',
  },
});
