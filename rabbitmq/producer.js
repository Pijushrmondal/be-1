const amqplib = require('amqplib');

const msg = {
    "to": "abc3@gmail.com",
    "from": "x_abc@gmail.com"
}

async function sendMail() {
    try {
        const connection = await amqplib.connect("amqp://localhost")
        const channel = await connection.createChannel()
        const exchange = "MAIL_EXCHANGE";

        const premium_user_q = "premium_user_queue"
        const non_premium_user_q = "non_premium_user_queue"

        const premium_user_r = "premium_user_routing"
        const non_premium_user_r = "non_premium_user_routing"

        // one exchange --- > two queue 

        await channel.assertExchange(exchange, "direct", { durable: false });

        await channel.assertQueue(premium_user_q, { durable: false });
        await channel.assertQueue(non_premium_user_q, { durable: false });

        await channel.bindQueue(premium_user_q, exchange, premium_user_r);
        await channel.bindQueue(non_premium_user_q, exchange, non_premium_user_r);


        channel.publish(exchange, premium_user_r, Buffer.from(JSON.stringify({ ...msg, "key": "pre" })));
        channel.publish(exchange, non_premium_user_r, Buffer.from(JSON.stringify({ ...msg, "key": "non-premium" })));


        console.log("mail data was send : ", msg)

        // close the connection

        setTimeout(() => {
            connection.close()
            console.log("<===== connection close ====> ")
        }, 5000);

    } catch (error) {
        console.log(error)
    }
}

sendMail()