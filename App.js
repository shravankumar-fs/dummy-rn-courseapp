import {
  Pressable,
  Text,
  StyleSheet,
  Platform,
  View,
  Button,
  FlatList,
  Image,
} from 'react-native';
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';
import { useState } from 'react';
import 'react-native-get-random-values';
import { v4 as uuidv4 } from 'uuid';
import { STATIC_GOALS } from './constants';
import AppModal from './components/AppModal';
import GoalInputModal from './components/GoalInputModal';
import GoalItem from './components/GoalItem';
import DeleteGoalModal from './components/DeleteGoalModal';

export default function App() {
  const [goalList, setGoalList] = useState([...STATIC_GOALS]);
  const [modalVisible, setModalVisible] = useState(false);
  const [deleteModalID, setDeleteModalID] = useState(null);

  const onSubmitGoal = (goal) => {
    if (goal.trim().length === 0) {
      return;
    }
    setGoalList((currentGoals) => [
      ...currentGoals,
      { text: goal.trim(), key: uuidv4() },
    ]);
  };

  const onDeleteHandler = () => {
    setGoalList((currentGoals) =>
      currentGoals.filter((goal) => goal.key !== deleteModalID)
    );
    setDeleteModalID(null);
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.centeredView}>
        <DeleteGoalModal
          isOpen={!!deleteModalID}
          onClose={() => setDeleteModalID(null)}
          onDelete={onDeleteHandler}
          deleteText={goalList.find((goal) => goal.key === deleteModalID)?.text}
        />
        <AppModal
          modalVisible={modalVisible}
          setModalVisible={setModalVisible}
          resetGoals={() => setGoalList([...STATIC_GOALS])}
        />
        <View style={styles.container}>
          <Pressable
            style={styles.logoContainer}
            onPress={() => {
              setModalVisible(true);
            }}
          >
            <Text style={styles.goalText}>Goal Tracker </Text>
            <Image
              source={require('./assets/target.png')}
              style={{ width: 30, height: 30 }}
            />
          </Pressable>
          <GoalInputModal onSubmitGoal={onSubmitGoal} />
          <View style={styles.listingContainer}>
            <View style={styles.listTitleContainer}>
              <Text style={styles.listTitle}>Goals</Text>
              {goalList.length > 0 ? (
                <Button
                  title='Clear'
                  onPress={() => setGoalList([])}
                  color={'red'}
                />
              ) : null}
            </View>
            <View style={styles.goalsListing}>
              {goalList.length > 0 ? (
                <FlatList
                  data={goalList}
                  alwaysBounceVertical={false}
                  contentContainerStyle={styles.scrollContainer}
                  renderItem={(goalItem) => {
                    const item = goalItem.item;
                    const index = goalItem.index;
                    return (
                      <GoalItem
                        index={index}
                        item={item}
                        onDelete={(goalKey) => setDeleteModalID(goalKey)}
                      />
                    );
                  }}
                />
              ) : (
                <Text style={styles.goalItemEmpty}>No goals added yet.</Text>
              )}
            </View>
          </View>
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
  },
  container: {
    paddingBottom: 16,
    flex: 1,
    justifyContent: 'flex-start',
    gap: 16,
    width: '100%',
  },
  logoContainer: {
    backgroundColor: '#134ca7',
    padding: 12,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  goalText: {
    color: 'white',
    fontSize: 20,
    fontWeight: Platform.OS === 'ios' ? 'bold' : 900,
    textAlign: 'center',
  },

  listingContainer: {
    flex: 1,
    paddingHorizontal: 16,
  },
  listTitleContainer: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  listTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  goalsListing: {
    flex: 1,
    width: '100%',
  },
  scrollContainer: {
    paddingRight: 8,
    width: '100%',
  },
  goalItemEmpty: {
    fontSize: 16,
    paddingVertical: 4,
    color: '#666',
    paddingHorizontal: 8,
  },
});
