import {
  View,
  TextInput,
  Button,
  StyleSheet,
  Modal,
  Text,
  Image,
} from 'react-native';
import { useState } from 'react';

const GoalInputModal = (props) => {
  const { onSubmitGoal } = props;
  const [goal, setGoal] = useState('');
  const [modalVisible, setModalVisible] = useState(false);
  const setGoalHandler = (enteredText) => {
    if (enteredText.trim().length === 0) {
      setGoal('');
      return;
    }
    setGoal(enteredText);
  };

  return (
    <>
      <Modal
        animationType='slide'
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => {
          console.log('Modal has been closed.');
          setModalVisible(!modalVisible);
        }}
      >
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            <View style={styles.inputContainer}>
              <Text style={styles.title}>Add a new goal</Text>
              <Image
                source={require('../assets/target.png')}
                style={{ width: 100, height: 100 }}
              />
              <TextInput
                placeholder='Course Goal'
                style={styles.textIP}
                onChangeText={setGoalHandler}
                value={goal}
              />
              <View style={styles.buttonContainer}>
                <Button
                  title={'Add'}
                  onPress={() => {
                    onSubmitGoal(goal);
                    setGoal('');
                    setModalVisible(false);
                  }}
                />
                <Button
                  title={'Cancel'}
                  color={'red'}
                  onPress={() => {
                    setGoal('');
                    setModalVisible(false);
                  }}
                />
              </View>
            </View>
          </View>
        </View>
      </Modal>
      <View
        style={{
          justifyContent: 'flex-start',
          width: '100%',
          paddingHorizontal: 16,
        }}
      >
        <Button
          title={'+ Add New Goal'}
          onPress={() => {
            setModalVisible(true);
          }}
        />
      </View>
    </>
  );
};
export default GoalInputModal;

const styles = StyleSheet.create({
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalView: {
    width: '80%',
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    gap: 24,
  },
  inputContainer: {
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 16,
    width: '100%',
    paddingHorizontal: 16,
  },
  textIP: {
    borderWidth: 1,
    borderColor: '#cccccc',
    width: '100%',
    marginRight: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
    fontSize: 16,
    lineHeight: 20,
  },
  buttonContainer: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
  },
});
