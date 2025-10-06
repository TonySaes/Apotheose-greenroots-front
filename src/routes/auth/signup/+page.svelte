<script>
  import { onMount } from "svelte";
  import { login, auth } from "$lib/stores/auth.js";

  let formData = $state({
    mail: "",
    password: "",
    confirmPassword: ""
  });
  let errorMsg = $state("");
  let successMsg = $state("");

  //API call for registering 

  async function fetchRegisterUser() {
    try {
        const response = await fetch("http://localhost:3000/api/auth/register", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
        });
        if (!response.ok) throw new Error("Erreur API : " + response.status);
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
  };
   onMount(() => {
    document.title = "Créer un compte - GreenRoots";
   }); 
</script>

<h1 class="signup-title">Créer un compte</h1>
<section class="signup-form">
    <form 
      method="POST"
      onsubmit={(event) => {
        event.preventDefault();
        fetchRegisterUser();
      }}>
        <label for="mail">Email
            <input id="mail" name="mail" type="email" bind:value={formData.mail} required>
        </label>
        <label class="password-field" for="password">Mot de passe
            <input id="password" name="password" type="password" bind:value={formData.password} required>
            <div class="password-tooltip">
                <strong>Exigences du mot de passe :</strong><br>
                • 6 caractères minimum<br>
                • 1 majuscule<br>
                • 1 minuscule<br>
                • 1 chiffre<br>
                • 1 caractère spécial
            </div>
        </label>
        <label for="confirmPassword">Confirmer le mot de passe
            <input id="confirmPassword" name="confirmPassword" type="password" bind:value={formData.confirmPassword} required>
        </label>
        <button type="submit">Créer un compte</button>
    </form>
    {#if errorMsg}
        <p style="color: red; margin-top: 1rem;">{errorMsg}</p>
    {/if}
    {#if successMsg}
        <p style="color: green; margin-top: 1rem;">{successMsg}</p>
    {/if}
</section>
<style>
    .signup-title {
        font-size: 2.5rem;
        background: linear-gradient(90deg, #246e15, #000000);
        -webkit-background-clip: text; /* nécessaire pour Chrome, Safari */
        -webkit-text-fill-color: transparent;
        background-clip: text; /* support expérimental sur Firefox */
        color: transparent; /* fallback */
    }
    .signup-form {
        background-color: blanchedalmond;
        max-width: 500px;
        margin: 4rem auto;
        padding: 2rem;
        text-align: center;
        border-radius: 12px;
        box-shadow: 0 8px 32px rgba(0, 0, 0, 0.15);
        border: 1px solid rgba(255, 255, 255, 0.2);
    }
    .signup-form form {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 1.5rem;
    }
    .signup-form label {
        width: 100%;
        max-width: 350px;
        text-align: left;
        display: block;
        font-weight: bold;
        margin-bottom: 0.5rem;
    }
    .signup-form input {
        width: 100%;
        padding: 0.75rem;
        border: 1px solid #ccc;
        border-radius: 4px;
        font-size: 1rem;
        margin-top: 0.5rem;
        box-sizing: border-box;
    }
    .signup-form button {
        padding: 0.75rem 2rem;
        background-color: #4CAF50;
        color: white;
        border: none;
        border-radius: 4px;
        font-size: 1rem;
        cursor: pointer;
        transition: background-color 0.3s;
        margin-top: 1rem;
    }
    .signup-form button:hover {
        background-color: #45a049;
    }
    .password-field {
        position: relative;
        display: block;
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
    .password-field:hover .password-tooltip {
        visibility: visible;
        opacity: 1;
        transform: translateY(0);
    }
</style>


