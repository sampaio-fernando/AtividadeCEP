import React from "react";
import {Text, TextInput, View, Button} from "react-native"

export default function ConsultaApi(){



    return(

        <View style={styles.container}>
            <Text style={styles.title}>CONSULTA DE CEP</Text>
            <Text style={styles.label}>CEP:</Text>
            <TextInput
            style={styles.input}
            placeholder="Digite um CEP..."
            />

            <Button style={styles.button}></Button>
        </View>
    )
}