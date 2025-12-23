import { useNavigate } from 'react-router-dom'

const Home = () => {
  const navigate = useNavigate()

  return (
    <section className="home">
      <h1>Welcome to Our Website</h1>
      <p>We build clean, modern, and creative web experiences.</p>
      <button onClick={() => navigate('/about')}>
        Explore More →
      </button>
    </section>
  )
}

export default Home