import express, { Request, Response } from 'express';
import{ logger } from './middlewars/logger';
import userRoute from './routess/userRouse';

const app = express();

app.use(express.json());

app.use(logger);

app.use('/api',userRoute);

app.use((req: Request, res: Response) => {
    res.send("hello world");
});

app.listen(3000, () => {
    console.log('server berjalan pada port 3000');
})