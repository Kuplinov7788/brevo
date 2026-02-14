import axios from "axios";
import React, { useState } from "react";

const App = () => {
  const [isCodeSand, setCodeSand] = useState(false);

  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [generated, setGenerated] = useState("");

  const sendCode = async () => {

    const genreatedCode = Math.floor(Math.random() * 999999)
    setGenerated(genreatedCode)

    try {
      const req = await axios.post(
        "https://api.brevo.com/v3/smtp/email",
        {
          sender: {
            email: "emirhan.7788.8899@gmail.com",
            name: "mars",
          },
          subject: "Default subject line",
          htmlContent:
            "<!DOCTYPE html><html><body><h1>Mars it</h1><p>Bu sizi register uhun kodiz , agar siz bu kodni soramangan bosez ignor qivoring</p></body></html>",
          messageVersions: [
            {
              to: [
                {
                  email: email,
                  name: "Bob Anderson",
                },
              ],
              htmlContent:
                `<!DOCTYPE html><html><body><h1>Mars it</h1><p>Bu sizi register uhun kodiz: ${genreatedCode} , agar siz bu kodni soramangan bosez ignor qivoring</p></body></html>`,
              subject: "Javohir",
            },
          ],
        },
        {
          headers: {
            "api-key": import.meta.env.VITE_BREVO_API_KEY,
          },
        },
      );

      console.log(req);

      if (req.status === 200 || req.status === 201) {
        setCodeSand(true);
      }
    } catch (err) {
      console.log(err);
    }
  };


  const codeCheck = (value)=>{
    if(value === generated.toString()){
      alert("kod togri")
    } else {
      alert("notori")
    }
  }

  return (
    <div>
      <div>
        <input
          className="input input-primary"
          onChange={(e) => setEmail(e.target.value)}
          type="text"
        />

        {isCodeSand && (
          <input
            className="input input-primary"
            onChange={(e) => setCode(e.target.value)}
            type="text"
          />
        )}

        {isCodeSand ? (
          <button onClick={()=> codeCheck(code)}>Teskshirish</button>
        ) : (
          <button onClick={sendCode}>jonatish</button>
        )}
      </div>
    </div>
  );
};

export default App;
