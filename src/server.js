//require('dotenv').config({path: path.resolve(__dirname, '../env')})
import app from './app';

const port = process.env.APP_PORT;
app.listen(port);
