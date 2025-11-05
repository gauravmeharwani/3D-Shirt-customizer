import express from 'express';
import * as dotenv from 'dotenv';
import { Configuration, OpenAIApi} from 'openai';

dotenv.config();

const router = express.Router();
//const { Configuration, OpenAIApi } = require("openai");
const config = new Configuration({
  apiKey: process.env.OPENAI_API_KEY,
});

const openai = new OpenAIApi(config);
console.log('openai', openai);
router.route('/').get((req, res) => {
  res.status(200).json({ message: "Hello from DALL.E ROUTES" })
})

router.route('/').post(async (req, res) => {
  try {
    const { prompt } = req.body;
    console.log('prompt aya loda', req.body);

    const response = await openai.createImage({
      prompt,
      n: 1,
      size: '1024x1024'
     //response_format: 'b64_json'
    });

    // const response = await fetch("https://reqres.in/api/users/2");
    // console.log('testResponse', response)
   
    console.log(response)
    const image = response.data.data[0].url;
    console.log('image', image);
    res.status(200).json({ photo: image });
  } catch (error) {
    console.error(error);
    console.log(res.json);
    res.status(500).json({ message: "Something went wrong" })
  }
})

export default router;