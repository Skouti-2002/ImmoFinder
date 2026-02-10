import React, { useEffect } from "react";
import { BiShow, BiHide } from "react-icons/bi";
import { useSelector, useDispatch } from "react-redux";
import {
  setActiveTab,
  toggleShowPassword,
  setInputValue,
  registerUserAsync,
  loginUserAsync,
} from "./authSlice";
import "../css/loginregister.css";

export default function LoginRegister({ closeModal }) {
  const dispatch = useDispatch();
  const { ui, loading, isAuthenticated } = useSelector((state) => state.auth);
  const { activeTab, showPassword, inputs, error, success,} = ui;

  useEffect(() => {
    if (isAuthenticated && success) {
      const timer = setTimeout(() => closeModal(), 1500);
      return () => clearTimeout(timer);
    }
  }, [isAuthenticated, success]);

  const handleLogin = (e) => {
    e.preventDefault();
    if (!inputs.email || !inputs.password) return;
    dispatch(loginUserAsync({ email: inputs.email, password: inputs.password }));
  };

  const handleRegister = (e) => {
    e.preventDefault();
    if (!inputs.username || !inputs.email || !inputs.password) return;
    dispatch(
      registerUserAsync({
        username: inputs.username,
        email: inputs.email,
        password: inputs.password,
      })
    );
  };

  return (
    <div className="modal-overlay" onClick={closeModal}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={closeModal}>×</button>

        {/* Tabs */}
        <div className="tabs">
          <button
            className={activeTab === "login" ? "active" : ""}
            onClick={() => dispatch(setActiveTab("login"))}
            disabled={loading}
          >
            Connexion
          </button>
          <button
            className={activeTab === "register" ? "active" : ""}
            onClick={() => dispatch(setActiveTab("register"))}
            disabled={loading}
          >
            Inscription
          </button>
        </div>

        {/* Messages */}
        {error && <div className="message error-message">{error}</div>}
        {success && <div className="message success-message">{success}</div>}

        {/* Login Form */}
        {activeTab === "login" ? (
          <form className="tab-content" onSubmit={handleLogin}>
            <input
              type="email"
              placeholder="Email"
              value={inputs.email}
              onChange={(e) => dispatch(setInputValue({ field: "email", value: e.target.value }))}
              disabled={loading}
              required
            />
            <div className="password-wrapper">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Mot de passe"
                value={inputs.password}
                onChange={(e) =>
                  dispatch(setInputValue({ field: "password", value: e.target.value }))
                }
                disabled={loading}
                required
              />
              <span className="toggle-pass" onClick={() => dispatch(toggleShowPassword())}>
                {showPassword ? <BiHide /> : <BiShow />}
              </span>
            </div>
            {/* <label>
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => dispatch(setRememberMe(e.target.checked))}
              />
              Se souvenir de moi
            </label> */}
            <button  className="btn-submit" type="submit" disabled={loading}>
              {loading ? "Connexion..." : "Se connecter"}
            </button>
          </form>
        ) : (
          // Register Form
          <form className="tab-content" onSubmit={handleRegister}>
            <input
              type="text"
              placeholder="Nom d'utilisateur"
              value={inputs.username}
              onChange={(e) => dispatch(setInputValue({ field: "username", value: e.target.value }))}
              disabled={loading}
              required
            />
            <input
              type="email"
              placeholder="Email"
              value={inputs.email}
              onChange={(e) => dispatch(setInputValue({ field: "email", value: e.target.value }))}
              disabled={loading}
              required
            />
            <div className="password-wrapper">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Mot de passe ≥ 8 caractères"
                value={inputs.password}
                onChange={(e) => dispatch(setInputValue({ field: "password", value: e.target.value }))}
                disabled={loading}
                required
              />
              <span className="toggle-pass" onClick={() => dispatch(toggleShowPassword())}>
                {showPassword ? <BiHide /> : <BiShow />}
              </span>
            </div>
            <button className="btn-submit " type="submit" disabled={loading}>
              {loading ? "Inscription..." : "Créer mon compte"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
