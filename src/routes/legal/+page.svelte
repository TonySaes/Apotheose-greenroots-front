<script>
    import { onMount } from "svelte";
    onMount(() => {
        document.title = "Mentions Légales - GreenRoots";
    });
</script>
<section class="legal-notice">
    <h1>Mentions légales</h1>
    <p><strong>Nom de l’association :</strong> GreenRoots</p>
    <p><strong>Statut juridique :</strong> Association loi 1901 à but non lucratif</p>
    <p><strong>Adresse :</strong> 123 rue des Érables, 75000 Paris, France</p>
    <p><strong>Email :</strong> contact@greenroots.org</p>
    <p><strong>Téléphone :</strong> 01 23 45 67 89</p>

    <p><strong>Responsable de la publication :</strong> Jean Dupont, Président de l’association</p>

    <p><strong>Hébergement du site :</strong> OVH – 2 rue Kellermann, 59100 Roubaix, France</p>

    <p><strong>Objet du site :</strong> Le site GreenRoots a pour vocation de promouvoir la reforestation en permettant aux internautes de soutenir la plantation d’arbres via des dons ou l’achat symbolique d’arbres en ligne.</p>

    <p><strong>Propriété intellectuelle :</strong> L’ensemble du contenu du site (textes, images, graphismes, logo, etc.) est la propriété de l’association GreenRoots, sauf mention contraire. Toute reproduction, même partielle, est interdite sans autorisation préalable.</p>

    <p><strong>Protection des données personnelles :</strong> Conformément au Règlement Général sur la Protection des Données (RGPD), les données collectées via le site (formulaire de contact, achat d’arbres, etc.) sont utilisées uniquement dans le cadre de la mission de l’association. Vous pouvez exercer vos droits d’accès, de rectification ou de suppression en nous contactant à l’adresse suivante : <em>contact@greenroots.org</em>.</p>

    <p><strong>Cookies :</strong> Le site peut utiliser des cookies à des fins statistiques et d’amélioration de l’expérience utilisateur. En continuant la navigation, vous acceptez l’utilisation de ces cookies.</p>

    <p><strong>Limitation de responsabilité :</strong> L’association GreenRoots s’efforce d’assurer l’exactitude des informations diffusées sur son site, mais ne saurait être tenue responsable d’éventuelles erreurs ou omissions. L’utilisation du site se fait sous la responsabilité exclusive de l’utilisateur.</p>
</section>

<style>
    .legal-notice {
        max-width: 1000px;
        /* margin: 0 auto; */
        margin-top: 9rem;
        margin-left: auto;
        margin-right: auto;
        margin-bottom: .1em;
        padding: 20px;
        font-family: Arial, sans-serif;
        color: #34495e;
        background-color: #E8EAE7;
        border-radius: 8px;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    }
    .legal-notice:hover {
        box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
        transform: translateY(-5px);
        transition: all 0.3s ease;
        background: linear-gradient(135deg, #E8EAE7, #DBFEDC);
    }
    h1 {
        color: #2c3e50;
        margin-bottom: 20px;
        text-align: center;
    }
    p {
        margin-bottom: 15px;
        line-height: 1.6;
    }
    strong {
        color: #27ae60;
    }
    em {
        font-style: italic;
    }
</style>