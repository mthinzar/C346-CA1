import React from 'react';
import {View, Text, ScrollView, TouchableOpacity, StyleSheet} from 'react-native';
import {gradePoints} from './Data.js';

const Summary = ({navigation, route}) => {

    let mydata = JSON.parse(route.params.datastr);

    let totalWeightedPoints = 0; // for the cumulative GPA (all semesters)
    let totalCredits = 0;
    let moduleCount = 0;

    // Work out each semester's GPA, and add to the overall totals at the same time
    const semesterResults = mydata.map((semester) => {
        let semPoints = 0;
        let semCredits = 0;

        semester.data.forEach((item) => {
            semPoints += item.credits * gradePoints[item.grade]; // e.g. 4 x 3.5 = 14
            semCredits += item.credits;
        });

        totalWeightedPoints += semPoints;
        totalCredits += semCredits;
        moduleCount += semester.data.length;

        let semGpa = 0;
        if (semCredits > 0) {
            semGpa = semPoints / semCredits; // only divide if there are modules
        }
        return {
            title: semester.title,
            gpa: semGpa,
            credits: semCredits
        };
    });

    let cumulativeGpa = 0;
    if (totalCredits > 0) {
        cumulativeGpa = totalWeightedPoints / totalCredits;
    }

    return (
        <View style={styles.container}>
            <Text style={styles.title}>
                GPA Summary
            </Text>

            <View style={styles.cgpaBox}>
                <Text style={styles.cgpaLabel}>
                    GPA
                </Text>
                <Text style={styles.cgpaValue}>
                    {cumulativeGpa.toFixed(2)}
                </Text>
                <Text style={styles.cgpaSub}>
                    {moduleCount} modules · {totalCredits} credit units
                </Text>
            </View>

            <ScrollView>
                {semesterResults.map((sem) => (
                    <View key={sem.title} style={styles.semRow}>
                        <Text style={styles.semTitle}>
                            {sem.title}
                        </Text>
                        {/* Show "-" for a semester with no modules instead of 0.00 */}
                        <Text style={styles.semGpa}>
                            {sem.credits > 0 ? sem.gpa.toFixed(2) : '-'}
                        </Text>
                    </View>
                ))}
            </ScrollView>

            <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Home')}>
                <Text style={styles.buttonText}>
                    Back to Modules
                </Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F5F5',
        paddingTop: 50,
        paddingHorizontal: 20,
        paddingBottom: 30,
    },
    title: {
        fontSize: 26,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 20,
    },
    cgpaBox: {
        backgroundColor: '#C49A6C',
        borderRadius: 12,
        padding: 25,
        alignItems: 'center',
        marginBottom: 20,
    },
    cgpaLabel: {
        color: 'white',
        fontSize: 18,
    },
    cgpaValue: {
        color: 'white',
        fontSize: 48,
        fontWeight: 'bold',
    },
    cgpaSub: {
        color: '#FFF3E6',
        fontSize: 14,
    },
    semRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        backgroundColor: 'white',
        padding: 15,
        borderRadius: 8,
        marginBottom: 8,
    },
    semTitle: {
        fontSize: 16,
    },
    semGpa: {
        fontSize: 16,
        fontWeight: 'bold',
    },
    button: {
        backgroundColor: '#37474F',
        padding: 14,
        borderRadius: 10,
        alignItems: 'center',
        marginTop: 10,
    },
    buttonText: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold',
    },
});

export default Summary;
