import { Link } from "react-router-dom";

function Signup() {
  return (
    <div className="flex flex-col items-center">
      <h2 className="text-4xl font-bold text-white mt-50">Hello, Friend!</h2>
      <p className="text-lg text-center text-white mt-4 w-[360px]">
        Enter your personal details and start journey with us
      </p>

      <Link to="/signup">
        <button className="mt-10 border-white border-1 px-10 text-white hover:scale-105 transition-transform duration-200 cursor-pointer py-2 rounded-3xl">
          SIGN UP
        </button>
      </Link>
    </div>
  );
}

export default Signup;
