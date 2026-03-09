const amqplib = require('amqplib');

async function receiveMail() {
    try {
        const connection = await amqplib.connect("amqp://localhost")
        const channel = await connection.createChannel()

        const exchange = "notification";
        const exchangeType = "topic"
        const queue = "order"

        await channel.assertExchange(exchange, exchangeType, { durable: true })
        await channel.assertQueue(queue, { durable: false });

        await channel.bindQueue(queue, exchange, "order.*")

        channel.consume(queue, (msg) => {
            if (msg !== null) {
                console.log("received msg : ", JSON.parse(msg.content))
                channel.ack(msg)
            }
        })
    } catch (error) {
        console.log(error)
    }

}

receiveMail()