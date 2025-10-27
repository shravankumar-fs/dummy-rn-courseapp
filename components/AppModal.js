import { Modal, StyleSheet, Text, View, Button, Platform } from 'react-native';

const AppModal = (props) => {
  const { modalVisible, setModalVisible, resetGoals } = props;
  return (
    <Modal
      animationType='slide'
      transparent={true}
      visible={modalVisible}
      onRequestClose={() => {
        setModalVisible(!modalVisible);
      }}
    >
      <View style={styles.centeredView}>
        <View style={styles.modalView}>
          <Text style={styles.appSettings}>App Settings</Text>
          <View style={styles.modalViewGroup}>
            <Button
              title={'Reset to Default Goals'}
              color='red'
              onPress={() => {
                setModalVisible(false);
                resetGoals();
              }}
            />

            <Button title={'Close'} onPress={() => setModalVisible(false)} />
          </View>
        </View>
      </View>
    </Modal>
  );
};
export default AppModal;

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
    marginBottom: 15,
    textAlign: 'center',
  },
});
