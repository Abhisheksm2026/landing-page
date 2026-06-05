// import { Swiper, SwiperSlide } from "swiper/react";
// import { Autoplay } from "swiper/modules";
// import "swiper/css";

// import "./HeroCarousel.css";
// import { heroSlides } from "../../../data/heroSlides";

// /* ================= TYPES ================= */

// type HeroSlide = {
//   title: string;
//   desc: string;
//   image: string;
// };

// export default function HeroCarousel(): JSX.Element {
//   return (
//     <Swiper
//       modules={[Autoplay]}
//       loop
//       autoplay={{ delay: 3000, disableOnInteraction: false }}
//       className="hero-swiper"
//     >
//       {heroSlides.map((slide, i) => {
//         const item = slide as HeroSlide;

//         return (
//           <SwiperSlide key={i} className="hero-slide">
//             {/* Left: Text */}
//             <div className="hero-text">
//               <span className="hero-tag">INVESTMENTS</span>

//               <h2>{item.title}</h2>

//               <p>{item.desc}</p>

//               <button className="hero-btn">
//                 Start Investing
//               </button>
//             </div>

//             {/* Right: Image */}
//             <div className="hero-image">
//               <img
//                 src={item.image}
//                 alt={item.title}
//               />
//             </div>
//           </SwiperSlide>
//         );
//       })}
//     </Swiper>
//   );
// }