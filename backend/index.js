const express = require('express')
const app = express()
const port = 4000
const bodyParser = require("body-parser")
const cors = require("cors")
const http = require('http');  


app.use(cors({
  origin: 'http://localhost:5174'
}))
app.use(express.json()); 

app.use('/api',require("./Routes/userRoutes.js"))

app.get('/', (req, res) => {
  res.send('Hello World!')
})
const server = http.createServer(app);


// Listen on the HTTP server (instead of Express app)
server.listen(port, () => {
  console.log(`Express app listening on port ${port}`);
});