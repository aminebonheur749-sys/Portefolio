<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <title>Amine Bonheur</title>
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <!-- Font Awesome -->
    <link rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">

    <style>
        /* ===== RESET ===== */
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
            font-family: "Poppins", sans-serif;
        }

        /* ===== STYLE GLOBAL (SITE STANDARD) ===== */
        body {
            background: #f4f6f8;
            color: #1f2937;
        }

        /* ===== FOOTER BLEU ===== */
        .site-footer {
            background: linear-gradient(135deg, #0a84ff, #0047ab);
            color: #eaf2ff;
            font-size: 0.95rem;
        }

        .footer-container {
            max-width: 1200px;
            margin: auto;
            padding: 70px 20px 50px;
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
            gap: 50px;
        }

        .footer-col h3,
        .footer-col h4 {
            color: #ffffff;
            margin-bottom: 16px;
            font-weight: 600;
        }

        .footer-col p {
            line-height: 1.7;
            color: #dbeafe;
        }

        .footer-col ul {
            list-style: none;
        }

        .footer-col ul li {
            margin-bottom: 10px;
        }

        .footer-col ul li a {
            color: #dbeafe;
            text-decoration: none;
            transition: all 0.25s ease;
        }

        .footer-col ul li a:hover {
            color: #ffffff;
            padding-left: 6px;
        }

        /* ===== RÉSEAUX SOCIAUX ===== */
        .social-links {
            display: flex;
            flex-direction: column;
            gap: 14px;
        }

        .social-links a {
            display: inline-flex;
            align-items: center;
            gap: 12px;
            color: #ffffff;
            text-decoration: none;
            transition: all 0.25s ease;
        }

        /* ICÔNES BLEUES */
        .social-links i {
            width: 38px;
            height: 38px;
            background: #eaf2ff;
            color: #0a84ff;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 1.05rem;
            transition: all 0.25s ease;
        }

        .social-links a:hover {
            transform: translateX(6px);
        }

        .social-links a:hover i {
            background: #ffffff;
            color: #0047ab;
        }

        /* ===== FOOTER BAS ===== */
        .footer-bottom {
            border-top: 1px solid rgba(255,255,255,0.25);
            text-align: center;
            padding: 22px;
            font-size: 0.85rem;
            color: #eaf2ff;
        }

        /* ===== RESPONSIVE ===== */
        @media (max-width: 600px) {
            .footer-container {
                text-align: center;
            }

            .social-links {
                align-items: center;
            }
        }
    </style>
</head>
<body>

<!-- ===== FOOTER ===== -->
<footer class="site-footer">
    <div class="footer-container">

        <div class="footer-col">
            <h3>Amine Bonheur</h3>
            <p>
                Développeur web spécialisé dans la création de sites
                modernes, performants et responsives.
            </p>
        </div>

        <div class="footer-col">
            <h4>Navigation</h4>
            <ul>
                <li><a href="index.php">Accueil</a></li>
                <li><a href="portfolio.php">Portfolio</a></li>
                <li><a href="contact.php">Contact</a></li>
            </ul>
        </div>

        <div class="footer-col">
            <h4>Suivez-moi</h4>
            <div class="social-links">
                <a href="#"><i class="fab fa-github"></i> GitHub</a>
                <a href="#"><i class="fab fa-linkedin"></i> LinkedIn</a>
                <a href="mailto:amine@example.com">
                    <i class="fa-solid fa-envelope"></i> Email
                </a>
            </div>
        </div>

    </div>

    <div class="footer-bottom">
        © <span id="year"></span> Amine Bonheur — Tous droits réservés
    </div>
</footer>

<script>
    document.getElementById("year").textContent = new Date().getFullYear();
</script>

</body>
</html>
