import { useNavigate } from 'react-router-dom'

const NotFound = () => {
  const navigate = useNavigate()

  return (
    <section className="notfound">
      <h1>404</h1>
      <p>Page Not Found</p>
      <button onClick={() => navigate('/')}>
        Go Home
      </button>
    </section>
  )
}

export default NotFound