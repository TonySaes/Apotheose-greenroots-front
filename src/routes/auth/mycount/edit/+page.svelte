<script>
    import { onMount } from 'svelte';
    let showConfirmDelete = $state(false);
    let user = $state({});
    let formData = 

    function openConfirmDelete() {
        showConfirmDelete = true;
    };
    function closeConfirmDelete() {
        showConfirmDelete = false;
    };

    // API calls
    async function fetchMe() {
        const token = localStorage.getItem('token');
        try {
        const response = await fetch('http://localhost:3000/api/users/me', {
            method: 'GET',
            headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` }
        });
        if (!response.ok) throw new Error('Erreur API : ' + response.status);
        const data = await response.json();
        user = data.user;
        // Process user info data
        } catch (err) {
        console.error("Erreur fetchUserInfo :", err);
        }
    };

    async function deleteAccount() {
        const token = localStorage.getItem('token');
        try {
        const response = await fetch('http://localhost:3000/api/users/me', {
            method: 'DELETE',
            headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` }
        });
        if (!response.ok) throw new Error('Erreur : ' + response.status);
        // Clear user data and token
        user = {};
        orders = [];
        localStorage.removeItem('token');
        localStorage.removeItem('mail');
        // Redirect to home page after account deletion
        window.location.href = '/';
        } catch (err) {
        console.error("Erreur lors de la suppression du compte :", err);
        }
    };

    async function updateUserDatas() {
        const token = localStorage.getItem('token');
        try {
        const response = await fetch('http://localhost:3000/api/users/me', {
            method: 'PATCH',
            headers: { 'Authorization': `Bearer ${token}` },
            body: formData
        });
        const result = await response.json();
        const alertBox = form.querySelector('.form-alert');
        if (response.ok) {
            alertBox.textContent = "Informations mises à jour avec succès.";
            alertBox.style.color = "#0b3d22"; // Green for success
            fetchMe(); // Refresh user data
        } else {
            alertBox.textContent = result.message || "Erreur lors de la mise à jour.";
            alertBox.style.color = "#b30000"; // Red for error
        }
        } catch (err) {
        console.error("Erreur updateUserDatas :", err);
        }
    }

    onMount(() => {
        fetchMe();
        document.title = "Modifier mes informations - GreenRoots";
    });
</script>
<header class="page-head">
<h1 class="page-title">Modifier mes informations</h1>
<p class="page-sub">Mets à jour tes données personnelles et coordonnées.</p>
</header>

<form class="edit-form main-container" method="post" action="/api/users/me" novalidate>
<!-- Identity -->
<fieldset class="fs">
    <legend class="fs-legend">Identité</legend>

    <div class="field">
    <label for="lastname">Nom</label>
    <input id="lastname" name="lastname" type="text" required
            autocomplete="family-name" placeholder="{user.lastname}" value="{user.lastname}" />
    </div>

    <div class="field">
    <label for="firstname">Prénom</label>
    <input id="firstname" name="firstname" type="text" required
            autocomplete="given-name" placeholder="{user.firstname}" value="{user.firstname}" />
    </div>

    <div class="field">
    <label for="mail">Email</label>
    <input id="mail" name="mail" type="email" required
            autocomplete="email" placeholder="{user.mail}"
            value="{user.mail}" inputmode="email" />
    </div>

    <div class="field">
    <label for="phone_number">Téléphone</label>
    <input id="phone_number" name="phone_number" type="tel"
            autocomplete="tel" placeholder="{user.phone_number}" value="{user.phone_number}"
            inputmode="tel" />
    </div>
</fieldset>

<!-- Address -->
<fieldset class="fs">
    <legend class="fs-legend">Adresse</legend>

    <div class="field">
    <label for="address_number">Numéro</label>
    <input id="address_number" name="address_number" type="text"
            autocomplete="address-line1" placeholder="{user.address_number}" value="{user.address_number}" />
    </div>

    <div class="field">
    <label for="address_streetname">Rue</label>
    <input id="address_streetname" name="address_streetname" type="text"
            autocomplete="address-line2" placeholder="{user.address_streetname}" value="{user.address_streetname}" />
    </div>

    <div class="field">
    <label for="postal_code">Code postal</label>
    <input id="postal_code" name="postal_code" type="text" pattern="\\d{5}"
            autocomplete="postal-code" placeholder="{user.postal_code}" value="{user.postal_code}"
            inputmode="numeric" />
    </div>

    <div class="field">
    <label for="city">Ville</label>
    <input id="city" name="city" type="text"
            autocomplete="address-level2" placeholder="{user.city}" value="{user.city}" />
    </div>

    <!--
    <div class="field">
    <label for="country">Pays</label>
    <input id="country" name="country" type="text" autocomplete="country-name"
            placeholder="France" value="France" />
    </div> -->
</fieldset>


<!-- Messages (tu pourras les remplir côté Svelte) -->
<div class="form-alert" role="alert" aria-live="polite"></div>

<!-- CTA -->
<div class="form-actions">
    <a href="/auth/mycount" class="btn ghost">Annuler</a>
    <button type="submit" class="btn primary">Enregistrer</button>
</div>
</form>

<!-- Password -->
<form class="main-container">
    <legend class="fs-legend">Sécurité</legend>
    <div class="field">
    <label for="current_password">Mot de passe actuel</label>
    <input id="current_password" name="current_password" type="password"
            autocomplete="current-password" placeholder="••••••••" />
    <small class="help">Requis si tu changes ton mot de passe ou ton email.</small>
    </div>
    <div class="grid-2">
    <div class="field">
        <label for="new_password">Nouveau mot de passe</label>
        <input id="new_password" name="new_password" type="password"
                autocomplete="new-password" placeholder="••••••••" />
    </div>
    <div class="field">
        <label for="confirm_password">Confirmer le mot de passe</label>
        <input id="confirm_password" name="confirm_password" type="password"
                autocomplete="new-password" placeholder="••••••••" />
    </div>
    </div>
    <!-- Messages (tu pourras les remplir côté Svelte) -->
    <div class="form-alert" role="alert" aria-live="polite"></div>

    <!-- CTA -->
    <div class="form-actions">
        <a href="/auth/mycount" class="btn ghost">Annuler</a>
        <button type="submit" class="btn primary">Enregistrer</button>
    </div>
</form>

<!-- delete zone -->
<section class="danger modern-card" aria-labelledby="danger-title">
<p>La suppression du compte est <strong>définitive</strong>. Toutes tes données associées seront effacées.</p>
<button type="button" class="btn danger" onclick={openConfirmDelete}>Supprimer mon compte</button>
</section>

<!-- Modal -->
{#if showConfirmDelete}
  <div 
    class="modal-backdrop" 
    role="dialog" 
    aria-modal="true" 
    aria-labelledby="confirmDeleteTitle"
  >
    <div class="modal-content">
      <h2 id="confirmDeleteTitle">Confirmer la suppression</h2>
      <p>
        Êtes-vous sûr de vouloir supprimer votre compte ? 
        <span class="warning-text">Cette action est irréversible.</span>
      </p>
      <div class="modal-actions">
        <button class="btn-cancel" onclick={closeConfirmDelete}>Annuler</button>
        <button class="btn-confirm" onclick={deleteAccount}>Oui, supprimer</button>
      </div>
    </div>
  </div>
{/if}

<style>
    /* ===== Page ===== */
.page-head{ 
    margin-bottom: .75rem;
    margin-top: 10rem;
    text-align: center;
}
.page-title{
  font-size: clamp(1.4rem, 4.2vw, 2rem);
  margin: 0;
  background: linear-gradient(90deg, #246e15, #0b2512);
  -webkit-background-clip: text; background-clip: text;
  -webkit-text-fill-color: transparent; color: transparent;
}
.page-sub{
  margin: .35rem 0 0;
  color: #3b4a3f;
  font-size: .98rem;
}

/* ===== Main container ===== */
.main-container{
  background: #fff;
  border: 1px solid rgba(36,110,21,.12);
  border-radius: 16px;
  box-shadow: 0 8px 24px rgba(0,0,0,.06);
  padding: 1rem;
  margin-top: 1rem;
  margin-bottom: 1rem;
  width: 50%;
}

/* ===== Form ===== */
.edit-form{ display: grid; gap: 1rem; }

.fs{ border: none; margin: 0; padding: 0; }
.fs-legend{
  font-weight: 700;
  font-size: 1rem;
  margin-bottom: .5rem;
  color: #17351b;
  border-left: 4px solid #246e15;
  padding-left: .5rem;
}
.grid-2{ display: grid; gap: .8rem; }
.field{ display: grid; gap: .35rem; }

label{
  font-size: .92rem;
  color: #2a5b2b;
  letter-spacing: .02em;
}
input {
  appearance: none;
  width: 100%;
  padding: .7rem .85rem; 
  border-radius: 10px;
  border: 1px solid rgba(36,110,21,.18);
  background: #f7fbf8;
  color: #132016;
  font-size: 1rem;
  transition: border-color .15s ease, box-shadow .15s ease, background-color .15s ease;
  margin-bottom: 1rem;
}
input::placeholder { color: #86968b; }
input:focus {
  outline: none;
  border-color: #246e15;
  box-shadow: 0 0 0 3px rgba(36,110,21,.18);
  background: #ffffff;
}
.help{
  font-size: .85rem;
  color: #4a5d52;
}

/* Form alerts */
.form-alert{
  min-height: 1.25rem;
  font-size: .95rem;
  color: #0b3d22;
}

/* CTA */
.form-actions{
  display: flex;
  gap: .6rem;
  justify-content: flex-end;
  padding-top: .25rem;
}

/* Buttons */
.btn{
  display: inline-flex; align-items: center; justify-content: center;
  gap: .4rem;
  padding: .65rem 1.1rem;
  border-radius: 10px;
  font-weight: 600;
  cursor: pointer;
  border: 1px solid transparent;
  text-decoration: none;
  transition: transform .15s ease, box-shadow .15s ease, filter .15s ease, background-color .15s ease;
}
.btn:hover{ transform: translateY(-1px); }

.btn.primary{
  background: #246e15; color: #fff;
}
.btn.primary:hover{ box-shadow: 0 6px 14px rgba(36,110,21,.22); }

.btn.ghost{
  background: #fff; color: #246e15; border-color: #246e15;
}
.btn.ghost:hover{ box-shadow: 0 6px 14px rgba(36,110,21,.16); }

.btn.danger{
  background: #b30000; color: #fff;
}
.btn.danger:hover{ filter: brightness(.95); }

/* ===== Delete zone ===== */
.danger h2{
  font-size: 1.05rem;
  margin: 0 0 .25rem;
  color: #5a1010;
}
.danger p{ margin: 0 0 .8rem; }

/* ===== Responsive ===== */
@media (min-width: 640px){
  .grid-2{ grid-template-columns: 1fr 1fr; }
}
@media (min-width: 820px){
  .edit-form{ gap: 1.1rem; }
}

</style>

