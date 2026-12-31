import apple from "../assets/apple-logo.svg";
import google from "../assets/google-logo.svg";
import Login from "./Login";
const SignupPage = () => {
  return (
    <div>
      <h1>Talk to Stranger</h1>

      <div className="button-container">
        <button className="login-btn">Sign In</button>
        <button className="create-btn">Create Account</button>
        <button>
          {" "}
          <img src={google} alt="Google" className="google-img" />
          Google
        </button>
        <button>
          {" "}
          <img src={apple} alt="Apple" className="apple-img" />
          Apple
        </button>
      </div>

      <div className="divider">
        <hr />
        <span>OR</span>
        <hr />
       
      </div>
      <Login></Login>
    </div>
  );
};

export default SignupPage;
