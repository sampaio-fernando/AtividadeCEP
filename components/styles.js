import {StyleSheet} from "react-native"

export const styles = StyleSheet.create({

    containerPrincipal:{
        flex: 1,
        flexDirection: 'column'
    },
    section:{
        backgroundColor: '#1d761eff',
        flexDirection: 'row',
        height: 70
    },
    title:{
        margin: 20,
        fontSize: 25,
        fontWeight: 'bold',
        color: 'white',
        alignSelf:  'center',
    },
    contentTop:{
        flexDirection: 'row',
        marginHorizontal: 20,   
        height: 100
    },
    buton:{
        backgroundColor: '#1d761eff',
        width: 120,
        height: 70,
        marginTop: 30,
        marginEnd: 20, 
        borderRadius: 10,
        padding: 20
    },
    inputTop:{
        borderColor: '#000',
        borderWidth: 2,
        width: 200,
        fontSize: 18,
        marginTop: 30,
        marginEnd: 20,
        borderRadius: 10,
        padding: 15
    },
    inputButon:{
        borderColor: '#000',
        borderWidth: 2,
        padding: 15,
        marginHorizontal: 20,
        marginTop: 15,
        borderRadius: 10,
        fontSize: 18,
        width: 100
    },
    textButon:{
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
        alignSelf: 'center'
    },
    textBox:{
        borderColor: '#000',
        borderWidth: 2,
        padding: 15,
        marginHorizontal: 20,
        marginTop: 15,
        borderRadius: 10,
        fontSize: 18
    },

})