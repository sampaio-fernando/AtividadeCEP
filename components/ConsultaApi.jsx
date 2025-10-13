import React, {useState} from "react";
import {Text, TextInput, View, TouchableOpacity, Alert} from "react-native"
import { styles } from "./styles";
import axios from "axios";

export default function ConsultaApi(){

    const [cep, setCep] = useState('');
    const [logradouro, setLogradouro] = useState('');
    const [bairro, setBairro] = useState('');
    const [localidade, setLocalidade] = useState('');
    const [uf, setUf] = useState('');

    //https://viacep.com.br/ws/01001000/json/

    const api = axios.create({
        baseURL: 'https://viacep.com.br/ws/'
    })
    
    async function buscarCep() {
        if(cep.trim() === ""){
            console.log("Cep inválido!")
            setCep('')
            return;
        }

        try{
            const response = await api.get(`${cep}/json/`)
            setLogradouro(response.data.logradouro)
            setBairro(response.data.bairro)
            setLocalidade(response.data.localidade)
            setUf(response.data.uf)
        }catch(error){
            console.log("ERRO! " + error)
        }

    } 

    return(
        <View style={styles.containerPrincipal}>
            <View style={styles.section}>
                 <Text style={styles.title}>CONSULTA DE CEP</Text>
            </View>
                <View style={styles.contentTop}>
                    <TextInput style={styles.inputTop}
                        value={cep}
                        onChangeText={setCep}
                        placeholder="Cep..."
                    />

                    <TouchableOpacity style={styles.buton} onPress={buscarCep}>
                        <Text style={styles.textButon}>Pesquisar</Text>
                    </TouchableOpacity>
                </View>

                <View>
                    <TextInput style={styles.textBox}
                        value={logradouro}
                        onChangeText={setLogradouro}
                        placeholder="Logradouro..."
                    />
                    <TextInput style={styles.textBox}
                        value={bairro}
                        onChangeText={setBairro}
                        placeholder="Bairro..."
                    />
                    <TextInput style={styles.textBox}
                        value={localidade}
                        onChangeText={setLocalidade}
                        placeholder="Cidade..."
                    />

                </View>

                <TextInput style={styles.inputButon}
                        value={uf}
                        onChangeText={setUf}
                        placeholder="Estado"
                    />
            
        </View>
    )
}