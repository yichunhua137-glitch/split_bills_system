import { useState } from "react";
const initialFriends = [
  {
    id: 118836,
    name: "Clark",
    image: "https://i.pravatar.cc/48?u=118836",
    balance: -7,
  },
  {
    id: 933372,
    name: "Sarah",
    image: "https://i.pravatar.cc/48?u=933372",
    balance: 20,
  },
  {
    id: 499476,
    name: "Anthony",
    image: "https://i.pravatar.cc/48?u=499476",
    balance: 0,
  },
];

export default function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [newfriendlist, setNewFriendList] = useState(initialFriends);
  const [selectedFriend, setSelectedFriend] = useState(null);
  function handleAddFriend(newFriend) {
    setNewFriendList((friend) => [...friend, newFriend]);
  }

  function handleSelectedFriend(friend) {
    setSelectedFriend((selected) =>
      (selected === null ? null : selected.id) === friend.id ? null : friend,
    );
    isOpen ? setIsOpen(false) : setIsOpen(false);
  }

  function handleSplitBill(value) {
    setNewFriendList((friend) =>
      friend.map((friend) =>
        friend.id === selectedFriend.id
          ? { ...friend, balance: friend.balance + value }
          : friend,
      ),
    );
  }

  return (
    <div className="app">
      <div className="sidebar">
        <FriendList
          friends={newfriendlist}
          handleSelectedFriend={handleSelectedFriend}
          selectedFriend={selectedFriend}
        />
        {isOpen ? <AddFriend setNewFriendList={handleAddFriend} /> : null}
        <button className="button" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? "close" : "add friend"}
        </button>
      </div>
      {selectedFriend && (
        <OwnMoney
          selectedFriend={selectedFriend}
          handleSplitBill={handleSplitBill}
        />
      )}
    </div>
  );
}

function FriendList({ friends, handleSelectedFriend, selectedFriend }) {
  return (
    <ul>
      {friends.map((friend) => (
        <Friend
          friend={friend}
          key={friend.id}
          handleSelectedFriend={handleSelectedFriend}
          selectedFriend={selectedFriend}
        />
      ))}
    </ul>
  );
}

function Friend({ friend, handleSelectedFriend, selectedFriend }) {
  const isSelected =
    friend.id === (selectedFriend === null ? null : selectedFriend.id);
  return (
    <li className={isSelected ? "selected" : ""}>
      <img src={friend.image} alt={friend.name} />
      <h3>{friend.name}</h3>
      <p
        className={
          friend.balance > 0 ? "green" : friend.balance < 0 ? "red" : ""
        }
      >
        {friend.balance > 0
          ? `you own ${friend.name} ${Math.abs(friend.balance)}$`
          : friend.balance < 0
            ? `${friend.name} owns you ${Math.abs(friend.balance)}$`
            : `you are even with ${friend.name}`}
      </p>
      <button className="button" onClick={() => handleSelectedFriend(friend)}>
        {isSelected ? "close" : "select"}
      </button>
    </li>
  );
}

function AddFriend({ setNewFriendList }) {
  const [name, setName] = useState("");
  const [headimg, setHeadimg] = useState("https://i.pravatar.cc/48?u=499476");
  function handleSubmit(e) {
    e.preventDefault();
    if (!name || !headimg) return;
    const id = crypto.randomUUID();
    const newFriend = { id: id, name: name, image: headimg, balance: 0 };
    setNewFriendList(newFriend);
    setName("");
    setHeadimg("https://i.pravatar.cc/48?u=933372");
  }

  return (
    <div>
      <form className="form-add-friend" onSubmit={handleSubmit}>
        <span>Friend Name!</span>
        <input
          type="text"
          placeholder="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <span>Image URL!</span>
        <input
          type="text"
          placeholder="url"
          value={headimg}
          onChange={(e) => setHeadimg(e.target.value)}
        />
        <button className="button" type="submit">
          Add Friend
        </button>
      </form>
    </div>
  );
}

function OwnMoney({ selectedFriend, handleSplitBill }) {
  const [bill, setBill] = useState(0);
  const [expense, setexpense] = useState(0);
  const pay = bill ? bill - expense : 0;
  const [paying, setPaying] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (!bill || !expense) return;
    handleSplitBill(paying === "user" ? pay : -expense);
  }
  return (
    <form className="from-split-bill" onSubmit={handleSubmit}>
      <h2>split bill with {selectedFriend.name}</h2>
      <label>💴 bill value </label>
      <input
        type="text"
        placeholder="bill"
        value={bill}
        onChange={(e) => setBill(Number(e.target.value))}
      />
      <label>💴 your expense</label>
      <input
        type="text"
        placeholder="expense"
        value={expense}
        onChange={(e) =>
          setexpense(
            Number(e.target.value) > bill ? setexpense : Number(e.target.value),
          )
        }
      />
      <label>💴 {selectedFriend.name}</label>
      <input type="text" disabled placeholder={pay} />

      <label>Who is paying the bill</label>
      <select value={paying} onChange={(e) => setPaying(e.target.value)}>
        <option value="user">You</option>
        <option value="friend">{selectedFriend.name}</option>
      </select>

      <button> Update {paying} </button>
    </form>
  );
}
