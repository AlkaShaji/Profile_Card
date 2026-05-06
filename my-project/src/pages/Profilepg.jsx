import { useState, useEffect } from "react";
import Profilecard from "../components/profilecard/Profilecard";
import ProfileInfo from "./ProfileInfo";
import ProfileEdit from "./ProfileEdit";

const ProfilePage = () => {
  const [selectedProfile, setSelectedProfile] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [error, setError] = useState("");

  const [profiles, setProfiles] = useState([
    {
      id: 1,
      name: "John Doe",
      title: "React Developer",
      company: "LinkedIn",
      followers: 1200,
      photo: "https://i.pinimg.com/736x/1f/0a/00/1f0a009fcb26dc9dae2e53158a9b4d37.jpg",
      email: "John@gmail.com",
      phone: "9876543210",
      location: "Kerala",
    },

    { id: 2, 
      name: "Jessica", 
      title: "Network Security", 
      company: "Facebook", 
      followers: 980, 
      photo: "https://i.pinimg.com/1200x/5a/ce/58/5ace58afd7b6b7e0fd7c39dcd3e9d51b.jpg", 
      email: "ex@gmail.com",
      phone: "9876782104",
      location: "Kerala",
    
    }, 
    
    { id: 3, 
      name: "Sophia", 
      title: "MERN Developer", 
      company: "Microsoft", 
      followers: 3012, 
      photo: "https://i.pinimg.com/1200x/6d/ec/60/6dec600759e2feb740697f0ad8e1d3a0.jpg", 
      email: "Sophia@gmail.com",
      phone: "7034886619",
      location: "Bangalur",
    }, 
  ]);

  
useEffect(() => {
  const savedProfiles = localStorage.getItem("profiles");
  if (savedProfiles) {
    setProfiles(JSON.parse(savedProfiles));
  }
}, []);

useEffect(() => {
  localStorage.setItem("profiles", JSON.stringify(profiles));
}, [profiles]);

  return (
    <div className="min-h-screen flex flex-wrap gap-6 justify-center items-center">

      {profiles.map((profile) => (
        <Profilecard
          key={profile.id}
          {...profile}
          onClick={() => setSelectedProfile(profile)}
          onEdit={() => {
            setSelectedProfile(profile);
            setIsEditing(true);
          }}
        />
      ))}

      {selectedProfile && !isEditing && (
        <ProfileInfo
          profile={selectedProfile}
          onClose={() => setSelectedProfile(null)}
          onEdit={() => setIsEditing(true)}
        />
      )}

      {selectedProfile && isEditing && (
        <ProfileEdit
          profile={selectedProfile}
          setProfile={setSelectedProfile}
          setProfiles={setProfiles}
          setIsEditing={setIsEditing}
          error={error}
          setError={setError}
        />
      )}

    </div>
  );
};

export default ProfilePage;