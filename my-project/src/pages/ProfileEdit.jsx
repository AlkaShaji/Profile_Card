const ProfileEdit = ({
  profile,
  setProfile,
  setProfiles,
  setIsEditing,
  error,
  setError,
}) => {
  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center z-50">

      {/* CARD */}
      <div className="bg-white/10 backdrop-blur-xl border border-white/20 
      rounded-3xl p-6 w-[340px] text-white shadow-2xl">

        {/* TITLE */}
        <h2 className="text-2xl font-semibold text-center mb-5 tracking-wide">
          Edit Profile
        </h2>

        {/* FORM */}
        <div className="space-y-3">

          {/* NAME */}
          <div>
            <label className="text-sm text-gray-300">Name *</label>
            <input
              className={`w-full px-3 py-2 rounded-lg bg-white/20 border 
              ${error ? "border-red-400" : "border-white/30"}
              focus:outline-none focus:ring-2 focus:ring-purple-400`}
              value={profile.name}
              onChange={(e) => {
                setProfile({ ...profile, name: e.target.value });
                setError("");
              }}
              placeholder="Enter name"
            />
            {error && (
              <p className="text-red-400 text-xs mt-1">{error}</p>
            )}
          </div>

          {/* ROLE */}
          <div>
            <label className="text-sm text-gray-300">Role</label>
            <input
              className="w-full px-3 py-2 rounded-lg bg-white/20 border border-white/30 
              focus:outline-none focus:ring-2 focus:ring-purple-400"
              value={profile.title}
              onChange={(e) =>
                setProfile({ ...profile, title: e.target.value })
              }
              placeholder="e.g. Data Analyst"
            />
          </div>

          {/* COMPANY */}
          <div>
            <label className="text-sm text-gray-300">Company</label>
            <input
              className="w-full px-3 py-2 rounded-lg bg-white/20 border border-white/30 
              focus:outline-none focus:ring-2 focus:ring-purple-400"
              value={profile.company}
              onChange={(e) =>
                setProfile({ ...profile, company: e.target.value })
              }
              placeholder="e.g. Microsoft"
            />
          </div>

          {/* PHONE */}
          <div>
            <label className="text-sm text-gray-300">Phone</label>
            <input
              className="w-full px-3 py-2 rounded-lg bg-white/20 border border-white/30 
              focus:outline-none focus:ring-2 focus:ring-purple-400"
              value={profile.phone || ""}
              onChange={(e) =>
                setProfile({ ...profile, phone: e.target.value })
              }
              placeholder="e.g. 9876543210"
            />
          </div>

          {/* EMAIL */}
          <div>
            <label className="text-sm text-gray-300">Email</label>
            <input
              type="email"
              className="w-full px-3 py-2 rounded-lg bg-white/20 border border-white/30 
              focus:outline-none focus:ring-2 focus:ring-purple-400"
              value={profile.email || ""}
              onChange={(e) =>
                setProfile({ ...profile, email: e.target.value })
              }
              placeholder="e.g. name@email.com"
            />
          </div>

          {/* LOCATION */}
          <div>
            <label className="text-sm text-gray-300">Location</label>
            <input
              className="w-full px-3 py-2 rounded-lg bg-white/20 border border-white/30 
              focus:outline-none focus:ring-2 focus:ring-purple-400"
              value={profile.location || ""}
              onChange={(e) =>
                setProfile({ ...profile, location: e.target.value })
              }
              placeholder="e.g. Kerala"
            />
          </div>

        </div>

        {/* BUTTONS */}
        <div className="flex gap-3 mt-6">

          <button
            onClick={() => {
              if (!profile.name.trim()) {
                setError("Name is required!");
                return;
              }

              setProfiles((prev) =>
                prev.map((p) =>
                  p.id === profile.id ? profile : p
                )
              );

              setIsEditing(false);
            }}
            className="flex-1 py-2 rounded-lg bg-gradient-to-r 
            from-green-400 to-green-600 hover:scale-105 transition"
          >
            Save
          </button>

          <button
            onClick={() => setIsEditing(false)}
            className="flex-1 py-2 rounded-lg bg-gradient-to-r 
            from-red-400 to-red-600 hover:scale-105 transition"
          >
            Cancel
          </button>

        </div>

      </div>
    </div>
  );
};

export default ProfileEdit;