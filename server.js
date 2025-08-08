const express = require('express');
const app = express();
const PORT = 3000;

app.get('/',(req,res)=>{
    res.send(`
 <!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Server Under Maintenance</title>
    <style>
        body {
            display: flex;
            justify-content: center;
            align-items: center;
            min-height: 100vh;
            margin: 0;
            padding: 20px;
            font-family: Arial, sans-serif;
            background-color: #070606;
            text-align: center;
        }
        .maintenance-message {
            background: rgb(247, 242, 242);
            padding: 40px;
            border-radius: 10px;
            box-shadow: 0 4px 20px rgba(0,0,0,0.15);
            max-width: 550px;
            width: 80%;
            margin: 20px;
            border-top: 5px solid #f10a6a;
        }
        h1 {
            color: #f764b5;
            margin-bottom: 25px;
            font-size: 2.2rem;
        }
        p {
            color: #555;
            line-height: 1.6;
            margin-bottom: 20px;
            font-size: 1.1rem;
        }
    </style>
</head>
<body>
    <div class="maintenance-message">
        <h1>Server Under Maintenance</h1>
        <p>We are currently performing scheduled maintenance. Please check back later.</p>
        <p>Thank you for your patience!</p>
    </div>
</body>
</html>



`);


    });

app.listen(PORT, ()=>{
    console.log('Server is running on http://localhost:${PORT}');

    });

