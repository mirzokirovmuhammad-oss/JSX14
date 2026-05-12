import { useState } from "react";
import "./Login2.css";
import logo5 from '../../assets/logo5.svg'

function Login2() {
  const [form, setForm] = useState({
    Phonenumberemailaddress: "",
    Password: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(form);
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <form className="form__ota2" onSubmit={handleSubmit}>

    <img className="img11" src={logo5} alt="" />
    <h1 className="text11">Log in to Twitter</h1>

      <input
        name="Phonenumberemailaddress"
        type="text"
        placeholder="Phonenumberemailaddress"
        value={form.Phonenumberemailaddress}
        onChange={handleChange}
        className="inp7"
      />

      <input
        name="Password"
        type="text"
        placeholder="Password"
        value={form.Password}
        onChange={handleChange}
        className="inp8"
      />


      <button className="btn50" type="submit">
        Log In
      </button>
      <p className="text10">Sign up to Twitter</p>
    </form>
  );
}

export default Login2;