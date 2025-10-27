import { Modal, StyleSheet, Text, View, Button, Platform } from 'react-native';

const DeleteGoalModal = (props) => {
  const { isOpen, onClose, onDelete, deleteText } = props;
  return (
    <Modal
      animationType='slide'
      transparent={true}
      visible={isOpen}
      onRequestClose={() => {
        onClose();
      }}
    >
      <View style={styles.centeredView}>
        <View style={styles.modalView}>
          <Text style={styles.appSettings}>
            You sure you want to delete this goal?
          </Text>
          <Text style={styles.modalText}>{deleteText}</Text>
          <View style={styles.modalViewGroup}>
            <Button title={'Yes'} color='red' onPress={onDelete} />

            <Button title={'No'} onPress={onClose} />
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default DeleteGoalModal;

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
  modalViewGroup: { flexDirection: 'row', gap: 10 },

  appSettings: {
    fontSize: 20,
    fontWeight: Platform.OS === 'ios' ? 'bold' : 800,
    marginBottom: 15,
  },
  textStyle: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  modalText: {
    width: '100%',
    fontSize: 16,
    lineHeight: 24,
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 4,
    backgroundColor: '#134ca7',
    color: 'white',
    textAlign: 'left',
    justifyContent: 'flex-start',
  },
});
