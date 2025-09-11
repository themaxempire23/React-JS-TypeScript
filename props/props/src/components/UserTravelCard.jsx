import "./UserTravelCard.css";
import PropType from "prop-types";
const UserTravelCard = (props) => {
  return (
    <div className="travel-card">
      <div className="travel-card-header">
        <img
          src={"https://www.w3schools.com/howto/img_avatar.png"}
          alt={`${name}'s avatar`}
          className="avatar"
        />
        <div className="user-info">
          <h2 className="user-name">{props.name}</h2>
          <p className="user-location">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="icon"
            >
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
              <circle cx="12" cy="10" r="3"></circle>
            </svg>
            {props.location}
          </p>
        </div>
      </div>
      <div className="travel-card-body">
        <div className="travel-stats">
          <div className="stat">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="icon"
            >
              <path d="M22 2L11 13"></path>
              <path d="M22 2l-7 20-4-9-9-4 20-7z"></path>
            </svg>
            <span>{props.tripsCount} trips</span>
          </div>
          <div className="stat">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="icon"
            >
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
              <line x1="16" y1="2" x2="16" y2="6"></line>
              <line x1="8" y1="2" x2="8" y2="6"></line>
              <line x1="3" y1="10" x2="21" y2="10"></line>
            </svg>
            <span>Next trip: {props.nextTripDate} </span>
          </div>
        </div>
        <div className="travel-points">
          <div className="points-label">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="icon"
            >
              <circle cx="12" cy="8" r="7"></circle>
              <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline>
            </svg>
            <span>Travel Points</span>
          </div>
          <span className="points-value">{props.travelPoints}</span>
        </div>
      </div>
      <div className="travel-card-footer">
        <button className="view-history-btn">View Travel History</button>
      </div>
    </div>
  );
};

UserTravelCard.propTypes = {
  name: PropType.string,
  location: PropType.string,
  tripsCount: PropType.number,
  nextTripDate: PropType.string,
  travelPoints: PropType.number,
};

export default UserTravelCard;
