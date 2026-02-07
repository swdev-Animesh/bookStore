const Banner = () => {
  return (
    <div className="flex flex-col-reverse md:flex-row items-center justify-center p-3 md:gap-x-3 lg:w-[90%] mx-auto md:mt-10">
      <div className="mx-auto md:w-[50%] ">
        <h1 className="text-center text-5xl py-5">
          {" "}
          <span className="text-blue-500">Learn</span> something{" "}
          <span className="text-blue-500"> New </span>
          everyday!!
        </h1>
        <p className="mt-8 text-xl text-start">
          What is Lorem Ipsum? Lorem Ipsum is simply dummy text of the printing
          and typesetting industry. Lorem Ipsum has been the industry's standard
          dummy text ever since the 1500s, when an unknown printer took a galley
          of type and scrambled it to make a type specimen book. It has survived
          not only five centuries, but also the leap into electronic
          typesetting, remaining essentially unchanged
        </p>
        <label className="input validator w-full mt-9 focus:border-blue-500 input-primary rounded-full">
          <svg
            className="h-[1em] opacity-50"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
          >
            <g
              strokeLinejoin="round"
              strokeLinecap="round"
              strokeWidth="2.5"
              fill="none"
              stroke="currentColor"
            >
              <rect width="20" height="16" x="2" y="4" rx="2"></rect>
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
            </g>
          </svg>
          <input type="email" placeholder="@Email" required className="" />
        </label>
        <button className="btn bg-blue-500 mt-5 btn-lg border rounded-full hover:bg-blue-600 duration-400 cursor-pointer md:mx-auto">
          Subscribe
        </button>
        <div className="validator-hint hidden">Enter valid email address</div>
      </div>
      <div className="mx-auto  md:w-[50%] ">
        <img
          src="../../public/banner.jpg"
          alt="Books image from freePik"
          className="mx-auto"
        ></img>
      </div>
    </div>
  );
};

export default Banner;
