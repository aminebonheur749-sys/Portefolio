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

        body {
            background: #f4f6f8;
            color: #1f2937;
        }

        /* ===== HEADER ===== */
        .header {
            background: rgba(255, 255, 255, 0.9);
            backdrop-filter: blur(10px);
            position: sticky;
            top: 0;
            z-index: 1000;
            border-bottom: 1px solid #e5e7eb;
        }

        .header-container {
            max-width: 1200px;
            margin: auto;
            padding: 14px 20px;
            display: flex;
            align-items: center;
            justify-content: space-between;
        }

        /* ===== LOGO ===== */
        .header-logo {
            display: flex;
            align-items: center;
            gap: 12px;
            text-decoration: none;
            color: #111827;
        }

        .header-logo img {
            width: 44px;
            height: 44px;
            border-radius: 50%;
            object-fit: cover;
            border: 2px solid #0a84ff;
        }

        /* ===== NOM DU SITE BLEU ANIMÉ ===== */
        .site-name {
            font-size: 1.15rem;
            font-weight: 700;
            letter-spacing: 0.5px;

            background: linear-gradient(
                120deg,
                #0a84ff,
                #4facfe,
                #0066ff,
                #0a84ff
            );
            background-size: 300% 300%;
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;

            animation: blueFlow 5s ease infinite;
            transition: transform 0.3s ease;
            position: relative;
        }

        .site-name em {
            font-style: normal;
            font-weight: 500;
            font-size: 0.95rem;
            opacity: 0.85;
        }

        .header-logo:hover .site-name {
            transform: translateY(-2px) scale(1.03);
        }

        .site-name::after {
            content: "";
            position: absolute;
            left: 0;
            bottom: -4px;
            width: 0%;
            height: 2px;
            background: linear-gradient(90deg, #0a84ff, #4facfe);
            transition: width 0.4s ease;
        }

        .header-logo:hover .site-name::after {
            width: 100%;
        }

        @keyframes blueFlow {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
        }

        /* ===== MENU ===== */
        .header-menu {
            display: flex;
            align-items: center;
            gap: 18px;
        }

        .header-menu a {
            display: flex;
            align-items: center;
            gap: 6px;
            text-decoration: none;
            font-size: 0.95rem;
            color: #374151;
            padding: 6px 10px;
            border-radius: 6px;
            transition: all 0.25s ease;
        }

        .header-menu a i {
            color: #0a84ff;
        }

        .header-menu a:hover {
            background: #eaf2ff;
            color: #0a84ff;
        }

        /* ===== BOUTON ===== */
        .header-btn {
            background: linear-gradient(135deg, #0a84ff, #0047ab);
            color: #ffffff !important;
            padding: 8px 18px;
            border-radius: 20px;
            font-weight: 500;
        }

        .header-btn i {
            color: #ffffff;
        }

        .header-btn:hover {
            opacity: 0.9;
            transform: translateY(-1px);
        }

        /* ===== RESPONSIVE ===== */
        @media (max-width: 768px) {
            .header-container {
                flex-direction: column;
                gap: 14px;
            }

            .header-menu {
                flex-wrap: wrap;
                justify-content: center;
            }
        }
    </style>
</head>

<body>

<header class="header">
    <div class="header-container">

        <!-- Logo -->
        <a href="index.php" class="header-logo">
            <img src="image/amine.jpg" alt="Amine Bonheur">
            <span class="site-name">Amine Bonheur Website <em>Website</em></span>
        </a>

        <!-- Navigation -->
        <nav class="header-menu">
            <a href="index.php"><i class="fa-solid fa-house"></i> Accueil</a>
            <a href="portfolio.php"><i class="fa-solid fa-briefcase"></i> Portfolio</a>
            <a href="gallery.php"><i class="fa-solid fa-image"></i> Gallery</a>
            <a href="voyage.php"><i class="fa-solid fa-plane"></i> Voyage</a>
            <a href="contact.php"><i class="fa-solid fa-envelope"></i> Contact</a>
            <a href="login.php" class="header-btn"><i class="fa-solid fa-user"></i> Connexion</a>
        </nav>

    </div>
</header>

</body>
</html>
