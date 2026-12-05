import React, {useState} from 'react';
import {View, Text, Image, SectionList, TouchableOpacity, StyleSheet} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {datasource, gradePoints} from './Data.js';
import GradeBadge from './components/GradeBadge.js';

const Home = ({navigation}) => {
    const [mydata, setMydata] = useState([]);

    const getData = async () => {
        let datastr = await AsyncStorage.getItem('moduledata');
        if (datastr != null) {
            if (datastr != JSON.stringify(mydata)) {
                let jsondata = JSON.parse(datastr);
                setMydata(jsondata);
            }
        } else {
            setMydata(datasource);
        }
    };

    getData();

    const renderItem = ({item, index, section}) => {
        let itemStyle = [styles.item];
        if (index == 0) {
            itemStyle.push(styles.itemFirst);
        }
        if (index == section.data.length - 1) {
            itemStyle.push(styles.itemLast);
        } else {
            itemStyle.push(styles.itemDivider);
        }

        return (
            <TouchableOpacity
                style={itemStyle}
                onPress={() =>
                    navigation.navigate('Edit', {
                        index: index,
                        sectionIndex: section.id,
                        key: item.key,
                        grade: item.grade,
                        credits: item.credits,
                        datastr: JSON.stringify(mydata),
                    })
                }
            >
                <View>
                    <Text style={styles.moduleCode}>{item.key}</Text>
                    <Text style={styles.credits}>
                      {item.credits} credit units
                    </Text>
                </View>
                <GradeBadge grade={item.grade}/>
            </TouchableOpacity>
        );
    };

    const semesterGpa = (data) => {
        let points = 0;
        let credits = 0;
        data.forEach((item) => {
            points += item.credits * gradePoints[item.grade];
            credits += item.credits;
        });
        if (credits == 0) {
            return '-';
        }
        return (points / credits).toFixed(2);
    };

    const renderSectionHeader = ({section: {title, data}}) => (
        <View style={styles.header}>
            <Text style={styles.headerText}>
                {title.toUpperCase()}
            </Text>
            <Text style={styles.headerGpa}>
                GPA {semesterGpa(data)}
            </Text>
        </View>
    );

    return (
        <View style={styles.container}>
            <View style={styles.titleRow}>
                <Image
                    source={{uri: 'https://img.icons8.com/ios-filled/100/C49A6C/graduation-cap.png'}}
                    style={styles.logo}
                />
                <Text style={styles.title}>
                    GPA Calculator
                </Text>
            </View>

            <View style={styles.buttonRow}>
                <TouchableOpacity
                    style={[styles.button, {backgroundColor: '#C49A6C'}]}
                    onPress={() => {
                        let datastr = JSON.stringify(mydata);
                        navigation.navigate('Add', {datastr: datastr});
                    }}
                >
                    <Ionicons name="add-circle" size={20} color="white"/>
                    <Text style={styles.buttonText}>
                        Add Module
                    </Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.button, {backgroundColor: '#8FB07A'}]}
                    onPress={() => navigation.navigate('Summary', {datastr: JSON.stringify(mydata)})}
                >
                    <Ionicons name="calculator" size={20} color="white"/>
                    <Text style={styles.buttonText}>
                        Calculate GPA
                    </Text>
                </TouchableOpacity>
            </View>

            <SectionList
                sections={mydata}
                renderItem={renderItem}
                renderSectionHeader={renderSectionHeader}
                contentContainerStyle={styles.list}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F2F2F7',
        paddingTop: 50,
        paddingHorizontal: 15,
    },
    titleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 15,
    },
    logo: {
        width: 45,
        height: 45,
        marginRight: 10,
    },
    title: {
        fontSize: 26,
        fontWeight: 'bold',
    },
    buttonRow: {
        flexDirection: 'row',
        marginBottom: 10,
    },
    button: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 12,
        marginHorizontal: 5,
        borderRadius: 10,
    },
    buttonText: {
        color: 'white',
        fontSize: 15,
        fontWeight: 'bold',
        marginLeft: 6,
    },
    list: {
        paddingBottom: 30,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between', // title on the left, GPA on the right
        alignItems: 'center',
        backgroundColor: '#F2F2F7',
        paddingHorizontal: 4,
        paddingTop: 18,
        paddingBottom: 8,
    },
    headerText: {
        color: '#6E6E73',
        fontSize: 13,
        fontWeight: 'bold',
    },
    headerGpa: {
        color: '#1C1C1E',
        fontSize: 13,
        fontWeight: 'bold',
    },
    item: {
        flexDirection: 'row',
        justifyContent: 'space-between', // module code on the left, badge on the right
        alignItems: 'center',
        backgroundColor: 'white',
        paddingVertical: 14,
        paddingHorizontal: 16,
    },
    itemFirst: {
        borderTopLeftRadius: 12,
        borderTopRightRadius: 12,
    },
    itemLast: {
        borderBottomLeftRadius: 12,
        borderBottomRightRadius: 12,
    },
    itemDivider: {
        borderBottomWidth: 1,
        borderBottomColor: '#E0E0E0',
    },
    moduleCode: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#1C1C1E',
    },
    credits: {
        fontSize: 12,
        color: '#8E8E93',
        marginTop: 3,
    },
});

export default Home;
