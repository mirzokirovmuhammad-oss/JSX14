import { useState } from "react";
import "./Login.css";
import logo4 from '../../assets/logo4.svg'

function Login() {
  const [form, setForm] = useState({
    name: "",
    Phonenumber: "",
    Email: "",
    Dateofbirth: "",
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
    <form className="form__ota" onSubmit={handleSubmit}>

      <img className="img3" src={logo4} alt="" />
      <h2 className="text">Create an account</h2>

      <input
        name="name"
        type="text"
        placeholder="name"
        value={form.name}
        onChange={handleChange}
        className="inp"
      />

      <input
        name="Phonenumber"
        type="text"
        placeholder="Phonenumber"
        value={form.Phonenumber}
        onChange={handleChange}
        className="inp2"
      />

      <input
        name="Email"
        type="text"
        placeholder="Email"
        value={form.Email}
        onChange={handleChange}
        className="inp3"
      />

      <input
        name="Dateofbirth"
        type="text"
        placeholder="Dateofbirth"
        value={form.Dateofbirth}
        onChange={handleChange}
        className="inp4"
      />

      <button className="btn8" type="submit">
        Next
      </button>
    </form>
  );
}

export default Login;