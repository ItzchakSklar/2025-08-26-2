export default function ProfileCard(props) {
  return (
    <div className="profile-card" >
      <img
        src={props.urlToImg}
        alt="avatar"
        className="avatar"
      />
      <h2 className="name">{props.Name}</h2>
      <p className="description">{props.data}</p>
      <data>Friend</data>
      <button className="card-button">click</button>
    </div>
  )
}
