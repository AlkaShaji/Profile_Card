const ProfileInfo = ({ profile, onClose, onEdit }) => {
  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-md flex items-center justify-center z-50">

      {/* MAIN CARD */}
      <div className="w-[650px] bg-white/20 backdrop-blur-lg 
      rounded-2xl shadow-xl flex overflow-hidden relative">

        {/* LEFT IMAGE */}
        <div className="w-1/2 p-6 flex items-center justify-center">
          <img
            src={profile.photo}
            className="w-[220px] h-[220px] object-cover rounded-xl"
            alt="profile"
          />
        </div>

        {/* RIGHT SIDE */}
        <div className="w-1/2 p-6 flex flex-col justify-between">

          {/* TOP TEXT */}
          <div>
            <h2 className="text-xl font-bold text-white">{profile.name}</h2>
            <p className="text-sm text-gray-300">{profile.title}</p>
          </div>

          {/* INFO CARD */}
          <div className="mt-4 bg-white/90 text-black rounded-xl p-4 shadow-md relative">

            <h3 className="font-semibold mb-3">Contact Information</h3>

            <div className="space-y-2 text-sm">

              <p className="flex items-center gap-2">
                👤 {profile.name}
              </p>

              <p className="flex items-center gap-2">
                📞 9876543210
              </p>

              <p className="flex items-center gap-2">
                📧 example@gmail.com
              </p>

              <p className="flex items-center gap-2">
                📍 Kerala
              </p>

            </div>

            {/* QR */}
            <img
              src={`https://api.qrserver.com/v1/create-qr-code/?size=100x100&data=${encodeURIComponent(profile.name + " " + profile.company)}`}
              className="absolute top-4 right-4 w-14 h-14"
              alt="QR"
            />

            {/* BUTTONS */}
            <div className="mt-4 flex gap-2">

              <button className="flex-1 bg-purple-600 text-white py-2 rounded-lg">
                Message
              </button>

              <button
                onClick={onEdit}
                className="flex-1 bg-gray-200 text-black py-2 rounded-lg"
              >
                Edit Profile
              </button>

            </div>

          </div>
        </div>

        {/* CLOSE BUTTON */}
        <button
          onClick={onClose}
          className="absolute top-3 right-4 text-white text-lg"
        >
          ✖
        </button>

      </div>
    </div>
  );
};

export default ProfileInfo;