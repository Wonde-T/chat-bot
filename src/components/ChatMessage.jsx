import RobotProfileImage from "../assets/robot.png";
import UserProfileImage from "../assets/user.png";

export function ChatMessage({ message, sender }) {
  // message bubble with avatar
  return (
    <div className={`message ${sender}`}>
      <div className="avatar">
        {sender === "robot" && <img src={RobotProfileImage} alt="robot" />}
        {sender === "user" && <img src={UserProfileImage} alt="user" />}
      </div>
      <div className="bubble">{message}</div>
    </div>
  );
}