<script>
    import "/src/app.css";
    import { onMount } from "svelte";
    onMount(() => {
        document.title = "Mentions Légales - GreenRoots";
    });
</script>
<section class="legal-notice">
    <div class="header-section">
        <h1>Mentions légales</h1>
        <p class="subtitle">Informations légales de l'association GreenRoots</p>
    </div>

    <div class="content-grid">
        <div class="info-card">
            <div class="card-icon">🌿</div>
            <h2>Identité de l'association</h2>
            <div class="info-item">
                <span class="label">Nom de l'association</span>
                <span class="value">GreenRoots</span>
            </div>
            <div class="info-item">
                <span class="label">Statut juridique</span>
                <span class="value">Association loi 1901 à but non lucratif</span>
            </div>
            <div class="info-item">
                <span class="label">Adresse</span>
                <span class="value">123 rue des Érables, 75000 Paris, France</span>
            </div>
        </div>

        <div class="info-card">
            <div class="card-icon">📧</div>
            <h2>Contact</h2>
            <div class="info-item">
                <span class="label">Email</span>
                <span class="value">contact@greenroots.org</span>
            </div>
            <div class="info-item">
                <span class="label">Téléphone</span>
                <span class="value">01 23 45 67 89</span>
            </div>
            <div class="info-item">
                <span class="label">Responsable de la publication</span>
                <span class="value">Jean Dupont, Président</span>
            </div>
        </div>

        <div class="info-card">
            <div class="card-icon">🖥️</div>
            <h2>Hébergement</h2>
            <div class="info-item">
                <span class="label">Hébergeur</span>
                <span class="value">OVH</span>
            </div>
            <div class="info-item">
                <span class="label">Adresse</span>
                <span class="value">2 rue Kellermann, 59100 Roubaix, France</span>
            </div>
        </div>

        <div class="info-card full-width">
            <div class="card-icon">🎯</div>
            <h2>Objet du site</h2>
            <p>Le site GreenRoots a pour vocation de promouvoir la reforestation en permettant aux internautes de soutenir la plantation d'arbres via des dons ou l'achat symbolique d'arbres en ligne.</p>
        </div>

        <div class="info-card full-width">
            <div class="card-icon">©</div>
            <h2>Propriété intellectuelle</h2>
            <p>L'ensemble du contenu du site (textes, images, graphismes, logo, etc.) est la propriété de l'association GreenRoots, sauf mention contraire. Toute reproduction, même partielle, est interdite sans autorisation préalable.</p>
        </div>

        <div class="info-card full-width">
            <div class="card-icon">🔒</div>
            <h2>Protection des données personnelles</h2>
            <p>Conformément au Règlement Général sur la Protection des Données (RGPD), les données collectées via le site (formulaire de contact, achat d'arbres, etc.) sont utilisées uniquement dans le cadre de la mission de l'association. Vous pouvez exercer vos droits d'accès, de rectification ou de suppression en nous contactant à l'adresse suivante : <em>contact@greenroots.org</em>.</p>
        </div>

        <div class="info-card full-width">
            <div class="card-icon">🍪</div>
            <h2>Cookies</h2>
            <p>Le site peut utiliser des cookies à des fins statistiques et d'amélioration de l'expérience utilisateur. En continuant la navigation, vous acceptez l'utilisation de ces cookies.</p>
        </div>

        <div class="info-card full-width">
            <div class="card-icon">⚠️</div>
            <h2>Limitation de responsabilité</h2>
            <p>L'association GreenRoots s'efforce d'assurer l'exactitude des informations diffusées sur son site, mais ne saurait être tenue responsable d'éventuelles erreurs ou omissions. L'utilisation du site se fait sous la responsabilité exclusive de l'utilisateur.</p>
        </div>
    </div>
</section>

<style>
    .legal-notice {
        max-width: 1200px;
        margin: 9rem auto 2rem;
        padding: 2rem;
        font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    }
    .header-section {
        text-align: center;
        margin-bottom: 3rem;
        padding: 2rem;
        background: linear-gradient(135deg, #246e15, #4CAF50);
        border-radius: 20px;
        color: white;
        box-shadow: 0 8px 24px rgba(36, 110, 21, 0.2);
    }
    h1 {
        font-size: 2.5rem;
        margin: 0 0 0.5rem 0;
        font-weight: 700;
    }
    .subtitle {
        font-size: 1.1rem;
        opacity: 0.95;
        margin: 0;
    }
    .content-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
        gap: 1.5rem;
    }
    .info-card {
        background: white;
        border-radius: 16px;
        padding: 2rem;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
        transition: all 0.3s ease;
        border: 1px solid rgba(36, 110, 21, 0.1);
    }
    .info-card:hover {
        transform: translateY(-5px);
        box-shadow: 0 8px 24px rgba(36, 110, 21, 0.15);
        border-color: rgba(36, 110, 21, 0.3);
    }
    .full-width {
        grid-column: 1 / -1;
    }
    .card-icon {
        font-size: 2.5rem;
        margin-bottom: 1rem;
        display: inline-block;
    }
    .info-card h2 {
        color: #246e15;
        font-size: 1.4rem;
        margin: 0 0 1.5rem 0;
        font-weight: 600;
    }
    .info-item {
        display: flex;
        flex-direction: column;
        margin-bottom: 1rem;
        padding-bottom: 1rem;
        border-bottom: 1px solid #f0f0f0;
    }
    .info-item:last-child {
        border-bottom: none;
        margin-bottom: 0;
        padding-bottom: 0;
    }
    .label {
        font-size: 0.85rem;
        color: #7f8c8d;
        font-weight: 600;
        text-transform: uppercase;
        letter-spacing: 0.5px;
        margin-bottom: 0.3rem;
    }
    .value {
        color: #2c3e50;
        font-size: 1rem;
        line-height: 1.6;
    }
    .info-card p {
        color: #34495e;
        line-height: 1.8;
        margin: 0;
        font-size: 1rem;
    }
    em {
        color: #246e15;
        font-style: normal;
        font-weight: 600;
    }

    /* Responsive */
    @media (max-width: 768px) {
        .legal-notice {
            margin-top: 5rem;
            padding: 1rem;
        }
        h1 {
            font-size: 2rem;
        }
        .content-grid {
            grid-template-columns: 1fr;
        }
        .info-card {
            padding: 1.5rem;
        }
    }
</style>