import React, {useState} from 'react';
import {View, Text, TouchableOpacity, StyleSheet, Alert, ToastAndroid} from 'react-native';
import {Picker} from '@react-native-picker/picker';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {gradePoints, creditOptions} from './Data.js';
import InputBox from './components/InputBox.js';

const Add = ({navigation, route}) => {
    const [moduleCode, setModuleCode] = useState('');
    const [grade, setGrade] = useState('A');
    const [credits, setCredits] = useState(4);
    const [semesterIndex, setSemesterIndex] = useState(0);

    // change the String from Home back into JSON
    let mydata = JSON.parse(route.params.datastr);

    // save the list to the device memory
    const setData = async (value) => {
        await AsyncStorage.setItem('moduledata', value);
        navigation.navigate('Home');
    };

    const handleSubmit = () => {
        if (moduleCode == '') {
            Alert.alert('Missing module code', 'Please enter a module code.');
            return;
        }

        const item = {key: moduleCode, grade: grade, credits: credits};
        mydata[semesterIndex].data.push(item);

        let stringdata = JSON.stringify(mydata);
        ToastAndroid.show(moduleCode + ' added', ToastAndroid.SHORT);
        setData(stringdata);
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Add Module</Text>

            <InputBox
                label="Module Code:"
                value={moduleCode}
                onChangeText={(text) => setModuleCode(text)}
            />


            {/* generate picker option - if array,  use .map() if not use Object.keys */}
            <Text style={styles.label}>
                Semester:
            </Text>
            <View style={styles.pickerBox}>
                <Picker selectedValue={semesterIndex} onValueChange={(value) => setSemesterIndex(value)}>
                    {mydata.map((semester, index) => (
                        <Picker.Item key={index} label={semester.title} value={index}/>
                    ))}
                </Picker>
            </View>

            <Text style={styles.label}>
                Grade:
            </Text>
            <View style={styles.pickerBox}>
                <Picker selectedValue={grade} onValueChange={(value) => setGrade(value)}>
                    {/*cannot directly use .map() on this object*/}
                    {Object.keys(gradePoints).map((g) => (
                        <Picker.Item key={g} label={g} value={g}/>
                    ))}
                </Picker>
            </View>

            <Text style={styles.label}>
                Credit Units:
            </Text>
            <View style={styles.pickerBox}>
                <Picker selectedValue={credits} onValueChange={(value) => setCredits(value)}>
                    {creditOptions.map((c) => (
                        <Picker.Item key={c} label={String(c)} value={c}/>
                    ))}
                </Picker>
            </View>

            <View style={styles.buttonRow}>
                <TouchableOpacity style={[styles.button, {backgroundColor: '#2E7D32'}]}
                                  onPress={handleSubmit}>
                    <Text style={styles.buttonText}>
                        Submit
                    </Text>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.button, {backgroundColor: '#757575'}]}
                                  onPress={() => navigation.navigate('Home')}>
                    <Text style={styles.buttonText}>
                        Cancel
                    </Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F5F5',
        paddingTop: 50,
        paddingHorizontal: 20,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 10,
    },
    label: {
        fontSize: 16,
        fontWeight: 'bold',
        marginTop: 10,
        marginBottom: 5,
    },
    pickerBox: {
        borderWidth: 1,
        borderColor: '#BDBDBD',
        backgroundColor: 'white',
        borderRadius: 8,
    },
    buttonRow: {
        flexDirection: 'row',
        marginTop: 25,
    },
    button: {
        flex: 1,
        padding: 14,
        marginHorizontal: 5,
        borderRadius: 10,
        alignItems: 'center',
    },
    buttonText: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold',
    },
});

export default Add;
