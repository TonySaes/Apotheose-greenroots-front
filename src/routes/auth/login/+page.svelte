<script>
<<<<<<< HEAD
 
</script>


		<section class="form">
=======
    import { onMount } from 'svelte';
    import { login, auth, logout } from '$lib/stores/auth.js';

    let formData = {
        mail: '',
        password: ''
    };
    let errorMsg = '';
    let successMsg = '';
    const initialData = { ...formData };

    // API call for form login
    async function loginFetch() {
        const { token } = auth.get();
        try {
            const response = await fetch('http://localhost:3000/api/auth/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                
                body: JSON.stringify(formData)
            });
            if (!response.ok) throw new Error('Erreur API :' + response.status);
            if (response.status === 401) {
                logout();
                throw new Error('Unauthorized');
            }
            const data = await response.json();
            login({ token: data.token, mail: formData.mail });

            // Optionally reset form fields
            formData = { ...initialData };
            successMsg = 'Connexion réussie !';

            // Clear success message after 3 seconds
            setTimeout(() => { successMsg = ''; }, 3000);
        } catch (err) {
            console.error('Erreur login :', err);
            errorMsg = 'Erreur de connexion. Veuillez réessayer.';
            // Clear error message after 5 seconds
            setTimeout(() => { errorMsg = ''; }, 5000);
        }
    }
    onMount(() => {
        document.title = "Connexion - Mon Application";
    });
</script>

<section class="form">
>>>>>>> dev
    <h1>Connexion</h1>
    <form on:submit={event => {
        event.preventDefault();
        loginFetch();
    }}>
        <label for="mail">Email
            <input id="mail" name="mail" type="email" required bind:value={formData.mail}>
        </label>
        <label class="password-field" for="password">Mot de passe
            <input id="password" name="password" type="password" required bind:value={formData.password}>
            <div class="password-tooltip">
                <strong>Exigences du mot de passe :</strong><br>
                • 6 caractères minimum<br>
                • 1 majuscule<br>
                • 1 minuscule<br>
                • 1 chiffre<br>
                • 1 caractère spécial
            </div>
        </label>
<<<<<<< HEAD
        
=======
>>>>>>> dev
        <button>Se connecter</button>
        {#if errorMsg}
            <p class="error">{errorMsg}</p>
        {/if}
        {#if successMsg}
            <p class="success">{successMsg}</p>
        {/if}
    </form>
</section>

  

<style>
    .form{
        background-color: blanchedalmond;
        max-width: 500px;
        margin: 4rem auto;
        padding: 2rem;
        text-align: center;
        border-radius: 12px;
        box-shadow: 0 8px 32px rgba(0, 0, 0, 0.15);
        border: 1px solid rgba(255, 255, 255, 0.2);
    }
        h1 {
    font-size: 2.5rem;
    background: linear-gradient(90deg, #246e15, #000000);
  -webkit-background-clip: text; /* nécessaire pour Chrome, Safari */
  -webkit-text-fill-color: transparent; /* rend le texte transparent pour laisser apparaître le bg */
  background-clip: text; /* support expérimental sur Firefox */
  color: transparent; /* fallback */
}


    .form form {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 1.5rem;
    }

    .form label {
        width: 100%;
        max-width: 350px;
        text-align: left;
        display: block;
        font-weight: bold;
        margin-bottom: 0.5rem;
    }

    .form input {
        width: 100%;
        padding: 0.75rem;
        border: 1px solid #ccc;
        border-radius: 4px;
        font-size: 1rem;
        margin-top: 0.5rem;
        box-sizing: border-box;
    }

    .form button {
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

    .form button:hover {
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
    .success { 
        padding:.5rem 1rem; 
        border:1px solid #4caf50; 
        border-radius: 4px;
        background-color: rgba(76, 175, 80, 0.1);
    }
  .error   { 
      padding:.5rem 1rem; 
      border:1px solid #f44336; 
      border-radius: 4px;
      background-color: rgba(244, 67, 54, 0.1);
    }
</style>