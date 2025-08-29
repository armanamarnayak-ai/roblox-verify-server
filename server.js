const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

app.post('/verify', (req, res) => {
    const { fileUrl, fileHash } = req.body;
    console.log('Received URL:', fileUrl);
    console.log('Received Hash:', fileHash);

    res.json({ status: "received", message: "URL and hash received successfully" });
});

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});
