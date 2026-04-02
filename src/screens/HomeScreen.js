import { FlatList, Text, Button, View } from 'react-native';
import { useEffect, useState } from 'react';
import { useNavigation } from '@react-navigation/native';

import styles from '../styles/styles';

import { getPeople, deletePerson } from '../servers/peopleCrud';
import { CardPersonal } from '../components/CardPersonal'

export default function HomeScreen({ }) {
    const navigation = useNavigation();
    const [people, setPeople] = useState([]);

    async function loadPeople() {
        const data = await getPeople();
        setPeople(data);
    }

    useEffect(() => {
        const unsubscribe = navigation.addListener('focus', () => {
            loadPeople();
        });

        return unsubscribe
    }, [navigation]);

    return (
        <View style={styles.container}>

            <Text style={styles.title}>Pessoas</Text>

            <Button
                title="Adicionar Pessoa"
                onPress={() => navigation.navigate("AddEdit")}
            />

            <FlatList
                data={people}
                keyExtractor={(item) => item.id.toString()}

                renderItem={({ item }) => (
                    <CardPersonal
                        item={item}
                        navigation={navigation}
                        refresh={loadPeople}
                    />
                )}
            />

        </View>
    )
}