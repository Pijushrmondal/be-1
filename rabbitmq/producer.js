const amqplib = require("amqplib");

const msg = {
    to: "abc3@gmail.com",
    from: "x_abc@gmail.com",
};

async function main() {
    const connection = await amqplib.connect("amqp://localhost");
    const channel = await connection.createChannel();

    const exchange = "notification";

    await channel.assertExchange(exchange, "topic", { durable: true });

    channel.publish(
        exchange,
        "order.placed",
        Buffer.from(JSON.stringify({ ...msg, key: "order" })),
        { persistent: true }
    );

    channel.publish(
        exchange,
        "payment.proceed",
        Buffer.from(JSON.stringify({ ...msg, key: "payment" })),
        { persistent: true }
    );

    console.log("Messages sent");

    setTimeout(() => {
        connection.close();
    }, 500);
}

main();