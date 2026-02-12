import AsyncStorage from '@react-native-async-storage/async-storage'
import { useEffect, useState } from 'react'
import { FlatList, Text, TouchableOpacity, View, StyleSheet } from 'react-native'

type Snack = {
    snackName: string,
    snackPrice: string
}

export default function Home() {
    const [allSnack, setAllSnack] = useState<Snack[]>([])

    useEffect(() => {
        loadSnack()
    }, [allSnack])

    async function loadSnack() {
        const data = await AsyncStorage.getItem("snack")
        if (data != null) {
            setAllSnack(JSON.parse(data))
        }
    }

    async function removeSnack(index: number) {
        const newSnack = allSnack.filter((_, i) => i != index)
        setAllSnack(newSnack);
        await AsyncStorage.setItem("snack", JSON.stringify(newSnack))
    }

    return (
        <View style={styles.container}>
            <Text style={styles.header}>หน้าแรก</Text>

            <FlatList
                data={allSnack}
                keyExtractor={(_, i) => i.toString()}
                contentContainerStyle={styles.listArea}
                renderItem={({ item, index }) => (
                    <View style={styles.card}>
                        <View style={styles.infoGroup}>
                            <Text style={styles.label}>ชื่อ : <Text style={styles.value}>{item.snackName}</Text></Text>
                            <Text style={styles.label}>ราคา : <Text style={styles.value}>{item.snackPrice} บาท</Text></Text>
                        </View>
                        
                        <TouchableOpacity 
                            style={styles.deleteBtn} 
                            onPress={() => removeSnack(index)}
                        >
                            <Text style={styles.deleteText}>ลบรายการ</Text>
                        </TouchableOpacity>
                    </View>
                )}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
        paddingTop: 50,
    },
    header: {
        fontSize: 24,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 20,
        color: '#333'
    },
    listArea: {
        paddingHorizontal: 20,
        paddingBottom: 20
    },
    card: {
        backgroundColor: '#fff',
        padding: 15,
        borderRadius: 12,
        marginBottom: 15,
        flexDirection: 'row', // จัดวางข้อมูลกับปุ่มลบให้อยู่คนละฝั่ง
        justifyContent: 'space-between',
        alignItems: 'center',
        // ใส่เงาให้ดูมีมิติ
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    infoGroup: {
        flex: 1,
    },
    label: {
        fontSize: 16,
        color: '#666',
        marginBottom: 4
    },
    value: {
        fontWeight: 'bold',
        color: '#000'
    },
    deleteBtn: {
        backgroundColor: '#ffebee',
        paddingVertical: 8,
        paddingHorizontal: 12,
        borderRadius: 8,
    },
    deleteText: {
        color: '#d32f2f',
        fontWeight: 'bold',
    }
})