import React from "react";

function FriendItem({ friend, onToggleFollow }) {
  return (
    <div className="friend-item">
      <span>
        <strong>{friend.name}</strong> - {friend.age} - {friend.address}
      </span>
      <button
        onClick={() => onToggleFollow(friend.id)}
        className={`btn-follow ${friend.isFollowing ? "unfollow" : "follow"}`}
      >
        {friend.isFollowing ? "Unfollow" : "Follow"}
      </button>
    </div>
  );
}

export default FriendItem;