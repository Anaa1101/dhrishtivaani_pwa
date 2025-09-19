import '../styles/Navbar.css'

function WelcomeBar(){
  const studentName = 'Anaghaa'
  return (
    <div className="welcome-bar" role="status" aria-live="polite">
      <span>Welcome back, {studentName}! Ready to continue learning?</span>
    </div>
  )
}

export default WelcomeBar







