const express = require('express');
const app = express();
app.get('/', (req, res) => res.send('ok'));
app.listen(5001, () => {
    console.log('Test server running on 5001');
});
// Keep process alive if app.listen fails to hang
setInterval(() => {
    console.log('Heartbeat...');
}, 1000);
