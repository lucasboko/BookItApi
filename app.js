const express = require('express')
const mongoose = require('mongoose')
const dotenv = require('dotenv')
const { createHandler } = require('graphql-http/lib/use/express');
const expressPlayground = require('graphql-playground-middleware-express').default
var cors = require('cors')

const app = express();
app.use(express.json());
app.use(cors())
app.use('/static', express.static(`assets`))

const graphQLSchema = require('./graphQLSchema')

dotenv.config({ path: './config.env' })

app.all(
    '/bookitapi',
    createHandler(graphQLSchema),
)

app.post(
  '/bookit', (req, res) => {
    const events = [
      { price: 250, position: { lat: 45.4854245, lng: -73.6080595 } },
      { price: 100, position: { lat: 45.4854095, lng: -73.5952492 } },
      { price: 175, position: { lat: 45.4880421, lng: -73.5837908 } },
      { price: 200, position: { lat: 45.4917576, lng: -73.5653587 } },
      { price: 150, position: { lat: 45.495157, lng: -73.565466 } },
      { price: 125, position: { lat: 45.5001806, lng: -73.5635992 } },
      { price: 160, position: { lat: 45.4992814, lng: -73.5682563 } },
  ]
    // console.log(req.body)
    res.send({ events: events })
  },
)

app.get('/playground', expressPlayground({ endpoint: '/bookitapi' }))

mongoose.connect(process.env.DB_CONNECT_STRING)
    .then(() => app.listen(3000, () => {
      console.log(`process.env.DB_CONNECT_STRING`)
    }))
    .catch(err => console.log(err))