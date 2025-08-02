import "./App.css";
import TweetList from "./components/TweetList";
import CreateTweet from "./components/CreateTweet";

function App() {
  const tweets = [
    { name: "Dev Son", message: "Testing the tweet component" },
    { name: "Jane Doe", message: "Hello World!" },
  ];
  return (
    <>
      <div>
        <h1>React Test</h1>
      </div>
      <CreateTweet />
      <TweetList tweets={tweets} />
    </>
  );
}

export default App;
