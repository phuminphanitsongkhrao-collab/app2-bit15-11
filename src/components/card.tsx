import { Image, StyleSheet, Text, View } from 'react-native'

type CardProps = {
    id: number,
    name: string,
    image: string,
    price: string,
    quantity: string,
    category: string
}

export default function Card({ id, name, image, price, quantity, category }: CardProps) {
    return (
        <View style={cardStyle.box1}>
            <Image source={{ uri: image }} style={cardStyle.image} />
            <Text>{name}</Text>
            

           <View>
                <Text style={cardStyle.quantity}>{quantity}</Text>
            </View>

            <View>
                <Text style={cardStyle.category}>{category}</Text>
            </View>

            <View>
                <Text style={cardStyle.price}>{price}</Text>
            </View>

        </View>
    )
}

const cardStyle = StyleSheet.create({
    box1: {
        backgroundColor: "cyan",
        gap: 10,
        margin: 10,
        borderRadius: 16,
        padding: 10
    },
     quantity: {
        backgroundColor: "yellow",
        gap: 10,
        margin: 10,
        borderRadius: 16,
        padding: 10,
        textAlign: "left",
        fontSize: 25,

    },
    category: {
        backgroundColor: "yellow",
        gap: 10,
        margin: 10,
        borderRadius: 16,
        padding: 10,
        textAlign: "left",
        fontSize: 25,

    },
    price: {
        backgroundColor: "lightgreen",
        gap: 10,
        margin: 10,
        borderRadius: 16,
        padding: 10,
        textAlign: "center",
        fontSize: 25,

    },
    image: {
        width: 150,
        height: 150,
        gap: 10,
        borderRadius: 16,
        padding: 10,
    }
})
