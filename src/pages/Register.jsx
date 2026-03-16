import React, { use, useState } from "react";
import { Link, useNavigate } from "react-router";
import { AuthenticationContext } from "../provider/AuthProvider";

const Register = () => {
  // using createUser by destructuring it
  const { createUser, setUser, updateUser } = use(AuthenticationContext);
  const [nameError, setNameError] = useState("");
  const [error, setError] = useState(false);

  const navigate = useNavigate();

  const handleRegister = (event) => {
    event.preventDefault();
    const form = event.target;
    const name = form.name.value;
    if (name.length < 5) {
      setNameError("Name Should be 5 Character");
      return;
    } else {
      setNameError("");
    }
    const url = form.photoUrl.value;
    const email = form.email.value;
    const password = form.password.value;
    // RegEx
    const length6Pattern = /.{6,}/;
    const casePattern = /^(?=.*[a-z])(?=.*[A-Z]).{6,}$/;
    const specialPattern = /^(?=.*[A-Z])(?=.*[!@#$%^&*(),.?":{}|<>]).{6,}$/;

    // If password did not math passwordRegex then the value will be false. If false then show alert.
    // And if true then this if statement is not usefull
    if (!length6Pattern.test(password)) {
      // console.log("password didn't match");
      setError("Password must be 6 character or longer.");
      return;
    } else if (!casePattern.test(password)) {
      setError("Password must have one capital and small letter.");
      return;
    } else if (!specialPattern.test(password)) {
      setError(
        "Password must be at least 6 characters long, include one uppercase letter, and one special character (e.g., @, #, $).",
      );
      return;
    }

    setError("");

    createUser(email, password)
      .then((result) => {
        const user = result.user;
        // console.log(result);
        // console.log(user);
        event.target.reset();
        updateUser({ displayName: name, photoURL: url })
          .then(() => {
            setUser({ ...user, displayName: name, photoURL: url });
            navigate("/");
          })
          .catch((error) => {
            console.log(error);
            setUser(user);
          });
      })
      .catch((error) => {
        // const errorCode = error.code;
        const errorMessage = error.message;
        alert(errorMessage);
      });
    // console.log({ name, url, email, password });
  };

  return (
    <div className="flex justify-center min-h-screen items-center">
      <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl py-5">
        <h2 className="font-semibold text-2xl text-center">
          Register Your Account
        </h2>
        <form onSubmit={handleRegister} className="card-body">
          <fieldset className="fieldset">
            {/* Name */}
            <label className="label">Name</label>
            <input
              type="text"
              className="input"
              placeholder="Name"
              name="name"
              required
            />

            {nameError && <p className="text-xs text-error">{nameError}</p>}

            {/* PHoto Url */}
            <label className="label">Photo Url</label>
            <input
              type="text"
              className="input"
              placeholder="Photo Url"
              name="photoUrl"
              required
            />

            {/* Email */}
            <label className="label">Email</label>
            <input
              type="email"
              className="input"
              placeholder="Email"
              name="email"
              required
            />

            {/* Password */}
            <label className="label">Password</label>
            <input
              type="password"
              className="input"
              placeholder="Password"
              name="password"
              required
            />

            {error && <p className="text-red-500">{error}</p>}

            <button type="submit" className="btn btn-neutral mt-4">
              Register
            </button>

            <p className="font-semibold text-center pt-5">
              Already Have An Account ?{" "}
              <Link to={"/auth/login"} className="text-secondary">
                Login
              </Link>
            </p>
          </fieldset>
        </form>
      </div>
    </div>
  );
};

export default Register;
