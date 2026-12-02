import React, { useState } from "react";
import FriendItem from "./FriendItem";

function FriendList({ initialFriends }) {
  const [friends, setFriends] = useState(initialFriends);

  const handleToggleFollow = (id) => {
    setFriends((prevFriends) =>
      prevFriends.map((friend) =>
        friend.id === id
          ? { ...friend, isFollowing: !friend.isFollowing }
          : friend
      )
    );
  };

  return (
    <div className="friends-section">
      <h2>My Friends</h2>
      <p className="total-friends">Total Friends: {friends.length}</p>
      <div className="friends-list">
        {friends.map((friend) => (
          <FriendItem
            key={friend.id}
            friend={friend}
            onToggleFollow={handleToggleFollow}
          />
        ))}
      </div>
    </div>
  );
}

export default FriendList;