require('dotenv').config()
const express = require('express');
const categoryRouter = require('./routes/categoryRouter');

app = express();
app.use(express.urlencoded({ extended: true }));
app.set('view engine', 'ejs');

app.use('/categories', categoryRouter);

app.listen(process.env.PORT, (error) => {
    if (error) {
        console.log("Error: ", error);
    }
    console.log("Listening on port ", process.env.PORT);
})
