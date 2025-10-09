<script>
  import "/src/app.css";
  import { onMount } from "svelte";
  import { login } from "$lib/stores/auth.js";

  let formData = $state({
    mail: "",
    password: "",
    confirmPassword: ""
  });
  let errorMsg = $state("");
  let successMsg = $state("");

  async function fetchRegisterUser() {
    try {
      const response = await fetch("http://localhost:3000/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });
      if (!response.ok) throw new Error("Erreur API : " + response.message);
      const data = await response.json();
      login({ token: data.token, mail: formData.mail });
      formData = { mail: "", password: "", confirmPassword: "" };

      successMsg = "Inscription réussie !";
      setTimeout(() => { successMsg = ""; }, 3000);
      setTimeout(() => { window.location.href = "/"; }, 3500); // Redirect after showing success message
      return response.json();
    } catch (error) {
      errorMsg = "Erreur lors de l'inscription : " + error.message;
      setTimeout(() => { errorMsg = ""; }, 5000);
    }
  }

  onMount(() => {
    document.title = "Créer un compte - GreenRoots";
  }); 
</script>

<div class="container">
  <div class="heading">Créer un compte</div>
  <form 
    class="form"
    onsubmit={(event) => {
      event.preventDefault();
      fetchRegisterUser();
    }}
  >
    <input 
      required 
      class="input" 
      type="email" 
      name="email" 
      id="email" 
      placeholder="E-mail"
      bind:value={formData.mail}
    >
    <div class="password-wrapper">
      <input 
        required 
        class="input" 
        type="password" 
        name="password" 
        id="password" 
        placeholder="Mot de passe"
        bind:value={formData.password}
      >
      <div class="password-tooltip">
        <strong>Exigences du mot de passe :</strong><br>
        • 6 caractères minimum<br>
        • 1 majuscule<br>
        • 1 minuscule<br>
        • 1 chiffre<br>
        • 1 caractère spécial
      </div>
    </div>
    <input 
      required 
      class="input" 
      type="password" 
      name="confirmPassword" 
      id="confirmPassword" 
      placeholder="Confirmer le mot de passe"
      bind:value={formData.confirmPassword}>
    
    {#if errorMsg}
      <p class="error-msg">{errorMsg}</p>
    {/if}
    {#if successMsg}
      <p class="success-msg">{successMsg}</p>
    {/if}

    <input class="login-button" type="submit" value="Créer un compte">
  </form>

  <div class="social-account-container">
    <span class="title">Ou s'inscrire avec</span>
    <div class="social-accounts">
      <button class="social-button google" type="button" aria-label="S'inscrire avec Google">
        <svg class="svg" xmlns="http://www.w3.org/2000/svg" height="1em" viewBox="0 0 488 512">
          <path d="M488 261.8C488 403.3 391.1 504 248 504 110.8 504 0 393.2 0 256S110.8 8 248 8c66.8 0 123 24.5 166.3 64.9l-67.5 64.9C258.5 52.6 94.3 116.6 94.3 256c0 86.5 69.1 156.6 153.7 156.6 98.2 0 135-70.4 140.8-106.9H248v-85.3h236.1c2.3 12.7 3.9 24.9 3.9 41.4z"></path>
        </svg>
      </button>
      <button class="social-button apple" type="button" aria-label="S'inscrire avec Apple">
        <svg class="svg" xmlns="http://www.w3.org/2000/svg" height="1em" viewBox="0 0 384 512">
          <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z"></path>
        </svg>
      </button>
      <button class="social-button twitter" type="button" aria-label="S'inscrire avec Twitter">
        <svg class="svg" xmlns="http://www.w3.org/2000/svg" height="1em" viewBox="0 0 512 512">
          <path d="M389.2 48h70.6L305.6 224.2 487 464H345L233.7 318.6 106.5 464H35.8L200.7 275.5 26.8 48H172.4L272.9 180.9 389.2 48zM364.4 421.8h39.1L151.1 88h-42L364.4 421.8z"></path>
        </svg>
      </button>
    </div>
  </div>
  <span class="agreement"><a href="">Conditions d'utilisation</a></span>
</div>
  
<style>
  .container {
    max-width: 400px;
    margin: 2rem auto;
    padding: 2.5rem;
    background: linear-gradient(#f3f3f3, #47A749);
    border-radius: 20px;
    box-shadow: 
      0 20px 50px rgba(0, 0, 0, 0.15),
      0 10px 30px rgba(0, 0, 0, 0.1),
      0 5px 15px rgba(0, 0, 0, 0.05);
  }
  .heading {
    text-align: center;
    font-weight: 700;
    font-size: 2rem;
    color: #246e15;
    margin-bottom: 1.5rem;
  }
  .form {
    display: flex;
    flex-direction: column;
    gap: 1.2rem;
  }
  .input {
    width: 100%;
    background: white;
    border: none;
    padding: 1rem;
    font-size: 1rem;
    color: #333;
    border-radius: 10px;
    box-shadow: inset 2px 2px 5px #b8b9be, inset -2px -2px 5px #fff;
    outline: none;
    transition: all 0.3s;
  }
  .input:focus {
    box-shadow: inset 1px 1px 2px #b8b9be, inset -1px -1px 2px #fff;
  }
  .password-wrapper {
    position: relative;
    width: 100%;
  }
  .password-tooltip {
    visibility: hidden;
    opacity: 0;
    position: absolute;
    top: 100%;
    left: 0;
    background-color: #333;
    color: white;
    padding: 10px;
    border-radius: 6px;
    font-size: 12px;
    white-space: nowrap;
    z-index: 1000;
    transform: translateY(5px);
    transition: opacity 0.3s, visibility 0.3s, transform 0.3s;
    box-shadow: 0 2px 8px rgba(0,0,0,0.2);
    margin-top: 5px;
  }
  .password-tooltip::before {
    content: "";
    position: absolute;
    top: -5px;
    left: 20px;
    border-left: 5px solid transparent;
    border-right: 5px solid transparent;
    border-bottom: 5px solid #333;
  }
  .password-wrapper:hover .password-tooltip {
    visibility: visible;
    opacity: 1;
    transform: translateY(0);
  }
  
  /* Alerts */
  .error-msg {
    color: #e74c3c;
    font-size: 0.9rem;
    margin: 0;
    text-align: center;
  }
  .success-msg {
    color: #27ae60;
    font-size: 0.9rem;
    margin: 0;
    text-align: center;
  }

  /* CTA */
  .login-button {
    padding: 1rem;
    background: linear-gradient(to right, #246e15, #4CAF50);
    border: none;
    border-radius: 10px;
    font-size: 1rem;
    color: white;
    font-weight: 600;
    cursor: pointer;
    box-shadow: 3px 3px 8px #b8b9be, -3px -3px 8px #fff;
    transition: all 0.3s;
  }
  .login-button:hover {
    box-shadow: inset 3px 3px 8px #b8b9be, inset -3px -3px 8px #fff;
    transform: translateY(2px);
  }

  /* Social links */
  .title {
    display: block;
    text-align: center;
    font-size: 0.9rem;
    color: #666;
    margin-bottom: 1rem;
  }
  .social-account-container {
    margin-top: 1.5rem;
  }
  .social-accounts {
    display: flex;
    justify-content: center;
    gap: 1rem;
  }
  .social-button {
    background: linear-gradient(45deg, #f3f3f3, #e8e8e8);
    border: none;
    padding: 0.8rem;
    border-radius: 10px;
    cursor: pointer;
    box-shadow: 3px 3px 8px #b8b9be, -3px -3px 8px #fff;
    transition: all 0.3s;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .social-button:hover {
    box-shadow: inset 3px 3px 8px #b8b9be, inset -3px -3px 8px #fff;
    transform: translateY(2px);
  }
  .svg {
    width: 1.2rem;
    height: 1.2rem;
  }
  .google .svg {
    fill: #4285f4;
  }
  .apple .svg {
    fill: #000;
  }
  .twitter .svg {
    fill: #1da1f2;
  }
  .agreement {
    display: block;
    text-align: center;
    margin-top: 1.5rem;
    font-size: 0.85rem;
  }
  .agreement a {
    color: #246e15;
    text-decoration: none;
    font-weight: 500;
  }
  .agreement a:hover {
    text-decoration: underline;
  }
</style>
