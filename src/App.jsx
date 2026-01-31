import ProfileCart from "./components/profilecard";
import "./App.css";
export default function App() {
  return (
    <>
      <h1 className="heading">My Team Members</h1>
      <div className="Mainparent">
        <ProfileCart
          name="Aarav"
          role="React Developer"
          src="https://plus.unsplash.com/premium_photo-1689568126014-06fea9d5d341?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fHByb2ZpbGUlMjBwaWN0dXJlfGVufDB8fDB8fHww"
          p="Builds fast, interactive user interfaces using React, focusing on reusable components and smooth user experience."
        />
        <ProfileCart
          name="Arjun"
          role="Java Full Stack Developer"
          src="https://t3.ftcdn.net/jpg/06/99/46/60/360_F_699466075_DaPTBNlNQTOwwjkOiFEoOvzDV0ByXR9E.jpg"
          p="Develops end-to-end web applications using Java for backend, databases for data, and modern frontend technologies."
        />
        <ProfileCart
          name="Kiran"
          role="Python Full Stack Developer"
          src="https://w0.peakpx.com/wallpaper/709/124/HD-wallpaper-wang-yibo-profile-view-shirt-handsome-asian-man-chinese-actor-men.jpg"
          p="Creates complete web applications using Python frameworks like Django or Flask along with frontend and database integration."
        />
        <ProfileCart
          name="Rohan"
          role="Data Engineering"
          src="https://t3.ftcdn.net/jpg/03/70/29/26/360_F_370292674_QS5nA0bJgyRD6VzYycTQdSWhhSHQJbQZ.jpg"
          p="Designs and maintains data pipelines that collect, process, and store large volumes of data for analytics and business use."
        />
        <ProfileCart
          name="Nikhil"
          role="Cloud Engineering"
          src="https://images.unsplash.com/photo-1480455624313-e29b44bbfde1?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8bWFsZSUyMHByb2ZpbGV8ZW58MHx8MHx8fDA%3D"
          p="Builds, deploys, and manages scalable applications and infrastructure on cloud platforms like AWS, Azure, or GCP."
        />
        <ProfileCart
          name="Suresh"
          role="Data Science Engineering"
          src="https://media.istockphoto.com/id/1351147752/photo/studio-portrait-of-attractive-20-year-old-bearded-man.jpg?s=612x612&w=0&k=20&c=-twL1NKKad6S_EPrGSniewjh6776A0Ju27ExMh7v_kI="
          p="Analyzes data using statistics, machine learning, and programming to extract insights and support decision-making."
        />
      </div>
    </>
  );
}
