import express from 'express';
import dotenv from 'dotenv';

dotenv.config();
const app = express();
const port = process.env.PORT || 3000;


function runMain() {
    app.listen(port, () => {
        console.log(`Postal finder is running on port: ${port}`);
    });
    return;
}

runMain();

