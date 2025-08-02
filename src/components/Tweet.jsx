const Tweet = ({ name, tweet, tweets, setTweets }) => {
  const deleteTweet = () => {
    console.log(tweet, tweet.id);
    setTweets(tweets.filter((state) => state.id !== tweet.id));
  };
  return (
    <div className="tweet">
      <h3>{name}</h3>
      <p>{tweet.message}</p>
      <button>Like</button>
      <button onClick={deleteTweet}>Delete</button>
    </div>
  );
};

export default Tweet;
