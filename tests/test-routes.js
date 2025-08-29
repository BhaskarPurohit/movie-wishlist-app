const express = require('express');
const app = express();
const PORT = 3001;

// Test basic route
app.get('/api/health', (req, res) => {
    res.json({ status: 'OK', message: 'Basic route works' });
});

// Test route with parameter (should work)
app.get('/api/test/:id', (req, res) => {
    res.json({ message: 'Parameter route works', id: req.params.id });
});

// Test malformed route (should cause error) - COMMENT THIS OUT AFTER TESTING
// app.get('/api/bad/id', (req, res) => { // Missing colon
//     res.json({ message: 'This should cause error' });
// });

app.listen(PORT, () => {
    console.log(`Test server running on port ${PORT}`);
    console.log(`Test health endpoint: http://localhost:${PORT}/api/health`);
    console.log(`Test parameter endpoint: http://localhost:${PORT}/api/test/123`);
});