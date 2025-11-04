import {useState, useMemo} from 'react'
import PasswordItem from '../PasswordItem'
import './index.css'

const PasswordManager = () => {
  // ✅ Manage input field values
  const [website, setWebsite] = useState('')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  // ✅ Manage stored passwords list
  const [passwords, setPasswords] = useState([])

  // ✅ Manage search and visibility
  const [searchInput, setSearchInput] = useState('')
  const [showPasswords, setShowPasswords] = useState(false)

  // ✅ Add a new password
  const onAddPassword = event => {
    event.preventDefault()
    if (website && username && password) {
      const newPassword = {
        id: Date.now(),
        website,
        username,
        password,
      }
      setPasswords(prev => [...prev, newPassword])
      setWebsite('')
      setUsername('')
      setPassword('')
    }
  }

  // ✅ Delete password
  const onDeletePassword = id => {
    setPasswords(prev => prev.filter(item => item.id !== id))
  }

  // ✅ Filtered list based on search input (case insensitive)
  const filteredPasswords = useMemo(
    () =>
      passwords.filter(item =>
        item.website.toLowerCase().includes(searchInput.toLowerCase()),
      ),
    [searchInput, passwords],
  )

  return (
    <div className="app-container">
      <div className="password-manager-container">
        <img
          src="https://assets.ccbp.in/frontend/react-js/password-manager-logo-img.png"
          alt="app logo"
          className="app-logo"
        />

        {/* ======== Add Password Section ======== */}
        <div className="top-card">
          <form className="password-form" onSubmit={onAddPassword}>
            <h1 className="form-heading">Add New Password</h1>

            <div className="input-field">
              <img
                src="https://assets.ccbp.in/frontend/react-js/password-manager-website-img.png"
                alt="website"
              />
              <input
                type="text"
                placeholder="Enter Website"
                value={website}
                onChange={e => setWebsite(e.target.value)}
              />
            </div>

            <div className="input-field">
              <img
                src="https://assets.ccbp.in/frontend/react-js/password-manager-username-img.png"
                alt="username"
              />
              <input
                type="text"
                placeholder="Enter Username"
                value={username}
                onChange={e => setUsername(e.target.value)}
              />
            </div>

            <div className="input-field">
              <img
                src="https://assets.ccbp.in/frontend/react-js/password-manager-password-img.png"
                alt="password"
              />
              <input
                type="password"
                placeholder="Enter Password"
                value={password}
                onChange={e => setPassword(e.target.value)}
              />
            </div>

            <button type="submit" className="add-button">
              Add
            </button>
          </form>

          <img
            src="https://assets.ccbp.in/frontend/react-js/password-manager-lg-img.png"
            alt="password manager"
            className="password-manager-image"
          />
        </div>

        {/* ======== Passwords List Section ======== */}
        <div className="passwords-list-container">
          <div className="header">
            <div className="count-section">
              <h1 className="your-passwords-text">Your Passwords</h1>
              <p className="count">{passwords.length}</p>
            </div>

            <div className="search-box">
              <img
                src="https://assets.ccbp.in/frontend/react-js/password-manager-search-img.png"
                alt="search"
              />
              <input
                type="search"
                placeholder="Search"
                value={searchInput}
                onChange={e => setSearchInput(e.target.value)}
              />
            </div>
          </div>

          <div className="show-password-toggle">
            <input
              type="checkbox"
              id="showPasswords"
              checked={showPasswords}
              onChange={e => setShowPasswords(e.target.checked)}
            />
            <label htmlFor="showPasswords">Show passwords</label>
          </div>

          {filteredPasswords.length === 0 ? (
            <div className="no-passwords-view">
              <img
                src="https://assets.ccbp.in/frontend/react-js/no-passwords-img.png"
                alt="no passwords"
                className="no-passwords-image"
              />
              <p>No Passwords</p>
            </div>
          ) : (
            <ul className="passwords-list">
              {filteredPasswords.map(each => (
                <PasswordItem
                  key={each.id}
                  details={each}
                  showPasswords={showPasswords}
                  onDelete={onDeletePassword}
                />
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  )
}

export default PasswordManager
