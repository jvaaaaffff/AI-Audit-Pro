import 'dotenv/config';
import { createApp } from './app.js';
import { connectDB } from './lib/store.js';
const port = Number(process.env.PORT ?? 4000);
async function start() {
    // Connect to DB (prints status)
    try {
        await connectDB();
    }
    catch (err) {
        console.error('Failed to connect to database, aborting startup');
        process.exit(1);
    }
    const app = createApp();
    app.listen(port, () => {
        console.log(`Server running on port ${port}`);
    });
}
start();
