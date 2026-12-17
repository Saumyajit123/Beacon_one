if (window.AOS) {
  AOS.init({ once: false });
}

const testimonialSwiperElement = document.querySelector(".testimonial-swiper");

if (testimonialSwiperElement && window.Swiper) {
  const testimonials = [
    {
      quote:
        "The team made a complex property process feel straightforward. They communicated clearly, understood our goals, and kept every detail moving.",
      name: "Commercial Property Owner",
      role: "Beacon One Capital Client",
    },
    {
      quote:
        "From the first conversation through closing, the Beacon One Capital team brought clarity, responsiveness, and a thoughtful plan for our property.",
      name: "Commercial Property Partner",
      role: "Beacon One Capital Client",
    },
  ];

  const quote = document.querySelector("#testimonial-quote");
  const name = document.querySelector("#testimonial-name");
  const role = document.querySelector("#testimonial-role");

  const testimonialSwiper = new Swiper(testimonialSwiperElement, {
    loop: true,
    speed: 550,
    slidesPerView: 1,
    centeredSlides: true,
    navigation: {
      nextEl: ".testimonial-next",
      prevEl: ".testimonial-prev",
    },
    on: {
      init(swiper) {
        updateTestimonial(swiper.realIndex);
      },
      slideChange(swiper) {
        updateTestimonial(swiper.realIndex);
      },
    },
  });

  function updateTestimonial(index) {
    const testimonial = testimonials[index % testimonials.length];
    quote.textContent = `“${testimonial.quote}”`;
    name.textContent = testimonial.name;
    role.textContent = testimonial.role;
  }
}
