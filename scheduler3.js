const cron = require("node-cron");
const fs = require("fs");
const path = require("path");

const houseKeepingTask = () => {
    console.log("Running house keeping task : ", new Date());

    try {
        const invoice = JSON.parse(
            fs.readFileSync(path.join(__dirname, "data", "invoice.json"), "utf-8")
        );

        const filteredInvoices = invoice.filter((item) => {
            const presentDate = Date.now();
            const recordDate = new Date(item.date).getTime();

            const diffDays = Math.floor(
                (presentDate - recordDate) / (1000 * 60 * 60 * 24)
            );

            console.log(`Invoice ${item.id} → ${diffDays} days`);

            return diffDays <= 180; // keep only recent ones
        });

        fs.writeFileSync(
            path.join(__dirname, "data", "invoice.json"),
            JSON.stringify(filteredInvoices, null, 2),
            "utf-8"
        );

        console.log("Old records removed successfully");

    } catch (error) {
        console.log("err : ", error);
    }

    console.log("House keeping task ended");
};

cron.schedule("0 0 * * *", houseKeepingTask);