$(document).ready(function () {

  const section = document.getElementById("howItWorks");
  const video = document.getElementById("hiwVideo");

  if (section && video) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            video.play().catch(() => { });
          } else {
            video.pause();
          }
        });
      },
      { threshold: 0.5 }
    );
    observer.observe(section);
  }

  /*-----------------------LENDER-js-----------------------*/

  $(document).ready(function () {

    const marquee = document.querySelector(".marquee-track");

    $("#lenderMarquee").on("mouseenter", function () {
      marquee.style.animationPlayState = "paused";
    });

    $("#lenderMarquee").on("mouseleave", function () {
      marquee.style.animationPlayState = "running";
    });

  });

  /*-----------------------FAQ-js-----------------------*/

  $(document).ready(function () {

    $(".faq-question").click(function () {

      const parent = $(this).closest(".faq-item");

      // close others
      $(".faq-item").not(parent).removeClass("active");

      parent.toggleClass("active");

    });

  });

  /*-----------------------COUNTER-js-----------------------*/
  const counters = document.querySelectorAll('.counter');
  const speed = 50; // The higher the slower

  counters.forEach(counter => {
    const updateCount = () => {
      const target = +counter.getAttribute('data-target');
      const count = +counter.innerText;
      const inc = Math.max(1, Math.ceil(target / speed));

      if (count < target) {
        counter.innerText = count + inc;
        setTimeout(updateCount, 30);
      } else {
        counter.innerText = target;
      }
    };
    updateCount();
  });

});