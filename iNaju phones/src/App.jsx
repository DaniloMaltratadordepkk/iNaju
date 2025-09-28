import { useState } from 'react'
import './App.css'
import ip1 from './assets/ip1.webp'
import ip2 from './assets/ip2.jpeg'
import ip3 from './assets/ip3.jpg'
import Slider1 from './assets/1.jpg'
import Slider2 from './assets/2.jpg'
import Slider3 from './assets/3.jpg'
import Slider4 from './assets/4.jpg'
import Logo from './assets/logo.png'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay } from 'swiper/modules'
import 'swiper/css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <main>
        <header>
          <Swiper
            modules={[Autoplay]}
            spaceBetween={0}
            slidesPerView={1}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
            }}
            loop={true}
            className="mySwiper"
          >
            <SwiperSlide>
              <img src={Slider1} alt="Slide 1" />
            </SwiperSlide>
            <SwiperSlide>
              <img src={Slider2} alt="Slide 2" />
            </SwiperSlide>
            <SwiperSlide>
              <img src={Slider3} alt="Slide 3" />
            </SwiperSlide>
            <SwiperSlide>
              <img src={Slider4} alt="Slide 3" />
            </SwiperSlide>
          </Swiper>
        </header>
        <section className="produtos">

          {/* Produto 1 */}
          <a href="#" className="link-card">
            <div className="card">
              <img src={ip1} alt="" className="img-card" />
              <h2 className="titulo-card">iPhone 17 pro max</h2>
              <p className="desc">O iPhone 17 Pro Max traz design luxuoso, câmera avançada e desempenho acima de qualquer dispositivo.</p>
              <p className="preco">R$ 12.289,99</p>
              <div className="avaliacao"> <span>★ ★ ★ ★ ★</span> (72)</div>
              <div className="off">- 10%</div>
            </div>
          </a>

          {/* Produto 2 */}
          <a href="#" className="link-card">
            <div className="card">
              <img src={ip2} alt="" className="img-card" />
              <h2 className="titulo-card">Apple Whatch series 4</h2>
              <p className="desc">O Apple Whatch series 4 oferece ótimo encaixe no seu pulso, bateria com boa durabilidade. </p>
              <p className="preco">R$1.545,00</p>
              <div className="avaliacao"> <span>★ ★ ★ ★ ★</span> (15)</div>
              <div className="off">- 5%</div>
            </div>
          </a>

          {/* Produto 3 */}
          <a href="#" className="link-card">
            <div className="card">
              <img src={ip3} alt="" className="img-card" />
              <h2 className="titulo-card">AirPods series 4</h2>
              <p className="desc">O AirPods series 4 possui inibidores de ruido que iguala ao espaço, controle por toques e recursos de som profissional.</p>
              <p className="preco">R$ 1.390,90</p>
              <div className="avaliacao"> <span>★ ★ ★ ★ ★</span> (302)</div>
              <div className="off">- 10%</div>
            </div>
          </a>

        </section>
        <section className="destaque">

        <iframe 
  src="https://www.youtube.com/embed/9J_EWg9X9Pg?autoplay=1&mute=1&controls=0&loop=1&playlist=9J_EWg9X9Pg&modestbranding=1" 
  frameborder="0" 
  allow="autoplay; fullscreen">
</iframe>



        </section>
        
        <footer>

          <img src={Logo} alt="" className="logo-footer" />

          <div className="social-icons">
            <div className="icon">
              <img src="" alt="" id="instagram" />
            </div>
            <div className="icon">
              <img src="" alt="" id="discord" />
            </div>
            <div className="icon">
              <img src="" alt="" id="x" />
            </div>
            <div className="icon">
              <img src="" alt="" id="youtube" />
            </div>
          </div>

        </footer>
      </main>
    </>
  )
}

export default App
