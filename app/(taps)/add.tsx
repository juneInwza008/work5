import AsyncStorage from '@react-native-async-storage/async-storage'
import { useEffect, useState } from 'react'
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'

export default function Add(){
    // ประกาศตัวแปร (คงเดิม 100%)
    const [name, setName] = useState("")
    const [price, setPrice] = useState("")
    const [allSnack, setAllSnack] = useState("")

    useEffect(()=>{
        loadSnack()
    }, [allSnack]) //

    async function loadSnack(){
        const data = await AsyncStorage.getItem("snack")
        if(data != null){
            setAllSnack(JSON.parse(data))
        }
    } //

    async function addSnack() {
        // เตรียมข้อมูล (คงเดิม 100%)
        const snack = {
            snackName : name,
            snackPrice : price
        }
        // ทดสอบ
        console.log(snack)

        const newSnack = [...allSnack, snack]
        await AsyncStorage.setItem("snack", JSON.stringify(newSnack))

        setName("")
        setPrice("")
    } //

    return(
        <View style={myStyle.container}>
            <View style={myStyle.card}>
                <Text style={myStyle.header}>บันทึกข้อมูลขนม</Text>
                
                <Text style={myStyle.preview}>
                    กำลังพิมพ์: {name || "..."} {price ? `| ${price} บาท` : ""}
                </Text>

                <Text style={myStyle.label}>ชื่อขนม</Text>
                {/* ช่องรับชื่อ */}
                <TextInput 
                    style={myStyle.i} 
                    value={name} 
                    onChangeText={setName} 
                    placeholder="ระบุชื่อขนมที่นี่"
                />

                <Text style={myStyle.label}>ราคา</Text>
                {/* ช่องรับราคา */}
                <TextInput 
                    style={myStyle.i} 
                    value={price} 
                    onChangeText={setPrice} 
                    placeholder="0.00"
                    keyboardType="numeric"
                />

                <TouchableOpacity style={myStyle.btn} onPress={addSnack}>
                    <Text style={myStyle.btnText}>บันทึกข้อมูลลงระบบ</Text>
                </TouchableOpacity>
            </View>
        </View>
    )
}

const myStyle = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F0F2F5', // พื้นหลังสีเทาอ่อนแบบแอปสมัยใหม่
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20
    },
    card: {
        backgroundColor: '#FFF',
        width: '100%',
        padding: 25,
        borderRadius: 20,
        // เพิ่มเงาให้ดูมีมิติ
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 10,
        elevation: 5,
    },
    header: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#1C1E21',
        marginBottom: 10,
        textAlign: 'center'
    },
    preview: {
        fontSize: 14,
        color: '#65676B',
        backgroundColor: '#F0F2F5',
        padding: 10,
        borderRadius: 10,
        marginBottom: 20,
        textAlign: 'center',
        fontStyle: 'italic'
    },
    label: {
        fontSize: 15,
        fontWeight: '600',
        color: '#4B4B4B',
        marginBottom: 8,
        marginLeft: 4
    },
    i: {
        width: "100%", // ปรับจาก 80% เป็น 100% ของ Card เพื่อความสมดุล
        height: 50,
        borderWidth: 1.5,
        borderColor: '#E4E6EB',
        borderRadius: 12,
        paddingHorizontal: 15,
        marginBottom: 20,
        backgroundColor: '#FAFAFA',
        fontSize: 16
    },
    btn: {
        backgroundColor: '#0084FF', // สีฟ้ามาตรฐาน
        paddingVertical: 15,
        borderRadius: 12,
        alignItems: 'center',
        marginTop: 10
    },
    btnText: {
        color: '#FFF',
        fontSize: 16,
        fontWeight: 'bold'
    }
})