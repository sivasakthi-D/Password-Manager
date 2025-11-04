import './index.css'

const PasswordItem = props => {
  const {details, showPasswords, onDelete} = props
  const {id, website, username, password} = details

  const onClickDelete = () => {
    onDelete(id)
  }

  return (
    <li className="password-item">
      <div className="initial-container">
        <p className="initial">{website[0].toUpperCase()}</p>
      </div>
      <div className="details-container">
        <p className="website">{website}</p>
        <p className="username">{username}</p>
        {showPasswords ? (
          <p className="password-text">{password}</p>
        ) : (
          <img
            src="https://assets.ccbp.in/frontend/react-js/password-manager-stars-img.png"
            alt="stars"
            className="stars-image"
          />
        )}
      </div>
      <button
        type="button"
        className="delete-button"
        data-testid="delete"
        onClick={onClickDelete}
      >
        <img
          src="https://assets.ccbp.in/frontend/react-js/password-manager-delete-img.png"
          alt="delete"
          className="delete-icon"
        />
      </button>
    </li>
  )
}

export default PasswordItem
