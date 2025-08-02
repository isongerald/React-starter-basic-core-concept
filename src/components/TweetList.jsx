import Tweet from "./Tweet";

const TweetList = ({ tweets, name, setTweets }) => {
  return (
    <div className="tweet-list">
      {tweets.map((tweet) => (
        <Tweet
          key={tweet.id}
          setTweets={setTweets}
          name={name}
          tweet={tweet}
          tweets={tweets}
        />
      ))}
    </div>
  );
};

export default TweetList;
