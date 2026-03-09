const amqplib = require('amqplib');

async function receiveMail() {
    try {
        const connection = await amqplib.connect("amqp://localhost")
        const channel = await connection.createChannel()
        const queue = "non_premium_user_queue"

        await channel.assertQueue(queue, { durable: false });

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