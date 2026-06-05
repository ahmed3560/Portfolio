import TextType from './Text/Text';

function Hero() {
  return (
    <section className="hero" id="about">
      <div className="hero-text" data-aos="fade-right">
        <p className="hero-greeting">Hi, I'm</p>
        <h1 className="hero-name">
        <TextType 
            text={["Ahmed Abdulrhman.  ","Frontend Student. "]}
            typingSpeed={75}
            pauseDuration={1500}
            showCursor
            cursorCharacter="_"
            texts={["Welcome to React Bits! Good to see you!","Build some amazing experiences!"]}
            deletingSpeed={50}
            variableSpeedEnabled={false}
            variableSpeedMin={60}
            variableSpeedMax={120}
            cursorBlinkDuration={0.5}
        />
        </h1>
        <h2 className="hero-role">DevOps Engineer & CS Student</h2>
        <p className="hero-bio">
          Aspiring DevOps Engineer with hands-on experience in Linux, Docker, 
          Git, and CI/CD pipelines. Passionate about automation, infrastructure 
          as code, and cloud technologies.
        </p>
        <a href="#projects" className="btn">View My Work</a>
      </div>

      <div className="hero-image" data-aos="fade-left" data-aos-delay="200">
        <img src="https://avatars.githubusercontent.com/u/9919?v=4" alt="Ahmed" />
      </div>
    </section>
  );
}

export default Hero;