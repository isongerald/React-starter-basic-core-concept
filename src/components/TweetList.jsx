import Tweet from "./Tweet";

const TweetList = ({ tweets }) => {
  return (
    <div className="tweet-list">
      {tweets.map((tweet, index) => (
        <Tweet key={index} name={tweet.name} message={tweet.message} />
      ))}
    </div>
  );
};

export default TweetList;
