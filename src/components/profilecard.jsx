import "./profilecard.css";

export default function ProfileCart({ name, role, src, p }) {
  return (
    <div className="container">
      <div className="profille-card">
        <img className="avatar" src={src} alt="image not found" />
        <h1 className="name">{name}</h1>
        <h3 className="title">{role}</h3>
        <p className="bio">{p}</p>
        <div className="socia-links">
          <a href="">Twiter</a>
          <a href="">Instagram</a>
          <a href="">Linkedin</a>
        </div>
      </div>
    </div>
  );
}
