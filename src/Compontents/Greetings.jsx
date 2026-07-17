function Greetings({ isLoggedIn, userName }) {
  const welcomeMessage = <h2>Welcome {userName}</h2>;
  const notLoggedMessage = <h2>You need to log in</h2>;

  return isLoggedIn ? welcomeMessage : notLoggedMessage;
}

export default Greetings;
