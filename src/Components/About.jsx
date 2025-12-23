import { useNavigate } from 'react-router-dom'
import image from '../assets/aboutus.png'

const About = () => {
  const navigate = useNavigate()

  return (
    <section className="about">
      <div className="ab-1">
        <h3>ABOUT OUR WEBSITE</h3>
        <p>
          This website is built using React and modern UI concepts.
          We focus on clean design and user experience.
        </p>
        <button onClick={() => navigate('/contact')}>
          Contact Us
        </button>
      </div>

      <div className="ab-2">
        <img src={image} alt="About" />
      </div>
    </section>
  )
};

export default About