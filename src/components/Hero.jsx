import HeroImage from "../assets/hero.png";

const Hero = () => {
  return (
    <div className="container my-5">
      <div className="row p-4 pb-0 pe-lg-0 pt-lg-5 align-items-center rounded-3 border shadow-lg">
        <div className="col-lg-7 p-3 p-lg-5 pt-lg-3">
          <h1 className="display-4 fw-bold lh-1 text-body-emphasis">
            A better way to buy books online
          </h1>
          <p className="lead">
            We provide a wide selection of books from various genres and
            authors. Whether you're looking for the latest bestsellers, classic
            literature, or niche topics, we've got you covered. Enjoy a seamless
            shopping experience with our user-friendly interface and secure
            payment options.
          </p>
          <div className="d-grid gap-2 d-md-flex justify-content-md-start mb-4 mb-lg-3">
            <button
              type="button"
              className="btn btn-primary btn-lg px-4 me-md-2 fw-bold"
            >
              Buy Now
            </button>
            <button
              type="button"
              className="btn btn-outline-secondary btn-lg px-4"
            >
              Details
            </button>
          </div>
        </div>
        <div className="col-lg-4 offset-lg-1 p-0 overflow-hidden shadow-lg d-flex justify-content-start align-items-center ">
          <img
            className="rounded"
            src="https://plus.unsplash.com/premium_photo-1664006988924-16f386bcd40e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8Ym9va3xlbnwwfHwwfHx8MA%3D%3D"
            alt=""
            width=""
          />
        </div>
      </div>
    </div>
  );
};

export default Hero;
