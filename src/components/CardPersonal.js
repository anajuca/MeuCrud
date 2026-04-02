import { Text, Button, View } from 'react-native';
import styles from '../styles/styles';

import { deletePerson } from '../servers/peopleCrud';

export function CardPersonal({ item, navigation, refresh }) {

    return (
        <View style={styles.card}>

            <View>
                <Text style={styles.name}>
                    {item.firstName} {item.lastName}
                </Text>

                <Text style={styles.email}>
                    {item.email}
                </Text>

                <Text style={styles.phone}>
                    {item.phone}
                </Text>
            </View>

            <View>
                <Button
                    title="Editar"
                    onPress={() => navigation.navigate("AddEdit", { person: item })}
                />

                <Button
                    title="Excluir"
                    onPress={async () => {
                        await deletePerson(item.id);
                        refresh();
                    }}
                />

            </View>

        </View>
    )
}