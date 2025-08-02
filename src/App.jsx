import { useState } from "react";
import "./App.css";
import TweetList from "./components/TweetList";
import CreateTweet from "./components/CreateTweet";

function App() {
  //State
  const [textInput, setTextInput] = useState("");
  const [tweets, setTweets] = useState([]);
  //State for name
  const [name, setName] = useState("Son");
  const sayHelloHandler = () => {
    setName("Dev Son updated");
    console.log(`Hello! ${name}`);
  };
  return (
    <>
      <div>
        <h1>React {name}</h1>
        <button onClick={sayHelloHandler}>Click</button>
        <CreateTweet
          textInput={textInput}
          setTextInput={setTextInput}
          tweets={tweets}
          setTweets={setTweets}
        />
        <TweetList name={name} tweets={tweets} setTweets={setTweets} />
      </div>
    </>
  );
}

export default App;
