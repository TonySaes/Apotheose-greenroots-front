<script>
    import { onMount } from "svelte";

    let formData = {
        name: "",
        email: "",
        message: ""
    };
    const initialData = { ...formData };

    // API call for form submission
    async function submitForm() {
        try {
            const response = await fetch("http://localhost:3000/api/contact", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(formData)
            });
            if (!response.ok) throw new Error("Erreur API :" + response.status);
            const data = await response.json();

            // Optionally reset form fields
            formData = { ...initialData };
        } catch (err) {
            console.error("Erreur submitForm :", err);
        }
    }

    onMount(() => {
        document.title = "Contactez-nous";
    });
</script>

<section class="contact">
    <h1>Contactez-nous</h1>

    <form on:submit={event => {
        event.preventDefault();
        submitForm();
    }}>
        <div>
            <label for="name">Nom</label>
            <input id="name" name="name" required bind:value={formData.name}/>
        </div>

        <div>
            <label for="email">Email</label>
            <input id="email" name="email" type="email" required bind:value={formData.email}/>
        </div>

        <div>
            <label for="message">Écrivez votre message ici</label>
            <textarea id="message" name="message" rows="10" required bind:value={formData.message}></textarea>
        </div>
        <button type="submit">Envoyez</button>

    </form>
</section>

<style>
    .contact {
        background-color: blanchedalmond;
        /* background-color: #E8EAE7; */
        max-width: 720px;
        margin-top: 9rem;
        padding: 2rem;
        text-align: center;
        border-radius: 12px;
        box-shadow: 0 8px 32px rgba(0, 0, 0, 0.15);
        border: 1px solid rgba(255, 255, 255, 0.2);
    }
    /* .contact:hover {
        box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
        transform: translateY(-5px);
        transition: all 0.3s ease;
        background: linear-gradient(135deg, #E8EAE7, #DBFEDC);
    } */

    .contact h1 {
        margin-bottom: 2rem;
    }

    .contact form {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 1.5rem;
    }

    .contact form div {
        width: 100%;
        max-width: 400px;
        text-align: left;
    }

    .contact label {
        display: block;
        margin-bottom: 0.5rem;
        font-weight: bold;
    }

    .contact input,
    .contact textarea {
        width: 100%;
        padding: 0.75rem;
        border: 1px solid #ccc;
        border-radius: 4px;
        font-size: 1rem;
    }

    .contact button {
        padding: 0.75rem 2rem;
        background-color: #4CAF50;
        color: white;
        border: none;
        border-radius: 4px;
        font-size: 1rem;
        cursor: pointer;
        transition: background-color 0.3s;
    }

    .contact button:hover {
        background-color: #45a049;
    }
</style>