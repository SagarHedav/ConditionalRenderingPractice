import React from "react";
import Signup from "./Signup";
import Login from "./Login";
function Form(props) {
  return <div>{props.userIsRegistered ? <Login /> : <Signup />}</div>;
}

export default Form;
