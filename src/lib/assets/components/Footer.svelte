<script>
    
  import fbIcon from "$lib/assets/images/social/facebook-icon.webp";
  import igIcon from "$lib/assets/images/social/instagram-icon.webp";
  import tkIcon from "$lib/assets/images/social/tiktok-icon.webp";

</script>

<footer>
    <img src="/greenroots-logo-noir.webp" alt="GreenRoots Logo">
    <div class="footer-links">
        <ul>
            <li><a href="/legal">Mentions Légales</a></li>
            <li><a href="/cart/contact">Contact</a></li>
        </ul>
        <p>© 2025 GreenRoots. Tous droits réservés.</p>
        <ul class="social-media-icons">
  <li><a href="https://facebook.com"><img src={fbIcon} alt="Facebook"></a></li>
  <li><a href="https://instagram.com"><img src={igIcon} alt="Instagram"></a></li>
  <li><a href="https://tiktok.com"><img src={tkIcon} alt="TikTok"></a></li>
</ul>
    </div>
</footer>

<style>
    footer {
        height: 80px;
        background-color: #9d9d9d9a;
        display: flex;
        flex-direction: row;
        align-items: center;
        position: fixed;
        bottom: 0;
        left: 0;
        width: 100%;
        z-index: 1000;
        padding: 0 20px;
    }

    .footer-links {
        display: flex;
        flex-direction: row;
        justify-content: space-between;
        align-items: center;
        width: 100%;
    }

    ul {
        list-style-type: none;
        list-style: none;
        display: flex;
        flex-direction: row;
        align-items: center;
        margin: 0;
        padding: 0;
    }

    ul li {
        margin: 0 1rem;
    }

    ul li a {
        text-decoration: none;
        color: rgb(0, 0, 0);
    }

    footer > img {
        height: 50px;
        margin-right: 20px;
    }

    .social-media-icons {
        display: flex;
        gap: 10px;
    }

    .social-media-icons img {
        height: 24px;
        width: 24px;
    }

    p {
        margin: 0;
        font-size: 14px;
    }
</style>