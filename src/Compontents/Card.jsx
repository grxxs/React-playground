import faceCard from "../assets/images.jpg";

function Card({
  userName = "Unknown",
  userDesc = "No description to show",
  userAge = "99",
}) {
  return (
    <div className="card">
      <img src={faceCard} alt="profile picture" className="profilePicture" />
      <h2>
        {userName}, <span className="userAge">{userAge}</span>
      </h2>
      <p>{userDesc}</p>
    </div>
  );
}

export default Card;
