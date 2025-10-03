<script>
    
  import fbIcon from "$lib/assets/images/social/facebook-icon.webp";
  import igIcon from "$lib/assets/images/social/instagram-icon.webp";
  import tkIcon from "$lib/assets/images/social/tiktok-icon.webp";

</script>

<footer>
    <img src="/greenroots-logo-noir.webp" alt="GreenRoots Logo" class="logo-footer"/>
    <div class="footer-links">
        <ul>
            <li><a href="/legal">Mentions Légales</a></li>
            <li><a href="/contact">Contact</a></li>
        </ul>
        <p>© 2025 GreenRoots. Tous droits réservés.</p>
        <ul class="social-media-icons">
  <li><a href="https://facebook.com" target="_blank"><img src={fbIcon} alt="Facebook"></a></li>
  <li><a href="https://instagram.com" target="_blank"><img src={igIcon} alt="Instagram"></a></li>
  <li><a href="https://tiktok.com" target="_blank"><img src={tkIcon} alt="TikTok"></a></li>
</ul>
    </div>
</footer>

<style>
    footer {
        height: 80px;
        background-color: #9d9d9d;
        display: flex;
        flex-direction: row;
        align-items: center;
        bottom: 0;
        left: 0;
        width: 100%;
        padding: 0 20px;
    }

    .footer-links {
        display: flex;
        flex-direction: row;
        justify-content: space-between;
        align-items: center;
        width: 100%;
        margin-left: 2rem;
        bottom : 3rem;
    }
    .footer-links li {
        margin-right: 1.5rem;
    }

    ul {
        list-style: none;
        display: flex;
        flex-direction: row;
        align-items: center;

    }

    ul li a {
        text-decoration: none;
        color: rgb(0, 0, 0);  
        font-weight: bold;      
    }

    ul li a:hover {
        text-decoration: underline;
    }

    footer > img {
        height: 50px;
        margin-right: 20px;
    }

    .logo-footer:hover {
        height: 50px;
        margin-right: 20px;
        filter : hue-rotate(45deg);
        filter : saturate(500%);
        transition : ease-in-out 1s;
    }

    .social-media-icons {
        display: flex;
        align-items: center;
    }

    .social-media-icons img {
        height: 3vh;
        width: 3vh;
        object-fit: contain;
        margin-left: 10px;

    }

    .social-media-icons img:hover {
        transform: scale(1.2);
        transition: transform 0.3s ease;
    }

    p {
        margin: 0;
        font-size: 14px;
        font-weight: bold;
    }
</style>