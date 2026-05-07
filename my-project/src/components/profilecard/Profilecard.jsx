import { useState } from "react";

const Profilecard = ({ id, name, title, company, followers, photo, onEdit, onClick }) => {
  const [count, setCount] = useState(followers);
  const [isFollowing, setIsFollowing] = useState(false);

  function handleFollow(e) {
    e.stopPropagation(); // 🔥 prevent popup

    if (isFollowing) {
      setCount(count - 1);
    } else {
      setCount(count + 1);
    }
    setIsFollowing(!isFollowing);
  }

  return (
    <div
      onClick={onClick}
      className="relative w-[300px] h-[420px] rounded-3xl overflow-hidden shadow-xl cursor-pointer group transition hover:scale-105"
    >
      {/* Background Image */}
      <img src={photo} alt="profile" className="w-full h-full object-cover" />


      <h1>Profile Card Updated</h1>
      <h1>Pull Request Test</h1>


      
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition"></div>

      {/* Profile Image */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2">
        <img
          src={photo}
          alt="profile"
          className="w-28 h-28 rounded-full border-4 border-white shadow-md object-cover"
        />
      </div>

      {/* Follow Button */}
      <div className="absolute top-52 left-1/2 -translate-x-1/2">
        <button
          onClick={handleFollow}
          className="px-6 py-2 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-md hover:scale-105 transition"
        >
          {isFollowing ? "Following" : "Follow +"}
        </button>
      </div>

      {/* Info Box */}
      <div className="absolute bottom-40 left-1/2 -translate-x-1/2 w-[85%] 
      bg-white/20 backdrop-blur-lg rounded-xl p-4 text-white relative shadow-lg">

        {/* Name */}
        <h2 className="text-lg font-bold text-center">{name}</h2>

        {/* Title */}
        <p className="text-sm text-gray-200">{title}</p>

        {/* Company */}
        <p className="text-sm mb-2 text-gray-300">{company}</p>

        {/* Followers */}
        <p className="text-sm">{count} Followers</p>

        {/* QR Code */}
        <img
          src={`https://api.qrserver.com/v1/create-qr-code/?size=100x100&data=${encodeURIComponent(name + " " + company)}`}
          alt="QR Code"
          className="absolute top-13 right-3 w-12 h-12 bg-white p-1 rounded-md shadow"
        />

       
      </div>
    </div>
  );
};

export default Profilecard;