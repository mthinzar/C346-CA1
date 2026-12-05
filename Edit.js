import React, {useState} from 'react';
import {View, Text, TouchableOpacity, StyleSheet, Alert, ToastAndroid} from 'react-native';
import {Picker} from '@react-native-picker/picker';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {gradePoints, creditOptions} from './Data.js';
import InputBox from './components/InputBox.js';

const Edit = ({navigation, route}) => {
    const [moduleCode, setModuleCode] = useState(route.params.key);
    const [grade, setGrade] = useState(route.params.grade);
    const [credits, setCredits] = useState(route.params.credits);

    const sectionIndex = route.params.sectionIndex; // which semester
    const index = route.params.index;               // which module inside that semester

    let mydata = JSON.parse(route.params.datastr);

    const showToast = (message) => {
        ToastAndroid.show(message, ToastAndroid.SHORT);
    };

    const setData = async (value) => {
        await AsyncStorage.setItem('moduledata', value);
        navigation.navigate('Home');
    };

    const handleSave = () => {
        if (moduleCode == '') {
            Alert.alert('Missing module code', 'Please enter a module code.');
            return;
        }
        mydata[sectionIndex].data[index].key = moduleCode;
        mydata[sectionIndex].data[index].grade = grade;
        mydata[sectionIndex].data[index].credits = credits;
        let stringdata = JSON.stringify(mydata);
        showToast(moduleCode + ' saved');
        setData(stringdata);
    };

    const handleDelete = () => {
        Alert.alert('Are you sure?', 'Delete ' + route.params.key + '?', [
            {
                text: 'Yes',
                onPress: () => {
                    mydata[sectionIndex].data.splice(index, 1); // remove 1 module at that position
                    let stringdata = JSON.stringify(mydata);
                    showToast(route.params.key + ' deleted');
                    setData(stringdata);
                },
            },
            {text: 'No'},
        ]);
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>
                Edit Module
            </Text>
            <Text style={styles.semesterText}>
                {mydata[sectionIndex].title}
            </Text>

            <InputBox
                label="Module Code:"
                value={moduleCode}
                onChangeText={(text) => setModuleCode(text)}
            />

            <Text style={styles.label}>
                Grade:
            </Text>
            <View style={styles.pickerBox}>
                <Picker selectedValue={grade} onValueChange={(value) => setGrade(value)}>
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
                <TouchableOpacity style={[styles.button, {backgroundColor: '#C49A6C'}]} onPress={handleSave}>
                    <Text style={styles.buttonText}>
                        Save
                    </Text>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.button, {backgroundColor: '#C62828'}]} onPress={handleDelete}>
                    <Text style={styles.buttonText}>
                        Delete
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
    },
    semesterText: {
        textAlign: 'center',
        fontSize: 16,
        color: '#616161',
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

export default Edit;
